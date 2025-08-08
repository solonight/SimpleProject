'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials } from '@/types/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Utilisateurs de démonstration
const DEMO_USERS: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@simpleblog.com',
    name: 'Administrateur'
  },
  {
    id: 2,
    username: 'user',
    email: 'user@simpleblog.com',
    name: 'Utilisateur'
  }
];

// Mots de passe de démonstration (en production, utilisez un système sécurisé)
const DEMO_PASSWORDS: { [key: string]: string } = {
  'admin': 'admin123',
  'user': 'user123'
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    // Simulation d'une requête API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const foundUser = DEMO_USERS.find(u => u.username === credentials.username);
    const correctPassword = DEMO_PASSWORDS[credentials.username];

    if (!foundUser || credentials.password !== correctPassword) {
      throw new Error('Nom d\'utilisateur ou mot de passe incorrect');
    }

    setUser(foundUser);
    localStorage.setItem('currentUser', JSON.stringify(foundUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};
