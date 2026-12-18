import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
  standalone: true, imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">ТВОЯ КОЛЛЕКЦИЯ </p>
        <h1>Все фильмы,<br><span>которые хочется</span><br>сохранить.</h1>
        <p class="hero-text">Личная онлайн-фильмотека. Собирай любимые фильмы, записывай впечатления и планируй следующий просмотр.</p>
        <div class="actions"><a class="btn primary" routerLink="/register">Создать фильмотеку</a><a class="btn secondary" routerLink="/catalog">Открыть каталог</a></div>
      </div>
      <div class="hero-art"><div class="big-poster"><span>CS</span><small>YOUR MOVIE ARCHIVE</small></div><div class="poster-note">Кино — это<br>часть памяти.</div></div>
    </section>
    <section class="section">
      <div class="section-heading"><div><p class="eyebrow">НАЧНИ СЕЙЧАС</p><h2>Твоя история кино</h2></div><a routerLink="/catalog" class="text-link">Весь каталог →</a></div>
      <div class="feature-grid">
        <article class="feature-card"><b>01</b><h3>Собирай</h3><p>Добавляй фильмы, которые уже посмотрел или хочешь посмотреть.</p></article>
        <article class="feature-card"><b>02</b><h3>Оценивай</h3><p>Ставь личные оценки и оставляй заметки после просмотра.</p></article>
        <article class="feature-card"><b>03</b><h3>Храни</h3><p>Все записи остаются в твоей личной коллекции.</p></article>
      </div>
    </section>
  `
})
export class HomeComponent { constructor(public movies: MovieService) {} }
