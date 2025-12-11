import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modificar-reserva',
  imports: [FormsModule, NgFor, CommonModule],
  templateUrl: './modificar-reserva.html',
  styleUrl: './modificar-reserva.css'
})
export class ModificarReserva {
  idReserva: string = '';
  fecha: string = '';
  motivo: string = '';
  personas: number | null = null;
  horaInicio: string = '';
  horaFin: string = '';

  reservas: Array<any> = [
   
    { id: '1', fecha: '2025-11-04', horaInicio: '08:00', horaFin: '08:50', motivo: 'POO', usuarioId: 'U1', adminId: 'A1', espacioId: 'E1', grupo: 'GTI143', personas: 20 }
  ];

  constructor(private router: Router) {}

  actualizar() {
    console.log('Actualizar', { id: this.idReserva, fecha: this.fecha, motivo: this.motivo });
    // lógica para actualizar
  }

  buscar() {
    console.log('Buscar', this.idReserva);
    // lógica para buscar y llenar campos
  }

  eliminar() {
    console.log('Eliminar', this.idReserva);
    // lógica para eliminar
  }

  limpiar() {
    this.idReserva = '';
    this.fecha = '';
    this.motivo = '';
    this.personas = null;
    this.horaInicio = '';
    this.horaFin = '';
  }

  salir() {
    this.router.navigate(['/principal']);
  }
}
