import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-grupo',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './grupo.html',
  styleUrl: './grupo.css'
})
export class Grupo {
  idGrupo: string = '';
  carrera: string = '';

  grupos: Array<{id: string, carrera: string}> = [];

  constructor(private router: Router) {}

  agregar() {
    if (!this.idGrupo || !this.carrera) return;
    // evitar duplicados por id
    const exists = this.grupos.find(g => g.id === this.idGrupo);
    if (!exists) {
      this.grupos.push({ id: this.idGrupo, carrera: this.carrera });
      this.limpiar();
    }
  }

  actualizar() {
    const g = this.grupos.find(x => x.id === this.idGrupo);
    if (g) {
      g.carrera = this.carrera;
      this.limpiar();
    }
  }

  eliminar() {
    this.grupos = this.grupos.filter(x => x.id !== this.idGrupo);
    this.limpiar();
  }

  limpiar() {
    this.idGrupo = '';
    this.carrera = '';
  }

  salir() {
    this.router.navigate(['/principal']);
  }
}
