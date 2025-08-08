"use client";

import { useState, useEffect } from "react";
import { useArticles } from "@/context/ArticleContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
} from "@/components/ui/alert-dialog";
import {
  Loader2,
  ExternalLink,
  Calendar,
  User,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AVAILABLE_TAGS } from "@/services/dummyService";

export default function ArticleList() {
  const {
    articles,
    loading,
    error,
    refreshArticles,
    searchByTag,
    deleteArticle,
    isUserArticle,
  } = useArticles();
  const [selectedTag, setSelectedTag] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredArticles, setFilteredArticles] = useState(articles);
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);

  // Filtrer les articles par recherche locale
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredArticles(articles);
    } else {
      const filtered = articles.filter(
        (article) =>
          article.title.toLowerCase().includes(query.toLowerCase()) ||
          article.body.toLowerCase().includes(query.toLowerCase()) ||
          article.author.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredArticles(filtered);
    }
  };

  // Mettre à jour les articles filtrés quand les articles changent
  useEffect(() => {
    handleSearch(searchQuery);
  }, [articles]);

  const handleTagChange = async (tag: string) => {
    setSelectedTag(tag);
    setSearchQuery("");
    await searchByTag(tag);
  };

  const handleDeleteArticle = (id: string, title: string) => {
    const success = deleteArticle(id);
    if (success) {
      setDeleteSuccess(`Article "${title}" supprimé avec succès`);
      setTimeout(() => setDeleteSuccess(null), 3000);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Date inconnue";
    }
  };

  const displayedArticles = searchQuery ? filteredArticles : articles;

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Chargement des articles...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">❌ {error}</div>
        <Button onClick={refreshArticles}>Réessayer</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Message de succès */}
      {deleteSuccess && (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-700">
            {deleteSuccess}
          </AlertDescription>
        </Alert>
      )}

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Recherche et filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <Label htmlFor="search">Recherche locale</Label>
              <Input
                id="search"
                type="text"
                placeholder="Rechercher dans les articles..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Filtrer par tag</Label>
              <Select value={selectedTag} onValueChange={handleTagChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un tag" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les articles</SelectItem>
                  {AVAILABLE_TAGS.map((tag) => (
                    <SelectItem key={tag} value={tag}>
                      {tag.charAt(0).toUpperCase() + tag.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* En-tête des articles */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Tag className="h-5 w-5 text-blue-600" />
          <h2 className="text-2xl font-bold">Articles DummyJSON</h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{displayedArticles.length} articles</Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshArticles}
            disabled={loading}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualiser
          </Button>
        </div>
      </div>

      {displayedArticles.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-2">
            {searchQuery
              ? "Aucun article trouvé pour cette recherche."
              : "Aucun article disponible."}
          </p>
          {searchQuery && (
            <Button variant="outline" onClick={() => handleSearch("")}>
              Effacer la recherche
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-6">
          {displayedArticles.map((article) => (
            <Card
              key={article.id}
              className="hover:shadow-lg transition-shadow"
            >
              <div className="md:flex">
                <div className="md:w-1/3">
                  <Image
                    src={article.imageUrl || "/placeholder.svg"}
                    alt={article.title}
                    width={300}
                    height={200}
                    className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        "/placeholder.svg?height=200&width=300&text=Image";
                    }}
                  />
                </div>
                <div className="md:w-2/3">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Badge
                          variant="outline"
                          className={
                            isUserArticle(article.id)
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
                      </div>

                      {/* Bouton de suppression pour les articles utilisateur */}
                      {isUserArticle(article.id) && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-800 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Supprimer l'article
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Êtes-vous sûr de vouloir supprimer l'article "
                                {article.title}" ? Cette action est
                                irréversible.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() =>
                                  handleDeleteArticle(article.id, article.title)
                                }
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Supprimer
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>

                    <CardTitle className="text-lg leading-tight">
                      {article.title}
                      {isUserArticle(article.id) && (
                        <Badge variant="secondary" className="ml-2 text-xs">
                          Votre article
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {article.body}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <User className="w-3 h-3" />
                        {article.author}
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/article/${encodeURIComponent(article.id)}`}
                        >
                          <Button variant="outline" size="sm">
                            Lire plus
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
