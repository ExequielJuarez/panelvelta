// Panel: avisos, confirmaciones y la casilla "Contactado" (se ve en vivo para todo el equipo)
(function () {
  var toast = document.getElementById('toast');
  var tiempoToast;
  function avisar(texto, error) {
    if (!toast) return;
    toast.textContent = texto;
    toast.classList.toggle('error', !!error);
    toast.classList.add('visible');
    clearTimeout(tiempoToast);
    tiempoToast = setTimeout(function () { toast.classList.remove('visible'); }, 3200);
  }

  var flash = document.getElementById('flash');
  if (flash) avisar(flash.dataset.mensaje);

  // Formularios que piden confirmación (borrar)
  document.addEventListener('submit', function (e) {
    var msj = e.target.dataset && e.target.dataset.confirmar;
    if (msj && !confirm(msj)) e.preventDefault();
  });

  // ── Contactado ────────────────────────────────────────────
  var yo = Number(document.body.dataset.yo);
  var esAdmin = document.body.dataset.rol === 'admin' || document.body.dataset.rol === 'superadmin';

  function escapar(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function fecha(f) {
    return f ? new Date(f).toLocaleString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  }

  // Pinta una fila con el estado que dice el servidor
  function pintar(fila, est, resaltar) {
    var check = fila.querySelector('.contacto__check');
    var texto = fila.querySelector('.contacto__texto');
    if (!check) return;
    var antes = fila.classList.contains('fila--ok') + '|' + (fila.dataset.por || '');
    check.checked = !!est.contactado;
    check.disabled = est.contactado && est.porId !== yo && !esAdmin;
    fila.classList.toggle('fila--ok', !!est.contactado);
    fila.dataset.por = est.contactado ? est.por : '';
    texto.innerHTML = est.contactado
      ? 'Contactado por <b>' + escapar(est.por || '—') + '</b><small>' + fecha(est.en) + '</small>'
      : 'Sin contactar';
    var ahora = fila.classList.contains('fila--ok') + '|' + (fila.dataset.por || '');
    if (resaltar && antes !== ahora) {
      fila.classList.remove('fila--nueva');
      void fila.offsetWidth;
      fila.classList.add('fila--nueva');
    }
  }

  // Recalcula los contadores de cada provincia y los de arriba
  function recontar() {
    var total = 0, hechos = 0;
    document.querySelectorAll('.provincia').forEach(function (p) {
      var filas = p.querySelectorAll('.fila');
      var ok = p.querySelectorAll('.fila--ok').length;
      var b = p.querySelector('[data-cuenta="hechos"]');
      if (b) b.textContent = ok;
      total += filas.length; hechos += ok;
      // Pastilla de la provincia (solo si no hay búsqueda ni filtro de estado: ahí la sección está completa)
      var q = new URLSearchParams(location.search);
      var chip = document.querySelector('.chip[data-chip="' + p.dataset.provincia + '"] small');
      if (chip && !q.get('q') && !q.get('estado')) chip.textContent = ok + '/' + chip.parentNode.dataset.total;
    });
    // Los números de arriba solo se tocan si el listado muestra todo (sin filtros)
    if (!location.search) {
      var k = function (n) { return document.querySelector('[data-kpi="' + n + '"]'); };
      if (k('hechos')) k('hechos').textContent = hechos;
      if (k('pendientes')) k('pendientes').textContent = total - hechos;
    }
  }

  document.addEventListener('change', function (e) {
    var check = e.target;
    if (!check.classList || !check.classList.contains('contacto__check')) return;
    var fila = check.closest('.fila');
    var label = check.closest('.contacto');
    label.classList.add('cargando');
    fetch('/locales/' + fila.dataset.id + '/contactado', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ contactado: check.checked }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, d: d }; }); })
      .then(function (res) {
        if (res.d && 'contactado' in res.d) pintar(fila, res.d);
        if (!res.ok) { avisar(res.d.mensaje || 'No se pudo guardar', true); if (res.status === 401) location.href = '/login'; }
        else if (res.d.aviso) avisar(res.d.aviso, true);
        else avisar(res.d.contactado ? 'Marcado como contactado' : 'Desmarcado');
        recontar();
      })
      .catch(function () {
        check.checked = !check.checked;
        avisar('Sin conexión: no se guardó', true);
      })
      .finally(function () { label.classList.remove('cargando'); });
  });

  // Cada 8 segundos trae lo que marcaron los demás
  if (document.querySelector('.fila')) {
    setInterval(function () {
      if (document.hidden) return;
      fetch('/locales/estado', { headers: { Accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !d.locales) return;
          d.locales.forEach(function (est) {
            var fila = document.getElementById('local-' + est.id);
            if (fila && !fila.querySelector('.contacto.cargando')) pintar(fila, est, true);
          });
          recontar();
        })
        .catch(function () {});
    }, 8000);
  }

  // Ventana de "Asignar": se cierra con el botón Cancelar, con Escape o tocando afuera
  document.addEventListener('click', function (e) {
    var cerrar = e.target.closest && e.target.closest('[data-cerrar]');
    if (cerrar) return void (cerrar.closest('details').open = false);
    document.querySelectorAll('details.asignar[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.open = false;
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('details.asignar[open]').forEach(function (d) { d.open = false; });
  });

  // Celular: el botón "Filtros" muestra / oculta los selectores
  var botonFiltros = document.querySelector('[data-filtros]');
  if (botonFiltros) botonFiltros.addEventListener('click', function () {
    var form = botonFiltros.closest('form');
    var abierto = form.classList.toggle('abierto');
    botonFiltros.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });

  // WhatsApp: en el celular wa.me abre la app directo; en la compu se abre el chat en WhatsApp Web
  var esCelular = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  if (!esCelular) {
    document.querySelectorAll('a[data-wa]').forEach(function (a) {
      a.href = 'https://web.whatsapp.com/send?phone=' + a.dataset.wa;
      a.target = 'whatsapp';
    });
  }
})();
