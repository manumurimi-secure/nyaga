// ADD YOUR WHATSAPP NUMBER: country code first, digits only, e.g. 2547XXXXXXXX
const WHATSAPP_NUMBER = '';

const chips = [...document.querySelectorAll('.chips button')];
chips.forEach(c => c.addEventListener('click', () => {
  const on = c.getAttribute('aria-pressed') !== 'true';
  chips.forEach(x => x.setAttribute('aria-pressed', x === c && on));
}));
document.querySelectorAll('.quote').forEach(q => q.addEventListener('click', e => {
  e.preventDefault();
  const job = chips.find(c => c.getAttribute('aria-pressed') === 'true')?.textContent;
  const text = `Hello NyagaPro, I would like a quote${job ? ' for: ' + job : ''}. My location is: `;
  if (!WHATSAPP_NUMBER) {
    const area = q.closest('section');
    const note = area?.querySelector('[role=status]') || document.querySelector('#note');
    note.textContent = 'Our WhatsApp number is coming soon.';
    note.scrollIntoView({ block: 'nearest' });
    return;
  }
  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}));
document.querySelector(`[data-day="${new Date().getDay()}"]`)?.classList.add('today');

// ADD YOUR PROFILE LINKS HERE
const SOCIALS = {
  Instagram: 'https://www.instagram.com/',
  Facebook: 'https://www.facebook.com/',
  TikTok: 'https://www.tiktok.com/'
};
document.querySelectorAll('.socials').forEach(box => Object.entries(SOCIALS).forEach(([name, url]) => {
  const a = box.appendChild(document.createElement('a'));
  a.textContent = name; a.href = url; a.target = '_blank'; a.rel = 'noopener';
}));
