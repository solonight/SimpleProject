import { Article } from '@/types/article';

const BASE_URL = 'https://dummyjson.com';

interface DummyPost {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
}

interface DummyPostsResponse {
  posts: DummyPost[];
  total: number;
  skip: number;
  limit: number;
}

// Fonction pour convertir un post DummyJSON en Article
const convertDummyPostToArticle = (post: DummyPost, author?: DummyUser): Article => {
  return {
    id: post.id.toString(),
    title: post.title,
    body: post.body,
    author: author ? `${author.firstName} ${author.lastName}` : `Utilisateur ${post.userId}`,
    publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(), // Date aléatoire dans les 30 derniers jours
    imageUrl: author?.image || `https://picsum.photos/400/300?random=${post.id}`, // Image aléatoire
    sourceUrl: '#',
    sourceName: 'DummyBlog'
  };
};

// Récupérer tous les posts
export const getAllPosts = async (): Promise<Article[]> => {
  try {
    const response = await fetch(`${BASE_URL}/posts?limit=30`);
    
    if (!response.ok) {
      throw new Error('Erreur lors du chargement des articles');
    }

    const data: DummyPostsResponse = await response.json();
    
    if (!data.posts || data.posts.length === 0) {
      throw new Error('Aucun article disponible');
    }

    // Récupérer les informations des auteurs
    const userIds = [...new Set(data.posts.map(post => post.userId))];
    const users = await Promise.all(
      userIds.map(async (userId) => {
        try {
          const userResponse = await fetch(`${BASE_URL}/users/${userId}`);
          return userResponse.ok ? await userResponse.json() : null;
        } catch {
          return null;
        }
      })
    );

    const usersMap = new Map(users.filter(Boolean).map(user => [user.id, user]));

    return data.posts.map(post => 
      convertDummyPostToArticle(post, usersMap.get(post.userId))
    );
  } catch (error) {
    console.error('Erreur DummyJSON:', error);
    throw new Error('Impossible de charger les articles');
  }
};

// Rechercher des posts par tag
export const searchPostsByTag = async (tag: string): Promise<Article[]> => {
  try {
    const response = await fetch(`${BASE_URL}/posts/tag/${tag}`);
    
    if (!response.ok) {
      throw new Error('Erreur lors de la recherche');
    }

    const data: DummyPostsResponse = await response.json();
    
    return data.posts.map(post => convertDummyPostToArticle(post));
  } catch (error) {
    console.error('Erreur recherche DummyJSON:', error);
    throw new Error('Erreur lors de la recherche');
  }
};

// Récupérer un post par ID
export const getPostById = async (id: string): Promise<Article | null> => {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`);
    
    if (!response.ok) {
      return null;
    }

    const post: DummyPost = await response.json();
    
    // Récupérer l'auteur
    try {
      const userResponse = await fetch(`${BASE_URL}/users/${post.userId}`);
      const user = userResponse.ok ? await userResponse.json() : null;
      return convertDummyPostToArticle(post, user);
    } catch {
      return convertDummyPostToArticle(post);
    }
  } catch (error) {
    console.error('Erreur récupération post:', error);
    return null;
  }
};

// Tags disponibles pour la recherche
export const AVAILABLE_TAGS = [
  'history',
  'american',
  'crime',
  'french',
  'fiction',
  'english',
  'magical',
  'mystery',
  'love',
  'classic'
];
