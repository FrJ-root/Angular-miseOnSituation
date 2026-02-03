import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, Role } from '../../core/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule],
  template: `
    <h2>Ex4 — Login (démo)</h2>

    <p>Choisis un rôle :</p>
    <button (click)="login('CLIENT')">Login as CLIENT</button>
    <button (click)="login('ADMIN')" style="margin-left:8px">Login as ADMIN</button>
    <button (click)="logout()" style="margin-left:8px">Logout</button>

    <p style="margin-top:12px">
      <b>Status:</b> {{ auth.isAuthenticated() ? 'CONNECTED' : 'NOT CONNECTED' }}
      | <b>Role:</b> {{ auth.getRole() ?? '-' }}
    </p>

    <!-- TODO: vrai formulaire email/password + appel HTTP -->
  `,
})
export class LoginComponent {

  constructor(public auth: AuthService, private router: Router) { }

  login(role: Role) {
      localStorage.setItem('token', 'secret');
    // TODO: Appeler auth.login(role)
    // TODO: Rediriger vers '/products'

    // Implementation:

      this.auth.login(role);
      this.router.navigateByUrl('/products');


  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}