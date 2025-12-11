import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-alta-espacios',
  imports: [FormsModule],
  templateUrl: './asigna-reserva.html',
  styleUrl: './asigna-reserva.css'
})
export class AsignaReserva {
  usuario: string = '';
  administrador: string = '';
  tipoEspacio: string = '';
  aula: string = '';
  idGrupo: string = '';
  tipoReserva: string = 'ExtraClase';
  fecha: string = '';
  horaInicio: string = '';
  horaFin: string = '';
  actividad: string = '';
  numPersonas: number | null = null;

  constructor(private router: Router) {}

  canAgregar(): boolean {
    // Validación mínima
    return !!(this.usuario && this.fecha && this.horaInicio && this.horaFin);
  }

  agregar() {
    // Aquí iría la lógica para agregar la reservación
    console.log('Agregar reservación', {
      usuario: this.usuario,
      administrador: this.administrador,
      tipoEspacio: this.tipoEspacio,
      aula: this.aula,
      idGrupo: this.idGrupo,
      tipoReserva: this.tipoReserva,
      fecha: this.fecha,
      horaInicio: this.horaInicio,
      horaFin: this.horaFin,
      actividad: this.actividad,
      numPersonas: this.numPersonas
    });
  }

  salir() {
    this.router.navigate(['/principal']);
  }

  agUsuario() {
    this.router.navigate(['/usuario']);
  }
  agGrupo() {
    this.router.navigate(['/agregarGrupo']);
  }
}
