(function() {
  'use strict';

  // Sayfa yüklendiğinde tüm fonksiyonları başlat
  const init = function() {
    initSmoothScroll();
    initNavbarScroll();
    initMagazineAnimation();
    initCreativeCollageAnimation();
    initPartnersMarquee();
  };

  // Navigasyon linklerine tıklandığında yumuşak kaydırma efekti ekle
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

  // Sayfa aşağı kaydırıldığında navbar görünümünü güncelle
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

  // Dergi görseli ekrana girdiğinde animasyonu tetikle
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

  // Creative bölümündeki kolaj görseli için giriş animasyonu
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
      threshold: 0.2, // Görselin %20'si göründüğünde başlat
      rootMargin: '0px'
    });

    observer.observe(collageWrapper);
  };

  // İş ortakları logoları için sonsuz kayan şerit (marquee) oluştur
  const initPartnersMarquee = function() {
    const marqueeTrack1 = document.getElementById('partners-marquee-1');
    const marqueeTrack2 = document.getElementById('partners-marquee-2');
    if (!marqueeTrack1 || !marqueeTrack2) return;

    const brands = [
      '1_TVQ.webp', '2_AKCANSA.webp', '3_AND.webp', '4_ASD.webp', '5_AVIVASA.webp',
      '6_BAYER.webp', '7_BSH.webp', '8_CAYKUR.webp', '9_CELEBI.webp', '10_DFDS.webp',
      '11_FKB.webp', '12_FNH.webp', '13_GGD.webp', '14_IDO.webp', '15_IPRAGAZ.webp',
      '16_KONUTDER.webp', '17_KUVEYTTURK.webp', '18_MASTERCARD.webp', '19_METYX.webp',
      '20_MNGKARGO.webp', '21_ONURAIR.webp', '22_OMUD.webp', '23_OPET.webp', '24_PHILIPS.webp',
      '25_PINAR.webp', '26_SANKOENERJI.webp', '27_SP.webp', '28_TEKSAN.webp', '29_TRIPADVISOR.webp',
      '30_TOG.webp', '31_UEDAS.webp', '32_ULUDAGENERJI.webp', '33_UNUCEF.webp', '34_YASED.webp', '35_TURYID.webp'
    ];

    const createLogo = (filename) => {
      const img = document.createElement('img');
      img.src = `media/brands/${filename}`;
      img.alt = filename.split('.')[0].split('_')[1] || 'Partner';
      img.className = 'partner-logo';
      img.loading = 'lazy';
      return img;
    };

    const midpoint = Math.ceil(brands.length / 2);
    const brandsFirst = brands.slice(0, midpoint);
    const brandsSecond = brands.slice(midpoint);

    const loopedFirst = [...brandsFirst, ...brandsFirst];
    const loopedSecond = [...brandsSecond, ...brandsSecond];

    loopedFirst.forEach(brand => {
      marqueeTrack1.appendChild(createLogo(brand));
    });

    loopedSecond.forEach(brand => {
      marqueeTrack2.appendChild(createLogo(brand));
    });
  };

  // DOM tamamen yüklendiğinde başlat
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
