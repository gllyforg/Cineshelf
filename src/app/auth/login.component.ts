import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
 standalone:true, imports:[FormsModule,RouterLink],
 template: `
  <section class="auth-wrap"><div class="auth-card"><p class="eyebrow">С РАДОСТЬЮ СНОВА ВСТРЕТИМСЯ</p><h1>Вход</h1><p class="muted">Войди, чтобы открыть свою фильмотеку.</p>
   <form (ngSubmit)="submit()"><label>Email<input type="email" name="email" [(ngModel)]="email" required></label><label>Пароль<input type="password" name="password" [(ngModel)]="password" required></label>
   @if (error) { <p class="error">{{ error }}</p> }<button class="btn primary full">Войти</button></form>
   <p class="auth-bottom">Нет аккаунта? <a routerLink="/register">Зарегистрироваться</a></p>
  </div></section>
 `
})
export class LoginComponent {
 email=''; password=''; error='';
 constructor(private auth:AuthService,private router:Router){}
 async submit():Promise<void> { if(await this.auth.login(this.email,this.password)){this.router.navigate([this.auth.isAdmin() ? '/admin' : '/account/library']);}else{this.error=this.auth.errorMessage || 'Проверь email и пароль.';} }
}
