import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css'
})
export class Benefits {
  benefits = [
    'Ahorra tiempo en la gestión de inventarios',
    'Reduce errores humanos en el conteo',
    'Mejora la colaboración del equipo',
    'Acceso desde cualquier dispositivo',
    'Reportes en tiempo real',
    'Copias de seguridad automáticas'
  ];
}
