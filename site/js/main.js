/**
 * ============================================================
 *  ABAA PREPARATORY SCHOOL — Main JavaScript File
 *  js/main.js  |  File 3 of 10
 *
 *  Author    : ABAA Web Team / Kawil Technologies Limited
 *  Version   : 2.3.0 (v2.3 — About & Programmes rails, tabs; v2.2 homepage rails)
 *  Website   : https://abaapreparatory.sc.ug
 *
 *  HOW TO INCLUDE IN EVERY PAGE (before </body>):
 *  ─────────────────────────────────────────────
 *  1. Load all CDN libraries FIRST (Lenis, GSAP, AOS,
 *     Swiper, Typed, CountUp, particles.js, GLightbox)
 *  2. Then load this file:
 *     <script src="js/main.js" defer></script>
 *
 *  NOTE: The inline <script> block at the bottom of
 *  index.html can be REMOVED once this file is linked,
 *  since all that logic lives here in a better-structured,
 *  fully documented form.
 *
 * ============================================================
 *  TABLE OF CONTENTS
 * ============================================================
 *
 *   §00  CONFIGURATION  ................  Line ~80
 *        All tunable values in one place — change settings
 *        here rather than hunting through the file.
 *
 *   §01  UTILITY HELPERS  ..............  Line ~140
 *        debounce(), throttle(), qs(), qsa(), ready(),
 *        exists(), libReady()
 *
 *   §02  PRELOADER  .....................  Line ~210
 *        Hides the full-screen loading overlay after the
 *        page finishes loading.
 *        HTML: #preloader  |  CSS: .preloader.hidden
 *
 *   §03  LENIS SMOOTH SCROLL  ...........  Line ~265
 *        Overrides native browser scroll with smooth,
 *        buttery-feeling inertia.
 *
 *   §04  AOS — ANIMATE ON SCROLL  .......  Line ~320
 *        Initialises Animate On Scroll for all
 *        [data-aos] elements across every page.
 *
 *   §05  NAVBAR  .........................  Line ~375
 *        – Scroll-triggered .scrolled class (compact mode)
 *        – .navbar--light switch when hero exits viewport
 *        – Active link highlight based on current URL
 *        HTML: #navbar  |  CSS: .navbar.scrolled,
 *              .navbar--light, .navbar__link.active
 *
 *   §06  MOBILE DRAWER  .................  Line ~470
 *        – Hamburger ↔ X animation
 *        – Off-canvas drawer open / close
 *        – Dark overlay click-to-close
 *        – ESC key close
 *        – Accordion for sub-menus inside the drawer
 *        HTML: #hamburgerBtn, #mobileDrawer, #mobileOverlay
 *        CSS: .navbar__hamburger.open, .mobile-drawer.open,
 *             .mobile-overlay.open
 *
 *   §07  TYPED.JS — HERO TYPEWRITER  ....  Line ~595
 *        Cycles through positive action words inside the
 *        hero headline.
 *        HTML: #heroTyped  |  Lib: Typed.js
 *
 *   §08  COUNTUP.JS — STAT COUNTERS  ....  Line ~655
 *        Animates numbers from 0 → target when the stats
 *        strip enters the viewport. Covers both:
 *        – Stats strip: .counter[data-target]
 *        – Hero mini-stats: .hero__counter[data-countup]
 *        Lib: CountUp.js (UMD build)
 *
 *   §09  SWIPER.JS — CAROUSELS  ..........  Line ~760
 *        Initialises every Swiper instance on the page:
 *        – Testimonials slider (.testimonials-swiper)
 *        – Gallery/hero sliders on other pages
 *        Lib: Swiper 11
 *
 *   §10  PARTICLES.JS — HERO BG  .........  Line ~870
 *        Renders interactive floating particles behind
 *        the hero section.
 *        HTML: #hero-particles  |  Lib: particles.js 2.x
 *
 *   §11  GSAP — HERO ANIMATION  ..........  Line ~960
 *        – Staggered entrance of hero elements on load
 *        – Floating badge pop-in
 *        – Scroll-based parallax on hero circles
 *        Lib: GSAP 3 + ScrollTrigger plugin
 *
 *   §12  GALLERY — ISOTOPE + GLIGHTBOX  ..  Line ~1080
 *        – Isotope.js masonry & filter grid
 *        – GLightbox full-screen image viewer
 *        – Filter tag buttons toggle active state
 *        HTML: .gallery-grid, .gallery-filters .tag,
 *              .gallery-item, .gallery-item a
 *
 *   §13  PROGRAM TABS  ..................  Line ~1175
 *        Switches between program detail panels on
 *        programs.html.
 *        HTML: .program-tab, .program-tab-content
 *
 *   §14  FORM VALIDATION  ...............  Line ~1255
 *        – Real-time validation on all .form-input fields
 *        – Contact form submit handler
 *        – Newsletter bar submit handler
 *        – Required field checking
 *        – Email format checking
 *        – Success/error toast notifications
 *        HTML: .form-input, .form-textarea, .form-select,
 *              #contactForm, .newsletter-bar__form
 *
 *   §15  TOAST NOTIFICATIONS  ...........  Line ~1410
 *        Lightweight, accessible toast/snackbar system
 *        used by form handlers and other modules.
 *
 *   §16  SCROLL-TO-TOP BUTTON  ..........  Line ~1480
 *        Shows .scroll-top when page is scrolled > 400px;
 *        smooth-scrolls to top on click.
 *        HTML: #scrollTop  |  CSS: .scroll-top.visible
 *
 *   §17  SMOOTH ANCHOR SCROLL  ..........  Line ~1530
 *        Intercepts all internal anchor links (href="#...")
 *        and applies smooth scrolling with navbar offset.
 *
 *   §18  SCROLL PROGRESS INDICATOR  .....  Line ~1590
 *        Thin progress bar at the top of the page showing
 *        how far down the user has scrolled.
 *
 *   §19  LAZY IMAGE FALLBACK  ...........  Line ~1640
 *        Replaces broken <img> tags with a branded
 *        placeholder so the layout never breaks.
 *
 *   §20  FOOTER — CURRENT YEAR  ..........  Line ~1690
 *        Injects the current year into #currentYear so
 *        the copyright notice never goes stale.
 *
 *   §21  KEYBOARD ACCESSIBILITY  .........  Line ~1720
 *        – Focus trap inside mobile drawer
 *        – Dropdown keyboard navigation (arrow keys)
 *        – Skip-link functionality
 *
 *   §22  REDUCED-MOTION CHECK  ...........  Line ~1810
 *        Respects prefers-reduced-motion OS setting by
 *        disabling GSAP, Typed.js, and particles.
 *
 *   §23  GLOBAL INIT  ....................  Line ~1860
 *        Runs ALL modules on DOMContentLoaded or window.load
 *        depending on each module's requirements.
 *
 * ============================================================
 *
 *  LIBRARIES (v2.0 — self-hosted in assets/vendor/, all `defer`)
 *  Each page loads ONLY the libraries it uses, before this file:
 *
 *    gsap.min.js + ScrollTrigger.min.js  hero / scroll animations
 *    aos.js (+ aos.css)                  [data-aos] scroll reveal
 *    swiper-bundle.min.js (+ css)        .swiper carousels (home)
 *    typed.umd.js                        #heroTyped (home)
 *    countUp.umd.js                      .counter[data-target]
 *    glightbox.min.js (+ css)            .glightbox (about, programs)
 *    isotope.pkgd.min.js                 filter grids (news, gallery)
 *    particles.min.js                    lazy-loaded by loadParticles()
 *
 *  Every module checks that its library exists, so a page that
 *  doesn't load a library simply skips that module.
 *
 * ============================================================
 */

/* ── Wrap everything in an IIFE to avoid polluting the
      global scope. Internal helpers are private; only
      the ABAA namespace is exposed on window for debugging. ── */
(function (window, document) {

  'use strict';

  /* ============================================================
   *  §00  CONFIGURATION
   *  All magic numbers and tunable settings live here.
   *  Edit this object when you need to adjust behaviour
   *  without digging through the module code below.
   * ============================================================ */
  var CFG = {

    /* ── Preloader ───────────────────────────────────────── */
    preloader: {
      delay: 400,            // ms to wait after window.load before hiding
    },

    /* ── Lenis Smooth Scroll ──────────────────────────────── */
    lenis: {
      duration       : 1.2,  // scroll animation length in seconds
      smoothTouch    : false, // disable on touch (performance)
      touchMultiplier: 2,     // momentum on touch devices
    },

    /* ── AOS ─────────────────────────────────────────────── */
    aos: {
      duration       : 700,  // default animation duration ms
      once           : true,  // animate only the first time
      offset         : 80,    // px below top of viewport to trigger
      easing         : 'ease-out-cubic',
      anchorPlacement: 'top-bottom',
    },

    /* ── Navbar ──────────────────────────────────────────── */
    navbar: {
      scrollThreshold: 80,   // px scrolled before .scrolled is applied
    },

    /* ── Typed.js ────────────────────────────────────────── */
    typed: {
      strings   : ['Learns', 'Grows', 'Excels', 'Leads', 'Shines'],
      typeSpeed : 80,         // ms per character typed
      backSpeed : 50,         // ms per character deleted
      backDelay : 2000,       // ms to pause before backspacing
      startDelay: 600,        // ms before first type starts
      loop      : true,
      cursorChar: '|',
    },

    /* ── CountUp.js ──────────────────────────────────────── */
    countup: {
      duration      : 2.5,   // animation duration in seconds
      useEasing     : true,
      useGrouping   : false,  // no commas (500 not 5,00)
      threshold     : 0.5,   // IntersectionObserver threshold
    },

    /* ── Swiper — Testimonials ───────────────────────────── */
    swiperTestimonials: {
      slidesPerView : 1,
      spaceBetween  : 24,
      loop          : true,
      autoplayDelay : 5000,
      breakpoints   : {
        640  : { slidesPerView: 1 },
        768  : { slidesPerView: 2, spaceBetween: 24 },
        1024 : { slidesPerView: 3, spaceBetween: 32 },
      },
    },

    /* ── Particles.js ────────────────────────────────────── */
    particles: {
      count   : 55,          // number of particles
      speed   : 1.2,         // movement speed
      linkDist: 140,         // max distance for lines between particles
    },

    /* ── GSAP ────────────────────────────────────────────── */
    gsap: {
      heroBaseDelay: 0.5,    // seconds before first hero element animates
    },

    /* ── Scroll-to-top ───────────────────────────────────── */
    scrollTop: {
      showAfter: 400,        // px scrolled before button appears
    },

    /* ── Navbar offset for anchor scrolling ─────────────── */
    anchorOffset: 90,        // px — accounts for fixed navbar height

    /* ── Toast notifications ─────────────────────────────── */
    toast: {
      duration: 4000,        // ms before auto-dismiss
    },

    /* ── Scroll progress bar colour ─────────────────────── */
    progressBar: {
      color: 'linear-gradient(90deg, #59022B, #F2C744)',
    },
  };


  /* ============================================================
   *  §01  UTILITY HELPERS
   *  Small, reusable helper functions used by every module.
   * ============================================================ */

  /**
   * qs — shortcut for document.querySelector
   * @param {string} selector  - CSS selector
   * @param {Element} [ctx]    - optional root element (default: document)
   * @returns {Element|null}
   */
  function qs(selector, ctx) {
    return (ctx || document).querySelector(selector);
  }

  /**
   * qsa — shortcut for document.querySelectorAll, returns Array
   * @param {string} selector
   * @param {Element} [ctx]
   * @returns {Element[]}
   */
  function qsa(selector, ctx) {
    return Array.prototype.slice.call(
      (ctx || document).querySelectorAll(selector)
    );
  }

  /**
   * exists — checks if a DOM element is present on the page
   * Use this before every module so page-specific code
   * doesn't throw errors on pages where elements are absent.
   * @param {string|Element} el  - selector string or Element
   * @returns {boolean}
   */
  function exists(el) {
    if (typeof el === 'string') return !!qs(el);
    return !!el;
  }

  /**
   * libReady — checks if a CDN library has loaded
   * @param {string} name  - the global variable name (e.g. 'Swiper')
   * @returns {boolean}
   */
  function libReady(name) {
    return typeof window[name] !== 'undefined';
  }

  /**
   * debounce — delays function execution until after
   * rapid calls stop (e.g. window resize handler)
   * @param {Function} fn
   * @param {number} wait  - ms delay
   * @returns {Function}
   */
  function debounce(fn, wait) {
    var timer;
    return function () {
      var args = arguments;
      var ctx  = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  /**
   * throttle — limits function to once per interval
   * (e.g. scroll handler)
   * @param {Function} fn
   * @param {number} limit  - ms interval
   * @returns {Function}
   */
  function throttle(fn, limit) {
    var last = 0;
    return function () {
      var now = Date.now();
      if (now - last >= limit) {
        last = now;
        fn.apply(this, arguments);
      }
    };
  }

  /**
   * prefersReducedMotion — returns true if the user's OS
   * has requested reduced motion (accessibility setting)
   * @returns {boolean}
   */
  function prefersReducedMotion() {
    return window.matchMedia &&
           window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }


  /* ============================================================
   *  §02  PRELOADER
   *
   *  How it works:
   *  ─────────────
   *  The HTML contains a #preloader div that covers the entire
   *  screen with a branded loading animation. This module waits
   *  for the window 'load' event (all resources fetched), then 
   *  after a short CFG.preloader.delay it:
   *    1. Adds class .hidden to #preloader  → CSS fades it out
   *    2. Adds class .loaded to <body>      → CSS re-enables it
   *
   *  To re-enable the preloader, un-comment the #preloader HTML
   *  block in index.html (it was commented out during development).
   * ============================================================ */
  function initPreloader() {
    const preloader = document.querySelector('#preloader');
    if (!preloader) return;

    const hidePreloader = () => {
      // 1. Add the hidden class (triggers CSS transition)
      preloader.classList.add('preloader--hidden');
      
      // 2. Mark body as loaded and restore scrolling
      document.body.classList.add('loaded');
      document.body.style.overflow = ''; 
      
      console.info("[ABAA] Page assets loaded. Preloader removed.");
    };

    /**
     * FAIL-SAFE: 
     * If a map or high-res image hangs/fails, don't trap the user forever.
     * Increased to 10 seconds to allow for heavy assets.
     */
    const failSafeTimeout = setTimeout(() => {
      if (!preloader.classList.contains('preloader--hidden')) {
        console.warn("[ABAA] Load took too long. Forcing site entry.");
        hidePreloader();
      }
    }, 10000); 

    /**
     * The 'load' event waits for:
     * - All Images
     * - External Map Iframes (Google Maps)
     * - Stylesheets & Scripts
     */
    if (document.readyState === 'complete') {
      // If the page is already fully cached/loaded
      clearTimeout(failSafeTimeout);
      hidePreloader();
    } else {
      window.addEventListener('load', () => {
        clearTimeout(failSafeTimeout);
        // Optional: Add a 300ms delay for a smoother "reveal" 
        setTimeout(hidePreloader, 300);
      });
    }
  }

  // Call the function
  initPreloader();


  /* ============================================================
   *  §03  LENIS SMOOTH SCROLL
   *
   *  How it works:
   *  ─────────────
   *  Lenis intercepts native scroll events and replaces them
   *  with its own smooth interpolation. The raf() loop feeds
   *  Lenis into requestAnimationFrame so GSAP's ScrollTrigger
   *  stays in sync.
   *
   *  Important: after init, a reference is stored at
   *  window.ABAA.lenis so other modules (GSAP ScrollTrigger)
   *  can subscribe to it.
   * ============================================================ */
  function initLenis() {
    /* Check the library loaded */
    /* v2.0 — Lenis is no longer loaded by default (native scrolling is
     * faster and kinder to touch devices / screen readers). Add the
     * script back to a page and this module switches it on again. */
    if (!libReady('Lenis')) return;

    var lenis = new window.Lenis({
      duration       : CFG.lenis.duration,
      easing         : function (t) {
        /* Custom easing — similar to ease-in-out-expo */
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smooth         : true,
      smoothTouch    : CFG.lenis.smoothTouch,
      touchMultiplier: CFG.lenis.touchMultiplier,
      infinite       : false,
    });

    /* Connect Lenis ↔ GSAP ScrollTrigger (if GSAP loaded) */
    if (libReady('gsap') && libReady('ScrollTrigger')) {
      lenis.on('scroll', window.ScrollTrigger.update);
    }

    /* RAF loop — must run on every frame */
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    /* Expose globally for other modules */
    window.ABAA = window.ABAA || {};
    window.ABAA.lenis = lenis;
  }


  /* ============================================================
   *  §04  AOS — ANIMATE ON SCROLL
   *
   *  How it works:
   *  ─────────────
   *  AOS.js watches elements with [data-aos] attributes.
   *  When they enter the viewport it adds .aos-animate which
   *  triggers the CSS transition defined in aos.css.
   *
   *  Elements already in the viewport on load are animated
   *  immediately (offset: 80 means trigger 80px before top).
   *
   *  data-aos values used across the site:
   *    fade-up | fade-down | fade-left | fade-right
   *    zoom-in | flip-up | abaa-fade-up | abaa-scale
   *
   *  data-aos-delay sets a per-element delay in ms.
   * ============================================================ */
  function initAOS() {
    if (!libReady('AOS')) {
      if (exists('[data-aos]')) console.warn('[ABAA] AOS not loaded — scroll animations skipped.');
      return;
    }

    /* If reduced motion is requested, skip all AOS animations */
    if (prefersReducedMotion()) {
      /* Make all AOS elements immediately visible */
      qsa('[data-aos]').forEach(function (el) {
        el.removeAttribute('data-aos');
      });
      return;
    }

    window.AOS.init({
      duration       : CFG.aos.duration,
      once           : CFG.aos.once,
      offset         : CFG.aos.offset,
      easing         : CFG.aos.easing,
      anchorPlacement: CFG.aos.anchorPlacement,
      /* Disable on very small screens to improve performance */
      disable        : false,
    });
  }


  /* ============================================================
   *  §05  NAVBAR
   *
   *  How it works:
   *  ─────────────
   *  The navbar starts transparent (.navbar--light) over the
   *  dark hero section. On scroll:
   *    • past CFG.navbar.scrollThreshold px → adds .scrolled
   *      (glassmorphism background, smaller height)
   *    • hero section leaves viewport → removes .navbar--light
   *      (switches to dark text for light-background pages)
   *
   *  Active link: reads window.location.pathname and adds
   *  .active to the matching .navbar__link on every page load.
   * ============================================================ */
  function initNavbar() {
    var navbar = qs('#navbar');
    if (!navbar) return;

    var heroSection = qs('#hero') || qs('.page-hero');   /* v2.1: inner pages too */

    /* ── Scroll handler ───────────────────────────────────── */
    var handleScroll = throttle(function () {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;

      /* Toggle compact/glass navbar after threshold */
      navbar.classList.toggle('scrolled', scrollY > CFG.navbar.scrollThreshold);

      /* Toggle light (white text) vs solid (dark text) variant.
         Light variant only applies when hero is still in view. */
      if (heroSection) {
        var heroBottom = heroSection.getBoundingClientRect().bottom;
        navbar.classList.toggle('navbar--light', heroBottom > 0 && scrollY <= CFG.navbar.scrollThreshold);
      }
    }, 60);

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* Run once immediately to set correct initial state */
    handleScroll();

    /* ── Active link highlighting ─────────────────────────── */
    /* Get the current filename from the URL (e.g. "about.html") */
    var currentFile = window.location.pathname.split('/').pop() || 'index.html';

    qsa('.navbar__link, .footer__link').forEach(function (link) {
      var href = (link.getAttribute('href') || '').split('#')[0];
      if (href === currentFile) {
        link.classList.add('active');
        /* Also add aria-current for accessibility */
        if (link.classList.contains('navbar__link')) {
          link.setAttribute('aria-current', 'page');
        }
      }
    });

    /* Also mark mobile nav links active */
    qsa('.mobile-nav__link').forEach(function (link) {
      var href = (link.getAttribute('href') || '').split('#')[0];
      if (href === currentFile) {
        link.classList.add('active');
      }
    });
  }


  /* ============================================================
   *  §06  MOBILE DRAWER
   *
   *  How it works:
   *  ─────────────
   *  The hamburger button (#hamburgerBtn) toggles the
   *  off-canvas drawer (#mobileDrawer) open and closed.
   *  A dark overlay (#mobileOverlay) fills the rest of the
   *  screen; clicking it also closes the drawer.
   *
   *  Accessibility:
   *    • aria-expanded on the button reflects state
   *    • aria-hidden on the overlay reflects state
   *    • ESC key closes the drawer and returns focus
   *    • Body scroll is locked while drawer is open
   *    • Focus trap keeps keyboard users inside the drawer
   *
   *  Sub-menu accordion:
   *    Mobile items that have a .mobile-nav__sub list are
   *    collapsible. Clicking the parent link toggles the
   *    sub-list open/closed instead of navigating.
   * ============================================================ */
  function initMobileDrawer() {
    var btn     = qs('#hamburgerBtn');
    var drawer  = qs('#mobileDrawer');
    var overlay = qs('#mobileOverlay');

    /* All three elements must exist — they're in every page */
    if (!btn || !drawer || !overlay) return;

    /* ── Open / Close helpers ─────────────────────────────── */
    function openDrawer() {
      btn.classList.add('open');
      drawer.classList.add('open');
      overlay.classList.add('open');

      btn.setAttribute('aria-expanded', 'true');
      overlay.setAttribute('aria-hidden', 'false');

      /* Prevent background page from scrolling while drawer is open */
      document.body.style.overflow = 'hidden';

      /* Move focus into drawer for keyboard users */
      var firstFocusable = qs('a, button', drawer);
      if (firstFocusable) {
        setTimeout(function () { firstFocusable.focus(); }, 300);
      }
    }

    function closeDrawer() {
      btn.classList.remove('open');
      drawer.classList.remove('open');
      overlay.classList.remove('open');

      btn.setAttribute('aria-expanded', 'false');
      overlay.setAttribute('aria-hidden', 'true');

      /* Restore body scroll */
      document.body.style.overflow = '';

      /* Return focus to the hamburger button */
      btn.focus();
    }

    function isOpen() {
      return drawer.classList.contains('open');
    }

    /* ── Event listeners ──────────────────────────────────── */

    /* Hamburger toggle */
    btn.addEventListener('click', function () {
      isOpen() ? closeDrawer() : openDrawer();
    });

    /* Click on overlay closes drawer */
    overlay.addEventListener('click', closeDrawer);

    /* ESC key closes drawer */
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.keyCode === 27) && isOpen()) {
        closeDrawer();
      }
    });

    /* Clicking any navigation link inside drawer closes it
       (page navigation takes over) */
    qsa('a', drawer).forEach(function (link) {
      /* Only close if it navigates to a different page,
         not if it just toggles a sub-menu */
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href') || '';
        /* If it's a real link (not '#' or empty), close drawer */
        if (href && href !== '#' && !href.startsWith('#')) {
          closeDrawer();
        }
      });
    });

    /* ── Sub-menu accordion ───────────────────────────────── */
    /*
     * If a .mobile-nav__link has a sibling .mobile-nav__sub,
     * clicking the link should toggle the sub-list rather
     * than navigate. We add a chevron indicator and
     * slide the list open/closed with max-height.
     */
    qsa('.mobile-nav__item', drawer).forEach(function (item) {
      var sub    = qs('.mobile-nav__sub', item);
      var link   = qs('.mobile-nav__link', item);

      if (!sub || !link) return; /* No sub-menu — skip */

      /* Start collapsed */
      sub.style.maxHeight = '0';
      sub.style.overflow  = 'hidden';
      sub.style.transition = 'max-height 0.35s ease-out';

      /* Prevent the parent link from navigating */
      link.addEventListener('click', function (e) {
        /* Only intercept if it has a sub-menu */
        e.preventDefault();

        var isExpanded = sub.style.maxHeight !== '0px' &&
                         sub.style.maxHeight !== '';

        /* Close all other open sub-menus first (accordion behaviour) */
        qsa('.mobile-nav__sub', drawer).forEach(function (otherSub) {
          if (otherSub !== sub) {
            otherSub.style.maxHeight = '0';
            /* Reset the caret on the sibling */
            var parentLink = otherSub.previousElementSibling;
            if (parentLink) {
              var caret = qs('.fa-chevron-right', parentLink);
              if (caret) {
                caret.style.transform = 'rotate(0deg)';
              }
            }
          }
        });

        /* Toggle this sub-menu */
        if (isExpanded) {
          sub.style.maxHeight = '0';
        } else {
          /* scrollHeight gives us the natural height */
          sub.style.maxHeight = sub.scrollHeight + 'px';
        }

        /* Rotate the caret icon to indicate open/close */
        var caret = qs('.fa-chevron-right', link);
        if (caret) {
          caret.style.transition = 'transform 0.3s ease';
          caret.style.transform  = isExpanded
            ? 'rotate(0deg)'
            : 'rotate(90deg)';
        }
      });
    });
  }


  /* ============================================================
   *  §07  TYPED.JS — HERO TYPEWRITER EFFECT
   *
   *  How it works:
   *  ─────────────
   *  Typed.js targets the #heroTyped span inside the hero H1.
   *  It cycles through CFG.typed.strings, typing and deleting
   *  each word with customisable speed and delay.
   *
   *  The cursor character | is styled by Typed.js's own CSS.
   *  The parent .hero__typed-wrap gives the word its
   *  golden (--clr-secondary) colour via style.css.
   *
   *  Only runs if:
   *    • The element #heroTyped exists (home page only)
   *    • Typed.js library has loaded
   *    • The user hasn't requested reduced motion
   * ============================================================ */
  function initTyped() {
    var el = qs('#heroTyped');

    if (!el) return;
    if (!libReady('Typed')) {
      /* Fallback: show the last word statically */
      el.textContent = CFG.typed.strings[CFG.typed.strings.length - 1];
      return;
    }

    if (prefersReducedMotion()) {
      el.textContent = 'Shines';
      return;
    }

    /* Destroy any existing Typed instance (e.g. hot reload) */
    if (window.ABAA && window.ABAA.typed) {
      window.ABAA.typed.destroy();
    }

    var instance = new window.Typed('#heroTyped', {
      strings        : CFG.typed.strings,
      typeSpeed      : CFG.typed.typeSpeed,
      backSpeed      : CFG.typed.backSpeed,
      backDelay      : CFG.typed.backDelay,
      startDelay     : CFG.typed.startDelay,
      loop           : CFG.typed.loop,
      cursorChar     : CFG.typed.cursorChar,
      smartBackspace : true,
      /* Accessibility: hide the element from screen readers
         so they read the full sentence, not partial typed text */
      attr           : null,
    });

    /* Store for potential cleanup */
    window.ABAA = window.ABAA || {};
    window.ABAA.typed = instance;
  }


  /* ============================================================
   *  §08  COUNTUP.JS — ANIMATED STAT COUNTERS
   *
   *  How it works:
   *  ─────────────
   *  There are TWO sets of counter elements on the homepage:
   *
   *  A) Stats Strip (.counter[data-target])
   *     – Beneath the hero, the maroon band with large numbers
   *     – data-target holds the final number
   *     – Triggered by IntersectionObserver when scrolled in
   *
   *  B) Hero mini-stats (.hero__counter[data-countup])
   *     – Three small stats at the bottom of the hero content
   *     – data-countup holds the final number
   *     – Triggered immediately on load (they're above fold)
   *
   *  CountUp.js UMD export:
   *    The CDN build exposes the class as `countUp.CountUp`
   *    (lowercase 'c'). We detect both variants for safety.
   * ============================================================ */
  function initCountUp() {
    /* ── Resolve CountUp constructor from UMD/global ─────── */
    /*
     * Different CDN builds expose the constructor differently:
     *   – countUp.umd.js  → window.countUp.CountUp
     *   – older builds    → window.CountUp
     * We try both so the code works with any CDN version.
     */
    var CountUpClass = null;

    if (typeof window.countUp !== 'undefined' && window.countUp.CountUp) {
      CountUpClass = window.countUp.CountUp;
    } else if (typeof window.CountUp !== 'undefined') {
      CountUpClass = window.CountUp;
    }

    if (!CountUpClass) {
      if (exists('.counter[data-target], [data-countup]')) console.warn('[ABAA] CountUp.js not loaded — stat animations skipped.');
      return;
    }

    if (prefersReducedMotion()) {
      /* Show final numbers immediately without animation */
      qsa('.counter[data-target]').forEach(function (el) {
        el.textContent = el.getAttribute('data-target');
      });
      qsa('.hero__counter[data-countup]').forEach(function (el) {
        el.textContent = el.getAttribute('data-countup');
      });
      return;
    }

    /* ── Helper to start a single counter ────────────────── */
    function runCounter(el, targetValue) {
      /* Guard: only run once per element */
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      var options = {
        duration    : CFG.countup.duration,
        useEasing   : CFG.countup.useEasing,
        useGrouping : CFG.countup.useGrouping,
        separator   : '',
        decimal     : '.',
      };

      try {
        var anim = new CountUpClass(el, targetValue, options);
        if (anim.error) {
          console.error('[ABAA] CountUp error:', anim.error);
          el.textContent = targetValue;
        } else {
          anim.start();
        }
      } catch (err) {
        /* If CountUp throws, fall back to static number */
        console.error('[ABAA] CountUp exception:', err);
        el.textContent = targetValue;
      }
    }

    /* ── A) Stats Strip — triggered by scroll ─────────────── */
    var stripCounters = qsa('.counter[data-target]');

    if (stripCounters.length > 0) {
      var stripObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var target = parseInt(entry.target.getAttribute('data-target'), 10);
            runCounter(entry.target, target);
          }
        });
      }, { threshold: CFG.countup.threshold });

      stripCounters.forEach(function (el) {
        stripObserver.observe(el);
      });
    }

    /* ── B) Hero mini-stats — triggered by scroll ──────────── */
    /*
     * These live inside the hero section and are visible
     * on load, so IntersectionObserver fires almost immediately.
     */
    var heroCounters = qsa('.hero__counter[data-countup]');

    if (heroCounters.length > 0) {
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var target = parseInt(entry.target.getAttribute('data-countup'), 10);
            runCounter(entry.target, target);
          }
        });
      }, { threshold: 0.1 });    /* Low threshold — hero is large */

      heroCounters.forEach(function (el) {
        heroObserver.observe(el);
      });
    }
  }


  /* ============================================================
   *  §09  SWIPER.JS — CAROUSELS & SLIDERS
   *
   *  How it works:
   *  ─────────────
   *  We initialise each Swiper instance separately so we
   *  can give each its own configuration.
   *
   *  Instances on the site:
   *  ┌──────────────────────────────────┬──────────────────────┐
   *  │ Selector                         │ Page                 │
   *  ├──────────────────────────────────┼──────────────────────┤
   *  │ .testimonials-swiper             │ index.html           │
   *  │ .hero-banner-swiper (future)     │ index.html           │
   *  │ .gallery-swiper (future)         │ gallery.html         │
   *  └──────────────────────────────────┴──────────────────────┘
   *
   *  Each init function checks element existence first so no
   *  errors are thrown on pages where that swiper doesn't exist.
   * ============================================================ */
  function initSwipers() {
    if (!libReady('Swiper')) {
      if (exists('.swiper')) console.warn('[ABAA] Swiper not loaded — carousels skipped.');
      return;
    }

    /* ── Testimonials Slider ─────────────────────────────── */
    if (exists('.testimonials-swiper')) {
      var c = CFG.swiperTestimonials;

      new window.Swiper('.testimonials-swiper', {
        /* Layout */
        slidesPerView  : c.slidesPerView,
        spaceBetween   : c.spaceBetween,

        /* Behaviour */
        loop           : c.loop,
        grabCursor     : true,  /* Show drag cursor for usability */
        centeredSlides : false,

        /* Auto-advance */
        autoplay: {
          delay               : c.autoplayDelay,
          disableOnInteraction: false,
          pauseOnMouseEnter   : true,  /* Pause on hover */
        },

        /* Navigation arrows (scoped: other sliders share these class names) */
        navigation: {
          nextEl : '.testimonials-swiper .swiper-button-next',
          prevEl : '.testimonials-swiper .swiper-button-prev',
        },

        /* Dot pagination */
        pagination: {
          el       : '.testimonials-swiper .swiper-pagination',
          clickable: true,
          /* Render custom dots — we style them in style.css */
          renderBullet: function (index, className) {
            /* v2.0: a real <button> — an aria-label on a plain <span> is invalid ARIA */
            return '<button type="button" class="' + className + '" ' +
                   'aria-label="Show testimonial ' + (index + 1) + '"></button>';
          },
        },

        /* Responsive breakpoints */
        breakpoints: c.breakpoints,

        /* Keyboard navigation for accessibility */
        keyboard: {
          enabled : true,
          onlyInViewport: true,
        },

        /* Accessibility labels */
        a11y: {
          prevSlideMessage: 'Previous testimonial',
          nextSlideMessage: 'Next testimonial',
        },
      });
    }

    /* ── v2.2 Swipe rails (.rail) — programmes, activities, photos, news ──
     *  Markup:  .rail[data-per-view="3|4"] > .swiper.rail__swiper
     *           + .rail__controls (.rail__btn--prev, .rail__dots, .rail__btn--next)
     *  Phones show ~1.15 cards (photos 1.6) so the next card peeks in as a
     *  swipe hint; desktops show data-per-view cards. When every card
     *  already fits, Swiper "locks" and the arrows/dots are hidden. */
    /* Rails start when they come near the screen (they are usable before
     * that: CSS lays them out as a native scroll-snap row). This keeps
     * start-up work small on slow phones. */
    var rails = qsa('.rail');
    if (rails.length && !('IntersectionObserver' in window)) {
      rails.forEach(initRail);
    } else if (rails.length) {
      var railIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          railIO.unobserve(en.target);
          initRail(en.target);
        });
      }, { rootMargin: '300px 0px' });
      rails.forEach(function (r) { railIO.observe(r); });
    }

    function initRail(rail) {
      var el = rail.querySelector('.rail__swiper');
      if (!el || el.swiper) return;
      el.querySelector('.swiper-wrapper').scrollLeft = 0;   /* in case it was scrolled natively before start */
      var per    = parseFloat(rail.getAttribute('data-per-view')) || 3;
      var phone  = rail.classList.contains('rail--photos') ? 1.6 : 1.15;
      var label  = (rail.closest('section') && rail.closest('section').querySelector('h2'));
      label = label ? label.textContent.trim() : 'items';
      var lock = function (sw) { rail.classList.toggle('rail--locked', !!sw.isLocked); };
      new window.Swiper(el, {
        slidesPerView  : phone,
        spaceBetween   : 16,
        grabCursor     : true,
        watchOverflow  : true,
        speed          : 500,
        navigation     : {
          nextEl : rail.querySelector('.rail__btn--next'),
          prevEl : rail.querySelector('.rail__btn--prev'),
        },
        /* many cards (e.g. the team): "3 / 11" instead of a long row of dots */
        pagination     : el.querySelectorAll('.swiper-slide').length > 8 ? {
          el          : rail.querySelector('.rail__dots'),
          type        : 'fraction',
        } : {
          el          : rail.querySelector('.rail__dots'),
          clickable   : true,
          renderBullet: function (i, cls) {
            return '<button type="button" class="' + cls + '" aria-label="Go to slide ' + (i + 1) + '"></button>';
          },
        },
        keyboard       : { enabled: true, onlyInViewport: true },
        a11y           : { containerMessage: label, slideLabelMessage: '{{index}} of {{slidesLength}}' },
        breakpoints    : {
          576 : { slidesPerView: Math.min(2.1, per), spaceBetween: 16 },
          992 : { slidesPerView: per > 3 ? 3.2 : per, spaceBetween: 24 },
          1200: { slidesPerView: per, spaceBetween: 24 },
        },
        on: { init: lock, lock: lock, unlock: lock, resize: lock },
      });
    }

    /* ── Hero Image Slider (if present on future pages) ──── */
    if (exists('.hero-banner-swiper')) {
      new window.Swiper('.hero-banner-swiper', {
        slidesPerView  : 1,
        loop           : true,
        effect         : 'fade',
        autoplay       : { delay: 6000, disableOnInteraction: false },
        pagination     : {
          el        : '.hero-banner-swiper .swiper-pagination',
          clickable : true,
        },
      });
    }

    /* ── Activities / Gallery Swiper (mobile only) ─────────── */
    if (exists('.gallery-swiper')) {
      new window.Swiper('.gallery-swiper', {
        slidesPerView   : 1.2,
        spaceBetween    : 16,
        centeredSlides  : false,
        grabCursor      : true,
        pagination      : {
          el        : '.gallery-swiper .swiper-pagination',
          clickable : true,
        },
        breakpoints     : {
          480 : { slidesPerView: 2.2 },
          768 : { slidesPerView: 3.2 },
          1024: { slidesPerView: 4   },
        },
      });
    }
  }


  /* ============================================================
   *  §10  PARTICLES.JS — HERO BACKGROUND
   *
   *  How it works:
   *  ─────────────
   *  particles.js renders a <canvas> inside #hero-particles.
   *  Small gold, white, and pink dots float and connect with
   *  faint lines, giving the hero depth without distraction.
   *
   *  Interactive behaviour:
   *    – Hover: dots nearby are grabbed and connected visually
   *    – Click: 4 new particles spawn at click point
   *
   *  Performance notes:
   *    – Particle count is kept low (55) for mobile
   *    – retina_detect: true scales for HiDPI screens
   *    – Disabled entirely on reduced-motion preference
   * ============================================================ */
  /* v2.1 — PARTICLES ANYWHERE
   *  Any element with data-particles="hero" (page heroes) or
   *  data-particles="soft" (closing banners, dark sections) gets its own
   *  particle field. The homepage keeps its #hero-particles element.
   *
   *  • particles.min.js is downloaded once, when the browser is idle.
   *  • Each field starts only when it scrolls near the screen, and its
   *    animation loop is paused whenever it is off-screen (battery).
   *  • Runs on phones too (density scales the dot count to screen size);
   *    skipped only when the visitor asks for reduced motion.
   */
  var PARTICLE_PRESETS = {
    hero: { count: CFG.particles.count, speed: CFG.particles.speed, link: CFG.particles.linkDist, opacity: 0.5, interactive: true },
    soft: { count: 32, speed: 0.9, link: 130, opacity: 0.35, interactive: false },
  };

  function particleConfig(p) {
    return {
      particles: {
        number : { value: p.count, density: { enable: true, value_area: 900 } },
        color  : { value: ['#F2C744', '#FFFFFF', '#FFB3D1', '#FFF0C0'] },
        shape  : { type: 'circle' },
        opacity: { value: p.opacity, random: true, anim: { enable: true, speed: 0.8, opacity_min: 0.1, sync: false } },
        size   : { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.5, sync: false } },
        line_linked: { enable: true, distance: p.link, color: '#F2C744', opacity: p.opacity * 0.5, width: 1 },
        move   : { enable: true, speed: p.speed, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false },
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: p.interactive, mode: 'grab' },
          onclick: { enable: p.interactive, mode: 'push' },
          resize : true,
        },
        modes: { grab: { distance: 200, line_linked: { opacity: 0.5 } }, push: { particles_nb: 4 } },
      },
      retina_detect: true,
    };
  }

  function loadParticles() {
    var fields = qsa('#hero-particles, [data-particles]');
    if (!fields.length) return;
    if (prefersReducedMotion()) { fields.forEach(function (f) { f.style.display = 'none'; }); return; }

    var idle = window.requestIdleCallback || function (cb) { return setTimeout(cb, 800); };
    idle(function () {
      if (typeof window.particlesJS !== 'undefined') return startFields(fields);
      var sc = document.createElement('script');
      sc.src = 'assets/vendor/particles.min.js';
      sc.async = true;
      sc.onload = function () { startFields(fields); };
      document.body.appendChild(sc);
    });
  }

  function startFields(fields) {
    fields.forEach(function (el, i) {
      if (!el.id) el.id = 'particles-' + i;
      var preset = PARTICLE_PRESETS[el.getAttribute('data-particles')] || PARTICLE_PRESETS.hero;
      var started = false, pJS = null;
      var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
        var visible = entries[0].isIntersecting;
        if (visible && !started) {
          started = true;
          try {
            window.particlesJS(el.id, particleConfig(preset));
            pJS = window.pJSDom[window.pJSDom.length - 1].pJS;
          } catch (e) { console.error('[ABAA] Particles failed:', e); }
          return;
        }
        if (!pJS) return;
        if (visible && !pJS.particles.move.enable) {
          pJS.particles.move.enable = true;
          pJS.fn.vendors.draw();                 /* restart the animation loop */
        } else if (!visible) {
          pJS.particles.move.enable = false;     /* loop stops itself next frame */
        }
      }, { rootMargin: '150px 0px' }) : null;
      if (io) io.observe(el); else window.particlesJS(el.id, particleConfig(preset));
    });
  }

  /* v2.1 — COUNTDOWN BADGES
   *  <span data-countdown="2027-02-01T07:30:00+03:00">fallback</span>
   *  becomes "52 days to go" (or "Term has started" after the date). */
  function initCountdowns() {
    qsa('[data-countdown]').forEach(function (el) {
      var target = new Date(el.getAttribute('data-countdown')).getTime();
      if (isNaN(target)) return;
      var days = Math.ceil((target - Date.now()) / 86400000);
      el.textContent = days > 1 ? days + ' days to go' : days === 1 ? 'Starts tomorrow' : days === 0 ? 'Starts today' : 'Term has started — enrol now';
    });
  }

  /* kept for backwards compatibility (older pages call it) */
  function initParticles() { loadParticles(); }


  /* ============================================================
   *  §11  GSAP — HERO ENTRANCE ANIMATION
   *
   *  How it works:
   *  ─────────────
   *  GSAP animates the hero elements into view on page load
   *  with a staggered sequence:
   *
   *    0.5s  → eyebrow pill slides up & fades in
   *    0.6s  → hero image frame scales up from 88%
   *    0.7s  → headline slides up & fades in
   *    0.9s  → subtitle slides up
   *    1.1s  → CTA buttons appear
   *    1.3s  → stats row appears
   *    1.4s  → floating badges pop in with spring bounce
   *
   *  ScrollTrigger adds:
   *    → Parallax on decorative circles (depth effect)
   *    → Fade-out on hero content as user scrolls down
   *
   *  Disabled entirely on reduced-motion preference.
   * ============================================================ */
  function initGSAP() {
    /* Need both GSAP and ScrollTrigger */
    if (!libReady('gsap')) {
      if (exists('#hero')) console.warn('[ABAA] GSAP not loaded — hero animations skipped.');
      return;
    }

    /* Hero section must exist */
    if (!exists('#hero')) return;

    if (prefersReducedMotion()) {
      /* Make hero fully visible without animation */
      qsa('.hero__eyebrow, .hero__title, .hero__subtitle, .hero__actions, .hero__stats, .hero__image-frame, .hero__badge')
        .forEach(function (el) {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
      return;
    }

    var g = window.gsap;
    var d = CFG.gsap.heroBaseDelay;

    /* Register ScrollTrigger plugin */
    if (libReady('ScrollTrigger')) {
      g.registerPlugin(window.ScrollTrigger);

      /* Sync ScrollTrigger with Lenis smooth scroll */
      if (window.ABAA && window.ABAA.lenis) {
        window.ABAA.lenis.on('scroll', window.ScrollTrigger.update);
        g.ticker.lagSmoothing(0);
      }
    }

    /* ── Hero element entrance sequence ──────────────────── */
    /* Set initial hidden state on all elements */
    g.set([
      '.hero__eyebrow',
      '.hero__title',
      '.hero__subtitle',
      '.hero__actions',
      '.hero__stats',
      '.hero__image-frame',
      '.hero__badge',
    ], { opacity: 0 });

    /* v2.0 — the headline and intro text stay visible (they are the
     * page's Largest Contentful Paint); they only slide into place. */
    g.set(['.hero__title', '.hero__subtitle'], { opacity: 1, y: 24 });

    /* Eyebrow label */
    g.to('.hero__eyebrow', {
      y: 0, opacity: 1, duration: 0.7, delay: d + 0,
      ease: 'power3.out',
      clearProps: 'all',  /* Remove inline styles after animation */
    });

    /* Hero image frame — subtle scale-up with back easing */
    g.to('.hero__image-frame', {
      scale: 1, opacity: 1, duration: 1.1, delay: d + 0.1,
      ease: 'back.out(1.4)',
      clearProps: 'all',
    });

    /* Main headline */
    g.to('.hero__title', {
      y: 0, opacity: 1, duration: 0.9, delay: d + 0.2,
      ease: 'power3.out',
      clearProps: 'all',
    });

    /* Subtitle paragraph */
    g.to('.hero__subtitle', {
      y: 0, opacity: 1, duration: 0.8, delay: d + 0.4,
      ease: 'power3.out',
      clearProps: 'all',
    });

    /* CTA buttons */
    g.to('.hero__actions', {
      y: 0, opacity: 1, duration: 0.7, delay: d + 0.6,
      ease: 'power3.out',
      clearProps: 'all',
    });

    /* Mini stats row */
    g.to('.hero__stats', {
      y: 0, opacity: 1, duration: 0.7, delay: d + 0.8,
      ease: 'power3.out',
      clearProps: 'all',
    });

    /* Floating info badges — staggered pop-in with spring */
    g.to('.hero__badge', {
      scale: 1, opacity: 1, duration: 0.6,
      stagger: 0.18,           /* Each badge 180ms after the last */
      delay  : d + 0.9,
      ease   : 'back.out(2)',  /* Overshoot spring feel */
      clearProps: 'all',
    });

    /* ── ScrollTrigger parallax (needs plugin) ──────────── */
    if (!libReady('ScrollTrigger')) return;

    var ST = window.ScrollTrigger;

    /* Large top-right circle — moves up slowly */
    if (exists('.hero__circle:nth-child(1)')) {
      g.to('.hero__circle:nth-child(1)', {
        y: -80,
        scrollTrigger: {
          trigger: '.hero',
          start  : 'top top',
          end    : 'bottom top',
          scrub  : 1,          /* smooth scrub factor */
        },
      });
    }

    /* Small bottom-left circle — moves up at half speed */
    if (exists('.hero__circle:nth-child(2)')) {
      g.to('.hero__circle:nth-child(2)', {
        y: -50,
        scrollTrigger: {
          trigger: '.hero',
          start  : 'top top',
          end    : 'bottom top',
          scrub  : 1.5,
        },
      });
    }

    /* Hero image frame — subtle parallax downward */
    if (exists('.hero__image-frame')) {
      g.to('.hero__image-frame', {
        y: 40,
        scrollTrigger: {
          trigger: '.hero',
          start  : 'top top',
          end    : 'bottom top',
          scrub  : 0.8,
        },
      });
    }

    /* ── Section scroll-reveal via ScrollTrigger ─────────── */
    /*
     * Cards in programs and features sections get an extra
     * scroll-triggered stagger on top of AOS for depth.
     */
    g.utils.toArray('.feature-card').forEach(function (card, i) {
      g.from(card, {
        y      : 40,
        opacity: 0,
        duration: 0.6,
        delay  : i * 0.07,
        ease   : 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger  : card,
          start    : 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });
  }


  /* ============================================================
   *  §12  GALLERY — ISOTOPE FILTER + GLIGHTBOX
   *
   *  How it works:
   *  ─────────────
   *  Isotope.js provides the filterable masonry grid on the
   *  gallery.html page.
   *
   *  HTML structure required:
   *  ┌────────────────────────────────────────────────────────┐
   *  │ <div class="gallery-grid">                             │
   *  │   <div class="grid-sizer"></div>                       │
   *  │   <div class="gutter-sizer"></div>                     │
   *  │   <div class="gallery-item" data-category="sports">   │
   *  │     <a href="img.jpg" class="glightbox">               │
   *  │       <img src="img.jpg" alt="..." />                  │
   *  │     </a>                                               │
   *  │   </div>                                               │
   *  │ </div>                                                 │
   *  │                                                        │
   *  │ <div class="gallery-filters">                          │
   *  │   <button class="tag active" data-filter="*">All</button>│
   *  │   <button class="tag" data-filter=".sports">Sports</button>│
   *  │ </div>                                                 │
   *  └────────────────────────────────────────────────────────┘
   *
   *  GLightbox opens clicked images in a full-screen overlay.
   * ============================================================ */
  function initGallery() {

    /* ── GLightbox — works on any page with .glightbox links ── */
    if (libReady('GLightbox') && exists('.glightbox')) {
      window.GLightbox({
        selector      : '.glightbox',
        touchNavigation: true,
        loop          : true,
        autoplayVideos: false,
        descPosition  : 'bottom',
        /* Brand: maroon close button, gold captions */
        skin          : 'clean',
      });
    }

    /* ── Isotope — gallery page only ─────────────────────── */
    var gridEl = qs('.gallery-grid');
    if (!gridEl) return;

    if (!libReady('Isotope')) {
      if (exists('.gallery-grid')) console.warn('[ABAA] Isotope not loaded — gallery filter skipped.');
      return;
    }

    /* Wait for images to load so Isotope gets correct heights */
    function initIsotope() {
      var iso = new window.Isotope(gridEl, {
        itemSelector     : '.gallery-item',
        layoutMode       : 'masonry',
        masonry          : {
          columnWidth    : '.grid-sizer',
          gutter         : '.gutter-sizer',
        },
        percentPosition  : true,
        transitionDuration: '0.4s',
      });

      /* ── Filter buttons ───────────────────────────────── */
      qsa('.gallery-filters .tag').forEach(function (btn) {
        btn.addEventListener('click', function () {
          /* Remove active class from all buttons */
          qsa('.gallery-filters .tag').forEach(function (b) {
            b.classList.remove('active');
          });
          /* Mark this button as active */
          btn.classList.add('active');

          /* Read the filter value (e.g. ".sports" or "*") */
          var filterValue = btn.getAttribute('data-filter') || '*';
          iso.arrange({ filter: filterValue });

          /* Re-initialise AOS after filter (new items visible) */
          if (libReady('AOS')) window.AOS.refresh();
        });
      });

      /* Store reference */
      window.ABAA = window.ABAA || {};
      window.ABAA.isotope = iso;
    }

    /* If imagesLoaded is available, wait; otherwise init now */
    if (typeof window.imagesLoaded === 'function') {
      window.imagesLoaded(gridEl, initIsotope);
    } else {
      initIsotope();
    }
  }


  /* ============================================================
   *  §13  PROGRAM TABS
   *
   *  How it works:
   *  ─────────────
   *  On programs.html, a row of .program-tab buttons controls
   *  which .program-tab-content panel is visible.
   *
   *  HTML structure:
   *  ┌──────────────────────────────────────────────────────────┐
   *  │ <div class="program-tabs" role="tablist">                │
   *  │   <button class="program-tab active"                     │
   *  │           data-tab="daycare" role="tab"                  │
   *  │           aria-selected="true"                           │
   *  │           aria-controls="tab-daycare">Day Care</button>  │
   *  │   ...                                                    │
   *  │ </div>                                                   │
   *  │                                                          │
   *  │ <div class="program-tab-content active"                  │
   *  │      id="tab-daycare" role="tabpanel"                    │
   *  │      aria-labelledby="tab-daycare-btn">                  │
   *  │   ...content...                                          │
   *  │ </div>                                                   │
   *  └──────────────────────────────────────────────────────────┘
   *
   *  Accessibility: arrow keys move focus between tabs.
   * ============================================================ */
  function initProgramTabs() {
    var tabs    = qsa('.program-tab');
    var panels  = qsa('.program-tab-content');

    if (!tabs.length || !panels.length) return;

    /**
     * Activates a tab and shows its corresponding panel.
     * @param {Element} activeTab  - the tab button to activate
     */
    function activateTab(activeTab) {
      /* Deactivate all tabs */
      tabs.forEach(function (tab) {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });

      /* Hide all panels */
      panels.forEach(function (panel) {
        panel.classList.remove('active');
        panel.setAttribute('hidden', '');
      });

      /* Activate the chosen tab */
      activeTab.classList.add('active');
      activeTab.setAttribute('aria-selected', 'true');
      activeTab.removeAttribute('tabindex');
      activeTab.focus();

      /* Show the corresponding panel */
      var targetId = activeTab.getAttribute('data-tab') ||
                     activeTab.getAttribute('aria-controls');

      var targetPanel = targetId
        ? (qs('#tab-' + targetId) || qs('#' + targetId))
        : null;

      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.removeAttribute('hidden');

        /* Scroll to panel if it's below the fold */
        targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        /* Refresh AOS inside the newly-shown panel */
        if (libReady('AOS')) window.AOS.refresh();
      }
    }

    /* ── Click handlers ────────────────────────────────────── */
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activateTab(tab);
      });
    });

    /* ── Keyboard navigation (ARIA tablist pattern) ─────────── */
    tabs.forEach(function (tab, index) {
      tab.addEventListener('keydown', function (e) {
        var key = e.key;
        var newIndex;

        if (key === 'ArrowRight' || key === 'ArrowDown') {
          e.preventDefault();
          newIndex = (index + 1) % tabs.length;
          activateTab(tabs[newIndex]);
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
          e.preventDefault();
          newIndex = (index - 1 + tabs.length) % tabs.length;
          activateTab(tabs[newIndex]);
        } else if (key === 'Home') {
          e.preventDefault();
          activateTab(tabs[0]);
        } else if (key === 'End') {
          e.preventDefault();
          activateTab(tabs[tabs.length - 1]);
        }
      });
    });

    /* Ensure the first active tab is set up correctly on load */
    var initialActive = qs('.program-tab.active');
    if (initialActive) {
      /* Ensure its panel is visible */
      var id = initialActive.getAttribute('data-tab') ||
               initialActive.getAttribute('aria-controls');
      if (id) {
        var panel = qs('#tab-' + id) || qs('#' + id);
        if (panel) panel.removeAttribute('hidden');
      }
    }
  }


  /* ============================================================
   *  §14  FORM VALIDATION & SUBMISSION
   *
   *  How it works:
   *  ─────────────
   *  Handles three forms:
   *    1. Contact form (#contactForm)        – contact.html
   *    2. Admissions inquiry (#inquiryForm)  – admissions.html
   *    3. Newsletter (.newsletter-bar__form) – news.html + footer
   *
   *  Validation rules:
   *    • Required fields: cannot be empty
   *    • Email fields: must match standard email pattern
   *    • Phone fields: must be ≥ 10 digits
   *    • Textarea: minimum 10 characters
   *
   *  On submit:
   *    • Validates all fields and shows inline error hints
   *    • If valid: shows a loading state on the button
   *    • Sends to server via fetch() (or shows a demo toast)
   *    • Shows success/error toast notification
   *
   *  NOTE: Replace the fetch URL below with your actual
   *  form-handling endpoint (e.g. Formspree, Netlify Forms,
   *  or a custom PHP/Node backend).
   * ============================================================ */
  function initForms() {

    /* ── Validation helpers ─────────────────────────────────── */

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var PHONE_RE = /^[\d\s\+\-\(\)]{10,}$/;

    /**
     * Validates a single form field.
     * @param {Element} field - input/textarea/select element
     * @returns {string} '' if valid, or an error message string
     */
    function validateField(field) {
      var value   = field.value.trim();
      var type    = field.type || field.tagName.toLowerCase();
      var required = field.hasAttribute('required') ||
                     field.classList.contains('required');

      /* Required check */
      if (required && !value) {
        return field.getAttribute('data-error-required') ||
               'This field is required.';
      }

      /* Skip further checks if empty and not required */
      if (!value) return '';

      /* Email format */
      if (type === 'email' && !EMAIL_RE.test(value)) {
        return 'Please enter a valid email address.';
      }

      /* Phone format */
      if (type === 'tel' && !PHONE_RE.test(value)) {
        return 'Please enter a valid phone number (min 10 digits).';
      }

      /* Minimum length for textarea */
      if (type === 'textarea' && value.length < 10) {
        return 'Please provide at least 10 characters.';
      }

      return ''; /* Valid */
    }

    /**
     * Shows an inline error or success hint below a field.
     * @param {Element} field   - the form input
     * @param {string}  message - error message ('' clears it)
     * @param {boolean} isError - true = error, false = success
     */
    function showFieldStatus(field, message, isError) {
      /* Remove existing classes */
      field.classList.remove('form-input--error', 'form-input--valid');

      /* Find or create the hint element */
      var hint = field.parentElement &&
                 field.parentElement.querySelector('.form-hint');

      if (!hint) {
        hint = document.createElement('p');
        hint.className = 'form-hint';
        if (field.parentElement) {
          field.parentElement.appendChild(hint);
        }
      }

      if (message) {
        /* Show error */
        field.classList.add(isError ? 'form-input--error' : 'form-input--valid');
        hint.textContent = message;
        hint.className   = 'form-hint ' +
                           (isError ? 'form-hint--error' : 'form-hint--success');
        field.setAttribute('aria-invalid', isError ? 'true' : 'false');
        field.setAttribute('aria-describedby', hint.id || '');
      } else {
        /* Clear error */
        hint.textContent = '';
        hint.className   = 'form-hint';
        field.removeAttribute('aria-invalid');
      }
    }

    /**
     * Validates all fields in a form.
     * @param {Element} form
     * @returns {boolean} true if all fields pass
     */
    function validateForm(form) {
      var fields  = qsa('.form-input, .form-textarea, .form-select', form);
      var isValid = true;

      fields.forEach(function (field) {
        var error = validateField(field);
        showFieldStatus(field, error, true);
        if (error) {
          isValid = false;
          /* Focus the first invalid field */
          if (isValid === false && !form.querySelector(':focus')) {
            field.focus();
          }
        }
      });

      return isValid;
    }

    /* ── Real-time validation (blur event on each field) ─── */
    qsa('.form-input, .form-textarea, .form-select').forEach(function (field) {
      field.addEventListener('blur', function () {
        var error = validateField(field);
        showFieldStatus(field, error, true);
      });

      /* Clear error on input after first validation */
      field.addEventListener('input', function () {
        if (field.classList.contains('form-input--error')) {
          var error = validateField(field);
          showFieldStatus(field, error, true);
        }
      });
    });

    /* ── Generic form submit handler ───────────────────────── */
    /**
     * Attaches a submit handler to a form element.
     * @param {Element|null} form     - the <form> element
     * @param {string}       endpoint - URL to POST to
     * @param {string}       successMsg
     */
    function attachFormHandler(form, endpoint, successMsg) {
      if (!form) return;

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        /* Validate */
        if (!validateForm(form)) {
          showToast('Please fill in all required fields correctly.', 'error');
          return;
        }

        /* Get submit button and show loading state */
        var submitBtn = qs('[type="submit"]', form);
        var originalText = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending…';
        }

        /* Build FormData from the form */
        var formData = new FormData(form);

        /*
         * ── REPLACE the URL below with your real endpoint ──
         *
         * Options:
         *   • Formspree.io  →  https://formspree.io/f/YOUR_ID
         *   • Netlify Forms →  set action on the <form> tag
         *   • Custom PHP    →  '/api/contact.php'
         *   • Custom Node   →  '/api/contact'
         */
        var url = endpoint || form.getAttribute('action') || '#';

        if (url === '#') {
          /* ── v2.0: no backend yet → hand the message to WhatsApp ──
           * The old "demo mode" showed a fake success toast and the
           * message went nowhere. Now the parent's details open in
           * WhatsApp, addressed to the school, ready to send. */
          sendViaWhatsApp(form, form.getAttribute('data-wa-title') || 'Website enquiry');
          if (submitBtn) {
            submitBtn.disabled  = false;
            submitBtn.innerHTML = originalText;
          }
          return;
        }

        /* ── Real fetch to backend ─────────────────────── */
        fetch(url, {
          method : 'POST',
          body   : formData,
          headers: { 'Accept': 'application/json' },
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Server error: ' + res.status);
            return res.json();
          })
          .then(function () {
            if (submitBtn) {
              submitBtn.disabled  = false;
              submitBtn.innerHTML = originalText;
            }
            showToast(
              successMsg || '✅ Message sent! We\'ll be in touch soon.',
              'success'
            );
            form.reset();
          })
          .catch(function (err) {
            console.error('[ABAA] Form submission error:', err);
            if (submitBtn) {
              submitBtn.disabled  = false;
              submitBtn.innerHTML = originalText;
            }
            showToast(
              '❌ Something went wrong. Please try calling us on +256 740 909 198.',
              'error'
            );
          });
      });
    }

    /* ── Attach handlers to specific forms ────────────────── */

    /* Contact page form */
    attachFormHandler(
      qs('#contactForm'),
      '#', /* Replace with your endpoint */
      '✅ Your message has been sent! We\'ll respond within 24 hours.'
    );

    /* Admissions inquiry form */
    /* Admissions inquiry form (#inquiryForm) — handled by the page's own
     * script in admissions.html (multi-field validation + success box),
     * which calls ABAA.sendViaWhatsApp(). Not attached here, so the form
     * is never submitted twice. */

    /* Newsletter forms (there may be multiple on the page) */
    qsa('.newsletter-bar__form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput = qs('input[type="email"]', form) ||
                         qs('.newsletter-bar__input', form);
        if (!emailInput || !EMAIL_RE.test(emailInput.value.trim())) {
          showToast('Please enter a valid email address.', 'error');
          return;
        }
        /* Demo success */
        emailInput.value = '';
        showToast('🎉 You\'re subscribed! Watch your inbox for ABAA news.', 'success');
      });
    });
  }


  /* ============================================================
   *  §15  TOAST NOTIFICATIONS
   *
   *  How it works:
   *  ─────────────
   *  A lightweight, accessible toast/snackbar system.
   *  Toasts appear at the top-right of the screen and
   *  auto-dismiss after CFG.toast.duration ms.
   *
   *  Usage (from any module):
   *    showToast('Your message here', 'success');
   *    showToast('An error occurred', 'error');
   *    showToast('Something to note', 'info');
   *
   *  Types: 'success' | 'error' | 'info' | 'warning'
   * ============================================================ */
  var toastContainer = null;  /* Created lazily on first use */

  /* Expose globally so it can be called from other modules */
  function showToast(message, type) {
    type = type || 'info';

    /* Create the container once */
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.setAttribute('role', 'status');
      toastContainer.setAttribute('aria-live', 'polite');
      toastContainer.setAttribute('aria-atomic', 'true');
      toastContainer.style.cssText = [
        'position: fixed',
        'top: calc(var(--navbar-height, 80px) + 1rem)',
        'right: 1.5rem',
        'z-index: 700',
        'display: flex',
        'flex-direction: column',
        'gap: 0.5rem',
        'max-width: 380px',
        'pointer-events: none',
      ].join(';');
      document.body.appendChild(toastContainer);
    }

    /* Colour map */
    var colours = {
      success : { bg: '#2E7D52', icon: '✅' },
      error   : { bg: '#B91C1C', icon: '❌' },
      warning : { bg: '#D97706', icon: '⚠️' },
      info    : { bg: '#59022B', icon: 'ℹ️' },
    };
    var col = colours[type] || colours.info;

    /* Build toast element */
    var toast = document.createElement('div');
    toast.setAttribute('role', 'alert');
    toast.style.cssText = [
      'background: ' + col.bg,
      'color: #fff',
      'font-family: var(--font-body, Nunito, sans-serif)',
      'font-size: 0.875rem',
      'font-weight: 600',
      'padding: 0.875rem 1.25rem',
      'border-radius: 14px',
      'box-shadow: 0 8px 32px rgba(0,0,0,0.22)',
      'display: flex',
      'align-items: flex-start',
      'gap: 0.5rem',
      'opacity: 0',
      'transform: translateX(32px)',
      'transition: opacity 0.3s ease, transform 0.3s ease',
      'pointer-events: auto',
      'line-height: 1.5',
      'max-width: 100%',
    ].join(';');

    toast.innerHTML = '<span style="flex-shrink:0;">' + col.icon + '</span>' +
                      '<span>' + message + '</span>' +
                      '<button onclick="this.parentElement.remove()" ' +
                      'style="background:none;border:none;color:rgba(255,255,255,0.7);' +
                      'cursor:pointer;font-size:1.1rem;margin-left:auto;padding:0;' +
                      'flex-shrink:0;" aria-label="Dismiss notification">×</button>';

    toastContainer.appendChild(toast);

    /* Animate in */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        toast.style.opacity   = '1';
        toast.style.transform = 'translateX(0)';
      });
    });

    /* Auto-dismiss after duration */
    setTimeout(function () {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(32px)';
      setTimeout(function () {
        if (toast.parentElement) toast.remove();
      }, 350);
    }, CFG.toast.duration);
  }

  /* Expose showToast globally */
  window.ABAA = window.ABAA || {};
  window.ABAA.showToast = showToast;


  /* ============================================================
   *  §15b  SEND FORM VIA WHATSAPP   (v2.0)
   *
   *  Until a server-side form handler (PHP mail / Formspree) is
   *  set up, every website form hands its contents to WhatsApp:
   *  the parent's details are written out as a tidy message to the
   *  school's number and WhatsApp opens (app on phones, WhatsApp
   *  Web on computers). The parent only has to press "Send".
   *
   *  Usage:  ABAA.sendViaWhatsApp(formElement, 'Admissions enquiry');
   *  Labels come from each field's <label>, or data-label="…".
   * ============================================================ */
  var SCHOOL_WA = '256726557356';

  function cleanLabel(t) {
    return (t || '').replace(/\*/g, '').replace(/\s+/g, ' ').replace(/[:\s]+$/, '').trim();
  }

  function fieldLabel(el) {
    if (el.getAttribute('data-label')) return el.getAttribute('data-label');
    if (el.id) {
      var l = document.querySelector('label[for="' + el.id + '"]');
      if (l) return cleanLabel(l.textContent);
    }
    var group = el.closest('.form-group, fieldset');
    if (group) {
      var gl = group.querySelector('label:not(.check-item):not(.form-check), legend');
      if (gl && !gl.contains(el)) return cleanLabel(gl.textContent);
    }
    return cleanLabel((el.getAttribute('aria-label') || el.name || '').replace(/[_-]/g, ' '));
  }

  function buildMessage(form, title) {
    var rows = [], groups = {};
    qsa('input, select, textarea', form).forEach(function (el) {
      if (!el.name || /^(submit|button|reset|file|password)$/.test(el.type)) return;
      if (el.type === 'hidden' && !el.value) return;
      var label = fieldLabel(el);
      if (el.type === 'checkbox' || el.type === 'radio') {
        if (!el.checked) return;
        /* group name = the fieldset legend / group label; option = this box's own label */
        var grp = el.closest('fieldset, .form-group');
        var gl  = grp && grp.querySelector('legend, label.form-label');
        if (gl) label = cleanLabel(gl.textContent);
        var opt = (el.id && document.querySelector('label[for="' + el.id + '"]')) || el.closest('label');
        var optText = cleanLabel(opt ? opt.textContent : el.value);
        if (/consent|agree/i.test(el.name)) return;          /* consent box isn't news */
        if (!groups[label]) { groups[label] = []; rows.push({ group: label }); }
        groups[label].push(optText || 'Yes');
        return;
      }
      var v = (el.value || '').trim();
      if (el.tagName === 'SELECT' && el.selectedIndex > -1 && !el.options[el.selectedIndex].value) v = '';
      if (el.tagName === 'SELECT' && el.selectedIndex > -1 && el.options[el.selectedIndex].value) v = el.options[el.selectedIndex].text.trim();
      if (v) rows.push({ label: label, value: v });
    });
    var lines = ['*' + title + '*', ''];
    rows.forEach(function (r) {
      if (r.group) lines.push(r.group + ': ' + groups[r.group].join(', '));
      else lines.push(r.label + ': ' + r.value);
    });
    lines.push('', '— sent from abaapreparatory.sc.ug');
    return lines.join('\n');
  }

  function sendViaWhatsApp(form, title) {
    var text = buildMessage(form, title || 'Website enquiry');
    var url  = 'https://wa.me/' + SCHOOL_WA + '?text=' + encodeURIComponent(text);
    var win  = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;   /* pop-up blocked → same tab */
    showToast('Opening WhatsApp… your message is ready — just press Send.', 'success');
    if (typeof window.dataLayer !== 'undefined') {
      window.dataLayer.push({ event: 'form_whatsapp_handoff', form_title: title });
    }
    return text;
  }

  window.ABAA.sendViaWhatsApp = sendViaWhatsApp;


  /* ============================================================
   *  §16  SCROLL-TO-TOP BUTTON
   *
   *  How it works:
   *  ─────────────
   *  The #scrollTop button is hidden by default (opacity:0,
   *  visibility:hidden in CSS). After the user scrolls past
   *  CFG.scrollTop.showAfter px, the class .visible is added
   *  (CSS transitions it into view).
   *
   *  Clicking the button calls window.scrollTo() with
   *  behavior:'smooth'. If Lenis is running, we call
   *  lenis.scrollTo() instead so the scroll feels consistent.
   * ============================================================ */
  function initScrollToTop() {
    var btn = qs('#scrollTop');
    if (!btn) return;

    /* Show/hide on scroll */
    var handleScroll = throttle(function () {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      btn.classList.toggle('visible', scrollY > CFG.scrollTop.showAfter);
    }, 150);

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* Scroll action */
    btn.addEventListener('click', function () {
      if (window.ABAA && window.ABAA.lenis) {
        /* Lenis scroll — smooth and consistent with page scroll */
        window.ABAA.lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    /* Keyboard: Enter and Space also trigger click */
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  }


  /* ============================================================
   *  §17  SMOOTH ANCHOR SCROLL
   *
   *  How it works:
   *  ─────────────
   *  Intercepts clicks on any anchor link whose href starts
   *  with '#' and scrolls to the target element smoothly,
   *  accounting for the fixed navbar height so the heading
   *  is never hidden under the navbar.
   *
   *  Also handles the hero .hero__scroll CTA arrow which
   *  links to #stats.
   *
   *  Works with Lenis (if running) or native scrollTo.
   * ============================================================ */
  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      /* Find the closest anchor tag that was clicked */
      var anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      var hash   = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      var target = qs(hash);
      if (!target) return;

      e.preventDefault();

      /* Calculate offset: target top minus navbar height */
      var navH   = parseInt(
        getComputedStyle(document.documentElement)
          .getPropertyValue('--navbar-height') || '80', 10
      );
      var offset = CFG.anchorOffset || navH + 10;

      if (window.ABAA && window.ABAA.lenis) {
        /* Lenis provides its own offset option */
        window.ABAA.lenis.scrollTo(target, { offset: -offset, duration: 1 });
      } else {
        var top = target.getBoundingClientRect().top +
                  window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }

      /* Update URL hash without jumping */
      if (history.pushState) {
        history.pushState(null, '', hash);
      }

      /* Move focus to target for accessibility */
      if (!target.getAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    });
  }


  /* ============================================================
   *  §18  SCROLL PROGRESS INDICATOR
   *
   *  How it works:
   *  ─────────────
   *  A thin (3px) bar fixed at the very top of the viewport,
   *  above the navbar, that fills left → right as the user
   *  scrolls down the page. Uses a maroon-to-gold gradient
   *  matching the brand colours.
   *
   *  The bar is created dynamically by JS so no HTML is needed.
   * ============================================================ */
  function initScrollProgress() {
    /* Create the bar element */
    var bar = document.createElement('div');
    bar.id  = 'scrollProgressBar';
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', 'Page reading progress');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');

    bar.style.cssText = [
      'position: fixed',
      'top: 0',
      'left: 0',
      'height: 3px',
      'width: 0%',
      'background: ' + CFG.progressBar.color,
      'z-index: 1001',   /* Above navbar (z-index 200) */
      'transition: width 0.1s linear',
      'pointer-events: none',
      'border-radius: 0 2px 2px 0',
    ].join(';');

    document.body.appendChild(bar);

    /* Update on scroll */
    var updateProgress = throttle(function () {
      var scrollTop    = window.pageYOffset || document.documentElement.scrollTop;
      var docHeight    = document.documentElement.scrollHeight -
                         document.documentElement.clientHeight;
      var percentage   = docHeight > 0
        ? Math.min(100, (scrollTop / docHeight) * 100)
        : 0;

      bar.style.width = percentage + '%';
      bar.setAttribute('aria-valuenow', Math.round(percentage));
    }, 50);

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress(); /* Initial state */
  }


  /* ============================================================
   *  §19  LAZY IMAGE FALLBACK
   *
   *  How it works:
   *  ─────────────
   *  When an <img> fails to load (broken src, network error),
   *  the onerror event fires. We replace the broken image
   *  with a branded SVG placeholder so the layout stays intact.
   *
   *  The placeholder uses the school's brand colours and
   *  shows a simple school building icon.
   *
   *  Note: index.html already has onerror="this.src=''" on
   *  the logo image. This module catches all OTHER images.
   * ============================================================ */
  function initImageFallbacks() {
    /* SVG placeholder — inline data URI (no network request) */
    var placeholderSVG = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"',
      '     viewBox="0 0 480 320">',
      '  <rect width="480" height="320" fill="#FFF0F7"/>',
      '  <rect x="160" y="100" width="160" height="100" rx="4"',
      '        fill="none" stroke="#59022B" stroke-width="3"/>',
      '  <rect x="200" y="150" width="30" height="50" fill="#59022B"/>',
      '  <rect x="250" y="150" width="30" height="50" fill="#59022B"/>',
      '  <polygon points="140,100 340,100 240,50" fill="#59022B"/>',
      '  <rect x="210" y="55" width="20" height="20" fill="#F2C744"/>',
      '  <text x="240" y="230" text-anchor="middle"',
      '        font-family="Nunito,sans-serif" font-size="14"',
      '        fill="#8A7060">ABAA Preparatory School</text>',
      '</svg>',
    ].join('');

    var dataURI = 'data:image/svg+xml;charset=utf-8,' +
                  encodeURIComponent(placeholderSVG);

    /* Listen for error events on any img (event delegation) */
    document.addEventListener('error', function (e) {
      var img = e.target;
      if (img.tagName !== 'IMG') return;
      /* Prevent infinite loop if placeholder itself fails */
      if (img.src === dataURI) return;
      /* Don't replace logo/favicon images (they have their own fallback) */
      if (img.classList.contains('navbar__logo-image')) return;
      if (img.classList.contains('footer__logo-img')) return;

      /* v2.2 — a missing stock photo (Unsplash) first becomes a branded
       * placehold.co image of the same size, labelled with its alt text.
       * If that cannot load either (offline), the inline SVG is used. */
      if (/images\.unsplash\.com/.test(img.src) && !img.dataset.fallback) {
        img.dataset.fallback = '1';
        var w = img.getAttribute('width') || 600, h = img.getAttribute('height') || 400;
        var label = (img.getAttribute('alt') || 'ABAA Preparatory School').slice(0, 40);
        img.src = 'https://placehold.co/' + w + 'x' + h + '/59022B/F2C744?text=' +
                  encodeURIComponent(label).replace(/%20/g, '+');
        return;
      }
      img.src = dataURI;
      img.style.objectFit = 'contain';
      img.style.padding   = '1rem';
    }, true /* capture phase */ );
  }


  /* ============================================================
   *  §20  FOOTER — CURRENT YEAR
   *
   *  How it works:
   *  ─────────────
   *  Finds the #currentYear span in the footer and injects
   *  the current calendar year. This prevents the copyright
   *  year from going stale without needing a CMS or rebuild.
   *
   *  HTML: <span id="currentYear">2026</span>
   * ============================================================ */
  function initFooterYear() {
    var yearEl = qs('#currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }


  /* ============================================================
   *  §21  KEYBOARD ACCESSIBILITY
   *
   *  How it works:
   *  ─────────────
   *  Enhances keyboard navigation beyond what HTML provides:
   *
   *  A) Focus trap in mobile drawer
   *     When the drawer is open, Tab/Shift+Tab cycle only
   *     through focusable elements inside the drawer.
   *
   *  B) Dropdown keyboard navigation
   *     – Enter/Space on a nav item with a dropdown opens it
   *     – Arrow keys move through dropdown items
   *     – Escape closes the dropdown
   *
   *  C) Skip link
   *     The .skip-link element is already in the HTML.
   *     This module ensures it works correctly on all pages.
   * ============================================================ */
  function initKeyboardAccessibility() {
    var drawer = qs('#mobileDrawer');

    /* ── A) Focus trap inside mobile drawer ─────────────── */
    if (drawer) {
      document.addEventListener('keydown', function (e) {
        if (!drawer.classList.contains('open')) return;
        if (e.key !== 'Tab') return;

        /* Get all focusable elements inside drawer */
        var focusable = qsa(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
          drawer
        ).filter(function (el) {
          return !el.closest('[hidden]') && el.offsetParent !== null;
        });

        if (!focusable.length) return;

        var first = focusable[0];
        var last  = focusable[focusable.length - 1];

        if (e.shiftKey) {
          /* Shift+Tab: if focus leaves first, wrap to last */
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          /* Tab: if focus leaves last, wrap to first */
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }

    /* ── B) Dropdown keyboard navigation ─────────────────── */
    qsa('.navbar__item').forEach(function (item) {
      var trigger  = qs('.navbar__link', item);
      var dropdown = qs('.dropdown', item);

      if (!trigger || !dropdown) return;

      /* Enter or Space on the trigger opens/closes dropdown */
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.classList.toggle('dropdown-open');
          /* Focus first dropdown item */
          var firstItem = qs('a', dropdown);
          if (firstItem && item.classList.contains('dropdown-open')) {
            firstItem.focus();
          }
        }
        /* Escape closes */
        if (e.key === 'Escape') {
          item.classList.remove('dropdown-open');
          trigger.focus();
        }
      });

      /* Arrow keys inside dropdown */
      dropdown.addEventListener('keydown', function (e) {
        var items = qsa('a', dropdown);
        var idx   = items.indexOf(document.activeElement);

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          var next = items[(idx + 1) % items.length];
          if (next) next.focus();
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          var prev = items[(idx - 1 + items.length) % items.length];
          if (prev) prev.focus();
        }
        if (e.key === 'Escape') {
          item.classList.remove('dropdown-open');
          trigger.focus();
        }
        /* Tab out of dropdown — close it */
        if (e.key === 'Tab') {
          item.classList.remove('dropdown-open');
        }
      });

      /* Close dropdown when focus leaves the item entirely */
      item.addEventListener('focusout', function (e) {
        /* Use a tiny timeout so relatedTarget is set */
        setTimeout(function () {
          if (!item.contains(document.activeElement)) {
            item.classList.remove('dropdown-open');
          }
        }, 100);
      });
    });

    /* ── C) Skip link target ─────────────────────────────── */
    /*
     * The target #main-content needs tabindex="-1" so
     * .focus() works on a non-interactive element.
     */
    var mainContent = qs('#main-content');
    if (mainContent && !mainContent.getAttribute('tabindex')) {
      mainContent.setAttribute('tabindex', '-1');
    }
  }


  /* ============================================================
   *  §22  REDUCED-MOTION CHECK
   *
   *  How it works:
   *  ─────────────
   *  Reads the OS prefers-reduced-motion media query and, if
   *  true, adds class .reduce-motion to <html>. This can be
   *  used in CSS to disable transitions site-wide.
   *
   *  Individual modules (Typed, GSAP, Particles) also check
   *  prefersReducedMotion() and skip animations accordingly.
   *
   *  The media query listener updates in real time if the
   *  user changes their OS setting while the page is open.
   * ============================================================ */
  function initReducedMotion() {
    var mq = window.matchMedia &&
             window.matchMedia('(prefers-reduced-motion: reduce)');

    function apply(matches) {
      document.documentElement.classList.toggle('reduce-motion', matches);
    }

    if (mq) {
      apply(mq.matches);
      /* Listen for live changes */
      try {
        mq.addEventListener('change', function (e) { apply(e.matches); });
      } catch (e1) {
        /* Safari < 14 uses addListener */
        try { mq.addListener(function (e) { apply(e.matches); }); }
        catch (e2) { /* silently ignore */ }
      }
    }
  }


  /* ============================================================
   *  §23  GLOBAL INIT
   *
   *  How it works:
   *  ─────────────
   *  All modules are called here in the right order:
   *
   *  DOMContentLoaded (DOM is ready, assets may still load):
   *    – Navbar (needs DOM, doesn't need images)
   *    – Mobile Drawer (needs DOM only)
   *    – AOS (needs DOM to scan for [data-aos])
   *    – Smooth anchors (needs DOM for event delegation)
   *    – Keyboard accessibility
   *    – Reduced-motion check
   *    – Footer year
   *    – Image fallbacks
   *    – Scroll progress bar
   *    – Scroll to top button
   *    – Program tabs
   *
   *  window.load (ALL assets including images & CDN scripts):
   *    – Preloader (waits for full load)
   *    – Lenis (must init after all scripts loaded)
   *    – Typed.js (library must be loaded)
   *    – CountUp.js (library must be loaded)
   *    – Swiper.js (library must be loaded)
   *    – Particles.js (library must be loaded)
   *    – GSAP + ScrollTrigger (library must be loaded)
   *    – Gallery (Isotope + GLightbox, library must be loaded)
   *    – Forms (after DOM & libraries ready)
   *
   *  Why the split?
   *    DOMContentLoaded fires as soon as the HTML is parsed.
   *    window.load fires after every img, script, and font.
   *    Since our CDN libraries are loaded with defer, they're
   *    guaranteed to be available by window.load.
   * ============================================================ */

  /* ── Run on DOMContentLoaded ──────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {

    initReducedMotion();       /* §22 — check OS setting first  */
    initFooterYear();          /* §20 — copyright year          */
    initImageFallbacks();      /* §19 — broken image safety net */
    initNavbar();              /* §05 — scroll + active links   */
    initMobileDrawer();        /* §06 — hamburger + drawer      */
    initKeyboardAccessibility(); /* §21 — focus trap + arrows   */
    initSmoothAnchors();       /* §17 — anchor click intercept  */
    initScrollToTop();         /* §16 — back-to-top button      */
    initScrollProgress();      /* §18 — reading progress bar    */
    initProgramTabs();         /* §13 — tab panels              */
    initAOS();                 /* §04 — scroll reveal           */

    /* v2.0 — these used to wait for window 'load' (every image
     * downloaded). Libraries are loaded with `defer`, so they are
     * already available here; starting now makes the hero, counters
     * and sliders ready seconds earlier on slow mobile connections. */
    initPreloader();           /* §02 — no-op unless #preloader exists */
    initLenis();               /* §03 — only if Lenis is on the page   */
    initTyped();               /* §07 — hero typewriter         */
    initCountUp();             /* §08 — animated counters       */
    initSwipers();             /* §09 — all Swiper carousels    */
    initGSAP();                /* §11 — hero animations         */
    initForms();               /* §14 — form validation         */
    initCountdowns();          /* v2.1 — "N days to go" badges */

  });

  /* ── Run on window.load ───────────────────────────────── */
  window.addEventListener('load', function () {

    loadParticles();           /* §10 — every [data-particles] field */
    initGallery();             /* §12 — Isotope needs image sizes */

    /* ── AOS Refresh ─────────────────────────────────────────
     * After all modules run (Swiper creates new DOM nodes,
     * Isotope rearranges items), refresh AOS so it picks up
     * any newly-visible elements.
     * ───────────────────────────────────────────────────────── */
    if (libReady('AOS')) {
      setTimeout(function () {
        window.AOS.refresh();
      }, 500);
    }

    /* ── Log success in dev console ──────────────────────── */
    console.info(
      '%c🏫 ABAA Preparatory School — main.js loaded successfully',
      'color:#59022B; font-weight:bold; font-size:13px;'
    );
    console.info(
      '%c🌐 Website: https://abaapreparatory.sc.ug',
      'color:#D4A800; font-size:12px;'
    );

  });

  /* ── Expose public API on window.ABAA for debugging ──── */
  window.ABAA = window.ABAA || {};
  Object.assign(window.ABAA, {
    version   : '2.7.0',
    showToast : showToast,
    cfg       : CFG,
    /* Utility shortcuts for browser console debugging */
    utils     : { qs: qs, qsa: qsa, exists: exists },
  });

}(window, document));

/*
 * ============================================================
 *  END OF main.js
 *
 *  Quick reference — how to use from browser console:
 *  ──────────────────────────────────────────────────────────
 *  ABAA.showToast('Test message', 'success');
 *  ABAA.showToast('Error test',   'error');
 *  ABAA.lenis.scrollTo('#stats', { duration: 1 });
 *  ABAA.isotope.arrange({ filter: '.sports' });
 *
 *  Files still to generate:
 *  ─────────────────────────
 *  File 3  → about.html
 *  File 4  → programs.html
 *  File 5  → activities.html
 *  File 6  → admissions.html
 *  File 7  → gallery.html
 *  File 8  → news.html
 *  File 9  → contact.html
 * ============================================================
 */