import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section about-section">
      <div class="container">
        <h2 class="section-title">About Me</h2>
        
        <div class="about-content">
          <div class="profile-image">
            <img src="https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Profile Photo">
          </div>
          
          <div class="about-text">
            <p>
              I'm a passionate software developer with a strong background in web technologies and a keen eye for design. 
              I specialize in creating responsive, user-friendly applications that solve real-world problems.
            </p>
            
            <div class="about-details">
              <div class="about-card">
                <h3>Education</h3>
                <ul class="timeline">
                  <li class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <h4>Master's in Computer Science</h4>
                      <h5>Stanford University</h5>
                      <span class="timeline-date">2018 - 2020</span>
                      <p>Specialized in Artificial Intelligence and Machine Learning</p>
                    </div>
                  </li>
                  <li class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <h4>Bachelor's in Software Engineering</h4>
                      <h5>MIT</h5>
                      <span class="timeline-date">2014 - 2018</span>
                      <p>Graduated with honors. Focused on Full Stack Development</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div class="about-card">
                <h3>Experience</h3>
                <ul class="timeline">
                  <li class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <h4>Senior Frontend Developer</h4>
                      <h5>Google</h5>
                      <span class="timeline-date">2020 - Present</span>
                      <p>Leading UI/UX development for major projects</p>
                    </div>
                  </li>
                  <li class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <h4>Software Engineer</h4>
                      <h5>Apple</h5>
                      <span class="timeline-date">2018 - 2020</span>
                      <p>Developed and maintained core application features</p>
                    </div>
                  </li>
                  <li class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <h4>Web Developer Intern</h4>
                      <h5>Microsoft</h5>
                      <span class="timeline-date">2017 - 2018</span>
                      <p>Contributed to frontend development and UI design</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            
            <a href="#" class="download-cv">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: var(--space-6);
      align-items: start;
    }
    
    .profile-image {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .profile-image img {
      width: 100%;
      height: auto;
      display: block;
      transition: transform var(--transition-normal);
    }
    
    .profile-image:hover img {
      transform: scale(1.03);
    }
    
    .about-text {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
    
    .about-text > p {
      font-size: 1.1rem;
      line-height: 1.6;
      margin-bottom: var(--space-3);
    }
    
    .about-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-4);
    }
    
    .about-card {
      background-color: white;
      border-radius: var(--radius-md);
      padding: var(--space-3);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      transition: transform var(--transition-normal), box-shadow var(--transition-normal);
    }
    
    .about-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }
    
    .about-card h3 {
      margin-bottom: var(--space-2);
      position: relative;
      display: inline-block;
    }
    
    .about-card h3::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 40px;
      height: 2px;
      background-color: var(--primary);
    }
    
    .timeline {
      list-style: none;
      padding: 0;
      position: relative;
    }
    
    .timeline::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--neutral-300);
      left: 0;
    }
    
    .timeline-item {
      position: relative;
      padding-left: var(--space-3);
      padding-bottom: var(--space-3);
    }
    
    .timeline-marker {
      position: absolute;
      left: -5px;
      top: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--primary);
      border: 2px solid white;
      z-index: 1;
    }
    
    .timeline-content {
      padding-left: var(--space-2);
    }
    
    .timeline-content h4 {
      font-size: 1.1rem;
      margin-bottom: 0;
    }
    
    .timeline-content h5 {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--primary);
      margin-bottom: var(--space-1);
      margin-top: 2px;
    }
    
    .timeline-date {
      font-size: 0.8rem;
      color: var(--neutral-600);
      margin-bottom: var(--space-1);
      display: block;
    }
    
    .timeline-content p {
      font-size: 0.9rem;
      margin-top: var(--space-1);
      margin-bottom: 0;
    }
    
    .download-cv {
      display: inline-block;
      background-color: var(--primary);
      color: white;
      padding: var(--space-2) var(--space-4);
      border-radius: var(--radius-md);
      font-weight: 600;
      margin-top: var(--space-3);
      text-decoration: none;
      transition: all var(--transition-normal);
      align-self: flex-start;
    }
    
    .download-cv:hover {
      background-color: var(--primary-dark);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 119, 255, 0.3);
    }
    
    @media (max-width: 992px) {
      .about-details {
        grid-template-columns: 1fr;
      }
    }
    
    @media (max-width: 768px) {
      .about-content {
        grid-template-columns: 1fr;
      }
      
      .profile-image {
        max-width: 320px;
        margin: 0 auto var(--space-4);
      }
    }
  `]
})
export class AboutSectionComponent {}