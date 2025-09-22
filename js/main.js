// /js/main.js - ENHANCED VERSION

document.addEventListener('DOMContentLoaded', () => {

  // --- Hamburger Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open'); // Toggle hamburger animation
  });

  // Close nav links if a link is clicked (for mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('open');
      }
    });
  });

  // --- Active Nav Link Highlight ---
  const currentPath = window.location.pathname.split('/').pop();
  const navItems = document.querySelectorAll('.nav-links a');

  navItems.forEach(item => {
    // Check if the link's href matches the current path, or if it's the home page and current path is empty
    const linkPath = item.getAttribute('href');
    if (linkPath === currentPath || (linkPath === 'index.html' && currentPath === '')) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });


  // --- Contact Form Validation ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent default form submission

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      let isValid = true;

      // Reset warnings
      document.querySelectorAll('.warning').forEach(warning => {
        warning.style.display = 'none';
        warning.textContent = ''; // Clear previous messages
      });

      // Name validation
      if (name === '') {
        document.getElementById('name-warning').textContent = 'Name cannot be empty.';
        document.getElementById('name-warning').style.display = 'block';
        isValid = false;
      }

      // Email validation
      if (email === '') {
        document.getElementById('email-warning').textContent = 'Email cannot be empty.';
        document.getElementById('email-warning').style.display = 'block';
        isValid = false;
      } else if (!validateEmail(email)) {
        document.getElementById('email-warning').textContent = 'Please enter a valid email address.';
        document.getElementById('email-warning').style.display = 'block';
        isValid = false;
      }

      // Message validation
      if (message === '') {
        document.getElementById('message-warning').textContent = 'Message cannot be empty.';
        document.getElementById('message-warning').style.display = 'block';
        isValid = false;
      }

      if (isValid) {
        alert('Thank you for your message! We will get back to you shortly.');
        contactForm.reset();
      }
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // --- Scroll Reveal Animation for general elements ---
  const fadeInElements = document.querySelectorAll('.fade-in-section, .card-wrapper, form, table, ul.fancy-list, .video-wrapper');

  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.1 // Percentage of item that needs to be visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Stop observing once it's visible
      }
    });
  }, observerOptions);

  fadeInElements.forEach(el => {
    el.classList.add('fade-in'); // Add initial hidden state
    observer.observe(el);
  });
});