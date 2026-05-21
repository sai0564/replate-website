// Mobile Navigation Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');

mobileToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  const icon = mobileToggle.querySelector('i');
  if (navMenu.classList.contains('active')) {
    icon.classList.remove('ph-list');
    icon.classList.add('ph-x');
  } else {
    icon.classList.remove('ph-x');
    icon.classList.add('ph-list');
  }
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    mobileToggle.querySelector('i').classList.remove('ph-x');
    mobileToggle.querySelector('i').classList.add('ph-list');
  });
});

// Navbar Scrolled State
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.reveal');

function reveal() {
  const windowHeight = window.innerHeight;
  const elementVisible = 150;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
// Trigger reveal on load
reveal();

// Number Counters Animation
const counters = document.querySelectorAll('.counter');
let countersAnimated = false;

function animateCounters() {
  const windowHeight = window.innerHeight;
  
  counters.forEach(counter => {
    const elementTop = counter.getBoundingClientRect().top;
    
    if (elementTop < windowHeight - 50 && !countersAnimated) {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000; // ms
      const startTime = performance.now();
      
      function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        const currentNum = easeProgress * target;
        
        // Format based on if it has decimals
        if (target % 1 !== 0) {
          counter.innerText = currentNum.toFixed(1);
        } else {
          counter.innerText = Math.floor(currentNum);
        }
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      }
      
      requestAnimationFrame(updateCounter);
    }
  });
  
  // Set flag to true if the first counter is visible to prevent re-animation
  if (counters.length > 0) {
    const firstCounterTop = counters[0].getBoundingClientRect().top;
    if (firstCounterTop < windowHeight - 50) {
      countersAnimated = true;
    }
  }
}

window.addEventListener('scroll', animateCounters);
// Check on load
animateCounters();

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    // Close other active items
    faqItems.forEach(otherItem => {
      if (otherItem !== item && otherItem.classList.contains('active')) {
        otherItem.classList.remove('active');
      }
    });
    
    // Toggle current item
    item.classList.toggle('active');
  });
});

// Toast Notification System
function showToast(message) {
  const toastContainer = document.getElementById('toast-container');
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  
  toast.innerHTML = `
    <i class="ph-fill ph-check-circle toast-icon"></i>
    <div style="font-weight: 500;">${message}</div>
  `;
  
  toastContainer.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300); // Wait for transition to finish
  }, 3000);
}

// Active Nav Link updating on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (pageYOffset >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
