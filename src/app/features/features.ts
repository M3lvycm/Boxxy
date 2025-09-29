import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class Features {
  features = [
    {
      icon: 'bi bi-box-seam',
      title: 'Gestión de Inventarios',
      description: 'Administra tus inventarios de forma interactiva y en tiempo real con una interfaz intuitiva.'
    },
    {
      icon: 'bi bi-people',
      title: 'Colaboración en Tiempo Real',
      description: 'Trabaja simultáneamente con tu equipo. Cambios sincronizados instantáneamente.'
    },
    {
      icon: 'bi bi-shield-check',
      title: 'Control de Permisos',
      description: 'Gestiona los niveles de acceso y permisos para cada miembro del equipo.'
    },
    {
      icon: 'bi bi-lightning',
      title: 'Interfaz Moderna',
      description: 'Diseño limpio y moderno que hace que la gestión de inventarios sea simple y eficiente.'
    }
  ];
}
