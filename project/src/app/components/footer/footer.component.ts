import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFacebookF, faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faMapMarkerAlt, faPhone } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  template: `
    <footer class="footer">
      <div class="container">
        <h2 class="section-title text-white">Get In Touch</h2>
        
        <div class="contact-container">
          <div class="contact-info">
            <div class="contact-item">
              <div class="icon-container">
                <fa-icon [icon]="faEnvelope"></fa-icon>
              </div>
              <div class="contact-text">
                <h3>Email</h3>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="icon-container">
                <fa-icon [icon]="faPhone"></fa-icon>
              </div>
              <div class="contact-text">
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="icon-container">
                <fa-icon [icon]="faMapMarkerAlt"></fa-icon>
              </div>
              <div class="contact-text">
                <h3>Location</h3>
                <p>San Francisco, CA</p>
              </div>
            </div>
            
            <div class="social-links">
              <h3>Follow Me</h3>
              <div class="social-icons">
                <a href="#" aria-label="Facebook">
                  <fa-icon [icon]="faFacebookF"></fa-icon>
                </a>
                <a href="#" aria-label="GitHub">
                  <fa-icon [icon]="faGithub"></fa-icon>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <fa-icon [icon]="faLinkedinIn"></fa-icon>
                </a>
              </div>
            </div>
          </div>
          
          <div class="contact-form">
            <h3>Send a Message</h3>
            <form (submit)="onSubmit($event)">
              <div class="form-group">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  name="name" 
                  [(ngModel)]="formData.name" 
                  required>
              </div>
              
              <div class="form-group">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  name="email" 
                  [(ngModel)]="formData.email" 
                  required>
              </div>
              
              <div class="form-group">
                <input 
                  type="text" 
                  placeholder="Subject" 
                  name="subject" 
                  [(ngModel)]="formData.subject">
              </div>
              
              <div class="form-group">
                <textarea 
                  placeholder="Your Message" 
                  name="message" 
                  [(ngModel)]="formData.message" 
                  rows="5" 
                  required></textarea>
              </div>
              
              <button type="submit" class="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2025 My Portfolio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: var(--secondary-dark);
      color: white;
      padding-top: var(--space-7);
      padding-bottom: var(--space-3);
    }
    
    .text-white {
      color: white !important;
    }
    
    .text-white::after {
      background-color: white;
    }
    
    .contact-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-6);
      margin-bottom: var(--space-6);
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }
    
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: var(--space-2);
    }
    
    .icon-container {
      width: 40px;
      height: 40px;
      background-color: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    
    .contact-text h3 {
      font-size: 1.1rem;
      margin-bottom: 4px;
      color: white;
    }
    
    .contact-text a,
    .contact-text p {
      color: var(--neutral-400);
      margin-bottom: 0;
      transition: color var(--transition-fast);
    }
    
    .contact-text a:hover {
      color: var(--primary);
    }
    
    .social-links {
      margin-top: var(--space-2);
    }
    
    .social-links h3 {
      font-size: 1.1rem;
      margin-bottom: var(--space-2);
      color: white;
    }
    
    .social-icons {
      display: flex;
      gap: var(--space-2);
    }
    
    .social-icons a {
      width: 40px;
      height: 40px;
      background-color: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      transition: all var(--transition-normal);
    }
    
    .social-icons a:hover {
      background-color: var(--primary);
      transform: translateY(-3px);
    }
    
    .contact-form {
      background-color: rgba(255, 255, 255, 0.05);
      padding: var(--space-4);
      border-radius: var(--radius-md);
    }
    
    .contact-form h3 {
      margin-bottom: var(--space-3);
      color: white;
    }
    
    .form-group {
      margin-bottom: var(--space-2);
    }
    
    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: var(--space-2);
      background-color: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-md);
      color: white;
      font-family: var(--font-family);
      font-size: 1rem;
      transition: all var(--transition-fast);
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--primary-light);
      background-color: rgba(255, 255, 255, 0.15);
    }
    
    .form-group input::placeholder,
    .form-group textarea::placeholder {
      color: var(--neutral-500);
    }
    
    .submit-btn {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: var(--space-2) var(--space-4);
      border-radius: var(--radius-md);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-normal);
      width: 100%;
    }
    
    .submit-btn:hover {
      background-color: var(--primary-light);
      transform: translateY(-2px);
    }
    
    .footer-bottom {
      margin-top: var(--space-6);
      padding-top: var(--space-3);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      text-align: center;
    }
    
    .footer-bottom p {
      color: var(--neutral-500);
      font-size: 0.9rem;
      margin-bottom: 0;
    }
    
    @media (max-width: 992px) {
      .contact-container {
        grid-template-columns: 1fr;
        gap: var(--space-4);
      }
    }
  `]
})
export class FooterComponent {
  faFacebookF = faFacebookF;
  faGithub = faGithub;
  faLinkedinIn = faLinkedinIn;
  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faMapMarkerAlt = faMapMarkerAlt;

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit(event: Event): void {
    event.preventDefault();
    // Here you would typically handle the form submission
    console.log('Form submitted:', this.formData);
    
    // Reset form after submission (in a real app you'd do this after successful API call)
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
  }
}