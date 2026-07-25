/* ==========================================================================
   FLUTTER DEVELOPER PORTFOLIO - JAVASCRIPT (ANIMATIONS & INTERACTIVITY)
   Author: Ahmed Mohamed Mohamed El-Sayed
   Libraries: GSAP, AOS, Typed.js, Vanilla-Tilt, Particles.js
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Background Particles Initialization
  initParticles();

  // 2. GSAP Entrance Animations
  initGSAPAnimations();

  // 3. Typed.js Animated Text Effect
  initTypedText();

  // 4. Vanilla Tilt 3D Effects
  initVanillaTilt();

  // 5. Parallax Mouse Movement on Hero Profile Image
  initMouseParallax();

  // 6. Button Ripple Click Effect
  initButtonRipples();

  // 7. AOS Scroll Animations
  initAOS();

  // 8. Theme Switcher (Dark Default)
  initTheme();

  // 9. Navigation & Scroll Spy
  initNavigation();

  // 10. Scroll Progress Bar
  initScrollProgress();

  // 11. Animated Stats Counter
  initCounters();

  // 12. Contact Form & Toast Notification
  initContactForm();

  // 13. Back to Top Button
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. PARTICLES.JS DYNAMIC BACKGROUND
   -------------------------------------------------------------------------- */
function initParticles() {
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 65, density: { enable: true, value_area: 900 } },
        color: { value: ['#00d2ff', '#0175C2', '#7928CA'] },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: '#0175C2',
          opacity: 0.15,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 160, line_linked: { opacity: 0.35 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }
}

/* --------------------------------------------------------------------------
   2. GSAP ENTRANCE ANIMATIONS
   -------------------------------------------------------------------------- */
function initGSAPAnimations() {
  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.header', {
      y: -80,
      opacity: 0,
      duration: 1
    })
    .from('.hero-text-card', {
      x: -60,
      opacity: 0,
      duration: 1
    }, '-=0.5')
    .from('.hero-profile-wrapper', {
      scale: 0.8,
      opacity: 0,
      duration: 1.2,
      ease: 'back.out(1.7)'
    }, '-=0.8')
    .from('.profile-floating-badge', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2
    }, '-=0.6')
    .from('.stats-strip', {
      y: 40,
      opacity: 0,
      duration: 0.8
    }, '-=0.4');
  }
}

/* --------------------------------------------------------------------------
   3. TYPED.JS ANIMATED TYPING TEXT
   -------------------------------------------------------------------------- */
function initTypedText() {
  const typedElement = document.getElementById('typed-title');
  if (typedElement && typeof Typed !== 'undefined') {
    new Typed('#typed-title', {
      strings: [
        'Junior Flutter Developer',
        'Cross-Platform Engineer',
        'Clean Architecture Specialist',
        'Mobile App UI/UX Specialist'
      ],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 2200,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }
}

/* --------------------------------------------------------------------------
   4. VANILLA TILT 3D EFFECTS
   -------------------------------------------------------------------------- */
function initVanillaTilt() {
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      perspective: 1000,
      gyroscope: true
    });
  }
}

/* --------------------------------------------------------------------------
   5. MOUSE PARALLAX MOVEMENT ON HERO PROFILE IMAGE
   -------------------------------------------------------------------------- */
function initMouseParallax() {
  const heroSection = document.getElementById('home');
  const profileAvatar = document.querySelector('.profile-avatar-box');
  const floatingBadges = document.querySelectorAll('.profile-floating-badge');

  if (!heroSection || !profileAvatar) return;

  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const moveX = (x * 0.035).toFixed(2);
    const moveY = (y * 0.035).toFixed(2);

    profileAvatar.style.transform = `translate3d(${moveX}px, ${moveY}px, 0px)`;

    floatingBadges.forEach((badge, index) => {
      const factor = (index + 1) * 0.02;
      const bx = (x * factor).toFixed(2);
      const by = (y * factor).toFixed(2);
      badge.style.transform = `translate3d(${bx}px, ${by}px, 0px)`;
    });
  });

  heroSection.addEventListener('mouseleave', () => {
    profileAvatar.style.transform = `translate3d(0px, 0px, 0px)`;
    floatingBadges.forEach(badge => {
      badge.style.transform = `translate3d(0px, 0px, 0px)`;
    });
  });
}

/* --------------------------------------------------------------------------
   6. BUTTON RIPPLE EFFECT
   -------------------------------------------------------------------------- */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* --------------------------------------------------------------------------
   7. AOS SCROLL ANIMATIONS
   -------------------------------------------------------------------------- */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60
    });
  }
}

/* --------------------------------------------------------------------------
   8. THEME SWITCHER
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (!themeToggleBtn) return;

  const themeIcon = themeToggleBtn.querySelector('i');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-moon';
      themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      themeIcon.className = 'fa-solid fa-sun';
      themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }
}

/* --------------------------------------------------------------------------
   9. STICKY HEADER & SCROLL SPY NAVIGATION
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.querySelector('.header');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let currentSectionId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   10. SCROLL PROGRESS BAR
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
  });
}

/* --------------------------------------------------------------------------
   11. ANIMATED COUNTERS
   -------------------------------------------------------------------------- */
function initCounters() {
  const counterElements = document.querySelectorAll('.stat-number');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetNum = parseInt(target.getAttribute('data-count') || '0');
        const suffix = target.getAttribute('data-suffix') || '';
        let count = 0;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / (targetNum || 1)));

        const timer = setInterval(() => {
          count += 1;
          target.innerText = `${count}${suffix}`;
          if (count >= targetNum) {
            target.innerText = `${targetNum}${suffix}`;
            clearInterval(timer);
          }
        }, Math.max(stepTime, 30));

        observerInstance.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(counter => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   12. CONTACT FORM & TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const toastMsg = document.getElementById('toastMsg');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');

    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.reset();
      showToast('Message sent successfully! I will get back to you soon.', 'success');
    }, 1500);
  });

  function showToast(message, type = 'success') {
    if (!toastMsg) return;
    const textSpan = toastMsg.querySelector('.toast-text');
    const icon = toastMsg.querySelector('i');

    if (textSpan) textSpan.innerText = message;
    if (icon) {
      icon.className = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation';
    }

    toastMsg.classList.add('show');
    setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 4000);
  }
}

/* --------------------------------------------------------------------------
   13. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
