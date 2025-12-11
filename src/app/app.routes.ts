import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
  { path: 'registro', loadComponent: () => import('./registro/registro').then(m => m.Registro) },
  { path: 'principal', loadComponent: () => import('./principal/principal').then(m => m.Principal) },
  { path: 'agregarGrupo', loadComponent: () => import('./grupo/grupo').then(m => m.Grupo) },
  { path: 'asignarReserva', loadComponent: () => import('./asigna-reserva/asigna-reserva').then(m => m.AsignaReserva) },
  { path: 'modificarReserva', loadComponent: () => import('./modificar-reserva/modificar-reserva').then(m => m.ModificarReserva) },
  { path: 'usuario', loadComponent: () => import('./usuario/usuario').then(m => m.Usuario) },
  { path: 'altaEspacio', loadComponent: () => import('./alta-espacios/alta-espacios').then(m => m.AltaEspacios) },
  { path: 'historial', loadComponent: () => import('./historial/historial').then(m => m.Historial) },



  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
