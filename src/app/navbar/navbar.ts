import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  isMenuOpen = false;

  // Toggle the mobile navigation
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Close navigation after selecting a link
  closeMenu() {
    this.isMenuOpen = false;
  }
}