import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="text-wrapper">
            <h1 class="name" #nameElement>John Doe</h1>
            <h2 class="occupation" #occupationElement>Software Developer</h2>
            <p class="intro" #introElement>
              Creating elegant solutions to complex problems
            </p>
            <div class="cta-buttons" #ctaElement>
              <a href="#portfolio" class="btn primary">View My Work</a>
              <a href="#contact" class="btn secondary">Get In Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      height: 100vh;
      min-height: 600px;
      display: flex;
      align-items: center;
      position: relative;
      background: linear-gradient(135deg, var(--primary-dark), var(--primary));
      color: white;
      overflow: hidden;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1600') no-repeat center center/cover;
      opacity: 0.1;
    }

    .hero-content {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: center;
      text-align: center;
      padding: var(--space-4);
    }

    .text-wrapper {
      max-width: 800px;
    }

    .name {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: var(--space-2);
      color: white;
      opacity: 0;
      animation: fadeInUp 0.8s ease forwards 0.3s;
    }

    .occupation {
      font-size: 1.8rem;
      margin-bottom: var(--space-3);
      color: rgba(255, 255, 255, 0.9);
      opacity: 0;
      animation: fadeInUp 0.8s ease forwards 0.6s;
    }

    .intro {
      font-size: 1.2rem;
      margin-bottom: var(--space-4);
      opacity: 0;
      animation: fadeInUp 0.8s ease forwards 0.9s;
    }

    .cta-buttons {
      display: flex;
      justify-content: center;
      gap: var(--space-2);
      opacity: 0;
      animation: fadeInUp 0.8s ease forwards 1.2s;
    }

    .btn {
      padding: var(--space-2) var(--space-4);
      border-radius: var(--radius-md);
      font-weight: 600;
      transition: all var(--transition-normal);
      text-decoration: none;
      display: inline-block;
    }

    .btn.primary {
      background-color: white;
      color: var(--primary);
    }

    .btn.primary:hover {
      background-color: var(--neutral-200);
      transform: translateY(-2px);
    }

    .btn.secondary {
      background-color: transparent;
      border: 2px solid white;
      color: white;
    }

    .btn.secondary:hover {
      background-color: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 768px) {
      .name {
        font-size: 2.5rem;
      }

      .occupation {
        font-size: 1.5rem;
      }

      .cta-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class HeroSectionComponent implements OnInit {
  ngOnInit(): void {
    // Typewriter effect could be implemented here if desired
  }
}