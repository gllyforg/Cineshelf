import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
 standalone:true, imports:[FormsModule,RouterLink],
 template: `
  <section class="auth-wrap"><div class="auth-card"><p class="eyebrow">ТВОЯ ЛИЧНАЯ КОЛЛЕКЦИЯ</p><h1>Регистрация</h1><p class="muted">Создай аккаунт CineShelf.</p>
   <form (ngSubmit)="submit()"><label>Имя<input name="name" [(ngModel)]="name" required></label><label>Email<input type="email" name="email" [(ngModel)]="email" required></label><label>Пароль<input type="password" name="password" [(ngModel)]="password" minlength="4" required></label>
   @if(error){<p class="error">{{error}}</p>}<button class="btn primary full">Создать аккаунт</button></form>
   <p class="auth-bottom">Уже есть аккаунт? <a routerLink="/login">Войти</a></p>
  </div></section>
 `
})
export class RegisterComponent {
 name=''; email=''; password=''; error='';
 constructor(private auth:AuthService,private router:Router){}
 submit():void { if(this.auth.register(this.name,this.email,this.password)){
   this.router.navigate([this.auth.isAdmin() ? '/admin' : '/account/library']);
  }else{this.error='Пользователь с таким email уже существует.';} }
}
