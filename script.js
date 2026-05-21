/**
 * ============================================================
 *  NIWARA GYM by V3 FITNESS — Premium JavaScript
 *  Vanilla JS · ES6+ · Production-Ready
 * ============================================================
 *
 *  Features Index
 *  ──────────────
 *   1.  Navbar Scroll Effect
 *   2.  Mobile Menu Toggle
 *   3.  Smooth Scroll
 *   4.  Scroll Animations (Intersection Observer)
 *   5.  Animated Counters
 *   6.  Parallax Effect
 *   7.  Gold Particle System (Canvas)
 *   8.  Testimonial Carousel
 *   9.  Gallery Lightbox
 *  10.  BMI Calculator + Gauge
 *  11.  Daily Calorie Calculator + Macros
 *  12.  Water Intake Calculator + Fill Animation
 *  13.  Tool Tabs
 *  14.  Typing Effect (Hero Subtitle)
 *  15.  Scroll Progress Bar
 *  16.  Back-to-Top Button
 *  17.  Lazy Loading Images
 *  18.  Active Nav Highlighting
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ──────────────────────────────────────────────────────────
   *  UTILITY HELPERS
   * ────────────────────────────────────────────────────────── */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const debounce = (fn, wait = 100) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  };

  /* ──────────────────────────────────────────────────────────
   *  1. NAVBAR SCROLL EFFECT
   * ────────────────────────────────────────────────────────── */

  const navbar = $('#navbar');

  const handleNavbarScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ──────────────────────────────────────────────────────────
   *  2. MOBILE MENU TOGGLE
   * ────────────────────────────────────────────────────────── */

  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    $$('a', navMenu).forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }

  /* ──────────────────────────────────────────────────────────
   *  3. SMOOTH SCROLL
   * ────────────────────────────────────────────────────────── */

  const NAVBAR_OFFSET = 80;

  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetEl = $(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const top = targetEl.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ──────────────────────────────────────────────────────────
   *  4. SCROLL ANIMATIONS (Intersection Observer)
   * ────────────────────────────────────────────────────────── */

  const animatedElements = $$('.fade-in-up, .fade-in-left, .fade-in-right');

  // Staggered delays for cards in grid containers
  const grids = $$('.features-grid, .trainers-grid, .gallery-grid, .pricing-grid, .stats-grid, .nutrition-grid, .benefits-grid, .mission-grid');
  grids.forEach((grid) => {
    const cards = $$('.fade-in-up, .fade-in-left, .fade-in-right', grid);
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.12}s`;
    });
  });

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  animatedElements.forEach((el) => scrollObserver.observe(el));

  /* ──────────────────────────────────────────────────────────
   *  5. ANIMATED COUNTERS
   * ────────────────────────────────────────────────────────── */

  const counters = $$('.counter');
  const COUNTER_DURATION = 2000;

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = clamp(elapsed / COUNTER_DURATION, 0, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(easedProgress * target);
      el.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach((c) => counterObserver.observe(c));

  /* ──────────────────────────────────────────────────────────
   *  6. PARALLAX EFFECT
   * ────────────────────────────────────────────────────────── */

  const heroBg = $('.hero-bg');

  const handleParallax = () => {
    if (!heroBg) return;
    const offset = window.scrollY;
    heroBg.style.transform = `translateY(${offset * 0.4}px) scale(1.1)`;
  };

  window.addEventListener('scroll', handleParallax, { passive: true });

  /* ──────────────────────────────────────────────────────────
   *  7. GOLD PARTICLE SYSTEM (Canvas)
   * ────────────────────────────────────────────────────────── */

  const initParticles = () => {
    const hero = $('#hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    Object.assign(canvas.style, {
      position: 'absolute',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '2',
    });

    const particlesContainer = $('#heroParticles');
    if (particlesContainer) {
      particlesContainer.appendChild(canvas);
    } else {
      hero.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    const PARTICLE_COUNT = 50;
    let particles = [];

    const resize = () => {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    };
    resize();
    window.addEventListener('resize', debounce(resize, 200));

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.3,
      drift: Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    });

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * p.drift * 0.02;
        p.phase += 0.02;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.closePath();
      });

      ctx.shadowBlur = 0;
      requestAnimationFrame(animate);
    };

    animate();
  };

  initParticles();

  /* ──────────────────────────────────────────────────────────
   *  8. TESTIMONIAL CAROUSEL
   * ────────────────────────────────────────────────────────── */

  const initCarousel = () => {
    const slider = $('#testimonialSlider');
    if (!slider) return;

    const cards = $$('.testimonial-card', slider);
    if (cards.length === 0) return;

    const dotsContainer = $('#carouselDots');
    const prevBtn = $('#carouselPrev');
    const nextBtn = $('#carouselNext');

    let currentIndex = 0;
    let autoplayTimer = null;
    const AUTO_INTERVAL = 5000;

    // Build dot indicators
    const buildDots = () => {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      cards.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      });
    };

    const goTo = (index) => {
      currentIndex = ((index % cards.length) + cards.length) % cards.length;
      updateSlider();
      resetAutoplay();
    };

    const updateSlider = () => {
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;

      if (dotsContainer) {
        $$('.carousel-dot', dotsContainer).forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      }

      cards.forEach((card, i) => {
        card.classList.toggle('active', i === currentIndex);
      });
    };

    const startAutoplay = () => {
      autoplayTimer = setInterval(() => goTo(currentIndex + 1), AUTO_INTERVAL);
    };

    const resetAutoplay = () => {
      clearInterval(autoplayTimer);
      startAutoplay();
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    // Touch/swipe support
    let touchStartX = 0;
    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(currentIndex + 1) : goTo(currentIndex - 1);
      }
    }, { passive: true });

    buildDots();
    updateSlider();
    startAutoplay();
  };

  initCarousel();

  /* ──────────────────────────────────────────────────────────
   *  9. GALLERY LIGHTBOX
   *  Uses existing HTML lightbox element
   * ────────────────────────────────────────────────────────── */

  const initLightbox = () => {
    const galleryItems = $$('.gallery-item');
    const galleryImages = $$('.gallery-item img');
    if (galleryImages.length === 0) return;

    const lightbox = $('#lightbox');
    const lbImg = $('#lightboxImg');
    const lbClose = $('#lightboxClose');
    const lbPrev = $('#lightboxPrev');
    const lbNext = $('#lightboxNext');

    if (!lightbox || !lbImg) return;

    let currentLbIndex = 0;

    const openLightbox = (index) => {
      currentLbIndex = index;
      const src = galleryImages[index].getAttribute('src');
      const alt = galleryImages[index].getAttribute('alt') || 'Gallery image';
      lbImg.setAttribute('src', src);
      lbImg.setAttribute('alt', alt);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    const navigateLb = (dir) => {
      currentLbIndex = ((currentLbIndex + dir) % galleryImages.length + galleryImages.length) % galleryImages.length;
      const src = galleryImages[currentLbIndex].getAttribute('src');
      const alt = galleryImages[currentLbIndex].getAttribute('alt') || 'Gallery image';
      lbImg.setAttribute('src', src);
      lbImg.setAttribute('alt', alt);
    };

    // Click on gallery items
    galleryItems.forEach((item, i) => {
      item.style.cursor = 'pointer';
      item.addEventListener('click', () => openLightbox(i));
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => navigateLb(-1));
    if (lbNext) lbNext.addEventListener('click', () => navigateLb(1));

    // Close on overlay click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLb(-1);
      if (e.key === 'ArrowRight') navigateLb(1);
    });
  };

  initLightbox();

  /* ──────────────────────────────────────────────────────────
   *  10. BMI CALCULATOR + GAUGE
   *  Matches HTML: #bmiForm, #bmiHeight, #bmiWeight, etc.
   * ────────────────────────────────────────────────────────── */

  const initBMICalculator = () => {
    const form = $('#bmiForm');
    if (!form) return;

    const unitBtnCm = $('#bmiUnitCm');
    const unitBtnFt = $('#bmiUnitFt');
    const heightCmRow = $('#bmiHeightCm');
    const heightFtRow = $('#bmiHeightFt');
    const heightInput = $('#bmiHeight');
    const feetInput = $('#bmiFeet');
    const inchesInput = $('#bmiInches');
    const weightInput = $('#bmiWeight');

    const bmiValue = $('#bmiValue');
    const bmiLabel = $('#bmiLabel');
    const bmiNeedle = $('#bmiNeedle');
    const bmiGauge = $('#bmiGauge');
    const bmiCategory = $('#bmiCategory');
    const bmiSuggestion = $('#bmiSuggestion');
    const bmiResultCard = $('#bmiResultCard');

    let isMetric = true;

    // Unit toggle
    const setUnit = (metric) => {
      isMetric = metric;
      if (unitBtnCm) unitBtnCm.classList.toggle('active', metric);
      if (unitBtnFt) unitBtnFt.classList.toggle('active', !metric);
      if (heightCmRow) heightCmRow.style.display = metric ? '' : 'none';
      if (heightFtRow) heightFtRow.style.display = metric ? 'none' : '';
    };

    if (unitBtnCm) unitBtnCm.addEventListener('click', () => setUnit(true));
    if (unitBtnFt) unitBtnFt.addEventListener('click', () => setUnit(false));

    const getBMICategory = (bmi) => {
      if (bmi < 18.5) return { category: 'Underweight', color: '#3b82f6', advice: 'Focus on strength training and healthy calorie intake.' };
      if (bmi < 25) return { category: 'Normal', color: '#22c55e', advice: 'You are in a healthy range. Stay consistent with workouts.' };
      if (bmi < 30) return { category: 'Overweight', color: '#f97316', advice: 'A fat-loss and cardio-focused routine may help.' };
      return { category: 'Obese', color: '#ef4444', advice: 'Begin with guided workouts and proper nutrition planning.' };
    };

    const animateValue = (el, target, decimals = 1) => {
      const duration = 1500;
      const start = performance.now();
      const tick = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (eased * target).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const animateGauge = (bmi, color) => {
      // Map BMI (10-40) to needle rotation (−135deg to +135deg → 270deg range)
      const ratio = clamp((bmi - 10) / 30, 0, 1);
      const targetDeg = ratio * 270 - 135;

      if (bmiNeedle) {
        bmiNeedle.style.transition = 'transform 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        bmiNeedle.style.transform = `rotate(${targetDeg}deg)`;
      }

      if (bmiGauge) {
        bmiGauge.style.setProperty('--gauge-color', color);
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let heightMeters, weightKg;

      if (isMetric) {
        const cm = parseFloat(heightInput?.value);
        weightKg = parseFloat(weightInput?.value);
        if (isNaN(cm) || isNaN(weightKg) || cm <= 0 || weightKg <= 0) return;
        heightMeters = cm / 100;
      } else {
        const ft = parseFloat(feetInput?.value) || 0;
        const inches = parseFloat(inchesInput?.value) || 0;
        weightKg = parseFloat(weightInput?.value);
        if ((ft <= 0 && inches <= 0) || isNaN(weightKg) || weightKg <= 0) return;
        heightMeters = (ft * 12 + inches) * 2.54 / 100;
      }

      const bmi = weightKg / (heightMeters * heightMeters);
      const { category, color, advice } = getBMICategory(bmi);

      // Update gauge display
      if (bmiValue) animateValue(bmiValue, bmi, 1);
      if (bmiLabel) {
        bmiLabel.textContent = category;
        bmiLabel.style.color = color;
      }

      animateGauge(bmi, color);

      // Show result card
      if (bmiResultCard) {
        bmiResultCard.style.display = 'block';
        if (bmiCategory) {
          bmiCategory.textContent = category;
          bmiCategory.style.color = color;
        }
        if (bmiSuggestion) bmiSuggestion.textContent = advice;
      }
    });
  };

  initBMICalculator();

  /* ──────────────────────────────────────────────────────────
   *  11. DAILY CALORIE CALCULATOR (Mifflin-St Jeor)
   *  Matches HTML: #calorieForm, #calAge, #calHeight, etc.
   * ────────────────────────────────────────────────────────── */

  const initCalorieCalculator = () => {
    const form = $('#calorieForm');
    if (!form) return;

    const resultsGrid = $('#calorieResultsGrid');
    const placeholder = $('#caloriePlaceholder');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const age = parseFloat($('#calAge')?.value);
      const height = parseFloat($('#calHeight')?.value);
      const weight = parseFloat($('#calWeight')?.value);
      const genderEl = $('input[name="calGender"]:checked');
      const activityEl = $('#calActivity');

      if (!genderEl || !activityEl || !activityEl.value) return;
      if (isNaN(age) || isNaN(height) || isNaN(weight)) return;

      const gender = genderEl.value;
      const multiplier = parseFloat(activityEl.value);

      // Mifflin-St Jeor equation
      let bmr = 10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161);
      const tdee = Math.round(bmr * multiplier);
      const weightLoss = tdee - 500;
      const maintenance = tdee;
      const muscleGain = tdee + 300;

      // Update result displays
      const calLoss = $('#calLoss');
      const calMaintain = $('#calMaintain');
      const calGain = $('#calGain');

      if (calLoss) animateCalValue(calLoss, weightLoss);
      if (calMaintain) animateCalValue(calMaintain, maintenance);
      if (calGain) animateCalValue(calGain, muscleGain);

      // Show results, hide placeholder
      if (resultsGrid) resultsGrid.style.display = '';
      if (placeholder) placeholder.style.display = 'none';

      // Animate macro bars
      setTimeout(() => {
        $$('.bar-fill').forEach((bar) => {
          const fill = bar.style.getPropertyValue('--fill');
          if (fill) bar.style.width = fill;
        });
      }, 200);
    });

    const animateCalValue = (el, target) => {
      const duration = 1800;
      const start = performance.now();
      const tick = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
  };

  initCalorieCalculator();

  /* ──────────────────────────────────────────────────────────
   *  12. WATER INTAKE CALCULATOR
   *  Matches HTML: #waterForm, #waterWeight, #waterActivity,
   *  #waterClimate, etc.
   * ────────────────────────────────────────────────────────── */

  const initWaterCalculator = () => {
    const form = $('#waterForm');
    if (!form) return;

    const resultsContent = $('#waterResultsContent');
    const placeholder = $('#waterPlaceholder');
    const waterFill = $('#waterFill');
    const waterLiters = $('#waterLiters');
    const waterGlasses = $('#waterGlasses');
    const waterBottles = $('#waterBottles');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const weight = parseFloat($('#waterWeight')?.value);
      const activityAdj = parseFloat($('#waterActivity')?.value);
      const climateAdj = parseFloat($('#waterClimate')?.value);

      if (isNaN(weight) || weight <= 0) return;

      const base = weight * 0.033;
      const total = base + (activityAdj || 0) + (climateAdj || 0);

      const glasses = Math.round(total / 0.25);
      const bottles = Math.round(total / 0.5);

      // Show results, hide placeholder
      if (resultsContent) resultsContent.style.display = '';
      if (placeholder) placeholder.style.display = 'none';

      // Animate water fill
      const fillPercent = clamp((total / 5) * 100, 5, 100);
      if (waterFill) {
        waterFill.style.transition = 'height 1.5s ease-out';
        waterFill.style.height = fillPercent + '%';
      }

      // Animate numbers
      if (waterLiters) animateWaterValue(waterLiters, total, true);
      if (waterGlasses) animateWaterValue(waterGlasses, glasses, false);
      if (waterBottles) animateWaterValue(waterBottles, bottles, false);
    });

    const animateWaterValue = (el, target, isFloat) => {
      const duration = 1500;
      const start = performance.now();
      const tick = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = isFloat
          ? (eased * target).toFixed(1)
          : Math.round(eased * target);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
  };

  initWaterCalculator();

  /* ──────────────────────────────────────────────────────────
   *  13. TOOL TABS
   *  Matches HTML: .tool-tab[data-tool], .tool-panel IDs
   * ────────────────────────────────────────────────────────── */

  const initToolTabs = () => {
    const tabs = $$('.tool-tab');
    const panels = {
      bmi: $('#bmiPanel'),
      calorie: $('#caloriePanel'),
      water: $('#waterPanel'),
    };

    if (tabs.length === 0) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tool;

        // Deactivate all
        tabs.forEach((t) => t.classList.remove('active'));
        Object.values(panels).forEach((p) => {
          if (p) {
            p.classList.remove('active');
            p.style.display = 'none';
          }
        });

        // Activate clicked tab + panel
        tab.classList.add('active');
        const activePanel = panels[target];
        if (activePanel) {
          activePanel.classList.add('active');
          activePanel.style.display = '';
        }
      });
    });

    // Initialize: show first panel
    Object.values(panels).forEach((p) => {
      if (p && !p.classList.contains('active')) {
        p.style.display = 'none';
      }
    });
  };

  initToolTabs();

  /* ──────────────────────────────────────────────────────────
   *  14. TYPING EFFECT (Hero Subtitle)
   * ────────────────────────────────────────────────────────── */

  const initTypingEffect = () => {
    const el = $('#heroSubtitle');
    if (!el) return;

    const fullText = el.textContent.trim();
    el.textContent = '';
    el.style.borderRight = '2px solid rgba(212,175,55,0.8)';

    let charIndex = 0;
    const TYPING_SPEED = 40;

    const type = () => {
      if (charIndex < fullText.length) {
        el.textContent += fullText.charAt(charIndex);
        charIndex++;
        setTimeout(type, TYPING_SPEED);
      } else {
        let blinks = 0;
        const blinkInterval = setInterval(() => {
          el.style.borderRightColor =
            blinks % 2 === 0 ? 'transparent' : 'rgba(212,175,55,0.8)';
          blinks++;
          if (blinks > 6) {
            clearInterval(blinkInterval);
            el.style.borderRight = 'none';
          }
        }, 400);
      }
    };

    setTimeout(type, 1000);
  };

  initTypingEffect();

  /* ──────────────────────────────────────────────────────────
   *  15. SCROLL PROGRESS BAR
   * ────────────────────────────────────────────────────────── */

  const initScrollProgress = () => {
    const bar = $('#scrollProgress');
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  };

  initScrollProgress();

  /* ──────────────────────────────────────────────────────────
   *  16. BACK-TO-TOP BUTTON
   * ────────────────────────────────────────────────────────── */

  const initBackToTop = () => {
    const btn = $('#backToTop');
    if (!btn) return;

    const toggle = () => {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  initBackToTop();

  /* ──────────────────────────────────────────────────────────
   *  17. LAZY LOADING IMAGES
   * ────────────────────────────────────────────────────────── */

  const initLazyImages = () => {
    const images = $$('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            imageObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '100px' }
    );

    images.forEach((img) => imageObserver.observe(img));
  };

  initLazyImages();

  /* ──────────────────────────────────────────────────────────
   *  18. ACTIVE NAV HIGHLIGHTING
   * ────────────────────────────────────────────────────────── */

  const initActiveNav = () => {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-menu a[href^="#"]');
    if (sections.length === 0 || navLinks.length === 0) return;

    const onScroll = () => {
      const scrollPos = window.scrollY + NAVBAR_OFFSET + 60;
      let currentId = '';

      sections.forEach((section) => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          currentId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  initActiveNav();

  /* ──────────────────────────────────────────────────────────
   *  CONSOLE BRANDING
   * ────────────────────────────────────────────────────────── */

  console.log(
    '%c NIWARA GYM %c by V3 Fitness ',
    'background:#d4af37;color:#000;font-weight:bold;padding:4px 8px;border-radius:4px 0 0 4px;',
    'background:#1a1a1a;color:#d4af37;font-weight:bold;padding:4px 8px;border-radius:0 4px 4px 0;'
  );

}); // end DOMContentLoaded
