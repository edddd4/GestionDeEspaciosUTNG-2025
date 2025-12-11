import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-principal',
  imports: [FormsModule, RouterLink, NgFor],
  templateUrl: './principal.html',
  styleUrl: './principal.css'
})
export class Principal {
  espacioSeleccionado: string = '';
  aulaSeleccionada: string = '';
  diaSeleccionado: string = 'Lunes';

  constructor(private router: Router) {}

  mostrar() {
    // Implementar la lógica para mostrar las reservaciones
    console.log('Mostrando reservaciones para:', {
      espacio: this.espacioSeleccionado,
      aula: this.aulaSeleccionada,
      dia: this.diaSeleccionado
    });
  }

  salir() {
    this.router.navigate(['/login']);
  }
}
