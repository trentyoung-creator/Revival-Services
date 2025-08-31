document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('quoteForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! We will contact you soon.');
  form.reset();
});
