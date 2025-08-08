'use client'

import { useState } from 'react';
import { useArticles } from '@/context/ArticleContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, RefreshCw, Info } from 'lucide-react';
import { CATEGORIES, COUNTRIES } from '@/services/newsService';
import { SearchFilters as SearchFiltersType } from '@/types/article';

export default function SearchFilters() {
  const { searchNews, refreshArticles, loading, searchFilters, error } = useArticles();
  const [localFilters, setLocalFilters] = useState<SearchFiltersType>({
    ...searchFilters,
    category: searchFilters.category || 'all'
  });

  const handleSearch = async () => {
    await searchNews(localFilters);
  };

  const handleRefresh = async () => {
    await refreshArticles();
  };

  const handleFilterChange = (key: keyof SearchFiltersType, value: string) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value === 'all' && key === 'category' ? undefined : value || undefined
    }));
  };

  return (
    <div className="space-y-4">
      <Alert className="border-blue-500">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700">
          <strong>Plan gratuit NewsAPI :</strong> Accès aux top headlines uniquement. 
          La recherche par mots-clés fonctionne sur les articles déjà chargés.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Recherche et filtres (Plan gratuit)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <Label htmlFor="search-query">Recherche locale</Label>
              <Input
                id="search-query"
                type="text"
                placeholder="Rechercher dans les articles chargés..."
                value={localFilters.query || ''}
                onChange={(e) => handleFilterChange('query', e.target.value)}
                disabled={loading}
              />
              <small className="text-gray-500">
                Recherche dans les articles déjà affichés
              </small>
            </div>

            <div className="space-y-2">
              <Label>Catégorie</Label>
              <Select
                value={localFilters.category || 'all'}
                onValueChange={(value) => handleFilterChange('category', value)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Pays</Label>
              <Select
                value={localFilters.country || 'us'}
                onValueChange={(value) => handleFilterChange('country', value)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un pays" />
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSearch} disabled={loading}>
              <Search className="w-4 h-4 mr-2" />
              {loading ? 'Chargement...' : 'Charger les articles'}
            </Button>
            <Button variant="outline" onClick={handleRefresh} disabled={loading}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Actualiser
            </Button>
          </div>

          {error && (
            <Alert className="mt-4 border-red-500">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <h4 className="font-semibold text-sm mb-2">Limitations du plan gratuit :</h4>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Seulement les "top headlines" disponibles</li>
              <li>• Filtrage par pays et catégorie uniquement</li>
              <li>• Recherche par mots-clés limitée aux articles chargés</li>
              <li>• 1000 requêtes par mois maximum</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
