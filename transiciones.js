// Efecto al cambiar de pantalla (La Yapa). Va en el <head> de cada pantalla.
// - Decide si la pantalla nueva entra desde la derecha (avanzar) o desde la izquierda (volver),
//   según el número de la carpeta: 1 Inicio, 2 Categorías, 3 Detalle, 4 Carrito...
// - Si se toca la tarjeta del jamón, marca su foto para que "se abra" hasta el detalle.
(function () {
  function numeroDePantalla(url) {
    if (!url) return 0;
    var m = new URL(url).pathname.match(/\/(\d+)\._/);
    return m ? Number(m[1]) : 0; // index.html cuenta como 0
  }
  function esDetalle(url) {
    return !!url && new URL(url).pathname.indexOf('3._detalle_de_producto') !== -1;
  }
  function seVe(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  }

  // Recordar qué tarjeta se tocó
  var fotoTocada = null;
  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href]') : null;
    var tarjeta = link ? link.closest('article') : null;
    fotoTocada = tarjeta ? tarjeta.querySelector('[data-vt-foto]') : null;
  }, true);

  // Pantalla que se va
  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    sessionStorage.removeItem('vt-foto');
    var hacia = e.activation && e.activation.entry ? e.activation.entry.url : null;
    if (fotoTocada && esDetalle(hacia) && seVe(fotoTocada)) {
      var foto = fotoTocada;
      foto.style.viewTransitionName = 'foto-producto';
      sessionStorage.setItem('vt-foto', '1');
      e.viewTransition.finished.finally(function () { foto.style.viewTransitionName = ''; });
    }
    fotoTocada = null;
  });

  // Pantalla que llega
  window.addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return;
    var act = window.navigation && window.navigation.activation;
    var desde = act && act.from ? act.from.url : null;
    var hacia = act && act.entry ? act.entry.url : location.href;
    if (!desde) return;

    var a = numeroDePantalla(desde);
    var b = numeroDePantalla(hacia);
    if (a === b) { e.viewTransition.skipTransition(); return; } // misma pantalla: sin efecto
    e.viewTransition.types.add(b > a ? 'adelante' : 'atras');

    if (sessionStorage.getItem('vt-foto') === '1') {
      sessionStorage.removeItem('vt-foto');
      var foto = document.querySelector('[data-vt-foto]');
      if (foto) {
        foto.style.viewTransitionName = 'foto-producto';
        e.viewTransition.finished.finally(function () { foto.style.viewTransitionName = ''; });
      }
    }
  });
})();
