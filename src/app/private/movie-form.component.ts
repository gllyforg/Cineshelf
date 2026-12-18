import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Movie } from '../models/movie';
import { MovieService } from '../services/movie.service';

@Component({
 standalone:true, imports:[FormsModule],
 template: `
  <section class="form-page"><p class="eyebrow">МОЯ ФИЛЬМОТЕКА</p><h1>{{ editing ? 'Изменить фильм' : 'Добавить фильм' }}</h1><p class="muted">Заполни основные данные о фильме.</p>
   <form class="movie-form" (ngSubmit)="save()">
    <label>Название фильма<input name="title" [(ngModel)]="movie.title" required></label>
    <div class="form-grid"><label>Год выпуска<input type="number" name="year" [(ngModel)]="movie.year" min="1888" required></label><label>Жанр<input name="genre" [(ngModel)]="movie.genre" required></label></div>
    <div class="form-grid"><label>Режиссёр<input name="director" [(ngModel)]="movie.director"></label><label>Страна<input name="country" [(ngModel)]="movie.country"></label></div>
    <div class="form-grid"><label>Длительность (мин.)<input type="number" name="duration" [(ngModel)]="movie.duration" min="1"></label><label>Моя оценка (1–10)<input type="number" name="rating" [(ngModel)]="movie.rating" min="1" max="10"></label></div>
    <label>Описание<textarea name="description" rows="3" [(ngModel)]="movie.description"></textarea></label>
    <label>Статус<select name="status" [(ngModel)]="movie.status"><option value="watched">Просмотрен</option><option value="watchlist">Хочу посмотреть</option></select></label>
    <label>Моя заметка<textarea name="note" rows="2" [(ngModel)]="movie.note"></textarea></label>
    <div class="form-actions"><button class="btn primary">Сохранить</button><button type="button" class="btn secondary" (click)="cancel()">Отмена</button></div>
   </form>
  </section>
 `
})
export class MovieFormComponent {
 editing=false;
 movie:Movie={id:0,title:'',year:new Date().getFullYear(),genre:'',director:'',country:'',duration:90,rating:0,description:'',status:'watchlist',favorite:false,note:''};
 constructor(private route:ActivatedRoute,private service:MovieService,private router:Router){
  const id=Number(this.route.snapshot.paramMap.get('id'));
  if(id){const found=this.service.getById(id);if(found){this.movie={...found};this.editing=true;}}
 }
 save():void {
  const {id,...data}=this.movie;
  if(this.editing)this.service.update(this.movie);else this.service.add(data);
  this.router.navigate(['/account/library']);
 }
 cancel():void{this.router.navigate(['/account/library']);}
}
