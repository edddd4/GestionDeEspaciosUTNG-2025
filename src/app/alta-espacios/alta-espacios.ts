import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-alta-espacios',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, CommonModule, HttpClientModule],
  templateUrl: './alta-espacios.html',
  styleUrl: './alta-espacios.css'
})
export class AltaEspacios implements OnInit {
  id: string = '';
  nombreAula: string = '';
  tipoAula: string = '';
  capacidad: number | null = null;

  espacios: Array<{ id: string; nombreAula: string; tipoAula: string; capacidad: number | null }> = [];
  selectedIndex: number | null = null;
  cargando: boolean = false;
  mensaje: string | null = null;

  private apiUrl = 'http://localhost:3000/api/espacios';

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadEspacios();
  }

  guardar() {
    // Crear un nuevo espacio (POST)
    if (!this.nombreAula) {
      this.mensaje = 'El nombre es requerido';
      return;
    }
    this.cargando = true;
    const payload: any = {
      nombreAula: this.nombreAula,
      tipoAula: this.tipoAula,
      capacidad: this.capacidad
    };
    this.http.post<any>(this.apiUrl, payload).subscribe({
      next: () => {
        this.mensaje = 'Espacio creado correctamente';
        this.limpiar();
        this.loadEspacios();
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error crear espacio', err.message);
        this.mensaje = 'Error al crear espacio';
        this.cargando = false;
      }
    });
  }

  actualizar() {
    // Actualizar espacio (PUT)
    if (!this.id) {
      this.mensaje = 'Selecciona un espacio primero';
      return;
    }
    const id = Number(this.id);
    if (!id) {
      this.mensaje = 'ID inválido';
      return;
    }
    this.cargando = true;
    const payload: any = {
      nombreAula: this.nombreAula,
      tipoAula: this.tipoAula,
      capacidad: this.capacidad
    };
    this.http.put<any>(`${this.apiUrl}/${id}`, payload).subscribe({
      next: () => {
        this.mensaje = 'Espacio actualizado correctamente';
        this.limpiar();
        this.loadEspacios();
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error actualizar espacio', err.message);
        this.mensaje = 'Error al actualizar espacio';
        this.cargando = false;
      }
    });
  }

  buscar() {
    // Buscar por ID (GET /:id)
    if (!this.id) {
      this.mensaje = 'Ingresa el ID a buscar';
      return;
    }
    const id = Number(this.id);
    if (!id) {
      this.mensaje = 'ID inválido';
      return;
    }
    this.cargando = true;
    this.http.get<any>(`${this.apiUrl}/${id}`).subscribe({
      next: (res) => {
        this.selectSpace(res, -1);
        this.mensaje = null;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error buscar espacio', err.message);
        this.mensaje = 'Espacio no encontrado';
        this.cargando = false;
      }
    });
  }

  eliminar() {
    // Eliminar espacio (DELETE)
    if (!this.id) {
      this.mensaje = 'Selecciona un espacio para eliminar';
      return;
    }
    const id = Number(this.id);
    if (!id) {
      this.mensaje = 'ID inválido';
      return;
    }
    this.cargando = true;
    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.mensaje = 'Espacio eliminado correctamente';
        this.limpiar();
        this.loadEspacios();
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error eliminar espacio', err.message);
        this.mensaje = 'Error al eliminar espacio';
        this.cargando = false;
      }
    });
  }

  limpiar() {
    this.id = '';
    this.nombreAula = '';
    this.tipoAula = '';
    this.capacidad = null;
    this.selectedIndex = null;
  }

  selectSpace(e: any, idx: number) {
    this.id = String(e.id);
    this.nombreAula = e.nombreAula;
    this.tipoAula = e.tipoAula;
    this.capacidad = e.capacidad;
    this.selectedIndex = idx;
  }

  salir() {
    this.router.navigate(['/principal']);
  }

  // Cargar lista de espacios desde backend
  loadEspacios() {
    this.cargando = true;
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (res) => {
        this.espacios = res;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error cargar espacios', err.message);
        this.mensaje = 'Error al cargar espacios';
        this.cargando = false;
      }
    });
  }
}
