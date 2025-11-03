// Small enhancements
document.addEventListener('DOMContentLoaded', () => {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  
    // Basic form validation message
    const forms = document.querySelectorAll('form.needs-validate');
    forms.forEach(f => {
      f.addEventListener('submit', (e) => {
        if (!f.checkValidity()) {
          e.preventDefault();
          alert('Please complete the required fields.');
        }
      });
    });
  });
  