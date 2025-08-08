import { NewsAPIResponse, NewsAPIArticle, Article } from '@/types/article';

const NEWS_API_KEY = '627a2a98024340b7aec84705c49132de';
const BASE_URL = 'https://newsapi.org/v2';

// Fonction pour convertir un article NewsAPI en format Article local
const convertNewsAPIArticle = (newsArticle: NewsAPIArticle, index: number): Article => {
  return {
    id: `${Date.now()}-${index}`, // ID simple et unique
    title: newsArticle.title || 'Titre non disponible',
    body: newsArticle.description || 'Contenu non disponible',
    author: newsArticle.author || 'Auteur inconnu',
    publishedAt: newsArticle.publishedAt || new Date().toISOString(),
    imageUrl: newsArticle.urlToImage,
    sourceUrl: newsArticle.url || '#',
    sourceName: newsArticle.source?.name || 'Source inconnue'
  };
};

// Récupérer les top headlines (version simple)
export const getTopHeadlines = async (): Promise<Article[]> => {
  try {
    const response = await fetch(
      `${BASE_URL}/top-headlines?country=us&apiKey=${NEWS_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des articles');
    }

    const data: NewsAPIResponse = await response.json();
    
    if (data.status !== 'ok' || !data.articles) {
      throw new Error('Aucun article disponible');
    }

    return data.articles
      .filter(article => article.title && article.title !== '[Removed]')
      .slice(0, 20) // Limiter à 20 articles
      .map((article, index) => convertNewsAPIArticle(article, index));
  } catch (error) {
    console.error('Erreur NewsAPI:', error);
    throw new Error('Impossible de charger les articles');
  }
};
