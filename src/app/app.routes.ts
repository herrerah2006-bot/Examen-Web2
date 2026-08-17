import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Servicios } from './components/servicios/servicios';
import { Vehiculos } from './components/vehiculos/vehiculos';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'servicios', component: Servicios },
  { path: 'vehiculos', component: Vehiculos },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];