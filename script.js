// FictrLink — Redirect mapping
document.addEventListener('DOMContentLoaded', () => {
  const mapping = {
    youtube: "https://www.youtube.com/@fictresports",
    instagram: "https://www.instagram.com/@fictresports",
    whatsapp: "https://wa.me/917780830066",
    discord: "https://discord.gg/bD2mbsqq",
    website: "https://www.fictresports.com",
    linkedin: "https://www.linkedin.com/company/fictresports/",
    dailygrind: "https://www.apply.fictresports.com"
  };

  Object.keys(mapping).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', () => {
      // open in new tab with safe attributes
      window.open(mapping[id], '_blank', 'noopener,noreferrer');
    });
    // accessibility: keyboard activation
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.open(mapping[id], '_blank', 'noopener,noreferrer');
      }
    });
    el.setAttribute('tabindex', '0');
    el.style.userSelect = 'none';
  });

  // Expose a small API for editing the spotlight text easily
  window.FictrLink = {
    setSpotlight: (text) => {
      const s = document.getElementById('spotlight-title');
      if (s) s.textContent = text;
    }
  };
});
