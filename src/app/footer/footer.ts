import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutModal } from '../about-modal/about-modal';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, AboutModal],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  @ViewChild(AboutModal) aboutModal!: AboutModal;

  openAboutModal() {
    this.aboutModal.open();
  }
}