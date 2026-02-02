import { Routes } from '@angular/router';

import { ProfileEditorComponent } from './features/ex1-profile/profile-editor.component';
import { RegisterComponent } from './features/ex2-register/register.component';
import { ProductsListComponent } from './features/ex3-products/products-list.component';
import { ProductDetailComponent } from './features/ex3-products/product-detail.component';
import { LoginComponent } from './features/ex4-login/login.component';
import { AdminComponent } from './features/ex5-admin/admin.component';

import { authGuard } from './core/auth.guard';
import { roleGuard } from './core/role.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'ex1' },

  { path: 'ex1', component: ProfileEditorComponent },
  { path: 'ex2', component: RegisterComponent },

  { path: 'products', component: ProductsListComponent, canActivate: [authGuard] },
  { path: 'products/:id', component: ProductDetailComponent, canActivate: [authGuard] },

  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard, roleGuard], data: { roles: ['ADMIN'] } },

  { path: '**', redirectTo: 'ex1' },
];
