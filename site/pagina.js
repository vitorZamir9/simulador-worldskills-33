// Elevador da abertura: cada posição do controle é uma foto tirada no simulador.
const ALTURAS = [0, 6, 12, 18, 24, 30, 35, 41, 47, 53, 57, 59, 64, 70, 76, 81, 88, 95, 103, 111, 118, 126, 133, 141];
const img = document.getElementById('quadro');
const ctl = document.getElementById('altura');
const lei = document.getElementById('leitura');
const nome = i => `site/elevador/${String(i).padStart(2, '0')}.webp`;
const quadros = ALTURAS.map((_, i) => { const x = new Image(); x.src = nome(i); return x; });

function mostra(i) {
  const q = quadros[i];
  if (q.complete && q.naturalWidth) img.src = q.src;
  else q.onload = () => { if (+ctl.value === i) img.src = q.src; };
  const t = ALTURAS[i] === 0 ? 'No chão' : `${ALTURAS[i]} cm`;
  lei.textContent = t;
  ctl.setAttribute('aria-valuetext', t);
}
let anda = 0;
ctl.addEventListener('input', () => { cancelAnimationFrame(anda); mostra(+ctl.value); });

// Uma subida só, quando a página abre. Quem mexer no controle assume o comando.
const PARA = 15;
const pronto = q => q.complete ? Promise.resolve() : new Promise(r => { q.onload = q.onerror = r; });
Promise.all(quadros.slice(0, PARA + 1).map(pronto)).then(() => {
  if (+ctl.value !== 0) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ctl.value = PARA; mostra(PARA); return; }
  const t0 = performance.now() + 500;
  const passo = t => {
    const k = Math.min(1, Math.max(0, (t - t0) / 2600));
    const i = Math.round(PARA * (0.5 - Math.cos(k * Math.PI) / 2));
    if (i !== +ctl.value) { ctl.value = i; mostra(i); }
    if (k < 1) anda = requestAnimationFrame(passo);
  };
  anda = requestAnimationFrame(passo);
});

// Fotos ampliadas
const visor = document.getElementById('visor');
const fotos = [...document.querySelectorAll('#galeria button')];
let atual = 0;
function abre(i) {
  atual = (i + fotos.length) % fotos.length;
  const f = fotos[atual].querySelector('img');
  const v = document.getElementById('visor-img');
  v.src = f.src; v.alt = f.alt;
  document.getElementById('visor-t').textContent = f.alt;
  if (!visor.open) visor.showModal();
}
fotos.forEach((b, i) => b.addEventListener('click', () => abre(i)));
document.getElementById('ant').onclick = () => abre(atual - 1);
document.getElementById('prox').onclick = () => abre(atual + 1);
document.getElementById('fecha').onclick = () => visor.close();
visor.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') abre(atual - 1);
  if (e.key === 'ArrowRight') abre(atual + 1);
});
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
