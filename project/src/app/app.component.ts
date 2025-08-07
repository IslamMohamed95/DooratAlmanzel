import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { SkillsSectionComponent } from './components/skills-section/skills-section.component';
import { PortfolioSectionComponent } from './components/portfolio-section/portfolio-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FontAwesomeModule,
    NavbarComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    SkillsSectionComponent,
    PortfolioSectionComponent,
    FooterComponent
  ],
  template: `
    <main>
      <app-navbar></app-navbar>
      <app-hero-section id="home"></app-hero-section>
      <app-about-section id="about"></app-about-section>
      <app-skills-section id="skills"></app-skills-section>
      <app-portfolio-section id="portfolio"></app-portfolio-section>
      <app-footer id="contact"></app-footer>
    </main>
  `,
  styles: [`
    main {
      display: block;
      min-height: 100vh;
    }
  `]
})
export class AppComponent {}