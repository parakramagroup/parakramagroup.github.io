/**
 * Parakrama Group of Companies — Integration-Ready Contact Form Validation
 * Static website: validates inputs client-side and generates direct mailto/WhatsApp dispatch links
 * without falsely claiming automated server email delivery.
 */
window.PGContact = (function () {
  function init() {
    const form = document.getElementById('pg-contact-form');
    if (!form) return;

    const divisionField = document.getElementById('contact-division');
    const nameField = document.getElementById('contact-name');
    const emailField = document.getElementById('contact-email');
    const phoneField = document.getElementById('contact-phone');
    const messageField = document.getElementById('contact-message');
    const statusBox = document.getElementById('contact-form-status');
    const mailtoFallback = document.getElementById('contact-mailto-dispatch');
    const whatsappFallback = document.getElementById('contact-whatsapp-dispatch');

    // Pre-select division from ?division= query parameter
    const params = new URLSearchParams(window.location.search);
    const preselected = params.get('division');
    if (preselected && divisionField) {
      const optionExists = Array.prototype.some.call(divisionField.options, function (opt) {
        return opt.value === preselected;
      });
      if (optionExists) {
        divisionField.value = preselected;
      }
    }

    function setFieldError(field, errorId, message) {
      const errEl = document.getElementById(errorId);
      if (!field) return;
      if (message) {
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
        if (errEl) {
          errEl.textContent = message;
          errEl.classList.remove('hidden');
        }
      } else {
        field.classList.remove('is-invalid');
        field.setAttribute('aria-invalid', 'false');
        if (errEl) {
          errEl.textContent = '';
          errEl.classList.add('hidden');
        }
      }
    }

    function validate() {
      let valid = true;
      const nameVal = (nameField.value || '').trim();
      const emailVal = (emailField.value || '').trim();
      const phoneVal = (phoneField.value || '').trim();
      const divisionVal = (divisionField.value || '').trim();
      const msgVal = (messageField.value || '').trim();

      if (nameVal.length < 2) {
        setFieldError(nameField, 'error-name', 'Please enter your full name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError(nameField, 'error-name', '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailField, 'error-email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailField, 'error-email', '');
      }

      if (phoneVal && !/^[+\d\s()-]{7,20}$/.test(phoneVal)) {
        setFieldError(phoneField, 'error-phone', 'Please enter a valid telephone or mobile number.');
        valid = false;
      } else {
        setFieldError(phoneField, 'error-phone', '');
      }

      if (!divisionVal) {
        setFieldError(divisionField, 'error-division', 'Please select the relevant business or group inquiry.');
        valid = false;
      } else {
        setFieldError(divisionField, 'error-division', '');
      }

      if (msgVal.length < 10) {
        setFieldError(messageField, 'error-message', 'Please provide at least 10 characters describing your inquiry.');
        valid = false;
      } else {
        setFieldError(messageField, 'error-message', '');
      }

      return valid;
    }

    [nameField, emailField, phoneField, divisionField, messageField].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) validate();
      });
      field.addEventListener('change', function () {
        if (field.classList.contains('is-invalid')) validate();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validate()) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const divisionLabel = divisionField.options[divisionField.selectedIndex].text;
      const nameVal = nameField.value.trim();
      const emailVal = emailField.value.trim();
      const phoneVal = phoneField.value.trim() || 'Not provided';
      const msgVal = messageField.value.trim();

      const subject = encodeURIComponent('[' + divisionLabel + '] Inquiry from ' + nameVal);
      const bodyLines = [
        'Division / Subject: ' + divisionLabel,
        'Name: ' + nameVal,
        'Email: ' + emailVal,
        'Phone: ' + phoneVal,
        '',
        'Message:',
        msgVal
      ].join('\n');

      if (mailtoFallback) {
        mailtoFallback.href = 'mailto:parakramagroupnet@gmail.com?subject=' + subject + '&body=' + encodeURIComponent(bodyLines);
      }

      if (whatsappFallback) {
        whatsappFallback.href = 'https://wa.me/94729984072?text=' + encodeURIComponent(
          'Hello Parakrama Group (' + divisionLabel + '),\nName: ' + nameVal + '\nEmail: ' + emailVal + '\nInquiry: ' + msgVal
        );
      }

      if (statusBox) {
        statusBox.classList.remove('hidden');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  return { init: init };
})();
