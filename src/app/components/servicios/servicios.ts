import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios {
  listaServicios = [
    { nombre: 'Mantenimiento Preventivo', descripcion: 'Cambio de aceite, filtros y revisión de niveles.', precio: '$50.00' },
    { nombre: 'Reparación de Frenos', descripcion: 'Rectificación de discos y cambio de pastillas.', precio: '$120.00' },
    { nombre: 'Revisión General', descripcion: 'Diagnóstico computarizado y revisión de suspensión.', precio: '$40.00' },
    { nombre: 'Alineación y Balanceo', descripcion: 'Alineación de dirección y balanceo de neumáticos.', precio: '$30.00' }
  ];
}
