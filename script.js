// ===== ECCジュニア キャンペーンページ JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
  // ===== Smooth Scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== Scroll Fade-in Animation =====
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => fadeObserver.observe(el));

  // ===== Sakura Petal Animation (floating particles) =====
  const hero = document.querySelector('.hero');
  if (hero) {
    createSakuraPetals(hero, 8);
  }

  function createSakuraPetals(container, count) {
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.style.cssText = `
        position: absolute;
        width: ${8 + Math.random() * 12}px;
        height: ${8 + Math.random() * 12}px;
        background: radial-gradient(circle, rgba(255,182,193,0.6) 0%, rgba(255,192,203,0.3) 100%);
        border-radius: 50% 0 50% 0;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        opacity: ${0.3 + Math.random() * 0.4};
        pointer-events: none;
        z-index: 1;
        animation: sakuraDrift ${8 + Math.random() * 6}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
      `;
      container.appendChild(petal);
    }
  }

  // Add sakura drift keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes sakuraDrift {
      0% { transform: translate(0, 0) rotate(0deg); opacity: 0.4; }
      25% { transform: translate(30px, 40px) rotate(90deg); opacity: 0.7; }
      50% { transform: translate(-20px, 80px) rotate(180deg); opacity: 0.5; }
      75% { transform: translate(15px, 120px) rotate(270deg); opacity: 0.3; }
      100% { transform: translate(0, 0) rotate(360deg); opacity: 0.4; }
    }
  `;
  document.head.appendChild(style);

  // ===== Number Counter Animation =====
  const counterElements = document.querySelectorAll('.enrollment-amount, .emoney-amount');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const text = el.textContent.replace(/,/g, '');
    const target = parseInt(text, 10);
    if (isNaN(target)) return;

    const duration = 1200;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ===== Header hide/show on scroll =====
  let lastScroll = 0;
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 200) {
      if (currentScroll > lastScroll) {
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s ease';
      } else {
        header.style.transform = 'translateY(0)';
      }
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });

  // ===== Parallax effect on hero images =====
  const heroImages = document.querySelectorAll('.hero-images .img-frame');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    if (scrollY < 600) {
      heroImages.forEach((img, i) => {
        const speed = i === 0 ? 0.05 : 0.08;
        img.style.transform = `rotate(${i === 0 ? -3 : 2}deg) translateY(${scrollY * speed}px)`;
      });
    }
  });

  console.log('🌸 ECCジュニア キャンペーンページ loaded');
});
