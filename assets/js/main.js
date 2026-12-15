/* =====================================================================
   Comportamento do site. Os dados vêm de assets/js/config.js
   ===================================================================== */
(function () {
  'use strict';

  var C = window.SITE_CONFIG || {};
  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var get = function (path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var icon = function (id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;

  var empresa = C.empresa || {};
  var contato = C.contato || {};
  var msgs = C.mensagens || {};

  /* ---------- WhatsApp ---------- */
  var waNumber = String(contato.whatsapp || '').replace(/\D/g, '');
  if (/^550+$/.test(waNumber) || waNumber.length < 12) {
    console.warn('[site] Configure o número do WhatsApp em assets/js/config.js (contato.whatsapp).');
  }
  function waLink(text) {
    return 'https://wa.me/' + waNumber + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  function fill(tpl, data) {
    return String(tpl || '').replace(/\{(\w+)\}/g, function (_, k) { return data[k] != null ? data[k] : ''; });
  }

  /* ---------- Textos simples ---------- */
  $$('[data-c]').forEach(function (el) {
    var v = get(el.getAttribute('data-c'));
    if (typeof v === 'string' && v.trim()) el.textContent = v;
  });
  $$('[data-list]').forEach(function (el) {
    var v = get(el.getAttribute('data-list'));
    if (Array.isArray(v) && v.length) el.innerHTML = v.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  });

  /* Logotipos (caminhos definidos no config) */
  $$('[data-logo]').forEach(function (img) {
    var src = empresa[img.getAttribute('data-logo')];
    if (src) img.setAttribute('src', src);
    if (empresa.nome) img.setAttribute('alt', empresa.nome);
  });

  /* SEO */
  var seo = C.seo || {};
  if (seo.titulo) doc.title = seo.titulo;
  if (seo.descricao) { var md = $('meta[name="description"]'); if (md) md.setAttribute('content', seo.descricao); }

  /* ---------- Etapas (Sobre) ---------- */
  var steps = (C.sobre && C.sobre.etapas) || [];
  var stepsEl = $('#steps');
  if (stepsEl) {
    if (steps.length) {
      stepsEl.innerHTML = steps.map(function (s) {
        return '<li><b>' + esc(s.titulo) + '</b><span>' + esc(s.texto) + '</span></li>';
      }).join('');
    } else stepsEl.remove();
  }

  /* ---------- Valores ---------- */
  var ICONS = { escudo: 'escudo', diamante: 'diamante', aperto: 'aperto', pia: 'pia', nicho: 'nicho', bancada: 'bancada' };
  var valuesEl = $('#values');
  var values = C.valores || [];
  if (valuesEl) {
    if (values.length) {
      valuesEl.innerHTML = values.map(function (v) {
        return '<li class="value reveal">' + (ICONS[v.icone] ? icon(ICONS[v.icone]) : '') +
          '<div><h3>' + esc(v.titulo) + '</h3><p>' + esc(v.texto) + '</p></div></li>';
      }).join('');
    } else valuesEl.parentElement.remove();
  }

  /* ---------- Serviços ---------- */
  var services = C.servicos || [];
  var svcGrid = $('#svcGrid');
  if (svcGrid) {
    svcGrid.innerHTML = services.map(function (s) {
      return '<li class="svc reveal">' + (ICONS[s.icone] ? '<span class="svc-ic">' + icon(ICONS[s.icone]) + '</span>' : '') + '<h3>' + esc(s.titulo) + '</h3><p>' + esc(s.texto) + '</p>' +
        (empresa.areaDestaque ? '<span class="svc-area">' + icon('truck') + esc(empresa.areaDestaque) + '</span>' : '') +
        '<a href="' + esc(waLink(fill(msgs.servico, { servico: s.titulo }))) + '" target="_blank" rel="noopener">Solicitar orçamento' + icon('arrow') + '</a></li>';
    }).join('') +
      '<li class="svc svc-cta reveal"><span class="svc-ic">' + icon('wa') + '</span><h3>Tem um projeto diferente?</h3><p>Conte sua ideia. Avaliamos medidas, formato e acabamento para criar uma peça exclusiva.</p>' +
      '<a href="#agendamento">Agendar atendimento' + icon('arrow') + '</a></li>';
  }

  /* ---------- Projetos (galeria de vídeos) ---------- */
  var projects = C.projetos || [];
  var gallery = $('#gallery');
  var initial = (C.galeria && C.galeria.inicial) || projects.length;
  if (gallery) {
    gallery.innerHTML = projects.map(function (p, i) {
      return '<figure class="card reveal' + (i >= initial ? ' is-more' : '') + '" data-i="' + i + '"' + (i >= initial ? ' hidden' : '') + '>' +
        '<div class="card-media">' +
        '<video muted loop playsinline preload="none" poster="' + esc(p.poster) + '" data-src="' + esc(p.video) + '" aria-hidden="true"></video>' +
        '<button class="card-open" type="button" aria-label="Ampliar projeto: ' + esc(p.titulo) + '">' + icon('expand') + '</button>' +
        '<figcaption class="card-cap"><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.descricao) + '</p></figcaption>' +
        '</div></figure>';
    }).join('');
  }

  /* Botão "Ver mais projetos" */
  var moreBtn = $('#moreBtn');
  var extra = projects.length - initial;
  if (moreBtn) {
    if (extra > 0) {
      moreBtn.querySelector('span').textContent = 'Ver mais projetos (' + extra + ')';
      moreBtn.addEventListener('click', function () {
        var first = null;
        $$('.card.is-more').forEach(function (c) { c.hidden = false; if (!first) first = c; });
        moreBtn.parentElement.remove();
        if (first) { var b = $('.card-open', first); if (b) b.focus({ preventScroll: true }); }
      });
    } else moreBtn.parentElement.remove();
  }

  function loadVideo(v) {
    if (!v.getAttribute('src') && v.dataset.src) v.setAttribute('src', v.dataset.src);
  }
  function safePlay(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  var cards = $$('.card');
  var canHover = window.matchMedia('(hover: hover)').matches;
  cards.forEach(function (card) {
    var v = $('video', card);
    if (canHover && !reduceMotion) {
      card.addEventListener('mouseenter', function () { loadVideo(v); safePlay(v); });
      card.addEventListener('mouseleave', function () { v.pause(); });
    }
    card.addEventListener('click', function () { openLightbox(+card.dataset.i); });
  });

  /* Em telas de toque, os vídeos rodam sozinhos quando aparecem na tela */
  if (!canHover && !reduceMotion && !saveData && 'IntersectionObserver' in window) {
    var cardObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = $('video', e.target);
        if (e.isIntersecting) { loadVideo(v); safePlay(v); } else v.pause();
      });
    }, { threshold: 0.6 });
    cards.forEach(function (c) { cardObs.observe(c); });
  }

  /* ---------- Visualização ampliada ---------- */
  var lb = $('#lightbox');
  var lbVideo = $('#lbVideo');
  var lastFocus = null;
  var current = 0;
  function showProject(i) {
    var p = projects[i];
    if (!p) return;
    current = i;
    lbVideo.src = p.video;
    lbVideo.poster = p.poster;
    $('#lbTitle').textContent = p.titulo;
    $('#lbDesc').textContent = p.descricao;
    $('#lbCount').textContent = (i + 1) + ' de ' + projects.length;
    $('#lbCta').href = waLink(fill(msgs.projeto, { projeto: p.titulo }));
    safePlay(lbVideo);
  }
  function step(d) { showProject((current + d + projects.length) % projects.length); }
  function openLightbox(i) {
    var p = projects[i];
    if (!p || !lb) return;
    lastFocus = doc.activeElement;
    $$('.card video').forEach(function (v) { v.pause(); });
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    doc.body.style.overflow = 'hidden';
    showProject(i);
  }
  function closeLightbox() {
    if (!lb) return;
    lbVideo.pause();
    lbVideo.removeAttribute('src');
    lbVideo.load();
    if (lb.open && typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open');
  }
  if (lb) {
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { step(-1); });
    $('#lbNext').addEventListener('click', function () { step(1); });
    lb.addEventListener('keydown', function (e) {
      if (e.target === lbVideo) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    lb.addEventListener('close', function () {
      doc.body.style.overflow = '';
      lbVideo.pause();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
  }

  /* ---------- Vídeo principal ---------- */
  var hero = $('#heroVideo');
  var heroBtn = $('#heroToggle');
  function setHeroBtn(playing) {
    heroBtn.setAttribute('aria-label', playing ? 'Pausar vídeo' : 'Reproduzir vídeo');
    $('use', heroBtn).setAttribute('href', playing ? '#i-pause' : '#i-play');
  }
  if (hero && heroBtn) {
    if (!reduceMotion && !saveData) { safePlay(hero); } else { hero.setAttribute('preload', 'metadata'); }
    hero.addEventListener('play', function () { setHeroBtn(true); });
    hero.addEventListener('pause', function () { setHeroBtn(false); });
    setHeroBtn(!hero.paused);
    heroBtn.addEventListener('click', function () { if (hero.paused) safePlay(hero); else hero.pause(); });
    /* Pausa fora da tela para economizar bateria */
    if ('IntersectionObserver' in window) {
      var userPaused = false;
      heroBtn.addEventListener('click', function () { userPaused = hero.paused; });
      var heroObs = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { if (!userPaused && !reduceMotion && !saveData) safePlay(hero); }
        else hero.pause();
      }, { threshold: 0.15 });
      heroObs.observe(hero);
    }
  }

  /* ---------- Links de WhatsApp ---------- */
  $$('[data-wa]').forEach(function (a) {
    var key = a.getAttribute('data-wa');
    a.href = waLink(msgs[key] || msgs.padrao);
  });

  /* ---------- Contato ---------- */
  var ig = String(contato.instagram || '').replace(/^@/, '');
  var items = [];
  if (waNumber) items.push({ ic: 'wa', label: 'WhatsApp', html: '<a href="' + esc(waLink(msgs.contato || msgs.padrao)) + '" target="_blank" rel="noopener">' + esc(contato.telefone || 'Iniciar conversa') + '</a>' });
  if (contato.telefone) items.push({ ic: 'phone', label: 'Telefone', html: '<a href="tel:' + esc(contato.telefoneLink || '') + '">' + esc(contato.telefone) + '</a>' });
  if (ig) items.push({ ic: 'ig', label: 'Instagram', html: '<a href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener">@' + esc(ig) + '</a>' });
  if (contato.email) items.push({ ic: 'mail', label: 'E-mail', html: '<a href="mailto:' + esc(contato.email) + '">' + esc(contato.email) + '</a>' });
  if (empresa.areaAtendimento) items.push({ ic: 'truck', label: 'Entrega e instalação', html: '<span>' + esc(empresa.areaAtendimento) + '</span>' });
  if (contato.endereco) items.push({ ic: 'pin', label: 'Endereço', html: contato.mapsLink ? '<a href="' + esc(contato.mapsLink) + '" target="_blank" rel="noopener">' + esc(contato.endereco) + '</a>' : '<span>' + esc(contato.endereco) + '</span>' });
  var hrs = contato.horarios || [];
  if (hrs.length) items.push({ ic: 'clock', label: 'Horários de atendimento', html: '<span class="hours">' + hrs.map(function (h) { return '<span>' + esc(h.dias) + ': ' + esc(h.horas) + '</span>'; }).join('') + '</span>' });

  var cg = $('#contactGrid');
  if (cg) cg.innerHTML = items.map(function (it) {
    return '<li>' + icon(it.ic) + '<div><small>' + esc(it.label) + '</small>' + it.html + '</div></li>';
  }).join('');

  var fc = $('#footContact');
  if (fc) {
    var f = [];
    if (waNumber) f.push('<a href="' + esc(waLink(msgs.padrao)) + '" target="_blank" rel="noopener">' + icon('wa') + 'WhatsApp</a>');
    if (ig) f.push('<a href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener">' + icon('ig') + '@' + esc(ig) + '</a>');
    if (contato.telefone) f.push('<a href="tel:' + esc(contato.telefoneLink || '') + '">' + icon('phone') + esc(contato.telefone) + '</a>');
    if (contato.endereco) f.push('<a href="' + esc(contato.mapsLink || '#contato') + '"' + (contato.mapsLink ? ' target="_blank" rel="noopener"' : '') + '>' + icon('pin') + esc(contato.endereco) + '</a>');
    fc.innerHTML = f.join('');
  }
  /* Linha de localização na abertura */
  var heroArea = $('#heroArea');
  if (heroArea) {
    if (!empresa.areaDestaque) { var pill = $('.pill', heroArea); if (pill) pill.remove(); }
    if (!empresa.cidade) { var city = $('.hero-city', heroArea); if (city) city.remove(); }
    if (!empresa.areaDestaque && !empresa.cidade) heroArea.remove();
  }
  var areaSec = $('#regiao');
  if (areaSec && !empresa.areaAtendimento) areaSec.remove();

  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Formulário de agendamento ---------- */
  var form = $('#bookForm');
  var send = $('#sendBtn');
  var preview = $('#preview');
  var ag = C.agendamento || {};
  var closed = ag.diasFechados || [];
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseISO(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function fmtDate(s) { var d = parseISO(s); return d ? pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' (' + DIAS[d.getDay()] + ')' : ''; }

  if (form) {
    var fServ = $('#f-servico'), fPer = $('#f-periodo'), fData = $('#f-data');
    services.forEach(function (s) { fServ.insertAdjacentHTML('beforeend', '<option>' + esc(s.titulo) + '</option>'); });
    fServ.insertAdjacentHTML('beforeend', '<option>Outro</option>');
    (ag.periodos || ['Manhã', 'Tarde']).forEach(function (p) { fPer.insertAdjacentHTML('beforeend', '<option>' + esc(p) + '</option>'); });
    fData.min = todayISO();
    if (closed.length) {
      $('#e-data').textContent = 'Escolha uma data a partir de hoje' + ' (não atendemos ' + closed.map(function (d) { return DIAS[d]; }).join(' e ') + ').';
    }

    var val = function (n) { return (form.elements[n].value || '').trim(); };

    var buildMessage = function () {
      var lines = ['Olá, JC Porcelanataria! Gostaria de agendar um atendimento pelo site.', ''];
      lines.push('*Nome:* ' + val('nome'));
      lines.push('*Serviço:* ' + val('servico'));
      lines.push('*Data de preferência:* ' + fmtDate(val('data')));
      lines.push('*Horário de preferência:* ' + val('periodo'));
      if (val('descricao')) lines.push('*Projeto:* ' + val('descricao'));
      return lines.join('\n');
    };

    var renderPreview = function () {
      if (!preview) return;
      var rows = [
        ['Nome', val('nome')],
        ['Serviço', val('servico')],
        ['Data de preferência', fmtDate(val('data'))],
        ['Horário de preferência', val('periodo')]
      ];
      var html = 'Olá, JC Porcelanataria! Gostaria de agendar um atendimento pelo site.\n\n' + rows.map(function (r) {
        return '<b>' + r[0] + ':</b> ' + (r[1] ? esc(r[1]) : '<span class="ph">—</span>');
      }).join('\n');
      if (val('descricao')) html += '\n<b>Projeto:</b> ' + esc(val('descricao'));
      preview.innerHTML = html;
    };

    var checks = {
      nome: function () { return val('nome').length >= 2; },
      servico: function () { return !!val('servico'); },
      data: function () {
        var d = parseISO(val('data'));
        if (!d) return false;
        if (val('data') < todayISO()) return false;
        return closed.indexOf(d.getDay()) === -1;
      },
      periodo: function () { return !!val('periodo'); }
    };
    var touched = {};
    var mark = function (name) {
      var ok = checks[name]();
      var field = form.elements[name].closest('.field');
      field.classList.toggle('bad', !ok);
      form.elements[name].setAttribute('aria-invalid', ok ? 'false' : 'true');
      form.elements[name].setAttribute('aria-describedby', 'e-' + name);
      return ok;
    };
    var update = function () {
      send.href = waLink(buildMessage());
      renderPreview();
    };

    form.addEventListener('input', function (e) {
      if (e.target.name && touched[e.target.name] && checks[e.target.name]) mark(e.target.name);
      update();
    });
    form.addEventListener('change', function (e) {
      if (e.target.name && checks[e.target.name]) { touched[e.target.name] = true; mark(e.target.name); }
      update();
    });

    var validateAll = function () {
      var firstBad = null;
      Object.keys(checks).forEach(function (n) { touched[n] = true; if (!mark(n) && !firstBad) firstBad = form.elements[n]; });
      if (firstBad) { firstBad.focus(); return false; }
      return true;
    };

    send.addEventListener('click', function (e) {
      update();
      if (!validateAll()) e.preventDefault();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      send.click();
    });
    update();
  }

  /* ---------- Cabeçalho, menu e navegação ---------- */
  var top = $('#top');
  var waFloat = $('.wa-float');
  var onScroll = function () {
    var y = window.scrollY;
    top.classList.toggle('scrolled', y > 10);
    if (waFloat) waFloat.classList.toggle('show', y > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('.burger');
  var menu = $('#menu');
  var setMenu = function (open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    $('use', burger).setAttribute('href', open ? '#i-close' : '#i-menu');
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      top.classList.add('scrolled');
      requestAnimationFrame(function () { menu.classList.add('open'); });
    } else {
      menu.classList.remove('open');
      setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, 350);
      onScroll();
    }
  };
  if (burger && menu) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 980 && burger.getAttribute('aria-expanded') === 'true') setMenu(false); });
  }

  /* Seção ativa no menu */
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { secObs.observe(s); });
  }

  /* Animações de entrada */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      /* pequeno escalonamento entre itens vizinhos */
      var sib = el.parentElement ? $$(':scope > .reveal', el.parentElement).indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 80 + 'ms';
      revObs.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Dados estruturados (SEO local) ---------- */
  var ld = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: empresa.nome,
    description: seo.descricao,
    url: empresa.site,
    image: (empresa.site || '').replace(/\/$/, '') + '/assets/img/og-image.jpg',
    logo: empresa.logoCompleto ? (empresa.site || '').replace(/\/$/, '') + '/' + empresa.logoCompleto.replace(/\.svg$/, '.png') : undefined,
    slogan: empresa.slogan,
    telephone: contato.telefoneLink || undefined,
    address: contato.endereco ? { '@type': 'PostalAddress', streetAddress: 'Rua Padre Pio, 1914 – Terra da Santa', addressLocality: 'Ceará-Mirim', addressRegion: 'RN', addressCountry: 'BR' } : undefined,
    areaServed: empresa.areaAtendimento ? [{ '@type': 'City', name: 'Natal' }, { '@type': 'City', name: 'Ceará-Mirim' }] : undefined,
    sameAs: ig ? ['https://instagram.com/' + ig] : undefined
  };
  var s = doc.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(ld);
  doc.head.appendChild(s);
})();
