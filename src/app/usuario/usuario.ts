import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usuario',
  imports: [FormsModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css'
})
export class Usuario {
  tipoUsuario: string = '';
  controlId: string = '';
  nombre: string = '';
  apellidoP: string = '';
  apellidoM: string = '';
  correo: string = '';
  grupo: string = '';
  area: string = '';

  usuarios: Array<any> = [];

  constructor(private router: Router) {}

  anadir() {
    if (!this.controlId || !this.nombre) return;
    this.usuarios.push({ id: this.controlId, tipo: this.tipoUsuario, nombre: this.nombre, apellidoP: this.apellidoP, apellidoM: this.apellidoM, correo: this.correo, grupo: this.grupo, area: this.area });
    this.limpiar();
  }

  limpiar() {
    this.tipoUsuario = '';
    this.controlId = '';
    this.nombre = '';
    this.apellidoP = '';
    this.apellidoM = '';
    this.correo = '';
    this.grupo = '';
    this.area = '';
  }

  salir() {
    this.router.navigate(['/principal']);
  }
}
