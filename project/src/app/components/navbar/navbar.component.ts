import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav [class.scrolled]="scrolled">
      <div class="container">
        <div class="navbar-content">
          <a href="#" class="logo">Portfolio</a>
          <button class="menu-toggle" (click)="toggleMenu()" [class.active]="menuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul class="nav-links" [class.open]="menuOpen">
            <li><a href="#home" (click)="closeMenu()">Home</a></li>
            <li><a href="#about" (click)="closeMenu()">About</a></li>
            <li><a href="#skills" (click)="closeMenu()">Skills</a></li>
            <li><a href="#portfolio" (click)="closeMenu()">Portfolio</a></li>
            <li><a href="#contact" (click)="closeMenu()">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      padding: var(--space-2) 0;
      transition: all var(--transition-normal);
      background-color: transparent;
    }

    nav.scrolled {
      background-color: rgba(255, 255, 255, 0.95);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      padding: var(--space-1) 0;
    }

    .navbar-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--secondary-dark);
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: var(--space-3);
    }

    .nav-links a {
      color: var(--secondary-dark);
      font-weight: 500;
      text-decoration: none;
      transition: color var(--transition-fast);
      position: relative;
      padding: var(--space-1) 0;
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background-color: var(--primary);
      transition: width var(--transition-normal);
    }

    .nav-links a:hover {
      color: var(--primary);
    }

    .nav-links a:hover::after {
      width: 100%;
    }

    .menu-toggle {
      display: none;
      background: transparent;
      border: none;
      width: 30px;
      height: 25px;
      position: relative;
      cursor: pointer;
      padding: 0;
    }

    .menu-toggle span {
      display: block;
      position: absolute;
      height: 3px;
      width: 100%;
      background: var(--secondary-dark);
      border-radius: 3px;
      opacity: 1;
      left: 0;
      transform: rotate(0deg);
      transition: all 0.25s ease-in-out;
    }

    .menu-toggle span:nth-child(1) {
      top: 0px;
    }

    .menu-toggle span:nth-child(2) {
      top: 10px;
    }

    .menu-toggle span:nth-child(3) {
      top: 20px;
    }

    .menu-toggle.active span:nth-child(1) {
      top: 10px;
      transform: rotate(135deg);
    }

    .menu-toggle.active span:nth-child(2) {
      opacity: 0;
      left: -60px;
    }

    .menu-toggle.active span:nth-child(3) {
      top: 10px;
      transform: rotate(-135deg);
    }

    @media (max-width: 768px) {
      .menu-toggle {
        display: block;
      }

      .nav-links {
        position: fixed;
        top: 60px;
        left: 0;
        width: 100%;
        flex-direction: column;
        align-items: center;
        background-color: white;
        padding: var(--space-4) 0;
        transform: translateY(-100%);
        opacity: 0;
        pointer-events: none;
        transition: all var(--transition-normal);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      }

      .nav-links.open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: all;
      }
    }
  `]
})
export class NavbarComponent {
  scrolled = false;
  menuOpen = false;

  @HostListener('window:scroll')
  onWindowScroll() {
    this.scrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}