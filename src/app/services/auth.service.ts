import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

export interface LoginRequest {
  email: string;
  contraseña: string;
}

export interface LoginResponse {
  message: string;
  usuario: Usuario;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';
  private usuarioActual = new BehaviorSubject<Usuario | null>(null);

  constructor(private http: HttpClient) {
    // Intentar recuperar usuario del localStorage
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      this.usuarioActual.next(JSON.parse(usuarioGuardado));
    }
  }

  // Login: enviar email y contraseña
  login(email: string, contraseña: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, contraseña }).pipe(
      tap(response => {
        // Guardar usuario en localStorage
        localStorage.setItem('usuario', JSON.stringify(response.usuario));
        localStorage.setItem('token', response.usuario.id.toString());
        this.usuarioActual.next(response.usuario);
      })
    );
  }

  // Logout
  logout(): void {
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    this.usuarioActual.next(null);
  }

  // Obtener usuario actual
  getUsuarioActual(): Observable<Usuario | null> {
    return this.usuarioActual.asObservable();
  }

  // Verificar si está autenticado
  isAutenticado(): boolean {
    return this.usuarioActual.value !== null;
  }

  // Obtener usuario actual sin observable
  getUsuario(): Usuario | null {
    return this.usuarioActual.value;
  }
}
