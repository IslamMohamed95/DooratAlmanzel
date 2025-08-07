// ملف main.js - يستورد وظائف الترجمة

// استيراد وظائف الترجمة
import { translatePage, getCurrentLanguage, setLanguage } from './translation.js';

// هنا ستكون بقية كود main.js الخاص بالموقع

// كود لتهيئة المنزلق التلقائي للشهادات
document.addEventListener('DOMContentLoaded', function() {
  const testimonialsContainer = document.getElementById('testimonials-container');
  const prevButton = document.querySelector('.testimonial-btn.prev');
  const nextButton = document.querySelector('.testimonial-btn.next');
  
  if (testimonialsContainer && prevButton && nextButton) {
    let slideIndex = 0;
    const slides = testimonialsContainer.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;
    
    // تعيين العرض الأولي
    updateSlideDisplay();
    
    // زر التالي
    nextButton.addEventListener('click', () => {
      slideIndex = (slideIndex + 1) % totalSlides;
      updateSlideDisplay();
    });
    
    // زر السابق
    prevButton.addEventListener('click', () => {
      slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
      updateSlideDisplay();
    });
    
    // تحديث عرض الشرائح
    function updateSlideDisplay() {
      testimonialsContainer.style.transform = `translateX(${-slideIndex * 100}%)`;
    }
    
    // التمرير التلقائي
    setInterval(() => {
      slideIndex = (slideIndex + 1) % totalSlides;
      updateSlideDisplay();
    }, 5000);
  }
  
  // التبديل بين القائمة للأجهزة المحمولة
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
  }
  
  // تمرير الصفحة وتحديث القائمة النشطة
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-list a');
  
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}` || 
              link.getAttribute('href') === `/${sectionId}.html`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveNavLink);
  
  // تأثيرات التمرير (يمكن استبدالها بمكتبة AOS)
  function revealOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // تشغيل مرة واحدة عند التحميل
});

// إضافة فئة الثابتة للرأس عند التمرير
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 100) {
    header.classList.add('sticky');
  } else {
    header.classList.remove('sticky');
  }
});