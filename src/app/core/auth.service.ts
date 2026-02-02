import { Injectable } from '@angular/core';
export type Role = 'ADMIN' | 'CLIENT';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'accessToken';
  private readonly roleKey = 'role';

  login(role: Role): void {
    // TODO: Stocker le token et le role dans le localStorage
  }

  logout(): void {
    // TODO: Supprimer le token et le role
  }

  isAuthenticated(): boolean {
    // TODO: Vérifier la présence du token
    return false;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): Role | null {
    return (localStorage.getItem(this.roleKey) as Role) ?? null;
  }
}
