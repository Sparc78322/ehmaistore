// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme: respect saved choice or system preference
(function(){
  const saved = localStorage.getItem('eh_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if(saved === 'dark' || (!saved && prefersDark)){
    document.documentElement.classList.add('dark');
  }
})();

const toggle = document.getElementById('themeToggle');
if(toggle){
  toggle.addEventListener('click', () => {
    const root = document.documentElement;
    root.classList.toggle('dark');
    localStorage.setItem('eh_theme', root.classList.contains('dark') ? 'dark' : 'light');
    toggle.textContent = root.classList.contains('dark') ? '🌙' : '🌞';
  });
  const isDark = document.documentElement.classList.contains('dark');
  toggle.textContent = isDark ? '🌙' : '🌞';
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth'});
    }
  });
});
// Basic form success UX
const form = document.getElementById('quote-form');
if(form){
  form.addEventListener('submit', () => {
    setTimeout(() => {
      alert('Благодарим! Ще се свържем с вас за оглед и оферта.');
    }, 250);
  });
}


// --- Before/After slider logic ---
document.querySelectorAll('.ba').forEach((ba) => {
  const input = ba.querySelector('.ba__input');
  const wrap = ba.querySelector('.ba__wrap');
  const divider = ba.querySelector('.ba__divider');
  const setSplit = (val) => {
    const pct = Math.max(0, Math.min(100, val));
    wrap.style.setProperty('--split', pct + '%');
    divider.style.left = pct + '%';
  };
  if(input){
    input.addEventListener('input', () => setSplit(input.value));
    setSplit(input.value);
  }
  // drag on desktop
  wrap.addEventListener('pointerdown', (e) => {
    wrap.setPointerCapture(e.pointerId);
    const rect = wrap.getBoundingClientRect();
    const move = (x) => setSplit(((x - rect.left) / rect.width) * 100);
    move(e.clientX);
    const onMove = (ev) => move(ev.clientX);
    const onUp = () => {
      wrap.releasePointerCapture(e.pointerId);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerup', onUp);
      wrap.removeEventListener('pointercancel', onUp);
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerup', onUp);
    wrap.addEventListener('pointercancel', onUp);
  });
});
