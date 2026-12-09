/* Portafolio de Alexis Antonio Mosqueda Vargas
   Todo el código vive dentro de una función autoejecutable y trabaja solo dentro de .amv */
(function () {
  'use strict';

  var root = document.querySelector('.amv');
  if (!root) { return; }
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function $(sel, ctx) { return (ctx || root).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || root).querySelectorAll(sel)); }

  /* ---------- resplandor que sigue al mouse (suavizado con rAF) ---------- */
  if (fine && !reduce) {
    var tx = -400, ty = -400, cx = tx, cy = ty, frame = null;
    var step = function () {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      root.style.setProperty('--gx', cx.toFixed(1) + 'px');
      root.style.setProperty('--gy', cy.toFixed(1) + 'px');
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
        frame = window.requestAnimationFrame(step);
      } else {
        frame = null;
      }
    };
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!frame) { frame = window.requestAnimationFrame(step); }
    }, { passive: true });
  }

  /* ---------- aparición al hacer scroll con retraso escalonado ---------- */
  var reveals = $$('.amv-reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('amv-visible'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var el = entry.target;
        var sibs = el.parentElement ? $$(':scope > .amv-reveal', el.parentElement) : [el];
        var index = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = (Math.min(index, 6) * 90) + 'ms';
        el.classList.add('amv-visible');
        revealObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- inclinación 3D ligera (máx. 4 grados) con brillo ---------- */
  if (fine && !reduce) {
    $$('.amv-tilt').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((px - 0.5) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--sx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--sy', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- sección activa en el menú ---------- */
  var navLinks = $$('.amv-nav a, .amv-panel-menu a');
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + id) { a.setAttribute('aria-current', 'true'); }
          else { a.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- menú móvil ---------- */
  var menuBtn = $('#amv-menu-btn');
  var menu = $('#amv-menu');
  function setMenu(open) {
    if (!menuBtn || !menu) { return; }
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) { setMenu(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 880) { setMenu(false); } });
  }

  /* ---------- filtros de proyectos ---------- */
  var chips = $$('.amv-chip');
  var cardItems = $$('#amv-cards > li');
  var count = $('#amv-count');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      var shown = 0;
      cardItems.forEach(function (li) {
        var ok = f === 'todos' || li.getAttribute('data-type') === f;
        li.hidden = !ok;
        if (ok) { shown += 1; }
      });
      if (count) {
        count.textContent = 'Mostrando ' + shown + (shown === 1 ? ' proyecto' : ' proyectos') +
          (f === 'todos' ? '' : ' de tipo «' + f + '»');
      }
    });
  });

  /* ---------- ventanas de detalle con contadores animados ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var start = null, dur = 1100;
    var tick = function (ts) {
      if (start === null) { start = ts; }
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) { window.requestAnimationFrame(tick); }
    };
    window.requestAnimationFrame(tick);
  }
  $$('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dlg = document.getElementById(btn.getAttribute('data-open'));
      if (!dlg) { return; }
      dlg._opener = btn;
      if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
      doc.classList.add('amv-modal-open');
      $$('[data-count]', dlg).forEach(animateCount);
    });
  });
  $$('dialog').forEach(function (dlg) {
    function close() { if (typeof dlg.close === 'function') { dlg.close(); } else { dlg.removeAttribute('open'); finish(); } }
    function finish() {
      doc.classList.remove('amv-modal-open');
      if (dlg._opener) { dlg._opener.focus(); }
    }
    dlg.addEventListener('close', finish);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { close(); } });
    $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', close); });
  });

  /* ---------- formulario de contacto (validación + mailto) ---------- */
  var form = $('#amv-form');
  if (form) {
    var fields = {
      nombre: { el: $('#amv-nombre'), err: $('#amv-e-nombre') },
      correo: { el: $('#amv-correo'), err: $('#amv-e-correo') },
      mensaje: { el: $('#amv-mensaje'), err: $('#amv-e-mensaje') }
    };
    var status = $('#amv-status');
    var validators = {
      nombre: function (v) { return v.trim().length >= 2 ? '' : 'Escribe tu nombre.'; },
      correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido.'; },
      mensaje: function (v) { return v.trim().length >= 20 ? '' : 'El mensaje debe tener al menos 20 caracteres.'; }
    };
    var check = function (key) {
      var f = fields[key];
      var msg = validators[key](f.el.value);
      f.err.textContent = msg;
      f.el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    };
    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener('blur', function () { check(key); });
      fields[key].el.addEventListener('input', function () {
        if (fields[key].el.getAttribute('aria-invalid') === 'true') { check(key); }
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        if (!check(key) && !firstBad) { firstBad = fields[key].el; }
      });
      if (firstBad) { firstBad.focus(); return; }
      var subject = 'Contacto desde tu portafolio: ' + fields.nombre.el.value.trim();
      var body = fields.mensaje.el.value.trim() + '\n\n' + fields.nombre.el.value.trim() + ' (' + fields.correo.el.value.trim() + ')';
      status.textContent = 'Se abrirá tu cliente de correo con el mensaje listo para enviar.';
      window.location.href = 'mailto:mosquedaalexis123@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
