// ===== Smooth scrolling for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Hire me button scrolls to contact
document.querySelector('.hire-btn')?.addEventListener('click', () => {
  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
});

// ===== Scroll Reveal Animation (slide-up) =====
const animatedElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: unobserve after animation to save resources
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2, rootMargin: '0px 0px -20px 0px' });

animatedElements.forEach(el => observer.observe(el));

// ===== Animated Skill Circles (Progress) =====
const skillsSection = document.querySelector('.skills');
const skillItems = document.querySelectorAll('.skill');

let animated = false;

function animateCircles() {
  if (animated) return;
  animated = true;

  skillItems.forEach(skill => {
    const percent = parseInt(skill.getAttribute('data-percent'), 10);
    const circleDiv = skill.querySelector('.circle');
    const percentText = skill.querySelector('h3');
    
    if (!circleDiv) return;

    // Animate conic gradient from 0% to target percent
    let start = 0;
    const duration = 1000; // 1 second
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = percent / steps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= percent) {
        start = percent;
        clearInterval(timer);
      }
      const angle = (start / 100) * 360;
      circleDiv.style.background = `conic-gradient(var(--primary) 0deg ${angle}deg, var(--surface-light) ${angle}deg 360deg)`;
      
      // Update percentage text
      if (percentText) {
        percentText.textContent = `${Math.floor(start)}%`;
      }
    }, stepTime);
  });
}

// Trigger skill animation when skills section becomes visible
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !animated) {
      animateCircles();
    }
  });
}, { threshold: 0.5 });

if (skillsSection) skillsObserver.observe(skillsSection);

// ===== Portfolio Filtering =====
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

function filterPortfolio(category) {
  portfolioItems.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'block';
      // optional: add fade-in effect
      item.style.animation = 'fadeIn 0.5s ease';
    } else {
      item.style.display = 'none';
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active class
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filterValue = btn.getAttribute('data-filter');
    filterPortfolio(filterValue);
  });
});

// Initialize with 'all'
filterPortfolio('all');

// Simple form submission alert (prevent actual submit)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
  });
}

function filterPortfolio(category) {
  portfolioItems.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'flex';      // ← changed from 'block'
      item.style.animation = 'fadeIn 0.5s ease';
    } else {
      item.style.display = 'none';
    }
  });
}

// ===== Additional smooth effect: Add a tiny fade-in animation for portfolio items =====
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(styleSheet);