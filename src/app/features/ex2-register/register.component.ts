import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgIf } from '@angular/common';

function passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;

  return password===confirm ?null :{ passwordMismatch: true};
}

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <h2>Ex2 — Reactive Forms</h2>

    <form [formGroup]="form" (ngSubmit)="submit()" style="max-width:560px;border:1px solid #ddd;padding:12px;border-radius:8px">
      <label>Full name</label>
      <input formControlName="fullName" style="display:block;width:100%;margin:6px 0"/>
      <small *ngIf="showError('fullName','required')">Required</small>
      <small *ngIf="showError('fullName','minlength')">Min 3</small>

      <br>

      <label>Email</label>
      <input formControlName="email" style="display:block;width:100%;margin:6px 0"/>
      <small *ngIf="showError('email','required')">Required</small>
      <small *ngIf="showError('email','email')">Invalid</small>

      <br>

      <div formGroupName="passwordGroup">
        <label>Password</label>
        <input type="password" formControlName="password" style="display:block;width:100%;margin:6px 0"/>
        <small *ngIf="showNestedError('passwordGroup','password','required')">Required</small>
        <small *ngIf="showNestedError('passwordGroup','password','minlength')">Min 8</small>

        <br>

        <label>Confirm</label>
        <input type="password" formControlName="confirmPassword" style="display:block;width:100%;margin:6px 0"/>
        <small *ngIf="showNestedError('passwordGroup','confirmPassword','required')">Required</small>

        <small *ngIf="passwordGroupTouched && form.get('passwordGroup')?.errors?.['passwordMismatch']">
          Mismatch
        </small>
      </div>

      <br>

      <label>Role</label>
      <select formControlName="role" style="display:block;width:100%;margin:6px 0">
        <option value="CLIENT">CLIENT</option>
        <option value="ADMIN">ADMIN</option>
      </select>

      <label style="display:flex;gap:8px;align-items:center;margin-top:10px">
        <input type="checkbox" formControlName="terms" />
        Accept terms
      </label>
      <small *ngIf="showError('terms','requiredTrue')">Must accept</small>

      <br><br>
      <button type="submit" [disabled]="form.invalid">Submit</button>
    </form>

    <!-- TODO: afficher preview JSON -->

  `,
})
export class RegisterComponent {
  constructor(private fb: FormBuilder) { }

  // TODO: Ajouter les validateurs
  // - fullName: required, minLength(3)
  // - email: required, email
  // - password: required, minLength(8)
  // - confirmPassword: required
  // - passwordGroup: custom validator (match)
  // - role: required
  // - terms: requiredTrue


form = this.fb.group({
  fullName: ['', [Validators.required, Validators.minLength(10)]],
  email: ['', [Validators.required, Validators.email]],
  passwordGroup: this.fb.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatchValidator }
    // TODO: Ajouter { validators: ... }
  ),
  role: ['CLIENT', Validators.required],
  terms: [false, Validators.requiredTrue],
});


   get passwordGroupTouched() {
      const g = this.form.get('passwordGroup');
      return !!g && (g.touched || g.dirty);
    }

    showError(control: string, err: string): boolean {
      const c = this.form.get(control);
      return !!c && (c.touched || c.dirty) && !!c.errors?.[err];
    }

    showNestedError(group: string, control: string, err: string): boolean {
      const c = this.form.get(`${group}.${control}`);
      return !!c && (c.touched || c.dirty) && !!c.errors?.[err];
    }

    submit() {
      if (this.form.invalid) {
        this.form.markAllAsTouched();
        return;
      }
    }

}