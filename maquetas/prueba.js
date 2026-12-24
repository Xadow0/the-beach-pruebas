'use strict';
// Solo para la copia de prueba: imágenes por segundo (ahora y media de cada versión), botón ANTES / NUEVO y aviso si el móvil pierde la imagen.
(() => {
  const e = (t, css, p) => { const o = document.createElement(t); o.style.cssText = css; p.appendChild(o); return o; };
  const caja = e('div', 'position:fixed;z-index:99999;right:calc(176px + env(safe-area-inset-right));top:max(4px,env(safe-area-inset-top));display:flex;gap:7px;align-items:center;padding:3px 4px 3px 10px;border-radius:9px;background:rgba(5,20,30,.72);color:#fff;font:600 11px/1.25 system-ui,sans-serif;white-space:nowrap;pointer-events:none', document.body);
  const txt = e('span', '', caja), bot = e('button', 'pointer-events:auto;min-height:34px;padding:0 9px;border:0;border-radius:7px;background:#c6f135;color:#10202a;font:700 12px system-ui,sans-serif', caja);
  const S = [[], []]; let a = performance.now(), v = { t: 0, n: 0, p: 0 }, esp = 3, perdida = 0;
  const pinta = f => { const m = i => S[i].length > 60 ? Math.round(1 / [...S[i]].sort((x, y) => x - y)[S[i].length >> 1]) : '–';   // lo normal en los últimos 600 cuadros: los tirones de carga no cuentan aquí
    txt.innerHTML = `${f} fps · peor ${Math.round(v.p * 1000)} ms<br>nuevo ${m(1)} · antes ${m(0)}${perdida ? ' · ⚠ ' + perdida : ''}`; bot.textContent = MAQ.est.n ? 'ANTES' : 'NUEVO'; };
  const cuadro = b => {
    const d = (b - a) / 1000; a = b; requestAnimationFrame(cuadro); if (document.hidden || d > 3) { v = { t: 0, n: 0, p: 0 }; esp = 2; return; }
    v.t += d; v.n++; v.p = Math.max(v.p, d); if (esp > 0) esp -= d; else if (!GAME.menu) { const s = S[MAQ.est.n ? 1 : 0]; s.push(d); if (s.length > 600) s.shift(); } if (v.t >= 1) { pinta(Math.round(v.n / v.t)); v = { t: 0, n: 0, p: 0 }; }
  }; requestAnimationFrame(cuadro);
  bot.onclick = x => { x.stopPropagation(); MAQ.pon(MAQ.est.n ? 0 : 1); esp = 3; pinta('…'); };   // los 3 s de después del cambio no cuentan
  renderer.domElement.addEventListener('webglcontextlost', () => { perdida++; const w = e('div', 'position:fixed;z-index:99998;inset:0;display:flex;flex-direction:column;gap:16px;align-items:center;justify-content:center;text-align:center;padding:24px;background:rgba(5,20,30,.9);color:#fff;font:600 18px system-ui,sans-serif', document.body); w.textContent = 'El móvil ha perdido la imagen (falta de memoria gráfica). Hazle una captura a esto y dímelo.'; const r = e('button', 'min-height:46px;padding:0 24px;border:0;border-radius:9px;background:#c6f135;font:700 16px system-ui', w); r.textContent = 'VOLVER A CARGAR'; r.onclick = () => location.reload(); });
  pinta('…'); window.__PRUEBA = { S, get perdida() { return perdida; } };
})();
