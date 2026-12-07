'use strict';
(() => {
  document.documentElement.classList.add('js');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const setMenu = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('menu-open', open);
  };
  if (toggle) toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const wasOpen = toggle && toggle.getAttribute('aria-expanded') === 'true';
      setMenu(false);
      document.querySelectorAll('.nav-dropdown[open]').forEach((item) => { item.open = false; });
      if (wasOpen) toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-inner')) {
      setMenu(false);
      document.querySelectorAll('.nav-dropdown[open]').forEach((item) => { item.open = false; });
    }
  });
  document.querySelectorAll('.nav-dropdown').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (details.open) document.querySelectorAll('.nav-dropdown').forEach((other) => {
        if (other !== details) other.open = false;
      });
    });
  });
  if (nav) nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach((other) => {
        const active = other === button;
        other.classList.toggle('active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('[data-category]').forEach((figure) => {
        figure.hidden = button.dataset.filter !== 'all' && figure.dataset.category !== button.dataset.filter;
      });
    });
  });
  const form = document.querySelector('#quote-form');
  if (!form) return;
  form.querySelector('button[type="submit"]').disabled = false;
  const params = new URLSearchParams(window.location.search);
  ['service', 'area'].forEach((name) => {
    const select = form.elements.namedItem(name);
    let value = params.get(name);
    if (name === 'service' && value === 'wallpaper-removal') value = 'wallpaper-installation';
    if (value && Array.from(select.options).some((option) => option.value === value)) select.value = value;
  });
  const postcode = form.elements.namedItem('postcode');
  postcode.addEventListener('input', () => postcode.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const compact = postcode.value.trim().toUpperCase().replace(/\s/g, '');
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compact)) {
      postcode.setCustomValidity('Please enter a full UK postcode, for example E6 1AA.');
      postcode.reportValidity();
      return;
    }
    postcode.setCustomValidity('');
    postcode.value = compact.slice(0, -3) + ' ' + compact.slice(-3);
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const service = form.elements.namedItem('service');
    const area = form.elements.namedItem('area');
    const message = [
      'Hello RS Painting & Decorating, I would like a free quote.',
      '',
      'Name: ' + String(data.get('customer')).trim(),
      'Postcode: ' + postcode.value,
      data.get('phone') ? 'Phone: ' + String(data.get('phone')).trim() : '',
      'Service: ' + service.options[service.selectedIndex].text,
      data.get('area') ? 'Area: ' + area.options[area.selectedIndex].text : '',
      data.get('timing') ? 'Preferred timing: ' + String(data.get('timing')).trim() : '',
      '',
      'Project details:',
      String(data.get('details')).trim(),
      '',
      'Enquiry from rspainting.uk'
    ].filter((line, index, all) => line || index === 1 || all[index - 1]).join('\n');
    document.querySelector('#message-preview').textContent = message;
    document.querySelector('#whatsapp-send').href = 'https://wa.me/447438218838?text=' + encodeURIComponent(message);
    const result = document.querySelector('#quote-result');
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  });
  form.addEventListener('input', () => { document.querySelector('#quote-result').hidden = true; });
})();
