export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
