/* =========================================================================
   Renders SITE_CONTENT into the page + small interactions.
   You shouldn't need to edit this file — change content.js instead.
   ========================================================================= */
(function () {
  'use strict';

  var C = window.SITE_CONTENT || {};
  var $ = function (sel) {
    return document.querySelector(sel);
  };

  // Escape any user text before inserting as HTML.
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---- Document title & identity ----------------------------------------
  if (C.name) {
    document.title = C.name + ' — ' + (C.role || 'Portfolio');
    setText('#hero-name', C.name);
    setText('#footer-name', C.name);
  }
  if (C.role) setText('#hero-role', C.role);

  function setText(sel, text) {
    var el = $(sel);
    if (el) el.textContent = text;
  }

  // ---- About -------------------------------------------------------------
  var aboutBody = $('#about-body');
  if (aboutBody && Array.isArray(C.about)) {
    aboutBody.innerHTML = C.about
      .map(function (p) {
        return '<p>' + esc(p) + '</p>';
      })
      .join('');
  }
  if (C.location) {
    setHTML('#about-location', 'based in <span>' + esc(C.location) + '</span>');
  }

  function setHTML(sel, html) {
    var el = $(sel);
    if (el) el.innerHTML = html;
  }

  // ---- Skills ------------------------------------------------------------
  var skillsBody = $('#skills-body');
  if (skillsBody && Array.isArray(C.skills)) {
    skillsBody.innerHTML = C.skills
      .map(function (group) {
        var chips = (group.items || [])
          .map(function (item) {
            return '<span class="chip">' + esc(item) + '</span>';
          })
          .join('');
        return (
          '<div class="skill-card reveal">' +
          '<h3>' +
          esc(group.category) +
          '</h3>' +
          '<div class="chips">' +
          chips +
          '</div></div>'
        );
      })
      .join('');
  }

  // ---- Projects ----------------------------------------------------------
  var projectsBody = $('#projects-body');
  if (projectsBody && Array.isArray(C.projects)) {
    projectsBody.innerHTML = C.projects
      .map(function (p) {
        var tags = (p.tags || [])
          .map(function (t) {
            return '<span class="chip">' + esc(t) + '</span>';
          })
          .join('');
        var link = p.link
          ? '<a class="project-card__link" href="' +
            esc(p.link) +
            '" target="_blank" rel="noopener">view ↗</a>'
          : '';
        return (
          '<article class="project-card reveal">' +
          '<div class="project-card__top">' +
          '<span class="project-card__icon">{ }</span>' +
          link +
          '</div>' +
          '<h3>' +
          esc(p.name) +
          '</h3>' +
          '<p>' +
          esc(p.description) +
          '</p>' +
          '<div class="chips">' +
          tags +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  // ---- Experience --------------------------------------------------------
  var expBody = $('#experience-body');
  if (expBody && Array.isArray(C.experience)) {
    expBody.innerHTML = C.experience
      .map(function (e) {
        var points = (e.points || [])
          .map(function (pt) {
            return '<li>' + esc(pt) + '</li>';
          })
          .join('');
        return (
          '<div class="exp reveal">' +
          '<div class="exp__head">' +
          '<span class="exp__role">' +
          esc(e.role) +
          ' <span class="exp__company">@ ' +
          esc(e.company) +
          '</span></span>' +
          '<span class="exp__period">' +
          esc(e.period) +
          '</span>' +
          '</div>' +
          '<ul>' +
          points +
          '</ul>' +
          '</div>'
        );
      })
      .join('');
  }

  // ---- Contact -----------------------------------------------------------
  var contactBody = $('#contact-body');
  if (contactBody) {
    var buttons = [];
    if (C.email) {
      buttons.push(
        '<a class="btn btn--primary" href="mailto:' +
          esc(C.email) +
          '">Email me</a>'
      );
    }
    var links = C.links || {};
    var labels = {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      resume: 'Résumé',
      website: 'Website',
    };
    Object.keys(labels).forEach(function (key) {
      if (links[key]) {
        buttons.push(
          '<a class="btn btn--ghost" href="' +
            esc(links[key]) +
            '" target="_blank" rel="noopener">' +
            labels[key] +
            '</a>'
        );
      }
    });
    contactBody.innerHTML = buttons.join('');
  }

  // ---- Footer ------------------------------------------------------------
  var yearEl = $('#footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  if (C.footerNote) setText('#footer-note', C.footerNote);

  // ---- Typing effect on hero tagline ------------------------------------
  var taglineEl = $('#hero-tagline');
  var taglines = Array.isArray(C.taglines) ? C.taglines : [];
  if (taglineEl && taglines.length) {
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      taglineEl.textContent = taglines[0];
    } else {
      typeLoop(taglineEl, taglines);
    }
  }

  function typeLoop(el, lines) {
    var lineIdx = 0;
    var charIdx = 0;
    var deleting = false;
    var cursor = document.createElement('span');
    cursor.className = 'hero__tag-cursor';
    cursor.innerHTML = '&nbsp;';

    function tick() {
      var full = lines[lineIdx];
      if (!deleting) {
        charIdx++;
        if (charIdx > full.length) {
          deleting = true;
          render(full);
          return setTimeout(tick, 1800);
        }
      } else {
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % lines.length;
          render('');
          return setTimeout(tick, 350);
        }
      }
      render(full.slice(0, charIdx));
      setTimeout(tick, deleting ? 35 : 55);
    }

    function render(text) {
      el.textContent = text;
      el.appendChild(cursor);
    }

    render('');
    setTimeout(tick, 600);
  }

  // ---- Reveal on scroll --------------------------------------------------
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---- Nav: scrolled state + mobile toggle ------------------------------
  var nav = $('#nav');
  window.addEventListener(
    'scroll',
    function () {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    },
    { passive: true }
  );

  var toggle = $('#nav-toggle');
  var navLinks = $('#nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }
})();
