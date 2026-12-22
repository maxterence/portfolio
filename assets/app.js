(function () {
  var cfg = window.PORTFOLIO_CFG;
  if (!cfg) return;

  /* ---------- 0. Dark / Light theme toggle with circular View Transition ---------- */
  var STORAGE_KEY = 'portfolio-theme';
  var rootEl = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return rootEl.dataset.theme === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist) {
    var next = theme === 'light' ? 'light' : 'dark';
    rootEl.dataset.theme = next;
    if (metaScheme) metaScheme.content = next;
    if (metaThemeColor) metaThemeColor.content = next === 'light' ? '#f7f6f1' : '#0a0f0b';
    if (themeBtn) {
      var label = next === 'light'
        ? (cfg.switchToDarkLabel || 'Switch to dark mode')
        : (cfg.switchToLightLabel || 'Switch to light mode');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
      themeBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
    }
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    }
  }

  applyTheme(currentTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function (e) {
      var next = currentTheme() === 'light' ? 'dark' : 'light';
      var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!document.startViewTransition || reduceMotion) {
        applyTheme(next, true);
        return;
      }

      var rect = themeBtn.getBoundingClientRect();
      var hasPointer = e.clientX || e.clientY;
      var x = hasPointer ? e.clientX : rect.left + rect.width / 2;
      var y = hasPointer ? e.clientY : rect.top + rect.height / 2;
      var endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      var transition = document.startViewTransition(function () {
        applyTheme(next, true);
      });

      transition.ready.then(function () {
        document.documentElement.animate(
          {
            clipPath: [
              'circle(0px at ' + x + 'px ' + y + 'px)',
              'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)'
            ]
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      }).catch(function () {});
    });
  }

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
      applyTheme(e.newValue, false);
    }
  });

  /* ---------- 1. Active nav highlight ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var activeId = null;
    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      navLinks.forEach(function (a) {
        var match = id && a.getAttribute('href') === '#' + id;
        a.classList.toggle('is-active', !!match);
        if (match) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    var visible = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
        else visible.delete(entry.target.id);
      });
      if (visible.size) {
        var bestId = null, bestTop = Infinity;
        visible.forEach(function (top, id) {
          var dist = Math.abs(top - 80);
          if (dist < bestTop) { bestTop = dist; bestId = id; }
        });
        setActive(bestId);
      } else if (window.scrollY < 200) {
        setActive(null);
      }
    }, { rootMargin: '-12% 0px -58% 0px', threshold: [0, 0.25] });
    sections.forEach(function (sec) { io.observe(sec); });
  }

  /* ---------- 2. Motiverse 4-step replica ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var whyEl = document.getElementById('why');
  var tab3 = document.getElementById('tab3');
  var swapped = false;

  function currentFrom() { return swapped ? 'Antigravity' : 'Codex'; }
  function currentTo() { return swapped ? 'Codex' : 'Antigravity'; }

  function select(i, moveFocus) {
    tabs.forEach(function (t) {
      var on = Number(t.dataset.step) === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      t.classList.remove('is-next');
      var p = document.getElementById('panel' + t.dataset.step);
      if (p) p.hidden = !on;
      if (on && moveFocus) t.focus();
    });
    if (whyEl && cfg.whys[i]) {
      whyEl.innerHTML = '<p>' + cfg.whys[i] + '</p>';
    }
  }

  tabs.forEach(function (t, idx) {
    t.addEventListener('click', function () { select(Number(t.dataset.step), false); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') next = (idx + 1) % tabs.length;
      if (k === 'ArrowLeft' || k === 'ArrowUp') next = (idx - 1 + tabs.length) % tabs.length;
      if (k === 'Home') next = 0;
      if (k === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      select(Number(tabs[next].dataset.step), true);
    });
  });

  var mockFloat = document.getElementById('mockFloat');
  if (mockFloat) {
    mockFloat.addEventListener('click', function () { select(2, true); });
  }

  // Step 2: session selection & direction swap
  var sessions = Array.prototype.slice.call(document.querySelectorAll('.session'));
  var hint = document.getElementById('pickHint');
  sessions.forEach(function (s) {
    s.addEventListener('click', function () {
      sessions.forEach(function (o) { o.setAttribute('aria-pressed', o === s ? 'true' : 'false'); });
      if (hint) hint.textContent = cfg.pickHint(s.dataset.title);
      if (tab3) tab3.classList.add('is-next');
    });
  });

  // Step 3: editable preview & live count
  var previewInput = document.getElementById('previewText');
  var countEl = document.getElementById('previewCount');
  var chk = document.getElementById('lastOnly');
  var drop = document.getElementById('dropNote');

  function updateCount() {
    if (!previewInput || !countEl) return;
    countEl.textContent = cfg.countText(previewInput.value.length);
  }

  function renderPreview() {
    if (!previewInput || !chk) return;
    var text = chk.checked ? cfg.lastText(currentFrom(), currentTo()) : cfg.fullText(currentFrom(), currentTo());
    previewInput.value = text;
    updateCount();
    if (drop) drop.hidden = !chk.checked;
  }

  if (chk) chk.addEventListener('change', renderPreview);
  if (previewInput) previewInput.addEventListener('input', updateCount);

  // Step 4: target app sync
  var step4Title = document.getElementById('step4Title');
  var step4Proto = document.getElementById('step4Proto');
  var step4Target = document.getElementById('step4Target');
  var goBtn = document.getElementById('goBtn');
  var copyBtn = document.getElementById('copyBtn');
  var statusEl = document.getElementById('status');

  function syncDirection() {
    var from = currentFrom();
    var to = currentTo();
    var fromName = document.getElementById('fromName');
    var toName = document.getElementById('toName');
    var fromIco = document.getElementById('fromIco');
    var toIco = document.getElementById('toIco');
    if (fromName) fromName.textContent = from;
    if (toName) toName.textContent = to;
    if (fromIco) fromIco.textContent = from[0];
    if (toIco) toIco.textContent = to[0];

    if (step4Title) step4Title.textContent = cfg.step4Title(to);
    if (step4Proto) step4Proto.textContent = cfg.step4Proto(to);
    if (step4Target) step4Target.textContent = to;
    if (goBtn) goBtn.textContent = cfg.goBtnText(to);
    if (statusEl && statusEl.textContent) statusEl.textContent = '';

    renderPreview();
  }

  var swapBtn = document.getElementById('swapBtn');
  if (swapBtn) {
    swapBtn.addEventListener('click', function () {
      swapped = !swapped;
      swapBtn.classList.toggle('is-swapped', swapped);
      syncDirection();
    });
  }

  renderPreview();

  if (goBtn && statusEl) {
    goBtn.addEventListener('click', function () {
      statusEl.textContent = cfg.goStatus(currentTo());
    });
  }
  if (copyBtn && statusEl) {
    copyBtn.addEventListener('click', function () {
      statusEl.textContent = cfg.copyStatus;
    });
  }

  /* ---------- 3. Native <dialog> screenshot lightbox ---------- */
  var dialog = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCap = document.getElementById('lightboxCap');

  if (dialog && lightboxImg) {
    Array.prototype.slice.call(document.querySelectorAll('.shot-btn')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || '';
        var fig = btn.closest('figure');
        var cap = fig ? fig.querySelector('figcaption') : null;
        if (lightboxCap) lightboxCap.textContent = cap ? cap.textContent : '';
        dialog.showModal();
      });
    });

    // Safari fallback for closedby="any" light-dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', function (event) {
        if (event.target !== dialog) return;
        var rect = dialog.getBoundingClientRect();
        var inside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!inside) dialog.close();
      });
    }
  }

  /* ---------- 4. One-click copy email ---------- */
  var copyAnnounce = document.getElementById('copyAnnounce');
  Array.prototype.slice.call(document.querySelectorAll('.copy-btn[data-copy]')).forEach(function (btn) {
    var timer = null;
    btn.addEventListener('click', function () {
      var val = btn.dataset.copy;
      function done() {
        btn.classList.add('is-copied');
        if (copyAnnounce) copyAnnounce.textContent = cfg.copiedAnnounce || val;
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (copyAnnounce) copyAnnounce.textContent = '';
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done, function () {
          fallbackCopy(val);
          done();
        });
      } else {
        fallbackCopy(val);
        done();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }
})();
