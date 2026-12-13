/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const reduceMotion = matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


/* ===== Theme Toggle ===== */
const root = document.documentElement;
const themeBtn = $('#themeBtn');

function setTheme(t) {
  root.dataset.theme = t;

  if (themeBtn) {
    themeBtn.innerHTML =
      `<i class="fa-solid fa-${t === 'dark' ? 'moon' : 'sun'}"></i>`;
  }

  try {
    localStorage.setItem('theme', t);
  } catch (e) {}
}

let saved = null;

try {
  saved = localStorage.getItem('theme');
} catch (e) {}

setTheme(
  saved === 'dark' || saved === 'light'
    ? saved
    : matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'
);

themeBtn?.addEventListener('click', () => {
  setTheme(
    root.dataset.theme === 'dark' ? 'light' : 'dark'
  );
});


/* ===== Mobile Menu ===== */
const burger = $('#burger');
const menu = $('#menu');

burger?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

$$('#menu a').forEach(a => {
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});


/* ===== Typing Animation ===== */
const roles = [
  'Software Developer',
  'Full Stack Developer',
  'Python Developer',
  'Backend Developer',
  'AWS Certified Cloud Practitioner',
  'AI/ML Enthusiast'
];

const typed = $('#typed');

let r = 0;
let c = 0;
let del = false;

function type() {
  const word = roles[r];

  typed.textContent = word.slice(0, c);

  if (!del && c === word.length) {
    del = true;
    return setTimeout(type, 1800);
  }

  if (del && c === 0) {
    del = false;
    r = (r + 1) % roles.length;
  }

  c += del ? -1 : 1;

  setTimeout(type, del ? 40 : 80);
}

if (typed) {
  if (reduceMotion) {
    typed.textContent = roles[0];
  } else {
    type();
  }
}


/* ===== Stat Counters ===== */
function countUp(el) {
  const end = Number(el.dataset.count);

  if (!Number.isFinite(end)) return;

  if (reduceMotion) {
    el.textContent = end + '+';
    return;
  }

  let n = 0;
  const step = Math.max(1, Math.ceil(end / 50));

  const timer = setInterval(() => {
    n = Math.min(end, n + step);

    el.textContent = n + (n === end ? '+' : '');

    if (n === end) {
      clearInterval(timer);
    }
  }, 30);
}


/* ===== Scroll Reveal ===== */
function revealElement(el) {
  el.classList.add('in');

  $$('.bar', el).forEach(b => {
    b.style.setProperty('--w', b.dataset.level + '%');
  });

  $$('[data-count]', el).forEach(countUp);
}

if (reduceMotion || !('IntersectionObserver' in window)) {
  $$('.reveal').forEach(revealElement);
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;

      revealElement(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });

  $$('.reveal').forEach(el => io.observe(el));
}


/* ===== Project Filters ===== */
$$('.chip').forEach(chip => {
  chip.addEventListener('click', () => {

    $$('.chip').forEach(x => {
      x.classList.remove('active');
      x.setAttribute('aria-pressed', 'false');
    });

    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');

    const filter = chip.dataset.f;

    $$('.proj').forEach(project => {
      const hidden =
        filter !== 'all' &&
        project.dataset.cat !== filter;

      project.hidden = hidden;
      project.style.display = hidden ? 'none' : '';
    });
  });

  chip.setAttribute(
    'aria-pressed',
    chip.classList.contains('active')
  );
});


/* ===== Contact Form Validation ===== */
const form = $('#form');

const rules = {
  name: v =>
    v.trim().length >= 2 ||
    'Please enter your full name.',

  email: v =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ||
    'Please enter a valid email address.',

  msg: v =>
    v.trim().length >= 10 ||
    'Please enter at least 10 characters.'
};

function check(id) {
  const input = $('#' + id);
  const result = rules[id](input.value);

  $('#e-' + id).textContent =
    result === true ? '' : result;

  input.setAttribute(
    'aria-invalid',
    result !== true
  );

  return result === true;
}

if (form) {
  Object.keys(rules).forEach(id => {
    $('#' + id).addEventListener('blur', () => {
      check(id);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    const valid = Object.keys(rules)
      .map(check)
      .every(Boolean);

    if (!valid) return;

    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#msg').value.trim();

    const subject = encodeURIComponent(
      'Portfolio Inquiry from ' + name
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const status = $('#ok');

    status.textContent =
      'Please send the message using your email application.';

    status.hidden = false;

    window.location.href =
      `mailto:suryamajjuri18@gmail.com?subject=${subject}&body=${body}`;
  });
}


/* ===== Automatic Footer Year ===== */
const year = $('#yr');

if (year) {
  year.textContent = new Date().getFullYear();
}
