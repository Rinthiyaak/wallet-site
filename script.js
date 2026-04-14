/* ============================================
   WALLET SAAS LANDING PAGE — script.js
   ============================================ */

// Smooth scroll for nav links
document.querySelectorAll('a[href="#"]').forEach(link => {
  link.addEventListener('click', e => e.preventDefault());
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(
  '.feature-card, .chart-card, .stat-card, .testimonial-inner, .dashboard-mockup'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Newsletter form
const newsletterBtn = document.querySelector('.newsletter button');
const newsletterInput = document.querySelector('.newsletter input');

if (newsletterBtn && newsletterInput) {
  newsletterBtn.addEventListener('click', () => {
    const email = newsletterInput.value.trim();
    if (email && email.includes('@')) {
      newsletterBtn.textContent = 'Sent ✓';
      newsletterBtn.style.background = '#50c878';
      newsletterInput.value = '';
      setTimeout(() => {
        newsletterBtn.textContent = 'Send';
        newsletterBtn.style.background = '';
      }, 3000);
    } else {
      newsletterInput.style.border = '2px solid #e8734a';
      setTimeout(() => {
        newsletterInput.style.border = 'none';
      }, 2000);
    }
  });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 40) {
    navbar.style.borderBottom = '1px solid #333';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.borderBottom = 'none';
    navbar.style.backdropFilter = 'none';
  }
});

// Button hover ripple effect
document.querySelectorAll('.btn-yellow, .nav-login').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      width: 10px; height: 10px;
      top: ${e.clientY - rect.top - 5}px;
      left: ${e.clientX - rect.left - 5}px;
      animation: ripple 0.6s linear;
      pointer-events: none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to { transform: scale(30); opacity: 0; }
  }
`;
document.head.appendChild(style);
