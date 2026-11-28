import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  credentials = { email: '', password: '' };

  constructor(private authService: Auth, private router: Router) {}

  onLogin() {
    if (!this.credentials.email.includes('@') || !this.credentials.password) {
      alert('Escribe un correo válido y la contraseña');
      return;
    }
    this.authService.login(this.credentials).subscribe({
      next: () => {
        alert('¡Login Exitoso!');
        this.router.navigate(['/dashboard']);
      },
      error: () => alert('Error: Credenciales inválidas')
    });
  }
}
