import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <h1>Angular Exercises</h1>
      <a routerLink="/ex1" routerLinkActive="active">Ex1 — Profile</a>
      <a routerLink="/ex2" routerLinkActive="active">Ex2 — Register</a>
      <a routerLink="/products" routerLinkActive="active">Ex3 — Products</a>
      <a routerLink="/login" routerLinkActive="active">Ex4 — Login</a>
      <a routerLink="/admin" routerLinkActive="active">Ex5 — Admin</a>
    </nav>

    <div class="content-wrapper">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [],
})
export class AppComponent { }
