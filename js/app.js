/**
 * ============================================================================
 * INTERACTIVITY CONTROLLER — Lavanya Sachan Portfolio
 * Pure Vanilla JS (No frameworks or third-party runtime dependencies).
 * ============================================================================
 */
(function () {
  var data = window.SITE_CONTENT;
  var renderer = window.PortfolioRenderer;
  if (!data || !renderer) return;

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Theme Toggle (GLOB-1)
     ------------------------------------------------------------------------ */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var themeToggleIcon = document.getElementById('theme-toggle-icon');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var isLight = theme === 'light';
    themeToggleBtn.setAttribute('aria-pressed', String(isLight));
    themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggleIcon.innerHTML = window.getIconSvg(isLight ? 'moon' : 'sun');
    try {
      localStorage.setItem('ls-portfolio-theme', theme);
    } catch (e) {}
  }

  var initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(initialTheme);

  themeToggleBtn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ------------------------------------------------------------------------
     2. Mobile Menu Drawer with Accessible Focus Trap (Section 5.1)
     ------------------------------------------------------------------------ */
  var drawer = document.getElementById('mobile-drawer');
  var menuOpenBtn = document.getElementById('menu-open-btn');
  var menuCloseBtn = document.getElementById('menu-close-btn');
  var lastFocusedBeforeDrawer = null;

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])')
    );
  }

  function openDrawer() {
    lastFocusedBeforeDrawer = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menuCloseBtn.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastFocusedBeforeDrawer) lastFocusedBeforeDrawer.focus();
  }

  menuOpenBtn.addEventListener('click', openDrawer);
  menuCloseBtn.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('[data-drawer-close], .nav-link').forEach(function (el) {
    el.addEventListener('click', closeDrawer);
  });

  drawer.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawer();
      return;
    }
    if (e.key === 'Tab') {
      var focusables = getFocusable(drawer);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     3. Scroll Progress Bar & Scroll-Spy (GLOB-2, GLOB-4)
     ------------------------------------------------------------------------ */
  var progressBar = document.getElementById('scroll-progress-bar');

  function updateScrollProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  var navLinks = document.querySelectorAll('.nav-link[data-nav-target]');
  function setActiveNav(targetId) {
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-nav-target') === targetId);
    });
  }

  var observedSections = document.querySelectorAll('main > section[id]');
  if ('IntersectionObserver' in window) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var group = entry.target.getAttribute('data-nav-group') || entry.target.id;
            setActiveNav(group);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    observedSections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Reveal Animations (GLOB-3) with Stagger
     ------------------------------------------------------------------------ */
  var staggerContainers = document.querySelectorAll(
    '.skills-grid, .interests-grid, .timeline, .resume-summary-grid'
  );
  staggerContainers.forEach(function (group) {
    var children = group.querySelectorAll('.reveal');
    children.forEach(function (child, idx) {
      child.style.setProperty('--reveal-delay', Math.min(idx * 70, 350) + 'ms');
    });
  });

  var revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     5. Hero Typing Animation (HERO-6)
     ------------------------------------------------------------------------ */
  var typingEl = document.getElementById('typing-text');
  var phrases = data.profile.typingPhrases || ['BCA Student'];

  if (!prefersReducedMotion && phrases.length > 1 && typingEl) {
    var phraseIdx = 0;
    var charIdx = phrases[0].length;
    var deleting = false;

    function tickTyping() {
      var current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tickTyping, 1600);
          return;
        }
        setTimeout(tickTyping, 75);
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tickTyping, 320);
          return;
        }
        setTimeout(tickTyping, 42);
      }
    }
    setTimeout(function () {
      deleting = true;
      tickTyping();
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     6. Certificate Category Filters (CERT-3)
     ------------------------------------------------------------------------ */
  function setupTabGroup(containerId, attrName, onSelect) {
    var container = document.getElementById(containerId);
    if (!container) return;

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[' + attrName + ']');
      if (!btn) return;
      onSelect(btn.getAttribute(attrName));
    });

    container.addEventListener('keydown', function (e) {
      var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
      var idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        tabs[(idx + 1) % tabs.length].focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        tabs[(idx - 1 + tabs.length) % tabs.length].focus();
      }
    });
  }

  setupTabGroup('project-filters', 'data-project-filter', function (category) {
    renderer.renderProjectFilters(category);
    renderer.renderProjects(category);
  });

  setupTabGroup('cert-filters', 'data-cert-filter', function (type) {
    renderer.renderCertFilters(type);
    renderer.renderCertificates(type);
  });

  /* ------------------------------------------------------------------------
     7. Learning Journey Expand/Collapse (JOUR-3)
     ------------------------------------------------------------------------ */
  var journeyTimeline = document.getElementById('journey-timeline');
  if (journeyTimeline) {
    journeyTimeline.addEventListener('click', function (e) {
      var btn = e.target.closest('.journey-item__toggle');
      if (!btn) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible Modals & Lightbox (CERT-3, RES-2)
     ------------------------------------------------------------------------ */
  var activeModal = null;
  var lastFocusedBeforeModal = null;

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedBeforeModal = document.activeElement;
    activeModal = modal;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var focusables = getFocusable(modal);
    if (focusables.length) focusables[0].focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModal = null;
    if (lastFocusedBeforeModal) lastFocusedBeforeModal.focus();
  }

  document.addEventListener('click', function (e) {
    var closeTargetId = e.target.closest('[data-modal-close]');
    if (closeTargetId) {
      closeModal(document.getElementById(closeTargetId.getAttribute('data-modal-close')));
      return;
    }

    var projBtn = e.target.closest('[data-open-project]');
    if (projBtn) {
      openProjectModal(projBtn.getAttribute('data-open-project'));
      return;
    }

    var lbCertBtn = e.target.closest('[data-lightbox-cert]');
    if (lbCertBtn) {
      openCertificateLightbox(lbCertBtn.getAttribute('data-lightbox-cert'));
      return;
    }

    if (e.target.closest('#open-resume-preview-btn')) {
      openResumePreviewModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!activeModal) return;
    if (e.key === 'Escape') {
      closeModal(activeModal);
      return;
    }
    if (activeModal.id === 'lightbox-modal') {
      if (e.key === 'ArrowRight') showLightboxItem(lightboxIndex + 1);
      if (e.key === 'ArrowLeft') showLightboxItem(lightboxIndex - 1);
    }
    if (e.key === 'Tab') {
      var focusables = getFocusable(activeModal);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function openProjectModal(id) {
    var proj = (data.projects || []).find(function (p) { return p.id === id; });
    if (!proj) return;
    document.getElementById('detail-modal-badge').textContent = (proj.categories || []).join(' • ');
    document.getElementById('detail-modal-title').textContent = proj.title;

    var featuresHtml = (proj.features || [])
      .map(function (f) { return '<li style="margin-bottom: 0.35rem;">&bull; ' + renderer.esc(f) + '</li>'; })
      .join('');

    document.getElementById('detail-modal-body').innerHTML =
      '<p>' + renderer.esc(proj.description) + '</p>' +
      '<div class="project-detail-fields">' +
      '<div class="project-detail-field"><span class="project-detail-field__label">Problem It Solves</span>' + renderer.renderValue(proj.problem) + '</div>' +
      '<div class="project-detail-field"><span class="project-detail-field__label">Technologies Used</span>' + renderer.esc((proj.technologies || []).join(', ')) + '</div>' +
      '<div class="project-detail-field"><span class="project-detail-field__label">Key Features</span><ul>' + featuresHtml + '</ul></div>' +
      '</div>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">' +
      (renderer.isValidUrl(proj.githubUrl)
        ? '<a class="btn btn--secondary" href="' + renderer.esc(proj.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub Repository</a>'
        : '') +
      (renderer.isValidUrl(proj.demoUrl)
        ? '<a class="btn btn--primary" href="' + renderer.esc(proj.demoUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo</a>'
        : '') +
      '</div>';

    openModal('detail-modal');
  }

  // Lightbox logic
  var lightboxItems = [];
  var lightboxIndex = 0;

  function showLightboxItem(idx) {
    if (!lightboxItems.length) return;
    lightboxIndex = (idx + lightboxItems.length) % lightboxItems.length;
    var item = lightboxItems[lightboxIndex];
    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-img').alt = item.caption;
    document.getElementById('lightbox-caption').textContent = item.caption;
    document.getElementById('lightbox-counter').textContent =
      (lightboxIndex + 1) + ' / ' + lightboxItems.length;
  }

  function openCertificateLightbox(targetSrc) {
    lightboxItems = (data.certificates || [])
      .filter(function (c) { return Boolean(c.image); })
      .map(function (c) { return { src: c.image, caption: c.title + ' (' + c.issuer + ' • ' + c.date + ')' }; });
    if (!lightboxItems.length) return;
    var matchIdx = lightboxItems.findIndex(function (item) { return item.src === targetSrc; });
    document.getElementById('lightbox-title').textContent = 'Certificate Preview';
    showLightboxItem(matchIdx !== -1 ? matchIdx : 0);
    openModal('lightbox-modal');
  }

  document.getElementById('lightbox-prev').addEventListener('click', function () {
    showLightboxItem(lightboxIndex - 1);
  });
  document.getElementById('lightbox-next').addEventListener('click', function () {
    showLightboxItem(lightboxIndex + 1);
  });

  function openResumePreviewModal() {
    var pdf = data.resume.pdfPath;
    if (!pdf) return;
    document.getElementById('resume-viewer-frame').src = pdf;
    var dl = document.getElementById('resume-modal-download');
    dl.href = pdf;
    dl.setAttribute('download', data.resume.downloadFileName || 'Lavanya_Sachan_Resume.pdf');
    document.getElementById('resume-modal-newtab').href = pdf;
    openModal('resume-modal');
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation, Honeypot, Rate Limit & Submission (CON-4..6)
     ------------------------------------------------------------------------ */
  var contactForm = document.getElementById('contact-form');
  var statusBox = document.getElementById('contact-form-status');
  var lastSubmitAt = 0;

  function setFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(errorId);
    if (!input || !err) return;
    err.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateContactForm() {
    var name = document.getElementById('contact-name').value.trim();
    var email = document.getElementById('contact-email').value.trim();
    var subject = document.getElementById('contact-subject').value.trim();
    var message = document.getElementById('contact-message-input').value.trim();
    var valid = true;

    if (name.length < 2 || name.length > 80) {
      setFieldError('contact-name', 'error-name', 'Please enter your full name (2–80 characters).');
      valid = false;
    } else {
      setFieldError('contact-name', 'error-name', '');
    }

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
    if (!emailOk) {
      setFieldError('contact-email', 'error-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('contact-email', 'error-email', '');
    }

    if (subject.length < 3 || subject.length > 120) {
      setFieldError('contact-subject', 'error-subject', 'Please enter a subject (3–120 characters).');
      valid = false;
    } else {
      setFieldError('contact-subject', 'error-subject', '');
    }

    if (message.length < 10 || message.length > 2000) {
      setFieldError('contact-message-input', 'error-message', 'Please enter a message (10–2000 characters).');
      valid = false;
    } else {
      setFieldError('contact-message-input', 'error-message', '');
    }

    return { valid: valid, payload: { name: name, email: email, subject: subject, message: message } };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      statusBox.innerHTML = '';

      // Honeypot check
      var honeypot = document.getElementById('contact-website').value.trim();
      if (honeypot) {
        statusBox.innerHTML =
          '<div class="form-status form-status--success">Thank you for reaching out.</div>';
        return;
      }

      // Rate limit check
      var now = Date.now();
      var cooldownMs = (data.contact.rateLimitSeconds || 30) * 1000;
      if (lastSubmitAt && now - lastSubmitAt < cooldownMs) {
        var waitSec = Math.ceil((cooldownMs - (now - lastSubmitAt)) / 1000);
        statusBox.innerHTML =
          '<div class="form-status form-status--error">Please wait ' + waitSec +
          ' seconds before sending another message.</div>';
        return;
      }

      var result = validateContactForm();
      if (!result.valid) {
        statusBox.innerHTML =
          '<div class="form-status form-status--error">Please fix the highlighted fields above.</div>';
        return;
      }

      var endpoint = (data.contact.endpoint || '').trim();
      if (!endpoint) {
        var fallbackEmail = data.social && data.social.email ? data.social.email.trim() : '';
        statusBox.innerHTML =
          '<div class="form-status form-status--error">' +
          'Online form delivery is not configured yet' +
          (fallbackEmail
            ? ' — please email directly at <a href="mailto:' + renderer.esc(fallbackEmail) + '">' + renderer.esc(fallbackEmail) + '</a>.'
            : ' — please reach out via the direct channels.') +
          '</div>';
        return;
      }

      var submitBtn = document.getElementById('contact-submit-btn');
      submitBtn.disabled = true;

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(result.payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed with status ' + res.status);
          lastSubmitAt = Date.now();
          contactForm.reset();
          statusBox.innerHTML =
            '<div class="form-status form-status--success">Thank you! Your message has been sent successfully.</div>';
        })
        .catch(function () {
          statusBox.innerHTML =
            '<div class="form-status form-status--error">Sorry, the message could not be delivered right now. Please try again later.</div>';
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }

  /* ------------------------------------------------------------------------
     10. Interactive Cursor Spotlight on Glass Cards
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest('.glass-card--interactive');
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     11. Lightweight Hero Particle Constellation Animation
     ------------------------------------------------------------------------ */
  var heroBg = document.querySelector('.hero__bg');
  if (heroBg && !prefersReducedMotion) {
    var canvas = document.createElement('canvas');
    canvas.className = 'hero__canvas';
    canvas.setAttribute('aria-hidden', 'true');
    heroBg.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (ctx) {
      var particles = [];
      var pointer = { x: null, y: null };
      var rafId = null;

      function resizeCanvas() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = heroBg.clientWidth;
        var h = heroBg.clientHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        var count = w < 640 ? 18 : 34;
        particles = [];
        for (var i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.8 + 1.1,
            hue: i % 2 === 0 ? '139, 92, 246' : '34, 211, 238'
          });
        }
      }

      function drawParticles() {
        if (document.hidden) {
          rafId = requestAnimationFrame(drawParticles);
          return;
        }
        var w = heroBg.clientWidth;
        var h = heroBg.clientHeight;
        ctx.clearRect(0, 0, w, h);

        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          if (pointer.x !== null) {
            var dx = p.x - pointer.x;
            var dy = p.y - pointer.y;
            var distSq = dx * dx + dy * dy;
            if (distSq < 12000 && distSq > 1) {
              var force = (12000 - distSq) / 12000;
              p.x += (dx / Math.sqrt(distSq)) * force * 1.4;
              p.y += (dy / Math.sqrt(distSq)) * force * 1.4;
            }
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + p.hue + ', 0.65)';
          ctx.fill();

          for (var j = i + 1; j < particles.length; j++) {
            var q = particles[j];
            var lx = p.x - q.x;
            var ly = p.y - q.y;
            var d = Math.sqrt(lx * lx + ly * ly);
            if (d < 125) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = 'rgba(139, 92, 246, ' + ((1 - d / 125) * 0.22) + ')';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
        rafId = requestAnimationFrame(drawParticles);
      }

      var heroEl = document.getElementById('home');
      if (heroEl) {
        heroEl.addEventListener('pointermove', function (e) {
          var rect = heroBg.getBoundingClientRect();
          pointer.x = e.clientX - rect.left;
          pointer.y = e.clientY - rect.top;
        }, { passive: true });
        heroEl.addEventListener('pointerleave', function () {
          pointer.x = null;
          pointer.y = null;
        });
      }

      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();
      rafId = requestAnimationFrame(drawParticles);
    }
  }

  /* ------------------------------------------------------------------------
     12. Custom Smooth Cursor Follower & Hover State Effect
     ------------------------------------------------------------------------ */
  if (
    !prefersReducedMotion &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    var cursorAura = document.createElement('div');
    cursorAura.className = 'cursor-aura';
    cursorAura.setAttribute('aria-hidden', 'true');

    var cursorRing = document.createElement('div');
    cursorRing.className = 'cursor-ring';
    cursorRing.setAttribute('aria-hidden', 'true');

    document.body.appendChild(cursorAura);
    document.body.appendChild(cursorRing);

    var targetX = -200;
    var targetY = -200;
    var ringX = -200;
    var ringY = -200;
    var auraX = -200;
    var auraY = -200;
    var cursorVisible = false;
    var cursorRaf = null;

    function updateCursorLoop() {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      auraX += (targetX - auraX) * 0.12;
      auraY += (targetY - auraY) * 0.12;

      cursorRing.style.transform = 'translate3d(' + ringX + 'px, ' + ringY + 'px, 0)';
      cursorAura.style.transform = 'translate3d(' + auraX + 'px, ' + auraY + 'px, 0)';

      if (
        cursorVisible ||
        Math.abs(targetX - ringX) > 0.2 ||
        Math.abs(targetY - ringY) > 0.2
      ) {
        cursorRaf = requestAnimationFrame(updateCursorLoop);
      } else {
        cursorRaf = null;
      }
    }

    function updateCursorHoverState(target) {
      cursorRing.classList.remove('is-hover-interactive', 'is-hover-card', 'is-hover-text');
      if (!target || typeof target.closest !== 'function') return;

      if (target.closest('input, textarea, select')) {
        cursorRing.classList.add('is-hover-text');
      } else if (
        target.closest(
          'a, button, [role="tab"], .social-pill, .filter-tab, .nav-link, .journey-item__toggle'
        )
      ) {
        cursorRing.classList.add('is-hover-interactive');
      } else if (
        target.closest(
          '.glass-card--interactive, .info-stat-card, .resume-block, .skill-pill, .chip'
        )
      ) {
        cursorRing.classList.add('is-hover-card');
      }
    }

    document.addEventListener(
      'pointermove',
      function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!cursorVisible) {
          cursorVisible = true;
          ringX = targetX;
          ringY = targetY;
          auraX = targetX;
          auraY = targetY;
          cursorRing.classList.add('is-visible');
          cursorAura.classList.add('is-visible');
        }
        updateCursorHoverState(e.target);
        if (!cursorRaf) {
          cursorRaf = requestAnimationFrame(updateCursorLoop);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      cursorRing.classList.add('is-pressed');
    });

    document.addEventListener('pointerup', function () {
      cursorRing.classList.remove('is-pressed');
    });

    document.documentElement.addEventListener('mouseleave', function () {
      cursorVisible = false;
      cursorRing.classList.remove('is-visible', 'is-pressed');
      cursorAura.classList.remove('is-visible');
    });
  }
})();
