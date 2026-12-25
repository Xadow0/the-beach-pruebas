'use strict';
// Solo para la copia de prueba: botón ANTES / AHORA de los saltos, viento fijo para comparar en las mismas condiciones y el último salto de cada uno.
(() => {
  const css = document.createElement('style'); css.textContent = `#cmp{position:fixed;z-index:9000;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;
    gap:8px;align-items:center;font:600 12px/1.3 system-ui,sans-serif;color:#fff;white-space:nowrap} #cmp.ve{display:flex}
    #cmp button{min-height:44px;padding:0 13px;border:2px solid #fff;border-radius:22px;background:rgba(8,30,42,.6);color:#fff;font:700 13px system-ui,sans-serif;touch-action:manipulation}
    #cmp button.si{background:rgba(198,244,50,.85);color:#10202a;border-color:#c6f432} #cmp span{padding:5px 9px;border-radius:9px;background:rgba(8,30,42,.6)}`; document.head.appendChild(css);
  const c = document.createElement('div'); c.id = 'cmp'; c.innerHTML = '<button id="cmpV"></button><button id="cmpK"></button><span></span>'; document.body.appendChild(c);
  const [bV, bK, tx] = c.children, U = { a: '–', n: '–' }, KN = [12, 16, 22]; let k = 1, u = SALTO.ultimo;
  const pinta = () => { bV.textContent = SALTO.on ? 'Saltos: AHORA' : 'Saltos: ANTES'; bV.className = SALTO.on ? 'si' : ''; bK.textContent = 'Viento ' + KN[k]; tx.innerHTML = 'antes ' + U.a + '<br>ahora ' + U.n; };
  const viento = () => { WCH.off = true; WIND.kn = KN[k]; };
  for (const [b, f] of [[bV, () => { SALTO.on = !SALTO.on; SALTO.corta(); }], [bK, () => { k = (k + 1) % KN.length; viento(); }]]) {
    b.addEventListener('pointerdown', e => e.stopPropagation()); b.onclick = e => { e.stopPropagation(); b.blur(); f(); pinta(); };
  }
  setInterval(() => {
    c.classList.toggle('ve', GAME.running && !GAME.paused && R.state !== 'walk' && GAME.mode !== 'sup');
    if (SALTO.ultimo !== u) { u = SALTO.ultimo; if (u) U[SALTO.on ? 'n' : 'a'] = u.alto.toFixed(1) + ' m · +' + u.pts; pinta(); }
  }, 150);
  viento(); pinta();
})();
