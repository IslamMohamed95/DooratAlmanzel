import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  link: string;
}

@Component({
  selector: 'app-portfolio-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section portfolio-section">
      <div class="container">
        <h2 class="section-title">My Portfolio</h2>
        
        <div class="portfolio-filter">
          <button 
            *ngFor="let category of categories" 
            [class.active]="selectedCategory === category"
            (click)="filterProjects(category)">
            {{ category }}
          </button>
        </div>
        
        <div class="portfolio-grid">
          <div 
            class="portfolio-item" 
            *ngFor="let project of filteredProjects; let i = index"
            [style.animation-delay]="i * 0.1 + 's'">
            <div class="portfolio-card">
              <div class="portfolio-image">
                <img [src]="project.image" [alt]="project.title">
              </div>
              <div class="portfolio-overlay">
                <div class="portfolio-content">
                  <h3>{{ project.title }}</h3>
                  <p>{{ project.description }}</p>
                  <div class="tech-stack">
                    <span *ngFor="let tech of project.technologies">{{ tech }}</span>
                  </div>
                  <a [href]="project.link" target="_blank" class="view-project">View Project</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .portfolio-section {
      background-color: white;
    }
    
    .portfolio-filter {
      display: flex;
      justify-content: center;
      gap: var(--space-2);
      margin-bottom: var(--space-5);
      flex-wrap: wrap;
    }
    
    .portfolio-filter button {
      background-color: transparent;
      color: var(--neutral-700);
      border: 1px solid var(--neutral-300);
      padding: var(--space-1) var(--space-3);
      border-radius: var(--radius-md);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .portfolio-filter button:hover {
      background-color: var(--neutral-200);
      color: var(--primary);
    }
    
    .portfolio-filter button.active {
      background-color: var(--primary);
      color: white;
      border-color: var(--primary);
    }
    
    .portfolio-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: var(--space-4);
    }
    
    .portfolio-item {
      opacity: 0;
      animation: fadeIn 0.5s ease forwards;
    }
    
    .portfolio-card {
      position: relative;
      border-radius: var(--radius-md);
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      height: 280px;
      transition: transform var(--transition-normal), box-shadow var(--transition-normal);
    }
    
    .portfolio-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }
    
    .portfolio-image {
      height: 100%;
      width: 100%;
    }
    
    .portfolio-image img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      transition: transform var(--transition-normal);
    }
    
    .portfolio-card:hover .portfolio-image img {
      transform: scale(1.05);
    }
    
    .portfolio-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity var(--transition-normal);
    }
    
    .portfolio-card:hover .portfolio-overlay {
      opacity: 1;
    }
    
    .portfolio-content {
      padding: var(--space-3);
      color: white;
      text-align: center;
      max-width: 90%;
    }
    
    .portfolio-content h3 {
      font-size: 1.3rem;
      margin-bottom: var(--space-2);
      color: white;
    }
    
    .portfolio-content p {
      font-size: 0.9rem;
      margin-bottom: var(--space-2);
      opacity: 0.9;
    }
    
    .tech-stack {
      display: flex;
      gap: var(--space-1);
      flex-wrap: wrap;
      justify-content: center;
      margin-bottom: var(--space-2);
    }
    
    .tech-stack span {
      font-size: 0.75rem;
      background-color: rgba(255, 255, 255, 0.2);
      padding: 2px 8px;
      border-radius: 12px;
      white-space: nowrap;
    }
    
    .view-project {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: var(--space-1) var(--space-3);
      border-radius: var(--radius-md);
      font-size: 0.9rem;
      font-weight: 500;
      text-decoration: none;
      transition: all var(--transition-fast);
    }
    
    .view-project:hover {
      background-color: var(--primary-dark);
      transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
      .portfolio-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      }
    }
  `]
})
export class PortfolioSectionComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A complete online shopping platform with payment integration',
      image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Web',
      technologies: ['Angular', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app to help users organize tasks and projects',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Mobile',
      technologies: ['React Native', 'Firebase'],
      link: '#'
    },
    {
      id: 3,
      title: 'Real Estate Finder',
      description: 'Property listing and search platform with location services',
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Web',
      technologies: ['React', 'Express', 'Google Maps API'],
      link: '#'
    },
    {
      id: 4,
      title: 'Financial Dashboard',
      description: 'Data visualization dashboard for financial analytics',
      image: 'https://images.pexels.com/photos/186461/pexels-photo-186461.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'UI/UX',
      technologies: ['Angular', 'D3.js', 'Node.js'],
      link: '#'
    },
    {
      id: 5,
      title: 'Health Tracking App',
      description: 'Mobile app to track fitness activities and health metrics',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'Mobile',
      technologies: ['Flutter', 'Firebase'],
      link: '#'
    },
    {
      id: 6,
      title: 'Travel Blog Theme',
      description: 'Custom WordPress theme for travel bloggers',
      image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      category: 'UI/UX',
      technologies: ['WordPress', 'PHP', 'JavaScript'],
      link: '#'
    }
  ];

  categories: string[] = ['All', 'Web', 'Mobile', 'UI/UX'];
  selectedCategory: string = 'All';
  filteredProjects: Project[] = [...this.projects];

  filterProjects(category: string): void {
    this.selectedCategory = category;
    
    if (category === 'All') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }
}