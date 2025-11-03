import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  user = { email: '', password: '' };
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    // 🔐 Si ya hay sesión iniciada, redirige automáticamente
    const token = localStorage.getItem('token');
    if (token) {
      this.router.navigate(['/register']);
    }
  }

  onSubmit() {
    this.auth.login(this.user).subscribe({
      next: (res) => {
        // ✅ Guardamos el token y navegamos al área protegida
        localStorage.setItem('token', res.token);
        this.router.navigate(['/register']);
      },
      error: () => {
        this.error = 'Credenciales incorrectas';
      }
    });
  }
}
