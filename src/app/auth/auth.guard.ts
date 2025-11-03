import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

export const canActivateAuth = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    // Si hay token, permite el acceso
    return true;
  } else {
    // Si no hay token, redirige al login
    router.navigate(['/login']);
    return false;
  }
};
