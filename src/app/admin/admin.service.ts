import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';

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
  constructor(private auth: AuthService) {}
  private readonly usersKey = 'cineshelf_users';
  private readonly moviesKey = 'cineshelf_movies';
  private readonly adminEmail = 'admin@cineshelf.local';

  async getUsers(): Promise<AdminUser[]> {
    const response = await fetch('/api/admin/users', { headers: { Authorization: `Bearer ${this.auth.token}` } });
    if (!response.ok) throw new Error('Не удалось загрузить пользователей');
    return response.json();
  }

  getMovies(): AdminMovie[] {
    return this.read<AdminMovie[]>(this.moviesKey, []);
  }

  async deleteUser(email: string): Promise<void> {
    await fetch('/api/admin/users/' + encodeURIComponent(email), { method: 'DELETE', headers: { Authorization: `Bearer ${this.auth.token}` } });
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