import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
 standalone:true, imports:[RouterLink],
 template: `
  <section class="page-head account-head"><div><p class="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p><h1>Моя фильмотека</h1><p>Здесь собраны фильмы, которые ты добавил.</p></div><a class="btn primary" routerLink="/account/add">＋ Добавить фильм</a></section>
  <div class="stats"><div><b>{{ movies.getAll().length }}</b><span>Всего фильмов</span></div><div><b>{{ watched }}</b><span>Просмотрено</span></div><div><b>{{ watchlist }}</b><span>В планах</span></div></div>
  <section class="library-list">
   @for(movie of movies.getAll();track movie.id){
    <article class="library-row"><div class="mini-poster">{{movie.title.slice(0,1)}}</div><div class="library-title"><h3>{{movie.title}} <small>({{movie.year}})</small></h3><p>{{movie.genre}} · {{movie.director}}</p><span class="status">{{movie.status==='watched'?'Просмотрен':'Хочу посмотреть'}}</span></div><div class="row-actions"><a [routerLink]="['/account/edit',movie.id]">Изменить</a><button (click)="favorite(movie.id)">{{movie.favorite?'♥':'♡'}}</button><button class="delete" (click)="remove(movie.id)">Удалить</button></div></article>
   } @empty {<p class="empty">Пока здесь нет фильмов. Добавь первый фильм в свою коллекцию.</p>}
  </section>
 `
})
export class LibraryComponent {
 constructor(public movies:MovieService){}
 get watched():number{return this.movies.getAll().filter(m=>m.status==='watched').length;}
 get watchlist():number{return this.movies.getAll().filter(m=>m.status==='watchlist').length;}
 favorite(id:number):void{this.movies.toggleFavorite(id);}
 remove(id:number):void{if(confirm('Удалить фильм из фильмотеки?'))this.movies.delete(id);}
}
