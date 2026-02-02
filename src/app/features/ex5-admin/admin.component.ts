import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-admin',
  template: `
    <h2>Ex5 — Admin Page ✅</h2>
    <p>Si tu vois cette page, tu es connecté et tu as le rôle ADMIN.</p>

    <!-- TODO: tableau Users (mock) + action delete (mock) -->
  `,
})
export class AdminComponent {}
