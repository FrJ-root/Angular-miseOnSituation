import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-profile-editor',
  imports: [FormsModule, NgIf],
  template: `
    <h2>Ex1 — Data Binding</h2>

    <div style="border:1px solid #ddd;padding:12px;border-radius:8px;max-width:560px">
      <!-- TODO: Afficher le nom et l'email avec l'interpolation {{ }} -->
      <p><b>Nom:</b> ...</p>
      <p><b>Email:</b> ...</p>

      <!-- TODO: Utiliser *ngIf pour afficher soit Actif soit Inactif -->
      <p style="color:green;font-weight:bold">✅ Actif</p>
      <p style="color:#999">⛔ Inactif</p>

      <label>Nom</label>
      <!-- TODO: Ajouter [(ngModel)] -->
      <input style="display:block;width:100%;margin:6px 0 12px" />

      <label>Email</label>
      <!-- TODO: Ajouter [(ngModel)] -->
      <input style="display:block;width:100%;margin:6px 0 12px" />

      <!-- TODO: Lier le click à toggleActive() -->
      <button>Toggle</button>
      
      <!-- TODO: Lier le click à save() et disabled si nom vide -->
      <button style="margin-left:8px">Save</button>
    </div>

    <!-- TODO: ajouter compteur clicks + reset -->
  `,
})
export class ProfileEditorComponent {
  user = { name: 'User', email: 'user@mail.com', active: true };

  toggleActive() {
    // TODO: inverser le booléen active
  }

  save() {
    // TODO: Afficher le contenu de this.user (alert ou console)
  }
}
