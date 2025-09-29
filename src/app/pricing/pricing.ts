import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css'
})
export class Pricing {
  plans = [
    {
      name: 'Gratis',
      price: '0',
      features: [
        'Hasta 100 items',
        '1 usuario',
        'Funciones básicas',
        'Soporte por email'
      ]
    },
    {
      name: 'Profesional',
      price: '29',
      features: [
        'Items ilimitados',
        'Hasta 10 usuarios',
        'Todas las funciones',
        'Soporte prioritario'
      ]
    },
    {
      name: 'Empresarial',
      price: '99',
      features: [
        'Items ilimitados',
        'Usuarios ilimitados',
        'API access',
        'Soporte 24/7'
      ]
    }
  ];
}
