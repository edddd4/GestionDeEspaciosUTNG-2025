import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  nombre: string = '';
  idAdmin: string = '';
  correo: string = '';
  contrasena: string = '';

  constructor(private router: Router) {}

  registrarme() {
    if (!this.nombre || !this.idAdmin || !this.correo || !this.contrasena) return;
    // lógica de registro (temporal: console)
    console.log('Registrar admin', { nombre: this.nombre, idAdmin: this.idAdmin, correo: this.correo });
    // después de registrar, redirigir a login
    this.router.navigate(['/login']);
  }

  cancelar() {
    this.limpiar();
  }

  irLogin() {
    this.router.navigate(['/login']);
  }

  limpiar() {
    this.nombre = '';
    this.idAdmin = '';
    this.correo = '';
    this.contrasena = '';
  }
}
