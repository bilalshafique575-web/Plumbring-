/**
 * AquaFix Plumbing & Heating - Interactive Functionality
 * Clean, dependency-free Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Demo Configuration (Easily customizable for prospective clients)
     ======================================================================== */
  const DEMO_CONFIG = {
    whatsappNumber: '15550192834', // Configurable placeholder demo number (digits only)
    whatsappMessage: 'Hello AquaFix Plumbing (Demo), I would like to inquire about a plumbing quote.'
  };

  /* ========================================================================
     2. Configure WhatsApp Link & Dynamic Footer Year
     ======================================================================== */
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn) {
    const encodedMsg = encodeURIComponent(DEMO_CONFIG.whatsappMessage);
    whatsappBtn.href = `https://wa.me/${DEMO_CONFIG.whatsappNumber}?text=${encodedMsg}`;
  }

  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ========================================================================
     3. Mobile Navigation Toggle
     ======================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu(forceClose = false) {
    const isOpen = forceClose ? false : !mainNav.classList.contains('open');
    mainNav.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener('click', () => toggleMobileMenu());

    // Close menu when clicking a navigation link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        toggleMobileMenu(true);
      }
    });
  }

  /* ========================================================================
     4. Sticky Header Shadow, Active Nav Highlight & Back-to-Top Button
     ======================================================================== */
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header elevation on scroll
    if (header) {
      header.classList.toggle('scrolled', scrollY > 20);
    }

    // Back to top button visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }

    // Highlight active section in navigation
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     5. Scroll Reveal Animations (Intersection Observer)
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  /* ========================================================================
     6. Service Card "Learn More & Get Quote" Pre-selection
     ======================================================================== */
  const serviceButtons = document.querySelectorAll('.select-service-btn');
  const serviceSelect = document.getElementById('service');
  const contactSection = document.getElementById('contact');

  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedService = btn.getAttribute('data-service');
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
        clearFieldError(serviceSelect, 'serviceError');
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById('fullName')?.focus();
        }, 650);
      }
    });
  });

  /* ========================================================================
     7. Interactive Quote Form Validation
     ======================================================================== */
  const quoteForm = document.getElementById('quote-form');
  const successBox = document.getElementById('form-success');
  const successText = document.getElementById('form-success-text');

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    inputEl.classList.add('invalid');
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    inputEl.classList.remove('invalid');
    if (errorEl) errorEl.textContent = '';
  }

  if (quoteForm) {
    const fields = [
      { id: 'fullName', errorId: 'fullNameError', label: 'Full Name' },
      { id: 'phone', errorId: 'phoneError', label: 'Phone Number' },
      { id: 'email', errorId: 'emailError', label: 'Email Address' },
      { id: 'postalCode', errorId: 'postalCodeError', label: 'ZIP Code / Postcode' },
      { id: 'service', errorId: 'serviceError', label: 'Service' },
      { id: 'message', errorId: 'messageError', label: 'Message' }
    ];

    // Clear error on user input
    fields.forEach(({ id, errorId }) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => clearFieldError(el, errorId));
        el.addEventListener('change', () => clearFieldError(el, errorId));
      }
    });

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const fullName = document.getElementById('fullName');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');
      const postalCode = document.getElementById('postalCode');
      const service = document.getElementById('service');
      const message = document.getElementById('message');

      // Validate Full Name
      if (!fullName.value.trim() || fullName.value.trim().length < 2) {
        setFieldError(fullName, 'fullNameError', 'Please enter your full name.');
        isValid = false;
      }

      // Validate Phone Number (allows US & UK formats)
      const phoneRegex = /^[+]?[(]?[0-9]{2,4}[)]?[-\s.]?[0-9]{3,4}[-\s.]?[0-9]{3,6}$/;
      if (!phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
        setFieldError(phone, 'phoneError', 'Please enter a valid US or UK phone number.');
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        setFieldError(email, 'emailError', 'Please enter a valid email address.');
        isValid = false;
      }

      // Validate ZIP / Postcode
      if (!postalCode.value.trim() || postalCode.value.trim().length < 3) {
        setFieldError(postalCode, 'postalCodeError', 'Please enter a valid ZIP code or UK postcode.');
        isValid = false;
      }

      // Validate Service Selection
      if (!service.value) {
        setFieldError(service, 'serviceError', 'Please select a plumbing or heating service.');
        isValid = false;
      }

      // Validate Message
      if (!message.value.trim() || message.value.trim().length < 10) {
        setFieldError(message, 'messageError', 'Please provide at least 10 characters describing your request.');
        isValid = false;
      }

      if (!isValid) {
        const firstInvalid = quoteForm.querySelector('.invalid');
        firstInvalid?.focus();
        return;
      }

      // Show Demo Confirmation Message
      if (successBox && successText) {
        successText.textContent = `Thank you, ${fullName.value.trim()}! Your sample quote request for "${service.value}" (${postalCode.value.trim()}) has been validated. Note: Because this is a sales demo website, no data was sent to a real company.`;
        successBox.hidden = false;
      }

      quoteForm.reset();
    });
  }
});