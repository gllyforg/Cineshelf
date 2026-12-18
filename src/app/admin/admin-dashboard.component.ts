import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService, AdminUser, AdminMovie } from './admin.service';

@Component({
  standalone: true,
  template: `
    <section class="admin-shell">
      <header class="admin-header">
        <div>
          <p class="admin-eyebrow">CINESHELF · CONTROL CENTER</p>
          <h1>Панель администратора</h1>
          <p class="admin-muted">Управление пользователями и каталогом фильмов</p>
        </div>
        <button class="admin-outline" (click)="logout()">Выйти</button>
      </header>

      <div class="admin-stats">
        <article><span>Пользователи</span><strong>{{ users.length }}</strong></article>
        <article><span>Фильмы в хранилище</span><strong>{{ movies.length }}</strong></article>
        <article><span>Избранное</span><strong>{{ favoritesCount }}</strong></article>
      </div>

      <section class="admin-section">
        <div class="admin-section-head">
          <div><h2>Пользователи</h2><p>Учётные записи, зарегистрированные в CineShelf</p></div>
          <span class="admin-count">{{ users.length }}</span>
        </div>
        @if (users.length) {
          <div class="admin-table-wrap">
            <table>
              <thead><tr><th>Имя</th><th>Email</th><th>Действие</th></tr></thead>
              <tbody>
                @for (user of users; track user.email) {
                  <tr>
                    <td>{{ user.name }}</td>
                    <td>{{ user.email }}</td>
                    <td><button class="admin-danger" (click)="removeUser(user)">Удалить</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else { <p class="admin-empty">Пока нет зарегистрированных пользователей.</p> }
      </section>

      <section class="admin-section">
        <div class="admin-section-head">
          <div><h2>Фильмы</h2><p>Записи, сохранённые в локальном хранилище</p></div>
          <span class="admin-count">{{ movies.length }}</span>
        </div>
        @if (movies.length) {
          <div class="admin-table-wrap">
            <table>
              <thead><tr><th>Название</th><th>Год</th><th>Жанр</th><th>Статус</th><th>Действие</th></tr></thead>
              <tbody>
                @for (movie of movies; track movie.id) {
                  <tr>
                    <td>{{ movie.title }}</td>
                    <td>{{ movie.year }}</td>
                    <td>{{ movie.genre }}</td>
                    <td><span class="admin-pill">{{ movie.status === 'watched' ? 'Просмотрен' : 'В планах' }}</span></td>
                    <td><button class="admin-danger" (click)="removeMovie(movie)">Удалить</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else { <p class="admin-empty">В хранилище пока нет фильмов.</p> }
      </section>
      <p class="admin-footnote">Список аккаунтов загружается с общего сервера CineShelf.</p>
    </section>
  `,
  styles: [`
    :host{display:block;color:#f7edf0}.admin-shell{max-width:1180px;margin:0 auto;padding:38px 22px 64px}
    .admin-header,.admin-section-head{display:flex;justify-content:space-between;align-items:center;gap:20px}
    .admin-eyebrow{color:#d58b9f;font-size:11px;font-weight:800;letter-spacing:2px;margin:0 0 9px}
    h1{font-size:clamp(28px,4vw,40px);margin:0 0 8px}h2{font-size:21px;margin:0 0 5px}
    .admin-muted,.admin-section-head p,.admin-footnote{color:#bba8af;margin:0}
    .admin-outline,.admin-danger{border:1px solid #754353;background:transparent;color:#f4dce4;padding:10px 15px;border-radius:8px;cursor:pointer}
    .admin-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:28px 0}
    .admin-stats article{padding:21px;background:#251820;border:1px solid #4e303c;border-radius:13px;display:grid;gap:10px}
    .admin-stats span{color:#c6aeb8}.admin-stats strong{font-size:30px;color:#fff}
    .admin-section{background:#21171c;border:1px solid #4b303a;border-radius:14px;padding:22px;margin:18px 0}
    .admin-section-head{margin-bottom:18px}.admin-count{background:#4a2634;color:#f5cbd7;padding:6px 11px;border-radius:20px}
    .admin-table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:560px}
    th,td{text-align:left;padding:13px 12px;border-bottom:1px solid #49313a}th{font-size:12px;color:#c69dab;text-transform:uppercase;letter-spacing:.6px}
    td{color:#f1e4e9}.admin-danger{color:#ffb1c2;border-color:#804052;padding:7px 11px}.admin-danger:hover{background:#542535}
    .admin-pill{font-size:12px;color:#edc4d1;background:#482635;padding:5px 9px;border-radius:20px}
    .admin-empty{padding:12px 0;color:#bba8af}.admin-footnote{font-size:12px;margin-top:20px}
    @media(max-width:650px){.admin-stats{grid-template-columns:1fr}.admin-header{align-items:flex-start;flex-direction:column}.admin-section{padding:16px}}
  `]
})
export class AdminDashboardComponent {
  users: AdminUser[] = [];
  movies: AdminMovie[] = [];

  constructor(private data: AdminService, private router: Router) {
    this.refresh();
  }

  get favoritesCount(): number {
    return this.movies.filter(movie => movie.favorite).length;
  }

  async refresh(): Promise<void> {
    this.movies = this.data.getMovies();
    try { this.users = await this.data.getUsers(); }
    catch { this.users = []; alert('Не удалось загрузить пользователей. Проверьте, что сервер запущен.'); }
  }

  async removeUser(user: AdminUser): Promise<void> {
    if (!confirm(`Удалить пользователя ${user.email}?`)) return;
    await this.data.deleteUser(user.email);
    await this.refresh();
  }

  removeMovie(movie: AdminMovie): void {
    if (!confirm(`Удалить фильм «${movie.title}»?`)) return;
    this.data.deleteMovie(movie.id);
    this.refresh();
  }

  logout(): void {
    localStorage.removeItem('cineshelf_session');
    localStorage.removeItem('cineshelf_token');
    this.router.navigate(['/']);
  }
}