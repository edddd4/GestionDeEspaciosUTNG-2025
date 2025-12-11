import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  providers: [AuthService]
})
export class Login {
  loginForm: FormGroup;
  cargando = false;
  mensaje = '';
  mensajeExito = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      contraseña: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.mensaje = 'Por favor, completa todos los campos correctamente';
      this.mensajeExito = false;
      return;
    }

    this.cargando = true;
    const { email, contraseña } = this.loginForm.value;

    this.authService.login(email, contraseña).subscribe({
      next: (response) => {
        this.mensaje = `¡Bienvenido, ${response.usuario.nombre}!`;
        this.mensajeExito = true;
        this.cargando = false;

        // Redirigir a principal después de 1.5 segundos
        setTimeout(() => {
          this.router.navigate(['/principal']);
        }, 1500);
      },
      error: (error) => {
        this.cargando = false;
        if (error.status === 401) {
          this.mensaje = 'Email o contraseña incorrectos';
        } else if (error.status === 400) {
          this.mensaje = 'Por favor, ingresa email y contraseña';
        } else {
          this.mensaje = 'Error al iniciar sesión. Intenta nuevamente.';
        }
        this.mensajeExito = false;
      }
    });
  }
}

