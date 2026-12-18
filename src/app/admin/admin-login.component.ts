import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="admin-page">
      <div class="admin-login">
        <p class="admin-eyebrow">CINESHELF · ADMINISTRATION</p>
        <h1>Вход в админ-панель</h1>
        <p class="admin-muted">Введите данные администратора.</p>
        <form (ngSubmit)="submit()">
          <label>Email
            <input type="email" name="email" [(ngModel)]="email" required>
          </label>
          <label>Пароль
            <input type="password" name="password" [(ngModel)]="password" required>
          </label>
          @if (error) { <p class="admin-error">{{ error }}</p> }
          <button class="admin-button" type="submit">Войти</button>
        </form>
        <a routerLink="/" class="admin-back">← Вернуться на сайт</a>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}.admin-page{min-height:70vh;display:grid;place-items:center;padding:32px 18px;color:#f8edf0}
    .admin-login{width:min(100%,440px);padding:34px;background:#21151b;border:1px solid #55303d;border-radius:18px;box-shadow:0 18px 55px #0005}
    .admin-eyebrow{color:#d58b9f;letter-spacing:2px;font-size:11px;font-weight:700}
    h1{font-size:28px;margin:12px 0}.admin-muted,.admin-back{color:#bdaab1}
    label{display:grid;gap:8px;margin:18px 0;color:#e8dce1}
    input{box-sizing:border-box;width:100%;padding:13px;border:1px solid #65404d;border-radius:9px;background:#160f13;color:#fff;font:inherit}
    .admin-button{width:100%;padding:13px;border:0;border-radius:9px;background:#8e2947;color:#fff;font-weight:700;cursor:pointer}
    .admin-button:hover{background:#a93657}.admin-error{color:#ff9daf}.admin-back{display:inline-block;margin-top:22px;text-decoration:none}
  `]
})
export class AdminLoginComponent {
  email = '';
  password = '';
  error = '';

  private readonly adminEmail = 'admin@cineshelf.local';
  private readonly adminPassword = 'admin123';

  constructor(private router: Router) {}

  submit(): void {
    if (this.email.trim().toLowerCase() !== this.adminEmail || this.password !== this.adminPassword) {
      this.error = 'Неверный email или пароль администратора.';
      return;
    }

    localStorage.setItem('cineshelf_session', JSON.stringify({
      name: 'Администратор',
      email: this.adminEmail
    }));
    this.router.navigate(['/admin']);
  }
}