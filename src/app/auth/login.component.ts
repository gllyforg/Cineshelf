import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
 standalone:true, imports:[FormsModule,RouterLink],
 template: `
  <section class="auth-wrap"><div class="auth-card">
   <p class="eyebrow">CINESHELF</p>
   <h1>{{ setupMode ? 'Создание администратора' : 'Вход' }}</h1>
   <p class="muted">{{ setupMode ? 'Первоначальная настройка. Создать администратора можно только один раз.' : 'Войди, чтобы открыть свою фильмотеку.' }}</p>
   <form (ngSubmit)="submit()">
    @if (setupMode) { <label>Имя<input type="text" name="name" [(ngModel)]="name" required></label> }
    <label>Email<input type="email" name="email" [(ngModel)]="email" required></label>
    <label>Пароль<input type="password" name="password" [(ngModel)]="password" [minlength]="setupMode ? 8 : 1" required></label>
    @if (setupMode) { <p class="muted">Пароль администратора должен содержать не менее 8 символов.</p> }
    @if (error) { <p class="error">{{ error }}</p> }
    <button class="btn primary full" type="submit">{{ setupMode ? 'Создать администратора' : 'Войти' }}</button>
   </form>
   @if (setupAvailable && !setupMode) { <button class="setup-link" type="button" (click)="startSetup()">Первый вход? Создать администратора</button> }
   @if (setupMode) { <button class="setup-link" type="button" (click)="cancelSetup()">Вернуться ко входу</button> }
   @if (!setupMode) { <p class="auth-bottom">Нет аккаунта? <a routerLink="/register">Зарегистрироваться</a></p> }
  </div></section>
 `
})
export class LoginComponent {
 email=''; password=''; name='Администратор'; error=''; setupMode=false; setupAvailable=false;
 constructor(private auth:AuthService,private router:Router) { void this.checkSetup(); }
 async checkSetup():Promise<void> { this.setupAvailable = await this.auth.isAdminSetupAvailable(); }
 startSetup():void { this.setupMode=true; this.error=''; this.password=''; }
 cancelSetup():void { this.setupMode=false; this.error=''; this.password=''; }
 async submit():Promise<void> {
  const ok = this.setupMode
   ? await this.auth.setupAdmin(this.name,this.email,this.password)
   : await this.auth.login(this.email,this.password);
  if(ok){this.router.navigate([this.auth.isAdmin() ? '/admin' : '/account/library']);}
  else{this.error=this.auth.errorMessage || 'Проверь email и пароль.'; if(this.setupMode) await this.checkSetup();}
 }
}
