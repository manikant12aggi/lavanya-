/**
 * ============================================================================
 * DOM RENDERER — Lavanya Sachan Portfolio
 * Populates all 13 sections dynamically from window.SITE_CONTENT.
 * ============================================================================
 */
(function () {
  var data = window.SITE_CONTENT;
  if (!data) return;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isValidUrl(url) {
    if (!url || typeof url !== 'string') return false;
    var trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed);
  }

  function isPlaceholderVal(val) {
    return typeof val === 'string' && /to be updated/i.test(val.trim());
  }

  function renderValue(val) {
    if (isPlaceholderVal(val)) {
      return '<span class="placeholder-text">' + esc(val) + '</span>';
    }
    return esc(val);
  }

  function renderProfilePhoto(containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    if (data.profile.photo) {
      el.classList.add('profile-frame__media--photo');
      var priorityAttr = containerId === 'hero-photo-container' ? ' fetchpriority="high"' : '';
      el.innerHTML =
        '<img src="' + esc(data.profile.photo) + '" alt="' + esc(data.profile.photoAlt) + '" loading="eager"' + priorityAttr + ' width="340" height="425">';
      var img = el.querySelector('img');
      if (img) {
        img.addEventListener('error', function () {
          el.classList.remove('profile-frame__media--photo');
          renderPhotoFallback(el);
        });
      }
    } else {
      el.classList.remove('profile-frame__media--photo');
      renderPhotoFallback(el);
    }
  }

  function renderPhotoFallback(el) {
    el.innerHTML =
      '<div class="profile-placeholder-avatar" aria-hidden="true">' + esc(data.profile.initials) + '</div>' +
      '<p style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.35rem;">' + esc(data.profile.name) + '</p>' +
      '<p style="font-size: var(--text-xs); color: var(--text-muted); margin: 0;">Profile photo coming soon</p>';
  }

  function renderHeroAndAbout() {
    document.getElementById('hero-name').textContent = data.profile.name;
    document.getElementById('hero-role').textContent = data.profile.role;
    document.getElementById('hero-batch-badge').textContent = 'Batch ' + data.profile.batch;
    document.getElementById('hero-hackathons-badge').textContent =
      data.hackathons.length + ' Hackathons';
    document.getElementById('hero-tagline').textContent = data.profile.tagline;
    document.getElementById('hero-intro').textContent = data.profile.heroIntro;

    document.getElementById('hero-explore-icon').innerHTML = window.getIconSvg('arrowDown');
    document.getElementById('hero-resume-icon').innerHTML = window.getIconSvg('download');
    document.getElementById('menu-open-icon').innerHTML = window.getIconSvg('menu');
    document.getElementById('menu-close-icon').innerHTML = window.getIconSvg('close');
    document.getElementById('back-to-top-icon').innerHTML = window.getIconSvg('arrowUp');
    document.getElementById('contact-submit-icon').innerHTML = window.getIconSvg('send');

    document.querySelectorAll('[data-close-icon]').forEach(function (node) {
      node.innerHTML = window.getIconSvg('close');
    });

    renderProfilePhoto('hero-photo-container');
    renderProfilePhoto('about-photo-container');

    // Hero social icons: real link if supplied, disabled with tooltip if missing (Rule 4 + HERO-5)
    var socialDefs = [
      { key: 'github', label: 'GitHub', icon: 'github' },
      { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin' }
    ];

    var heroSocialHtml = socialDefs
      .map(function (s) {
        var url = data.social[s.key];
        if (isValidUrl(url)) {
          return (
            '<a class="social-pill" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
            window.getIconSvg(s.icon) + '<span>' + esc(s.label) + '</span></a>'
          );
        }
        return (
          '<span class="tooltip-wrap" data-tooltip="' + esc(s.label) + ' link coming soon">' +
          '<button type="button" class="social-pill" aria-disabled="true" disabled>' +
          window.getIconSvg(s.icon) + '<span>' + esc(s.label) + '</span></button></span>'
        );
      })
      .join('');
    document.getElementById('hero-social-row').innerHTML = heroSocialHtml;

    // About statement & details
    document.getElementById('about-personal-statement').textContent = data.profile.personalStatement;
    document.getElementById('about-details-container').innerHTML = data.profile.aboutDetails
      .map(function (p) {
        return '<p>' + esc(p) + '</p>';
      })
      .join('');

    document.getElementById('about-info-cards').innerHTML = data.profile.infoCards
      .map(function (card) {
        return (
          '<div class="glass-card info-stat-card">' +
          '<div class="info-stat-card__label">' + esc(card.label) + '</div>' +
          '<div class="info-stat-card__value">' + renderValue(card.value) + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderEducation() {
    var root = document.getElementById('education-timeline');
    root.innerHTML = data.education
      .map(function (ed) {
        var courseworkHtml = (ed.coursework || [])
          .map(function (course) {
            return '<span class="chip">' + esc(course) + '</span>';
          })
          .join('');
        return (
          '<article class="glass-card timeline-item reveal">' +
          '<div class="timeline-item__top">' +
          '<div>' +
          '<h3 style="margin-bottom: 0.25rem;">' + esc(ed.degree) + '</h3>' +
          '<p style="margin: 0 0 0.2rem; font-weight: 500;">College: ' + renderValue(ed.institution) + '</p>' +
          (ed.university ? '<p style="margin: 0; font-size: var(--text-sm); color: var(--text-muted);">University: ' + renderValue(ed.university) + '</p>' : '') +
          '</div>' +
          '<div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">' +
          '<span class="badge badge--cyan">Batch ' + esc(ed.batch) + '</span>' +
          '<span class="badge">' + esc(ed.status) + '</span>' +
          (ed.placeholder ? '<span class="badge badge--placeholder">Details Editable</span>' : '') +
          '</div>' +
          '</div>' +
          '<div class="timeline-item__meta">' +
          '<span><strong>Academic Year:</strong> ' + renderValue(ed.academicYear) + '</span>' +
          '<span><strong>Academic Achievements:</strong> ' + renderValue(ed.achievements) + '</span>' +
          '</div>' +
          '<div>' +
          '<strong style="font-size: var(--text-sm);">Relevant Coursework:</strong>' +
          '<div class="chip-list">' + courseworkHtml + '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderSkills() {
    var root = document.getElementById('skills-grid');
    root.innerHTML = data.skills
      .map(function (group) {
        var itemsHtml = group.items
          .map(function (skill) {
            var hasProf = typeof skill.proficiency === 'number' &&
              skill.proficiency >= 0 &&
              skill.proficiency <= 100;
            return (
              '<div class="skill-pill">' +
              '<div class="skill-pill__row">' +
              '<span class="skill-pill__name">' +
              window.getIconSvg(skill.icon || 'code') +
              '<span>' + esc(skill.name) + '</span>' +
              '</span>' +
              (hasProf
                ? '<span style="font-size: var(--text-xs); color: var(--accent-cyan-text); font-weight: 600;">' +
                  skill.proficiency + '%</span>'
                : '') +
              '</div>' +
              '<div class="skill-progress' + (hasProf ? ' is-visible' : '') + '"' +
              (hasProf ? ' role="progressbar" aria-valuenow="' + skill.proficiency + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(skill.name) + ' proficiency"' : ' aria-hidden="true"') +
              '>' +
              '<div class="skill-progress__fill" style="width: ' + (hasProf ? skill.proficiency + '%' : '0%') + ';"></div>' +
              '</div>' +
              '</div>'
            );
          })
          .join('');

        return (
          '<article class="glass-card glass-card--interactive skill-category-card reveal">' +
          '<div class="skill-category-card__head">' +
          '<div class="icon-box">' + window.getIconSvg(group.icon || 'code') + '</div>' +
          '<h3 style="margin: 0; font-size: var(--text-xl);">' + esc(group.category) + '</h3>' +
          '</div>' +
          '<div class="skill-items">' + itemsHtml + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderProjectFilters(activeCategory) {
    var filterBar = document.getElementById('project-filters');
    if (!filterBar || !data.projectCategories) return;
    filterBar.innerHTML = data.projectCategories
      .map(function (cat) {
        var active = cat === activeCategory;
        return (
          '<button type="button" role="tab" class="filter-tab' + (active ? ' is-active' : '') +
          '" aria-selected="' + active + '" data-project-filter="' + esc(cat) + '">' +
          esc(cat) + '</button>'
        );
      })
      .join('');
  }

  function renderProjects(activeCategory) {
    var root = document.getElementById('projects-grid');
    if (!root) return;
    var allProjects = data.projects || [];
    var list = activeCategory === 'All'
      ? allProjects
      : allProjects.filter(function (p) {
          return (p.categories || []).indexOf(activeCategory) !== -1;
        });

    if (!list.length) {
      root.innerHTML =
        '<div class="glass-card empty-state-card" style="grid-column: 1 / -1;">' +
        '<h3>No Projects in "' + esc(activeCategory) + '" Yet</h3>' +
        '<p>Completed projects in this category will appear here as they are added.</p>' +
        '</div>';
      return;
    }

    root.innerHTML = list
      .map(function (proj) {
        var hasGit = isValidUrl(proj.githubUrl);
        var hasDemo = isValidUrl(proj.demoUrl);
        var thumbClass = proj.thumbnail
          ? 'project-card__thumb project-card__thumb--has-img'
          : 'project-card__thumb';
        var thumbHtml = proj.thumbnail
          ? '<img src="' + esc(proj.thumbnail) + '" alt="' + esc(proj.title) + ' preview" loading="lazy">'
          : window.getIconSvg(proj.thumbIcon || 'image') +
            '<span>' + esc(proj.thumbLabel || 'Thumbnail Placeholder') + '</span>';

        return (
          '<article class="glass-card glass-card--interactive project-card reveal is-visible">' +
          '<div class="' + thumbClass + '" data-thumb-icon="' + esc(proj.thumbIcon || 'image') + '" data-thumb-label="' + esc(proj.thumbLabel || 'Thumbnail Placeholder') + '">' + thumbHtml + '</div>' +
          '<div class="project-card__body">' +
          '<div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">' +
          (proj.placeholder ? '<span class="badge badge--placeholder">Editable Placeholder</span>' : '') +
          (proj.categories || []).map(function (c) {
            return '<span class="badge badge--cyan">' + esc(c) + '</span>';
          }).join('') +
          '</div>' +
          '<h3 style="margin: 0;">' + esc(proj.title) + '</h3>' +
          '<p style="font-size: var(--text-sm);">' + esc(proj.description) + '</p>' +
          '<p style="font-size: var(--text-xs); margin: 0;"><strong>Problem:</strong> ' + renderValue(proj.problem) + '</p>' +
          '<div class="chip-list">' +
          (proj.technologies || []).map(function (t) {
            return '<span class="chip">' + esc(t) + '</span>';
          }).join('') +
          '</div>' +
          '<div class="project-card__actions">' +
          '<button type="button" class="btn btn--secondary btn--sm" data-open-project="' + esc(proj.id) + '">' +
          window.getIconSvg('eye') + '<span>Details</span></button>' +
          (hasGit
            ? '<a class="btn btn--secondary btn--sm" href="' + esc(proj.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
              window.getIconSvg('github') + '<span>GitHub</span></a>'
            : '') +
          (hasDemo
            ? '<a class="btn btn--primary btn--sm" href="' + esc(proj.demoUrl) + '" target="_blank" rel="noopener noreferrer">' +
              window.getIconSvg('external') + '<span>Live Demo</span></a>'
            : '') +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    root.querySelectorAll('.project-card__thumb--has-img img').forEach(function (img) {
      img.addEventListener('error', function () {
        var box = img.parentElement;
        if (!box) return;
        box.classList.remove('project-card__thumb--has-img');
        box.innerHTML =
          window.getIconSvg(box.getAttribute('data-thumb-icon') || 'image') +
          '<span>' + esc(box.getAttribute('data-thumb-label') || 'Thumbnail Placeholder') + '</span>';
      });
    });
  }

  function renderCertFilters(activeType) {
    var filterBar = document.getElementById('cert-filters');
    filterBar.innerHTML = data.certificateTypes
      .map(function (type) {
        var active = type === activeType;
        return (
          '<button type="button" role="tab" class="filter-tab' + (active ? ' is-active' : '') +
          '" aria-selected="' + active + '" data-cert-filter="' + esc(type) + '">' +
          esc(type) + '</button>'
        );
      })
      .join('');
  }

  function renderCertificates(activeType) {
    var root = document.getElementById('certs-container');
    var list = activeType === 'All'
      ? data.certificates
      : data.certificates.filter(function (c) {
          return c.type === activeType;
        });

    if (!list.length) {
      root.innerHTML =
        '<div class="glass-card empty-state-card reveal is-visible">' +
        '<div class="icon-box" style="margin: 0 auto 1rem;">' + window.getIconSvg('award') + '</div>' +
        '<span class="badge badge--placeholder" style="margin-bottom: 0.75rem;">To Be Updated</span>' +
        '<h3>Certificates &amp; Achievements</h3>' +
        '<p>Verified certificates, technical workshops, and achievements will appear here as they are added.</p>' +
        '</div>';
      return;
    }

    root.innerHTML =
      '<div class="certs-grid">' +
      list
        .map(function (cert) {
          var hasVerify = isValidUrl(cert.verifyUrl);
          var previewClass = cert.image
            ? 'cert-card__preview cert-card__preview--has-img'
            : 'cert-card__preview';
          var previewInner = cert.image
            ? '<button type="button" class="cert-card__img-btn" data-lightbox-cert="' + esc(cert.image) + '" aria-label="Preview ' + esc(cert.title) + ' certificate">' +
              '<img src="' + esc(cert.image) + '" alt="' + esc(cert.title) + ' certificate" loading="lazy"></button>'
            : window.getIconSvg('award') + '<span>Certificate Image Pending</span>';
          return (
            '<article class="glass-card glass-card--interactive cert-card reveal is-visible">' +
            '<div class="' + previewClass + '">' + previewInner + '</div>' +
            '<div class="cert-card__body">' +
            '<span class="badge badge--cyan" style="align-self: flex-start;">' + esc(cert.type) + '</span>' +
            '<h3 style="margin: 0;">' + esc(cert.title) + '</h3>' +
            '<p style="font-size: var(--text-sm); font-weight: 500; margin: 0;">' + esc(cert.issuer) + ' &bull; ' + esc(cert.date) + '</p>' +
            (cert.description
              ? '<p style="font-size: var(--text-sm); margin: 0;">' + esc(cert.description) + '</p>'
              : '') +
            '<div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: auto; padding-top: 0.5rem;">' +
            (cert.image
              ? '<button type="button" class="btn btn--secondary btn--sm" data-lightbox-cert="' + esc(cert.image) + '">' +
                window.getIconSvg('eye') + '<span>Preview</span></button>'
              : '') +
            (hasVerify
              ? '<a class="btn btn--primary btn--sm" href="' + esc(cert.verifyUrl) + '" target="_blank" rel="noopener noreferrer">Verify</a>'
              : '') +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';
  }

  function renderExperience() {
    var headingIconEl = document.getElementById('experience-heading-icon');
    if (headingIconEl) {
      headingIconEl.innerHTML = window.getIconSvg('crown');
    }
    var subtitleEl = document.getElementById('experience-subtitle');
    if (subtitleEl && data.experience && data.experience.subtitle) {
      subtitleEl.textContent = data.experience.subtitle;
    }

    var root = document.getElementById('experience-timeline');
    var entries = (data.experience && data.experience.items ? data.experience.items : []).slice();

    if (!entries.length) {
      root.innerHTML =
        '<div class="glass-card empty-state-card">' +
        '<h3>Experience &amp; Leadership</h3>' +
        '<p>Leadership and activity entries will appear here as they are added.</p>' +
        '</div>';
      return;
    }

    root.innerHTML = entries
      .map(function (item) {
        var logoHtml = item.logo
          ? '<div class="org-logo-box org-logo-box--filled" data-initials="' + esc(item.organizationInitials || 'ORG') + '">' +
            '<img src="' + esc(item.logo) + '" alt="' + esc(item.organization) + ' logo" loading="lazy">' +
            '</div>'
          : '<div class="org-logo-box">' +
            '<span class="org-logo-box__initials">' + esc(item.organizationInitials || 'ORG') + '</span>' +
            '<span class="org-logo-box__hint">Logo</span>' +
            '</div>';

        var orgHtml = isValidUrl(item.organizationUrl)
          ? '<a class="experience-card__org-link" href="' + esc(item.organizationUrl) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>' + esc(item.organization) + '</span>' +
            window.getIconSvg('external') +
            '</a>'
          : '<span class="experience-card__org-name">' + esc(item.organization) + '</span>';

        var institutionHtml = item.institution
          ? '<span aria-hidden="true">&bull;</span>' +
            '<span class="experience-card__institution">' +
            window.getIconSvg('building') +
            '<span>' + esc(item.institution) + '</span>' +
            '</span>'
          : '';

        var respList = Array.isArray(item.responsibilities) ? item.responsibilities : [];
        var respHtml = respList.length
          ? '<div>' +
            '<h4 class="experience-card__resp-title">Key Responsibilities</h4>' +
            '<ul class="responsibilities-list">' +
            respList
              .map(function (point) {
                return (
                  '<li class="responsibilities-list__item">' +
                  '<span class="responsibilities-list__icon" aria-hidden="true">' +
                  window.getIconSvg('checkCircle') +
                  '</span>' +
                  '<span>' + esc(point) + '</span>' +
                  '</li>'
                );
              })
              .join('') +
            '</ul>' +
            '</div>'
          : '';

        return (
          '<article class="glass-card glass-card--interactive timeline-item experience-card reveal" id="' + esc(item.id || '') + '">' +
          '<div class="experience-card__header">' +
          '<div class="experience-card__identity">' +
          logoHtml +
          '<div>' +
          '<h3 class="experience-card__position"><span class="gradient-text">' + esc(item.position) + '</span></h3>' +
          '<div class="experience-card__org-row">' + orgHtml + institutionHtml + '</div>' +
          '</div>' +
          '</div>' +
          '<div class="experience-card__badges">' +
          '<span class="badge badge--leadership">' +
          window.getIconSvg(item.icon || 'crown') +
          '<span>' + esc(item.experienceType || 'Creative Leadership') + '</span>' +
          '</span>' +
          '<span class="badge badge--cyan">' + renderValue(item.date) + '</span>' +
          (item.placeholderDate ? '<span class="badge badge--placeholder">Date Editable</span>' : '') +
          '</div>' +
          '</div>' +
          '<p class="experience-card__desc">' + esc(item.description) + '</p>' +
          respHtml +
          '</article>'
        );
      })
      .join('');

    // Graceful fallback if a supplied logo image fails to load
    root.querySelectorAll('.org-logo-box--filled img').forEach(function (img) {
      img.addEventListener('error', function () {
        var box = img.parentElement;
        if (!box) return;
        var initials = box.getAttribute('data-initials') || 'ORG';
        box.classList.remove('org-logo-box--filled');
        box.innerHTML =
          '<span class="org-logo-box__initials">' + esc(initials) + '</span>' +
          '<span class="org-logo-box__hint">Logo</span>';
      });
    });
  }

  function renderInterests() {
    var root = document.getElementById('interests-grid');
    root.innerHTML = data.interests
      .map(function (item) {
        return (
          '<article class="glass-card glass-card--interactive interest-card reveal">' +
          '<div class="icon-box">' + window.getIconSvg(item.icon || 'sparkles') + '</div>' +
          '<h3 style="margin: 0; font-size: var(--text-lg);">' + esc(item.title) + '</h3>' +
          '<p style="margin: 0; font-size: var(--text-sm);">' + esc(item.description) + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderJourney() {
    var root = document.getElementById('journey-timeline');
    root.innerHTML = data.learningJourney
      .map(function (step, idx) {
        var panelId = 'journey-panel-' + idx;
        var stepNum = idx + 1 < 10 ? '0' + (idx + 1) : String(idx + 1);
        return (
          '<article class="glass-card glass-card--interactive timeline-item reveal">' +
          '<button type="button" class="journey-item__toggle" aria-expanded="false" aria-controls="' + panelId + '">' +
          '<div>' +
          '<span class="badge badge--cyan" style="margin-bottom: 0.45rem;">Milestone ' + stepNum + '</span>' +
          '<h3 style="margin: 0 0 0.25rem;">' + esc(step.title) + '</h3>' +
          '<p style="margin: 0; font-size: var(--text-sm);">' + esc(step.summary) + '</p>' +
          '</div>' +
          '<span class="icon-box" aria-hidden="true">' + window.getIconSvg('chevronDown') + '</span>' +
          '</button>' +
          '<div class="journey-item__details" id="' + panelId + '" hidden>' +
          '<p style="margin: 0; font-size: var(--text-sm);">' + esc(step.details) + '</p>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderResume() {
    var hasPdf = Boolean(data.resume.pdfPath && data.resume.pdfPath.trim());
    var heroResumeBtn = document.getElementById('hero-resume-btn');
    var heroResumeWrap = document.getElementById('hero-resume-wrap');

    if (hasPdf) {
      heroResumeBtn.setAttribute('href', data.resume.pdfPath);
      heroResumeBtn.setAttribute('download', data.resume.downloadFileName || 'Lavanya_Sachan_Resume.pdf');
      heroResumeBtn.removeAttribute('aria-disabled');
      heroResumeWrap.removeAttribute('data-tooltip');
    } else {
      heroResumeBtn.setAttribute('aria-disabled', 'true');
      heroResumeWrap.setAttribute('data-tooltip', 'Resume PDF has not been uploaded yet');
    }

    var actionsBar = document.getElementById('resume-actions-bar');
    if (hasPdf) {
      actionsBar.innerHTML =
        '<a class="btn btn--primary" href="' + esc(data.resume.pdfPath) + '" download="' +
        esc(data.resume.downloadFileName || 'Lavanya_Sachan_Resume.pdf') + '">' +
        window.getIconSvg('download') + '<span>Download Resume</span></a>' +
        '<button type="button" class="btn btn--secondary" id="open-resume-preview-btn">' +
        window.getIconSvg('eye') + '<span>Preview Resume</span></button>' +
        '<a class="btn btn--secondary" href="resume-template.html">' +
        window.getIconSvg('fileText') + '<span>ATS Resume Template</span></a>';
    } else {
      actionsBar.innerHTML =
        '<span class="tooltip-wrap" data-tooltip="Resume PDF has not been uploaded yet">' +
        '<button type="button" class="btn btn--primary" disabled>' +
        window.getIconSvg('download') + '<span>Download Resume</span></button></span>' +
        '<span class="tooltip-wrap" data-tooltip="Resume preview enables automatically once a PDF is uploaded">' +
        '<button type="button" class="btn btn--secondary" disabled>' +
        window.getIconSvg('eye') + '<span>Preview Resume</span></button></span>' +
        '<a class="btn btn--secondary" href="resume-template.html">' +
        window.getIconSvg('fileText') + '<span>Open ATS Resume Template</span></a>' +
        '<span class="badge badge--placeholder">Resume PDF coming soon</span>';
    }

    // Summary blocks pulled directly from single data source (RES-3)
    var skillsList = data.skills
      .map(function (cat) {
        return '<p style="font-size: var(--text-sm); margin-bottom: 0.45rem;"><strong>' + esc(cat.category) + ':</strong> ' +
          esc(cat.items.map(function (i) { return i.name; }).join(', ')) + '</p>';
      })
      .join('');

    var ed = data.education[0];
    var summaryRoot = document.getElementById('resume-summary-grid');
    summaryRoot.innerHTML =
      '<article class="glass-card resume-block reveal">' +
      '<h3 class="resume-block__title">Professional Summary</h3>' +
      '<p style="font-size: var(--text-sm); margin: 0;">' + esc(data.resume.professionalSummary) + '</p>' +
      '</article>' +

      '<article class="glass-card resume-block reveal">' +
      '<h3 class="resume-block__title">Education</h3>' +
      '<p style="font-size: var(--text-sm); margin-bottom: 0.35rem;"><strong>' + esc(ed.degree) + '</strong> (Batch ' + esc(ed.batch) + ')</p>' +
      '<p style="font-size: var(--text-sm); margin-bottom: 0.35rem;">' + renderValue(ed.institution) + (ed.university ? ' (' + renderValue(ed.university) + ')' : '') + ' &bull; ' + esc(ed.status) + '</p>' +
      '<p style="font-size: var(--text-xs); margin: 0;">Coursework: ' + esc(ed.coursework.join(', ')) + '</p>' +
      '</article>' +

      '<article class="glass-card resume-block reveal">' +
      '<h3 class="resume-block__title">Technical Skills</h3>' +
      skillsList +
      '</article>' +

      '<article class="glass-card resume-block reveal">' +
      '<h3 class="resume-block__title">Leadership, Projects &amp; Certifications</h3>' +
      '<p style="font-size: var(--text-sm); margin-bottom: 0.4rem;"><strong>Leadership:</strong> ' +
      ((data.experience && data.experience.items && data.experience.items.length)
        ? esc(data.experience.items.map(function (i) { return i.position + ' (' + i.organization + ')'; }).join(', '))
        : 'Pending') + '</p>' +
      '<p style="font-size: var(--text-sm); margin-bottom: 0.4rem;"><strong>Projects:</strong> ' +
      ((data.projects && data.projects.length)
        ? esc(data.projects.map(function (p) { return p.title; }).join(', '))
        : 'Pending') + '</p>' +
      '<p style="font-size: var(--text-sm); margin: 0;"><strong>Certifications:</strong> ' +
      (data.certificates.length ? data.certificates.length + ' verified entries' : 'Pending upload') + '</p>' +
      '</article>';
  }

  function renderContactAndFooter() {
    document.getElementById('contact-message').textContent = data.contact.message;

    var contactLinksRoot = document.getElementById('contact-links-list');
    var channels = [];

    if (data.social.email && data.social.email.trim()) {
      channels.push({
        label: 'Email',
        value: data.social.email.trim(),
        href: 'mailto:' + data.social.email.trim(),
        icon: 'mail',
        external: false
      });
    }
    if (data.social.phone && data.social.phone.trim()) {
      var cleanPhone = data.social.phone.replace(/[^\d+]/g, '');
      channels.push({
        label: 'Phone',
        value: data.social.phone.trim(),
        href: 'tel:' + cleanPhone,
        icon: 'phone',
        external: false
      });
    }
    if (isValidUrl(data.social.linkedin)) {
      channels.push({ label: 'LinkedIn', value: data.social.linkedin, href: data.social.linkedin, icon: 'linkedin', external: true });
    }
    if (isValidUrl(data.social.github)) {
      channels.push({ label: 'GitHub', value: data.social.github, href: data.social.github, icon: 'github', external: true });
    }

    if (channels.length) {
      contactLinksRoot.innerHTML = channels
        .map(function (c) {
          return (
            '<a class="contact-link-item" href="' + esc(c.href) + '"' +
            (c.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
            '<span class="icon-box">' + window.getIconSvg(c.icon) + '</span>' +
            '<div><strong>' + esc(c.label) + '</strong><div style="font-size: var(--text-xs); color: var(--text-muted);">' +
            esc(c.value) + '</div></div></a>'
          );
        })
        .join('');
    } else {
      contactLinksRoot.innerHTML =
        '<div class="glass-card" style="padding: 1rem; border-style: dashed;">' +
        '<span class="badge badge--placeholder" style="margin-bottom: 0.5rem;">Links Pending</span>' +
        '<p style="font-size: var(--text-sm); margin: 0;">' +
        'Direct email and social links will appear here once updated.' +
        '</p></div>';
    }

    // Footer
    document.getElementById('footer-name').textContent = data.profile.name;
    document.getElementById('footer-role').textContent = 'BCA Student | Batch ' + data.profile.batch;
    document.getElementById('footer-tagline').textContent = data.footer.tagline;
    document.getElementById('footer-year').textContent = String(new Date().getFullYear());

    var footerSocialHtml = ['github', 'linkedin']
      .filter(function (k) {
        return isValidUrl(data.social[k]);
      })
      .map(function (k) {
        var label = k.charAt(0).toUpperCase() + k.slice(1);
        return (
          '<a class="social-pill" href="' + esc(data.social[k]) + '" target="_blank" rel="noopener noreferrer">' +
          window.getIconSvg(k) + '<span>' + esc(label) + '</span></a>'
        );
      })
      .join('');
    document.getElementById('footer-social-row').innerHTML = footerSocialHtml;
  }

  function injectPersonSchema() {
    var schemaEl = document.getElementById('person-schema');
    if (!schemaEl) return;
    var sameAs = ['github', 'linkedin']
      .map(function (k) { return data.social[k]; })
      .filter(isValidUrl);

    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: data.profile.name,
      description: data.profile.personalStatement
    };
    if (sameAs.length) schema.sameAs = sameAs;
    schemaEl.textContent = JSON.stringify(schema);
  }

  // Expose selective re-render helpers for filters
  window.PortfolioRenderer = {
    renderProjectFilters: renderProjectFilters,
    renderProjects: renderProjects,
    renderCertFilters: renderCertFilters,
    renderCertificates: renderCertificates,
    esc: esc,
    renderValue: renderValue,
    isValidUrl: isValidUrl
  };

  renderHeroAndAbout();
  renderEducation();
  renderSkills();
  renderProjectFilters('All');
  renderProjects('All');
  renderCertFilters('All');
  renderCertificates('All');
  renderExperience();
  renderInterests();
  renderJourney();
  renderResume();
  renderContactAndFooter();
  injectPersonSchema();
})();
