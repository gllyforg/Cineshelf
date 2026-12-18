import { Injectable } from '@angular/core';

const API = '/api';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private sessionKey = 'cineshelf_session';
  private tokenKey = 'cineshelf_token';
  errorMessage = '';

  async register(name: string, email: string, password: string): Promise<boolean> {
    this.errorMessage = '';
    try {
      const response = await fetch(`${API}/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (!response.ok) { this.errorMessage = data.error || 'Ошибка регистрации.'; return false; }
      this.saveSession(data.user, data.token);
      return true;
    } catch { this.errorMessage = 'Не удалось связаться с сервером регистрации.'; return false; }
  }

  async login(email: string, password: string): Promise<boolean> {
    this.errorMessage = '';
    try {
      const response = await fetch(`${API}/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) { this.errorMessage = data.error || 'Ошибка входа.'; return false; }
      this.saveSession(data.user, data.token);
      return true;
    } catch { this.errorMessage = 'Не удалось связаться с сервером.'; return false; }
  }

  async isAdminSetupAvailable(): Promise<boolean> {
    try {
      const response = await fetch(`${API}/admin/setup-status`, { cache: 'no-store' });
      const data = await response.json();
      return response.ok && data.available === true;
    } catch { return false; }
  }

  async setupAdmin(name: string, email: string, password: string): Promise<boolean> {
    this.errorMessage = '';
    try {
      const response = await fetch(`${API}/admin/setup`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (!response.ok) { this.errorMessage = data.error || 'Не удалось создать администратора.'; return false; }
      this.saveSession(data.user, data.token);
      return true;
    } catch { this.errorMessage = 'Не удалось связаться с сервером.'; return false; }
  }

  async adminLogin(email: string, password: string): Promise<boolean> {
    this.errorMessage = '';
    try {
      const response = await fetch(`${API}/admin/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) { this.errorMessage = data.error || 'Ошибка входа администратора.'; return false; }
      this.saveSession(data.user, data.token);
      return true;
    } catch { this.errorMessage = 'Не удалось связаться с сервером.'; return false; }
  }

  isAdmin(): boolean { return this.readSession()?.role === 'admin'; }
  logout(): void { localStorage.removeItem(this.sessionKey); localStorage.removeItem(this.tokenKey); }
  isLoggedIn(): boolean { return !!this.readSession() && !!localStorage.getItem(this.tokenKey); }
  get token(): string { return localStorage.getItem(this.tokenKey) || ''; }
  get user(): { name: string; email: string; role: 'user' | 'admin' } | null { return this.readSession(); }

  private readSession(): any {
    try { return JSON.parse(localStorage.getItem(this.sessionKey) || 'null'); } catch { return null; }
  }
  private saveSession(user: any, token: string): void {
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
    localStorage.setItem(this.tokenKey, token);
  }
}
