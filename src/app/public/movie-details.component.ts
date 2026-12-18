import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
 standalone:true, imports:[RouterLink],
 template: `
  @if (movie) {
   <a routerLink="/catalog" class="back-link">← Назад в каталог</a>
   <section class="detail-layout">
    <div class="poster detail-poster"><span>{{ movie.title.slice(0,1) }}</span><small>{{ movie.year }}</small></div>
    <div><p class="eyebrow">{{ movie.genre }} · {{ movie.country }}</p><h1>{{ movie.title }}</h1><p class="detail-description">{{ movie.description }}</p>
    <div class="detail-facts"><span>Режиссёр <b>{{ movie.director }}</b></span><span>Длительность <b>{{ movie.duration }} мин.</b></span><span>Оценка <b>★ {{ movie.rating }}/10</b></span></div>
    <a class="btn primary" routerLink="/register">Добавить в свою коллекцию</a></div>
   </section>
  } @else { <p>Фильм не найден.</p> }
 `
})
export class MovieDetailsComponent {
 private route=inject(ActivatedRoute); private service=inject(MovieService);
 movie=this.service.getById(Number(this.route.snapshot.paramMap.get('id')));
}
