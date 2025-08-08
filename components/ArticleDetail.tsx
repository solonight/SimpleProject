'use client'

import { useArticles } from '@/context/ArticleContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { ArrowLeft, ExternalLink, Calendar, User, Trash2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Article } from '@/types/article';

interface ArticleDetailProps {
  articleId: string;
}

export default function ArticleDetail({ articleId }: ArticleDetailProps) {
  const { getArticleById, deleteArticle, isUserArticle } = useArticles();
  const [article, setArticle] = useState<Article | null>(null);
  const router = useRouter();

  useEffect(() => {
    const foundArticle = getArticleById(decodeURIComponent(articleId));
    setArticle(foundArticle || null);
  }, [articleId, getArticleById]);

  const handleDeleteArticle = () => {
    if (article) {
      const success = deleteArticle(article.id);
      if (success) {
        router.push('/');
      }
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Date inconnue';
    }
  };

  if (!article) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">❌ Article non trouvé</div>
        <Link href="/">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à la liste
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à la liste
          </Button>
        </Link>
        
        {/* Bouton de suppression pour les articles utilisateur */}
        {isUserArticle(article.id) && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Supprimer cet article
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Supprimer l'article</AlertDialogTitle>
                <AlertDialogDescription>
                  Êtes-vous sûr de vouloir supprimer l'article "{article.title}" ? 
                  Cette action est irréversible et vous serez redirigé vers la liste des articles.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleDeleteArticle}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Supprimer définitivement
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
      
      <Card>
        {article.imageUrl && (
          <div className="w-full">
            <Image
              src={article.imageUrl || "/placeholder.svg"}
              alt={article.title}
              width={800}
              height={400}
              className="w-full h-64 md:h-96 object-cover rounded-t-lg"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </div>
        )}
        
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-4">
            <Badge 
              variant="outline"
              className={isUserArticle(article.id) 
                ? "bg-purple-50 text-purple-700 border-purple-200" 
                : "bg-green-50 text-green-700 border-green-200"
              }
            >
              {article.sourceName}
            </Badge>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(article.publishedAt)}
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {article.author}
            </div>
            {isUserArticle(article.id) && (
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                Votre article
              </Badge>
            )}
          </div>
          
          <CardTitle className="text-2xl md:text-3xl leading-tight">
            {article.title}
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
              {article.body}
            </p>
          </div>
          
          {article.sourceUrl !== '#' && (
            <div className="border-t pt-4">
              <a 
                href={article.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800"
              >
                <ExternalLink className="w-4 h-4" />
                Lire l'article complet sur {article.sourceName}
              </a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
