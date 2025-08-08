'use client'

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { List, PlusCircle, Mail, LogOut, User } from 'lucide-react';

interface NavbarProps {
  currentView: 'list' | 'form' | 'contact';
  onViewChange: (view: 'list' | 'form' | 'contact') => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
            <Button
              variant={currentView === 'list' ? 'default' : 'outline'}
              onClick={() => onViewChange('list')}
            >
              <List className="w-4 h-4 mr-2" />
              Articles
            </Button>
            
            {isAuthenticated && (
              <Button
                variant={currentView === 'form' ? 'default' : 'outline'}
                onClick={() => onViewChange('form')}
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                Nouvel article
              </Button>
            )}
            
            <Button
              variant={currentView === 'contact' ? 'default' : 'outline'}
              onClick={() => onViewChange('contact')}
            >
              <Mail className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Se déconnecter</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="text-sm text-gray-600">
                Non connecté
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
