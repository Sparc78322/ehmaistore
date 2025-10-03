
document.addEventListener('DOMContentLoaded', function () {
  const wrap = document.querySelector('.before-after');
  if (!wrap) return;
  const after = wrap.querySelector('.after-img');
  const range = wrap.querySelector('.slider');
  const guide = wrap;
  function setClip(val) {
    const pct = Math.max(0, Math.min(100, +val));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    guide.style.setProperty('--split', pct);
    guide.style.setProperty('--splitpx', (wrap.clientWidth * pct/100)+'px');
    guide.style.setProperty('--splitpct', pct+'%');
    guide.style.setProperty('--splitcalc', `calc(${pct}% - 1px)`);
    guide.style.setProperty('--splitcalc2', `calc(${pct}% + 1px)`);
    guide.style.setProperty('--splitcalc3', `calc(${pct}% + 0px)`);
    guide.style.setProperty('--splitcalc4', `calc(${pct}% - 0px)`);
    guide.style.setProperty('--splitcalc5', `calc(${pct}% - 2px)`);
  }
  setClip(range.value);
  range.addEventListener('input', (e) => setClip(e.target.value));
});
