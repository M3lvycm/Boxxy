import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Hero } from "./hero/hero";
import { Navbar } from "./navbar/navbar";
import { Features } from "./features/features";
import { Benefits } from "./benefits/benefits";
import { Pricing } from "./pricing/pricing";
import { Cta } from "./cta/cta";
import { Contact } from "./contact/contact";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Hero,
    Navbar,
    Features,
    Benefits,
    Pricing,
    Cta,
    Contact,
    Footer
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
