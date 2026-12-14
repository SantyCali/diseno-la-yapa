// Comportamientos comunes a todas las pantallas de La Yapa (solo diseño, sin sistema detrás).
// 1. Los botones "volver" (data-volver) llevan a la pantalla de la que viniste.
// 2. Los botones de agregar (data-agregar="Nombre") suman al número del carrito
//    y muestran un aviso abajo: "Sumaste Tomate al carrito · Ver carrito".
(function () {
  // 1. Volver a donde estabas
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[data-volver]') : null;
    if (!link) return;
    var vieneDeAca = document.referrer && new URL(document.referrer).origin === location.origin;
    if (vieneDeAca && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });

  // 2. Número del carrito
  function sumarAlCarrito(cantidad) {
    document.querySelectorAll('[data-carrito-cantidad]').forEach(function (el) {
      var actual = parseInt(el.textContent.replace(/\D/g, ''), 10) || 0;
      var nuevo = actual + cantidad;
      el.textContent = el.dataset.carritoCantidad === 'texto' ? 'Carrito (' + nuevo + ')' : String(nuevo);
      el.classList.remove('ly-latido');
      void el.offsetWidth;
      el.classList.add('ly-latido');
    });
  }
  window.sumarAlCarrito = sumarAlCarrito;

  // Aviso que aparece abajo y se va solo
  var aviso, avisoTimer;
  function mostrarAviso(texto) {
    if (!aviso) {
      aviso = document.createElement('div');
      aviso.setAttribute('role', 'status');
      aviso.setAttribute('aria-live', 'polite');
      aviso.className = 'ly-aviso';
      document.body.appendChild(aviso);
    }
    aviso.innerHTML =
      '<span class="material-symbols-outlined" aria-hidden="true">check_circle</span>' +
      '<span class="ly-aviso-texto"></span>' +
      '<a href="../4._carrito/code.html">Ver carrito</a>';
    aviso.querySelector('.ly-aviso-texto').textContent = texto;
    aviso.classList.add('ly-aviso-visible');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () { aviso.classList.remove('ly-aviso-visible'); }, 2800);
  }
  window.mostrarAviso = mostrarAviso;

  document.addEventListener('click', function (e) {
    var boton = e.target.closest ? e.target.closest('[data-agregar]') : null;
    if (!boton) return;
    sumarAlCarrito(1);
    mostrarAviso('Sumaste ' + boton.dataset.agregar + ' al carrito');
  });

  // Estilos del aviso (se agregan una sola vez)
  var css = document.createElement('style');
  css.textContent =
    '.ly-aviso{position:fixed;left:50%;bottom:84px;z-index:60;display:flex;align-items:center;gap:10px;' +
    'max-width:calc(100% - 32px);width:max-content;padding:12px 16px;border-radius:12px;background:#2B2E34;color:#fff;' +
    'font:500 14px/20px "Instrument Sans",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18);' +
    'opacity:0;transform:translate(-50%,12px);pointer-events:none;transition:opacity 180ms ease-out,transform 220ms cubic-bezier(.2,0,0,1)}' +
    '.ly-aviso-visible{opacity:1;transform:translate(-50%,0);pointer-events:auto}' +
    '.ly-aviso .material-symbols-outlined{font-size:20px;color:#8FD694}' +
    '.ly-aviso a{color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;margin-left:4px}' +
    'body:has(#barra-pagar:not([hidden])) .ly-aviso{bottom:150px}' +
    '@media (min-width:768px){.ly-aviso,body:has(#barra-pagar:not([hidden])) .ly-aviso{bottom:32px}}' +
    '@keyframes ly-latido{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}' +
    '.ly-latido{animation:ly-latido 320ms ease-out}' +
    '@media (prefers-reduced-motion:reduce){.ly-aviso{transition:none}.ly-latido{animation:none}}';
  document.head.appendChild(css);
})();
