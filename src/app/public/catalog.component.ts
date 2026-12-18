import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
 standalone:true, imports:[RouterLink],
 template: `
  <section class="page-head"><p class="eyebrow">ОТКРЫТАЯ ЧАСТЬ</p><h1>Каталог фильмов</h1><p>Небольшая подборка фильмов. Открой карточку, чтобы посмотреть подробности.</p></section>
  <section class="movie-grid">
   @for (movie of movies.getAll(); track movie.id) {
    <article class="movie-card">
      <div class="poster" [class.alt]="movie.id % 2 === 0"><span>{{ movie.title.slice(0,1) }}</span><small>{{ movie.year }}</small></div>
      <div class="movie-info"><p class="movie-genre">{{ movie.genre }} · {{ movie.duration }} мин.</p><h3>{{ movie.title }}</h3><p>{{ movie.director }}</p><div class="card-bottom"><span>★ {{ movie.rating }}/10</span><a [routerLink]="['/movie', movie.id]">Подробнее →</a></div></div>
    </article>
   }
  </section>
 `
})
export class CatalogComponent { constructor(public movies: MovieService) {} }
