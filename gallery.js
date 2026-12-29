const img = key => { const i = document.createElement('img'); [i.src, i.alt] = PHOTOS[key]; i.loading = 'lazy'; return i; };
const add = (parent, tag, text, cls) => { const n = parent.appendChild(document.createElement(tag)); if (text) n.textContent = text; if (cls) n.className = cls; return n; };

const list = document.getElementById('projects');
if (list) PROJECTS.slice(0, Number(list.dataset.limit) || PROJECTS.length).forEach(p => {
  const card = add(list, 'article', '', 'project');
  const strip = add(card, 'div', '', 'strip');
  strip.tabIndex = 0; strip.setAttribute('aria-label', `Photos: ${p.title}`);
  p.photos.forEach(k => strip.append(img(k)));
  const arrows = add(card, 'div', '', 'arrows');
  [['‹', -1, 'Previous photo'], ['›', 1, 'Next photo']].forEach(([t, d, label]) => {
    const b = add(arrows, 'button', t); b.type = 'button'; b.setAttribute('aria-label', label);
    b.onclick = () => strip.scrollBy({ left: d * strip.clientWidth, behavior: 'smooth' });
  });
  add(card, 'h3', p.title); add(card, 'p', p.summary);
  add(card, 'a', `View the ${p.title.toLowerCase()} project`).href = `${p.id}.html`;
});

const one = document.getElementById('project');
if (one) {
  const p = PROJECTS.find(x => x.id === one.dataset.id);
  add(one, 'h1', p.title); add(one, 'p', p.summary);
  add(one, 'h2', 'The problem'); add(one, 'p', p.problem);
  add(one, 'h2', 'What we did'); const ul = add(one, 'ul'); p.work.forEach(w => add(ul, 'li', w));
  add(one, 'h2', 'The result'); add(one, 'p', p.result);
  add(one, 'h2', 'Photos'); const g = add(one, 'div', '', 'gallery');
  p.photos.forEach(k => { const a = add(g, 'a'); a.href = PHOTOS[k][0]; a.target = '_blank'; a.rel = 'noopener'; a.append(img(k)); });
}
