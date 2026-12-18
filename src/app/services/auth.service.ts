import { Injectable } from '@angular/core';

interface User { name: string; email: string; password: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usersKey = 'cineshelf_users';
  private sessionKey = 'cineshelf_session';

  register(name: string, email: string, password: string): boolean {
    const users: User[] = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return false;
    users.push({ name, email, password });
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    localStorage.setItem(this.sessionKey, JSON.stringify({ name, email }));
    return true;
  }

  login(email: string, password: string): boolean {
    const users: User[] = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return false;
    localStorage.setItem(this.sessionKey, JSON.stringify({ name: user.name, email: user.email }));
    return true;
  }

  logout(): void { localStorage.removeItem(this.sessionKey); }
  isLoggedIn(): boolean { return !!localStorage.getItem(this.sessionKey); }
  get user(): { name: string; email: string } | null {
    return JSON.parse(localStorage.getItem(this.sessionKey) || 'null');
  }
}
