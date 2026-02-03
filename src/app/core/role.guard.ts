import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService, Role } from './auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const allowed: Role[] = (route.data['roles'] ?? []) as Role[];

  // TODO: Récupérer le role user via auth.getRole()
  // TODO: Vérifier s'il est dans 'allowed'
  // Sinon return false (et rediriger eventuellement)

    const role = auth.getRole();

    if (!role || !allowed.includes(role)) {
      router.navigateByUrl('/products');
      return false;
    }


  return true;
};