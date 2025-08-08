'use client'

import { ArticleProvider } from '@/context/ArticleContext';
import { AuthProvider } from '@/context/AuthContext';
import ArticleDetail from '@/components/ArticleDetail';

interface PageProps {
  params: {
    id: string;
  };
}

function ArticleDetailContent({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">SimpleBlog</h1>
          <p className="text-gray-600 mt-2">Détail de l'article</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <ArticleDetail articleId={params.id} />
      </main>
    </div>
  );
}

export default function ArticleDetailPage({ params }: PageProps) {
  return (
    <AuthProvider>
      <ArticleProvider>
        <ArticleDetailContent params={params} />
      </ArticleProvider>
    </AuthProvider>
  );
}
