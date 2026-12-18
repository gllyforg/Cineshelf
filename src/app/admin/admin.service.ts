import { Injectable } from '@angular/core';

export interface AdminUser {
  name: string;
  email: string;
  password?: string;
}

export interface AdminMovie {
  id: number;
  title: string;
  year: number;
  genre: string;
  director: string;
  country: string;
  duration: number;
  rating: number;
  description: string;
  status: 'watched' | 'watchlist';
  favorite: boolean;
  note: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly usersKey = 'cineshelf_users';
  private readonly moviesKey = 'cineshelf_movies';
  private readonly adminEmail = 'admin@cineshelf.local';

  getUsers(): AdminUser[] {
    return this.read<AdminUser[]>(this.usersKey, []);
  }

  getMovies(): AdminMovie[] {
    return this.read<AdminMovie[]>(this.moviesKey, []);
  }

  deleteUser(email: string): void {
    if (email.toLowerCase() === this.adminEmail) return;
    const users = this.getUsers().filter(user => user.email.toLowerCase() !== email.toLowerCase());
    localStorage.setItem(this.usersKey, JSON.stringify(users));

    const session = this.read<any>( 'cineshelf_session', null);
    if (session?.email?.toLowerCase() === email.toLowerCase()) {
      localStorage.removeItem('cineshelf_session');
    }
  }

  deleteMovie(id: number): void {
    const movies = this.getMovies().filter(movie => movie.id !== id);
    localStorage.setItem(this.moviesKey, JSON.stringify(movies));
  }

  private read<T>(key: string, fallback: T): T {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) as T : fallback;
    } catch {
      return fallback;
    }
  }
}