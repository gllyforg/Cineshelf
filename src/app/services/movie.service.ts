import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';

const examples: Movie[] = [
  { id: 1, title: 'Интерстеллар', year: 2014, genre: 'Фантастика', director: 'Кристофер Нолан', country: 'США', duration: 169, rating: 9, description: 'История путешествия через космос в поисках нового дома для человечества.', status: 'watched', favorite: true, note: 'Любимый фильм для пересмотра.' },
  { id: 2, title: 'Бедные-несчастные', year: 2023, genre: 'Драма', director: 'Йоргос Лантимос', country: 'Ирландия', duration: 141, rating: 8, description: 'Необычная история взросления и познания мира.', status: 'watchlist', favorite: false, note: '' },
  { id: 3, title: 'Начало', year: 2010, genre: 'Триллер', director: 'Кристофер Нолан', country: 'США', duration: 148, rating: 10, description: 'Команда специалистов проникает в чужие сны.', status: 'watched', favorite: false, note: '' }
];

@Injectable({ providedIn: 'root' })
export class MovieService {
  private key = 'cineshelf_movies';

  getAll(): Movie[] {
    const saved = localStorage.getItem(this.key);
    if (saved) return JSON.parse(saved) as Movie[];
    localStorage.setItem(this.key, JSON.stringify(examples));
    return examples;
  }
  getById(id: number): Movie | undefined { return this.getAll().find(m => m.id === id); }
  add(movie: Omit<Movie, 'id'>): void {
    const movies = this.getAll();
    movies.push({ ...movie, id: Date.now() });
    this.save(movies);
  }
  update(movie: Movie): void { this.save(this.getAll().map(m => m.id === movie.id ? movie : m)); }
  delete(id: number): void { this.save(this.getAll().filter(m => m.id !== id)); }
  setStatus(id: number, status: Movie['status']): void {
    const movie = this.getById(id);
    if (movie) { movie.status = status; this.update(movie); }
  }
  toggleFavorite(id: number): void {
    const movie = this.getById(id);
    if (movie) { movie.favorite = !movie.favorite; this.update(movie); }
  }
  private save(movies: Movie[]): void { localStorage.setItem(this.key, JSON.stringify(movies)); }
}
