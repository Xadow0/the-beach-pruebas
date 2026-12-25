'use strict';
// Solo para la copia de prueba: botones ANTES / AHORA de los mandos y de los saltos, viento fijo para comparar en las mismas condiciones y el último salto de cada uno.
(() => {
  const css = document.createElement('style'); css.textContent = `#cmp{position:fixed;z-index:9000;left:204px;top:calc(9px + env(safe-area-inset-top));width:372px;display:none;flex-wrap:wrap;
    gap:5px;align-items:center;font:600 11px/1.2 system-ui,sans-serif;color:#fff;white-space:nowrap;pointer-events:none} #cmp.ve{display:flex}
    #cmp button{min-height:40px;padding:0 9px;border:2px solid #fff;border-radius:20px;background:rgba(8,30,42,.6);color:#fff;font:700 12px system-ui,sans-serif;
    touch-action:manipulation;pointer-events:auto} #cmp button.si{background:rgba(198,244,50,.85);color:#10202a;border-color:#c6f432}
    #cmp span{padding:4px 8px;border-radius:9px;background:rgba(8,30,42,.6)} #cmp br{display:none} #hud #cadena{top:calc(84px + env(safe-area-inset-top));left:240px}
    @media (orientation:portrait){#cmp{left:12px;top:calc(150px + env(safe-area-inset-top));width:130px;flex-direction:column;align-items:flex-start} #cmp br{display:inline}}`; document.head.appendChild(css);
  const c = document.createElement('div'); c.id = 'cmp'; c.innerHTML = '<button id="cmpM"></button><button id="cmpV"></button><button id="cmpK"></button><span></span>'; document.body.appendChild(c);
  const [bM, bV, bK, tx] = c.children, U = { a: '–', n: '–' }, KN = [12, 16, 22]; let k = 1, u = SALTO.ultimo;
  const pinta = () => { bM.textContent = RUMBO.on ? 'Mandos: NUEVOS' : 'Mandos: ANTES'; bM.className = RUMBO.on ? 'si' : ''; bV.textContent = SALTO.on ? 'Saltos: AHORA' : 'Saltos: ANTES'; bV.className = SALTO.on ? 'si' : ''; bK.textContent = 'Viento ' + KN[k]; tx.innerHTML = 'antes ' + U.a + '<br> · ahora ' + U.n; };
  const viento = () => { WCH.off = true; WIND.kn = KN[k]; };
  for (const [b, f] of [[bM, () => { RUMBO.on = !RUMBO.on; RUMBO.cambiaModo(); }], [bV, () => { SALTO.on = !SALTO.on; SALTO.corta(); }], [bK, () => { k = (k + 1) % KN.length; viento(); }]]) {
    b.addEventListener('pointerdown', e => e.stopPropagation()); b.onclick = e => { e.stopPropagation(); b.blur(); f(); pinta(); };
  }
  setInterval(() => {
    c.classList.toggle('ve', GAME.running && !GAME.paused && R.state !== 'walk' && GAME.mode !== 'sup');
    if (SALTO.ultimo !== u) { u = SALTO.ultimo; if (u) U[SALTO.on ? 'n' : 'a'] = u.alto.toFixed(1) + ' m · +' + u.pts; pinta(); }
  }, 150);
  viento(); pinta();
})();
