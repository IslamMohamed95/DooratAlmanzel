import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  color: string;
}

@Component({
  selector: 'app-skills-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section skills-section">
      <div class="container">
        <h2 class="section-title">Skills</h2>
        
        <div class="skills-categories">
          <div class="skills-category">
            <h3>Technical Skills</h3>
            <div class="skills-grid">
              <div class="skill-item" *ngFor="let skill of technicalSkills; let i = index"
                   [style.animation-delay]="i * 0.1 + 's'">
                <div class="skill-info">
                  <h4 class="skill-name">{{skill.name}}</h4>
                  <span class="skill-percentage">{{skill.level}}%</span>
                </div>
                <div class="skill-bar">
                  <div class="skill-progress" 
                       [style.width.%]="skill.level"
                       [style.background-color]="skill.color">
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="skills-category">
            <h3>Soft Skills</h3>
            <div class="skills-grid">
              <div class="skill-item" *ngFor="let skill of softSkills; let i = index"
                   [style.animation-delay]="i * 0.1 + 's'">
                <div class="skill-info">
                  <h4 class="skill-name">{{skill.name}}</h4>
                  <span class="skill-percentage">{{skill.level}}%</span>
                </div>
                <div class="skill-bar">
                  <div class="skill-progress" 
                       [style.width.%]="skill.level"
                       [style.background-color]="skill.color">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      background-color: var(--neutral-100);
    }
    
    .skills-categories {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-6);
    }
    
    .skills-category {
      animation: fadeIn 0.5s ease-out forwards;
    }
    
    .skills-category h3 {
      margin-bottom: var(--space-3);
      position: relative;
      display: inline-block;
    }
    
    .skills-category h3::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 40px;
      height: 2px;
      background-color: var(--primary);
    }
    
    .skills-grid {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
    
    .skill-item {
      opacity: 0;
      animation: slideRight 0.5s ease-out forwards;
    }
    
    .skill-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: var(--space-1);
    }
    
    .skill-name {
      font-size: 1rem;
      font-weight: 600;
      margin: 0;
    }
    
    .skill-percentage {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--primary);
    }
    
    .skill-bar {
      height: 8px;
      background-color: var(--neutral-200);
      border-radius: 4px;
      overflow: hidden;
    }
    
    .skill-progress {
      height: 100%;
      border-radius: 4px;
      width: 0;
      transition: width 1s ease;
    }
    
    @keyframes slideRight {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @media (max-width: 768px) {
      .skills-categories {
        grid-template-columns: 1fr;
        gap: var(--space-4);
      }
    }
  `]
})
export class SkillsSectionComponent {
  technicalSkills: Skill[] = [
    { name: 'HTML5/CSS3', level: 95, color: '#FF5757' },
    { name: 'JavaScript', level: 90, color: '#F7DF1E' },
    { name: 'Angular', level: 85, color: '#DD0031' },
    { name: 'React', level: 80, color: '#61DAFB' },
    { name: 'Node.js', level: 75, color: '#539E43' },
    { name: 'Python', level: 70, color: '#3776AB' }
  ];
  
  softSkills: Skill[] = [
    { name: 'Problem Solving', level: 95, color: '#0077FF' },
    { name: 'Communication', level: 90, color: '#2ECC71' },
    { name: 'Teamwork', level: 90, color: '#9B59B6' },
    { name: 'Time Management', level: 85, color: '#F39C12' },
    { name: 'Adaptability', level: 80, color: '#3498DB' },
    { name: 'Leadership', level: 75, color: '#E74C3C' }
  ];
}