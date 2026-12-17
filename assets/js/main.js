// Mobile navigation toggle
(function() {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function() {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      navLinks.classList.toggle('nav-links--open');
      document.body.classList.toggle('nav-open');
    });

    // Close nav when a link is clicked
    navLinks.addEventListener('click', function(e) {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('nav-links--open');
        document.body.classList.remove('nav-open');
      }
    });
  }
})();
