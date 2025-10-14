// Contact form validation & success alert (no backend)
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');

  if (!form) {
    return;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    // honeypot check
    const hp = form.querySelector('#hp_field');
    if (hp && hp.value) {
      // If honeypot has data, likely bot — silently fail
      return;
    }

    form.classList.add('was-validated');

    if (form.checkValidity()) {
      // Show success alert
      alertBox.classList.remove('d-none');
      // Optionally reset form
      form.reset();
      form.classList.remove('was-validated');
    }
  }, false);
})();
