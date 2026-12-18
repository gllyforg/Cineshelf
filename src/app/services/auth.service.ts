import { Injectable } from '@angular/core';

interface User {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usersKey = 'cineshelf_users';
  private sessionKey = 'cineshelf_session';
  // Учебный вариант: этот email получает права администратора.
  private readonly adminEmail = 'admin@cineshelf.local';

  register(name: string, email: string, password: string): boolean {
    const users: User[] = this.readUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some(u => u.email.toLowerCase() === normalizedEmail)) return false;

    const role: 'user' | 'admin' = normalizedEmail === this.adminEmail ? 'admin' : 'user';
    const user: User = { name: name.trim(), email: normalizedEmail, password, role };
    users.push(user);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    this.saveSession(user);
    return true;
  }

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const users = this.readUsers();
    const user = users.find(u =>
      u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!user) return false;

    // Поддержка ранее созданной учётной записи администратора без поля role.
    const role: 'user' | 'admin' =
      normalizedEmail === this.adminEmail ? 'admin' : (user.role || 'user');
    this.saveSession({ ...user, role });
    return true;
  }

  isAdmin(): boolean {
    const session = this.readSession();
    return session?.role === 'admin' || session?.email?.toLowerCase() === this.adminEmail;
  }

  logout(): void { localStorage.removeItem(this.sessionKey); }
  isLoggedIn(): boolean { return !!this.readSession(); }

  get user(): { name: string; email: string; role?: 'user' | 'admin' } | null {
    return this.readSession();
  }

  private readUsers(): User[] {
    try { return JSON.parse(localStorage.getItem(this.usersKey) || '[]'); }
    catch { return []; }
  }

  private readSession(): any {
    try { return JSON.parse(localStorage.getItem(this.sessionKey) || 'null'); }
    catch { return null; }
  }

  private saveSession(user: User): void {
    localStorage.setItem(this.sessionKey, JSON.stringify({
      name: user.name,
      email: user.email,
      role: user.role || (user.email.toLowerCase() === this.adminEmail ? 'admin' : 'user')
    }));
  }
}
