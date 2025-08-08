'use client'

import { useState } from 'react';
import { useArticles } from '@/context/ArticleContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertCircle } from 'lucide-react';

export default function NewArticleForm() {
  const { addArticle } = useArticles();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});

  const validateForm = () => {
    const newErrors: { title?: string; body?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Le titre est obligatoire';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Le titre doit contenir au moins 3 caractères';
    }
    
    if (!body.trim()) {
      newErrors.body = 'Le contenu est obligatoire';
    } else if (body.trim().length < 10) {
      newErrors.body = 'Le contenu doit contenir au moins 10 caractères';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage({
        type: 'error',
        text: 'Veuillez corriger les erreurs dans le formulaire'
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await addArticle({
        title: title.trim(),
        body: body.trim()
      });
      
      // Réinitialiser le formulaire
      setTitle('');
      setBody('');
      setErrors({});
      
      setMessage({
        type: 'success',
        text: '✅ Article publié avec succès !'
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erreur lors de la publication'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (errors.title) {
      setErrors(prev => ({ ...prev, title: undefined }));
    }
  };

  const handleBodyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setBody(e.target.value);
    if (errors.body) {
      setErrors(prev => ({ ...prev, body: undefined }));
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Publier un nouvel article</CardTitle>
        <CardDescription>
          Remplissez le formulaire ci-dessous pour ajouter un nouvel article au blog.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Titre de l'article</Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={handleTitleChange}
              placeholder="Entrez le titre de votre article..."
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <p className="text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="body">Contenu de l'article</Label>
            <Textarea
              id="body"
              value={body}
              onChange={handleBodyChange}
              placeholder="Rédigez le contenu de votre article..."
              rows={6}
              className={errors.body ? 'border-red-500' : ''}
            />
            {errors.body && (
              <p className="text-sm text-red-600">{errors.body}</p>
            )}
          </div>

          <Button 
            type="submit" 
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Publication en cours...' : 'Publier l\'article'}
          </Button>
        </form>

        {message && (
          <Alert className={`mt-4 ${message.type === 'success' ? 'border-green-500' : 'border-red-500'}`}>
            {message.type === 'success' ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription className={message.type === 'success' ? 'text-green-700' : 'text-red-700'}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
