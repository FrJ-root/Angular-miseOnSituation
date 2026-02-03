import { Injectable } from '@angular/core';
export type Role = 'ADMIN' | 'CLIENT';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'accessToken';
  private readonly roleKey = 'role';

  login(role: Role): void {
    localStorage.setItem(this.tokenKey, 'secretToken');
    localStorage.setItem(this.roleKey, role);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): Role | null {
    return (localStorage.getItem(this.roleKey) as Role) ?? null;
  }
}
