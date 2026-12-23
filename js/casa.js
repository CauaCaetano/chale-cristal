// Troca a cor da água: a foto é a da banheira de verdade em cada cor.
const h = document.querySelector('.cromo');
if (h) for (const b of h.querySelectorAll('[data-c]')) b.addEventListener('click', () => { h.dataset.cor = b.dataset.c; for (const x of h.querySelectorAll('[data-c]')) x.setAttribute('aria-pressed', x === b); for (const f of h.querySelectorAll('[data-f]')) f.classList.toggle('on', f.dataset.f === b.dataset.c); });
