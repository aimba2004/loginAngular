import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = { email: '', password: '', repeat: '' };
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.user.password !== this.user.repeat) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    this.auth.register(this.user).subscribe({
      next: () => {
        alert('Registro exitoso. Ahora puedes iniciar sesión.');
        this.router.navigate(['/login']);
      },
      error: () => this.error = 'Error al registrar el usuario'
    });
  }
}
