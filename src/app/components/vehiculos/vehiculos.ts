import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-vehiculos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehiculos.html',
  styleUrl: './vehiculos.css'
})
export class Vehiculos {
  vehiculoForm: FormGroup;
  listaVehiculos: any[] = [];

  constructor(private fb: FormBuilder) {
    this.vehiculoForm = this.fb.group({
      placa: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}-\d{3,4}$/)]],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      tipoServicio: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.vehiculoForm.valid) {
      this.listaVehiculos.push(this.vehiculoForm.value);
      this.vehiculoForm.reset();
    }
  }
}
