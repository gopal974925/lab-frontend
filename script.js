
// ── NAVBAR GLASS ON SCROLL ──
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60));

// ── BACK TO TOP ──
const btnTop = document.getElementById('backTop');
window.addEventListener('scroll', () => btnTop.classList.toggle('visible', scrollY > 300));

// ── SCROLL REVEAL ──
const revEls = document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.progress-bar[data-width]').forEach(b => b.style.width = b.dataset.width + '%');
      e.target.querySelectorAll('.counter').forEach(startCounter);
      ro.unobserve(e.target);
    }
  });
}, { threshold: .15 });
revEls.forEach(el => ro.observe(el));

// standalone progress bars
const bro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.width + '%'; bro.unobserve(e.target); } });
}, { threshold: .3 });
document.querySelectorAll('.progress-bar[data-width]').forEach(b => bro.observe(b));

// standalone counters
const cro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.querySelectorAll('.counter').forEach(startCounter); });
}, { threshold: .3 });
document.querySelectorAll('.row').forEach(el => cro.observe(el));

// ── COUNTER ANIMATION ──
function startCounter(el) {
  if (el.dataset.counted) return; el.dataset.counted = 1;
  const target = +el.dataset.target, dur = 1800, step = target / (dur / 16);
  let v = 0;
  const t = setInterval(() => {
    v = Math.min(v + step, target);
    el.textContent = Math.floor(v).toLocaleString() + (target >= 100 ? '+' : '');
    if (v >= target) clearInterval(t);
  }, 16);
}

// ── TOAST ──
function showToast(msg, isError = false) {
  const toastEl = document.getElementById('liveToast');
  document.getElementById('toastMsg').textContent = msg;
  document.getElementById('toastIcon').className = 'fas fa-' + (isError ? 'exclamation-circle' : 'check-circle');
  toastEl.classList.remove('bg-danger', 'bg-success');
  toastEl.classList.add(isError ? 'bg-danger' : 'bg-success');
  new bootstrap.Toast(toastEl, { delay: 4000 }).show();
}

// ── FORM VALIDATION ──
function validate(inputId, groupId, fn) {
  const el = document.getElementById(inputId), g = document.getElementById(groupId);
  const ok = fn(el.value);
  el.classList.toggle('error', !ok); g.classList.toggle('has-error', !ok);
  return ok;
}
function submitForm() {
  const a = validate('f-name',    'fg-name',    v => v.trim().length >= 2);
  const b = validate('f-email',   'fg-email',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const c = validate('f-phone',   'fg-phone',   v => v.trim().length >= 6);
  const d = validate('f-service', 'fg-service', v => v !== '');
  if (a && b && c && d) {
    ['f-name','f-email','f-phone','f-message'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('f-service').value = '';
    showToast("Appointment submitted! We'll contact you shortly.");
  } else {
    showToast('Please fix the highlighted fields.', true);
  }
}
['name','email','phone','service'].forEach(k => {
  const el = document.getElementById('f-' + k);
  el.addEventListener('input', () => { el.classList.remove('error'); document.getElementById('fg-' + k).classList.remove('has-error'); });
});

// ── NAVBAR ACTIVE ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle):not(.btn-appt)');
window.addEventListener('scroll', () => {
  const pos = scrollY + 100;
  sections.forEach(s => {
    if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      const lk = document.querySelector(`.nav-link[href="#${s.id}"]`);
      if (lk) lk.classList.add('active');
    }
  });
});
