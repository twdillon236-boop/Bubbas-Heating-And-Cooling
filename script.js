// Simple client-side form handling
document.addEventListener('DOMContentLoaded', function () {
  // set year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim()
    };

    // Basic validation
    if (!data.name || !data.email || !data.phone) {
      result.style.color = 'crimson';
      result.textContent = 'Please fill in name, email and phone.';
      return;
    }

    // Simulate sending
    result.style.color = 'green';
    result.textContent = 'Thanks! Your request was submitted. We will contact you within 24 hours.';

    // Clear fields (simulate success)
    form.reset();

    // In a real site you'd POST to your server:
    // fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})
    //  .then(...)
  });
});