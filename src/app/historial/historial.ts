import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-historial',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './historial.html',
  styleUrl: './historial.css'
})
export class Historial {
  filtro: string = 'todos';
  valorFiltro: string = '';

  reservas: Array<any> = [
    // ejemplo de datos
    { usuario: 'Sustaita', espacio: 'Lab TI', aula: '2', fecha: '2025-11-01', horaInicio: '09:00', horaFin: '9:50', aprobadoPor: '777', motivo: 'POO', ingresados: 25, grupo: 'GTID143', tipo: 'Clase' }
  ];

  constructor(private router: Router) {}

  mostrarSegunFiltro() {
    console.log('Mostrar según filtro', this.filtro, this.valorFiltro);
    // Aquí la lógica de filtrado real. Por ahora, filtrado simple en memoria:
    if (this.filtro === 'todos' || !this.valorFiltro) {
      // restaurar o mostrar todo
      // en un caso real, pedir al servidor
    } else {
      this.reservas = this.reservas.filter(r => {
        const val = this.valorFiltro.toLowerCase();
        if (this.filtro === 'espacio') return (r.espacio || '').toLowerCase().includes(val);
        if (this.filtro === 'aula') return (r.aula || '').toLowerCase().includes(val);
        if (this.filtro === 'usuario') return (r.usuario || '').toLowerCase().includes(val);
        if (this.filtro === 'fecha') return (r.fecha || '').toLowerCase().includes(val);
        return true;
      });
    }
  }

  eliminarSegunFiltro() {
    console.log('Eliminar según filtro', this.filtro, this.valorFiltro);
    if (!this.valorFiltro) return;
    this.reservas = this.reservas.filter(r => {
      const val = this.valorFiltro.toLowerCase();
      if (this.filtro === 'espacio') return !(r.espacio || '').toLowerCase().includes(val);
      if (this.filtro === 'aula') return !(r.aula || '').toLowerCase().includes(val);
      if (this.filtro === 'usuario') return !(r.usuario || '').toLowerCase().includes(val);
      if (this.filtro === 'fecha') return !(r.fecha || '').toLowerCase().includes(val);
      return true;
    });
  }

  exportar() {
    console.log('Exportar CSV', this.reservas);
    // Generar CSV básico
    const headers = ['usuario','espacio','aula','fecha','horaInicio','horaFin','aprobadoPor','motivo','ingresados','grupo','tipo'];
    const rows = this.reservas.map(r => headers.map(h => r[h] ?? '').join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'historial.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  salir() {
    this.router.navigate(['/principal']);
  }
}
