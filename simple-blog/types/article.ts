export interface NewsAPIArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface Article {
  id: string;
  title: string;
  body: string;
  author: string;
  publishedAt: string;
  imageUrl: string | null;
  sourceUrl: string;
  sourceName: string;
}

export interface NewArticle {
  title: string;
  body: string;
}

export interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: NewsAPIArticle[];
}

export interface SearchFilters {
  query?: string;
  category?: string;
  country?: string;
}
