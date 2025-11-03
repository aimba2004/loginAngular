import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { canActivateAuth } from './auth/auth.guard';
import { inject } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { Router } from '@angular/router';

const redirectIfLoggedIn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) {
    router.navigate(['/dashboard']);
    return false;
  }
  return true;
};

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Si ya está logueado y va al login/register, redirigir al dashboard
  { path: 'login', component: LoginComponent, canActivate: [redirectIfLoggedIn] },
  { path: 'register', component: RegisterComponent, canActivate: [redirectIfLoggedIn] },

  // Protegemos solo el dashboard
  { path: 'dashboard', component: DashboardComponent, canActivate: [canActivateAuth] },

  // Cualquier otra ruta redirige al login
  { path: '**', redirectTo: 'login' }
];
