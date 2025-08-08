'use client'

import { useState } from 'react';
import { ArticleProvider } from '@/context/ArticleContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import ArticleList from '@/components/ArticleList';
import NewArticleForm from '@/components/NewArticleForm';
import ContactForm from '@/components/ContactForm';
import LoginForm from '@/components/LoginForm';
import Navbar from '@/components/Navbar';
import { Loader2 } from 'lucide-react';

function BlogContent() {
  const { user, loading, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<'list' | 'form' | 'contact'>('list');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Chargement...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'list':
        return <ArticleList />;
      case 'form':
        return <NewArticleForm />;
      case 'contact':
        return <ContactForm />;
      default:
        return <ArticleList />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">SimpleBlog</h1>
          <p className="text-gray-600 mt-2">
            Bienvenue {user?.name} ! ce dont vous avez besoin et plus 
          </p>
        </div>
      </header>

      <Navbar currentView={currentView} onViewChange={setCurrentView} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderContent()}
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>SimpleBlog - Application de démonstration React avec authentification</p>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <ArticleProvider>
        <BlogContent />
      </ArticleProvider>
    </AuthProvider>
  );
}
