'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Article, NewArticle } from '@/types/article';
import { getAllPosts, searchPostsByTag, getPostById } from '@/services/dummyService';

interface ArticleContextType {
  articles: Article[];
  loading: boolean;
  error: string | null;
  addArticle: (article: NewArticle) => void;
  deleteArticle: (id: string) => boolean;
  getArticleById: (id: string) => Article | undefined;
  refreshArticles: () => Promise<void>;
  searchByTag: (tag: string) => Promise<void>;
  isUserArticle: (id: string) => boolean;
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

export const useArticles = () => {
  const context = useContext(ArticleContext);
  if (context === undefined) {
    throw new Error('useArticles must be used within an ArticleProvider');
  }
  return context;
};

export const ArticleProvider = ({ children }: { children: ReactNode }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getAllPosts();
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const searchByTag = async (tag: string) => {
    try {
      setLoading(true);
      setError(null);
      
      if (tag === 'all') {
        await fetchArticles();
      } else {
        const data = await searchPostsByTag(tag);
        setArticles(data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la recherche');
    } finally {
      setLoading(false);
    }
  };

  const refreshArticles = async () => {
    await fetchArticles();
  };

  const addArticle = (newArticle: NewArticle) => {
    const customArticle: Article = {
      id: `custom-${Date.now()}`,
      title: newArticle.title,
      body: newArticle.body,
      author: 'Utilisateur local',
      publishedAt: new Date().toISOString(),
      imageUrl: `https://picsum.photos/400/300?random=${Date.now()}`,
      sourceUrl: '#',
      sourceName: 'SimpleBlog'
    };
    
    setArticles(prev => [customArticle, ...prev]);
  };

  const deleteArticle = (id: string): boolean => {
    // Vérifier si c'est un article utilisateur (commence par "custom-")
    if (!id.startsWith('custom-')) {
      return false; // Ne peut pas supprimer les articles DummyJSON
    }

    setArticles(prev => prev.filter(article => article.id !== id));
    return true;
  };

  const isUserArticle = (id: string): boolean => {
    return id.startsWith('custom-');
  };

  const getArticleById = (id: string) => {
    return articles.find(article => article.id === id);
  };

  return (
    <ArticleContext.Provider value={{
      articles,
      loading,
      error,
      addArticle,
      deleteArticle,
      getArticleById,
      refreshArticles,
      searchByTag,
      isUserArticle
    }}>
      {children}
    </ArticleContext.Provider>
  );
};
