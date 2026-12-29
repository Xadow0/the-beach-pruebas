'use strict';
// Solo para la copia de prueba: un botón para cambiar entre los movimientos de antes (fórmulas) y los nuevos (grabados)
(() => {
  const b = document.createElement('button');
  b.style.cssText = 'position:fixed;z-index:99999;left:50%;transform:translateX(-50%);top:max(4px,env(safe-area-inset-top));padding:6px 12px;border:0;' +
    'border-radius:9px;background:rgba(5,20,30,.6);color:#fff;font:700 12px system-ui,sans-serif;pointer-events:auto';
  const pinta = () => { b.textContent = 'Movimientos: ' + (PASOS.puesto() ? 'NUEVOS' : 'ANTES'); };
  b.onclick = e => { e.stopPropagation(); PASOS.pon(!PASOS.puesto()); pinta(); b.blur(); };
  pinta();
  document.body.append(b);
})();
