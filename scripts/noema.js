(function() {
  'use strict';

  const init = function() {
    initSmoothScroll();
    initNavbarScroll();
    initMagazineAnimation();
    initCreativeCollageAnimation();
  };

  const initSmoothScroll = function() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  };

  const initNavbarScroll = function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    const scrollThreshold = 100;

    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;

      if (currentScroll > scrollThreshold) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  };

  const initMagazineAnimation = function() {
    const magazineImg = document.querySelector('.noema-pillars__magazine-img');
    
    if (!magazineImg) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        } else {
          entry.target.classList.remove('animate-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px'
    });

    observer.observe(magazineImg);
  };

  const initCreativeCollageAnimation = function() {
    const collageWrapper = document.querySelector('.creative-collage');
    
    if (!collageWrapper) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.2, // Trigger when 20% visible
      rootMargin: '0px'
    });

    observer.observe(collageWrapper);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
