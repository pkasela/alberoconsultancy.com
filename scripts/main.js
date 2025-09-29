// Year + nav hover underline + Eco Mode toggle + dynamic logo swap
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    // Year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Underline sweep effect on hover (disabled in Eco via CSS)
    const underlineStyle = document.createElement('style');
    underlineStyle.textContent = `
      .nav-link { position: relative; overflow: hidden; }
      .nav-link::after { content:''; position:absolute; left:-100%; bottom:6px; height:2px; width:100%; background: linear-gradient(90deg, var(--brand-green), var(--brand-blue), var(--brand-red)); transition: left 220ms ease; }
      .nav-link:hover::after { left:0; }
    `;
    document.head.appendChild(underlineStyle);

    // Eco Mode
    const ecoToggle = document.getElementById('ecoToggle');
    const KEY = 'albero:ecoMode';

    function updateLogos(isEco) {
      document.querySelectorAll('.brand-logo').forEach(img => {
        const normal = img.getAttribute('data-logo');
        const eco = img.getAttribute('data-logo-eco');
        if (eco && isEco) img.setAttribute('src', eco);
        else if (normal) img.setAttribute('src', normal);
      });
      // Reveal logos after correct src is set
      document.querySelectorAll('.brand-logo.no-fouc').forEach(el => el.classList.remove('no-fouc'));
    }

    function setEco(on) {
      const root = document.documentElement;
      root.classList.toggle('eco', on);
      if (ecoToggle) {
        ecoToggle.setAttribute('aria-pressed', String(on));
        ecoToggle.textContent = on ? 'Eco: On' : 'Eco: Off';
      }
      updateLogos(on);
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (_) {}
    }

    // Initialize from storage
    let initial = false;
    try { initial = localStorage.getItem(KEY) === 'on'; } catch (_) {}
    setEco(initial);

    // Click handler
    if (ecoToggle) {
      ecoToggle.addEventListener('click', () => {
        const on = !document.documentElement.classList.contains('eco');
        setEco(on);
      });
    }
  });
})();