import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <a class="logo" routerLink="/">Cine<span>Shelf</span></a>
      <nav>
        <a routerLink="/catalog" routerLinkActive="active">Каталог</a>
        @if (auth.isLoggedIn()) {
          <a routerLink="/account/library" routerLinkActive="active">Моя фильмотека</a>
          <a routerLink="/account/profile" routerLinkActive="active">Профиль</a>
          <button class="nav-button" (click)="logout()">Выйти</button>
        } @else {
          <a routerLink="/login">Войти</a>
          <a class="nav-register" routerLink="/register">Регистрация</a>
        }
      </nav>
    </header>
    <main><router-outlet /></main>
    <footer>CineShelf · Моя коллекция фильмов</footer>
  `
})
export class AppComponent {
  constructor(public auth: AuthService, private router: Router) {}
  logout(): void { this.auth.logout(); this.router.navigate(['/']); }
}
