// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', false);
}));

document.getElementById('year').textContent = new Date().getFullYear();

// Reservation form: validation + submit to PHP
const form = document.getElementById('reservationForm');
const status = document.getElementById('formStatus');
const dateInput = document.getElementById('date');

// Prevent picking past dates
dateInput.min = new Date().toISOString().split('T')[0];

const rules = {
  name:   v => v.trim().length >= 2 || 'Please enter your full name.',
  email:  v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
  phone:  v => /^\+?[0-9 ]{9,15}$/.test(v.trim()) || 'Enter a valid phone number (9–15 digits).',
  guests: v => (v >= 1 && v <= 20) || 'Guests must be between 1 and 20.',
  date:   v => {
    if (!v) return 'Please choose a date.';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return new Date(v + 'T00:00:00') >= today || 'The date cannot be in the past.';
  },
  time:   v => !!v || 'Please choose a time.'
};

function validateField(name) {
  const input = form.elements[name];
  const result = rules[name](input.value);
  const err = document.getElementById(name + 'Error');
  const ok = result === true;
  err.textContent = ok ? '' : result;
  input.classList.toggle('invalid', !ok);
  return ok;
}

Object.keys(rules).forEach(n => form.elements[n].addEventListener('blur', () => validateField(n)));

form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = '';
  status.className = 'form-status';

  const allValid = Object.keys(rules).map(validateField).every(Boolean);
  if (!allValid) return;

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
    const data = await res.json();
    status.textContent = data.message;
    status.classList.add(data.success ? 'ok' : 'bad');
    if (data.success) form.reset();
  } catch {
    status.textContent = 'Network error. Make sure XAMPP (Apache + MySQL) is running.';
    status.classList.add('bad');
  } finally {
    btn.disabled = false;
  }
});
