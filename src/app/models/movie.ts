export interface Movie {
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
