// language.js - Handles language switching functionality

document.addEventListener('DOMContentLoaded', function() {
  // Initialize language from localStorage or default to 'en'
  let currentLang = localStorage.getItem('cleanqatar-lang') || 'en';
  
  // Set initial language state
  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
  
  // Add language class to body
  document.body.classList.toggle('rtl', currentLang === 'ar');
  
  // Update language toggle text
  updateLanguageToggleText(currentLang);
  
  // Get all language toggle buttons
  const langToggleButtons = document.querySelectorAll('#langToggle, #mobileLangToggle');
  
  // Add click event to all language toggle buttons
  langToggleButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Toggle language
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      
      // Save language preference
      localStorage.setItem('cleanqatar-lang', currentLang);
      
      // Set language attributes
      document.documentElement.setAttribute('lang', currentLang);
      document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
      
      // Toggle RTL class on body
      document.body.classList.toggle('rtl', currentLang === 'ar');
      
      // Update all toggle button texts
      updateLanguageToggleText(currentLang);
      
      // Load the appropriate translations
      loadTranslations(currentLang);
    });
  });
  
  // Initial translations load
  loadTranslations(currentLang);
});

// Function to update language toggle button text
function updateLanguageToggleText(lang) {
  const langToggleButtons = document.querySelectorAll('#langToggle, #mobileLangToggle');
  langToggleButtons.forEach(button => {
    button.textContent = lang === 'en' ? 'العربية' : 'English';
  });
}

// Function to load translations
function loadTranslations(lang) {
  if (lang === 'ar') {
    translateToArabic();
  } else {
    restoreEnglish();
  }
}

// Store original English text when switching to Arabic
const originalTexts = new Map();

// Function to translate the page to Arabic
function translateToArabic() {
  const elements = document.querySelectorAll('[data-translate]');
  
  // Load Arabic translations from JSON file
  fetch('/translations/ar.json')
    .then(response => response.json())
    .then(translations => {
      elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[key]) {
          // Store original text if not already stored
          if (!originalTexts.has(key)) {
            originalTexts.set(key, el.innerHTML);
          }
          el.innerHTML = translations[key];
        }
      });
    })
    .catch(error => {
      console.error('Error loading translations:', error);
      
      // Fallback to basic translations if JSON fails to load
      basicTranslation();
    });
}

// Basic translation function as fallback
function basicTranslation() {
  // Key page elements with basic translations
  const basicTranslations = {
    'home': 'الرئيسية',
    'about': 'من نحن',
    'services': 'خدماتنا',
    'packages': 'الباقات',
    'reviews': 'التقييمات',
    'contact': 'اتصل بنا',
    'book-now': 'احجز الآن',
    'our-services': 'خدماتنا',
    'why-choose-us': 'لماذا تختارنا',
    'customer-reviews': 'آراء العملاء',
    'ready-cleaner': 'هل أنت مستعد لمساحة أنظف؟',
    'book-today': 'احجز خدماتنا المهنية اليوم',
    'quick-links': 'روابط سريعة',
    'contact-us': 'اتصل بنا',
    'clean-qatar': 'كلين قطر',
    'professional-cleaning': 'خدمات تنظيف احترافية في جميع أنحاء قطر'
  };
  
  for (const [key, translation] of Object.entries(basicTranslations)) {
    const elements = document.querySelectorAll(`[data-translate="${key}"]`);
    elements.forEach(el => {
      // Store original text if not already stored
      if (!originalTexts.has(key)) {
        originalTexts.set(key, el.innerHTML);
      }
      el.innerHTML = translation;
    });
  }
}

// Function to restore original English text
function restoreEnglish() {
  originalTexts.forEach((originalText, key) => {
    const elements = document.querySelectorAll(`[data-translate="${key}"]`);
    elements.forEach(el => {
      el.innerHTML = originalText;
    });
  });
}