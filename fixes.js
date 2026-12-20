/* Party Games Studio Pro — audit fixes (2026-12-20)
   Partner name on cover/cards/tags/PNG/Who Said It; no default business;
   support logos; commercial licence link; stale-pack print guard;
   editor + copies validation; masked licence code; licence revalidation
   on load (expiry/revocation) with logout; stale validation guard. */
(function () {
  'use strict';
  var NAME_KEY = 'party_license_name';
  var CODE_KEY = 'party_license_code';
  var SUPPORT_TG = 'https://t.me/+ZN7rZTqNhyA0ODk1';
  var SUPPORT_MAIL = 'mdovkhan01@gmail.com';
  var seq = 0;
  var lastValidated = 0;
  var built = false;
  var submitPending = false;

  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? el.value.trim() : ''; }

  /* ---------- support logos + licence link ---------- */
  var TG_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.9 6.4 5.6 11.1c-.8.3-.8 1.5.1 1.8l3.1 1 1.2 3.7c.2.7 1.1.9 1.7.4l1.7-1.6 3.2 2.3c.6.5 1.6.1 1.8-.7l1.7-9.9c.2-1-.8-1.8-1.2-1.7zM9.7 13.2l7-5.5c.2-.1.4.2.2.3l-5.9 5.7-.3 2.4-1-2.9z"/></svg>';
  var GM_SVG = '<svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true"><path fill="#EA4335" d="M2 18V4l10 7L22 4v14h-5V9L12 12.5 7 9v9z"/><path fill="#FBBC04" d="M2 18V4l5 3.5V18z"/><path fill="#34A853" d="M22 18V4l-5 3.5V18z"/><path fill="#4285F4" d="M2 2l10 7L22 2H2z"/></svg>';
  function supportHtml() {
    return '<div class="ptg-support" style="display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;margin:14px 0">' +
      '<span style="font-weight:600">Support:</span>' +
      '<a href="' + SUPPORT_TG + '" target="_blank" rel="noopener" style="display:inline-flex;gap:6px;align-items:center;text-decoration:none">' + TG_SVG + 'Telegram</a>' +
      '<a href="mailto:' + SUPPORT_MAIL + '" style="display:inline-flex;gap:6px;align-items:center;text-decoration:none">' + GM_SVG + SUPPORT_MAIL + '</a>' +
      '<a href="licence.html" target="_blank" rel="noopener">Commercial licence</a></div>';
  }
  function injectSupport() {
    var lock = document.querySelector('.lock-card') || $('lock-screen');
    if (lock && !lock.querySelector('.ptg-support')) lock.insertAdjacentHTML('beforeend', supportHtml());
    var bar = $('license-bar');
    if (bar && !bar.querySelector('.ptg-support')) bar.insertAdjacentHTML('beforeend', supportHtml());
  }

  /* ---------- masked licence code + logout ---------- */
  function maskCode() {
    var el = $('license-code');
    if (!el) return;
    var code = (localStorage.getItem(CODE_KEY) || el.textContent || '').trim();
    if (!code) return;
    var masked = code.slice(0, 3) + '-\u2022\u2022\u2022\u2022' + code.slice(-2);
    if (el.textContent !== masked) el.textContent = masked;
  }
  function logout(message) {
    seq++;
    try { localStorage.removeItem(NAME_KEY); localStorage.removeItem(CODE_KEY); } catch (e) {}
    if (message) { try { sessionStorage.setItem('ptg_lock_msg', message); } catch (e) {} }
    location.reload();
  }
  function injectLogout() {
    var bar = $('license-bar');
    if (!bar || $('ptg-logout')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'ptg-logout'; b.className = 'btn btn-ghost btn-small';
    b.textContent = 'Log out';
    b.addEventListener('click', function () { logout('You have been logged out. Enter your licence to unlock again.'); });
    bar.appendChild(b);
  }

  /* ---------- licence revalidation ---------- */
  function expiryOf(data) {
    var raw = data.expires || data.expires_at || data.expiry || data.valid_until || data.validUntil;
    if (!raw) return null;
    var t = Date.parse(raw);
    return isNaN(t) ? null : t;
  }
  function validate(name, code) {
    return fetch(LICENSE_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name: name, code: code })
    }).then(function (res) { return res.json(); });
  }
  function showLockError(msg) {
    var err = $('lock-error');
    if (err) { err.textContent = msg; err.hidden = false; }
  }
  function revalidate(initial) {
    var name, code;
    try { name = localStorage.getItem(NAME_KEY); code = localStorage.getItem(CODE_KEY); } catch (e) {}
    if (!name || !code) return;
    var mySeq = ++seq;
    if (initial) { /* do not trust the saved licence until the server confirms it */
      $('app').hidden = true;
      $('lock-screen').hidden = false;
      var n = $('lock-name'), c = $('lock-input');
      if (n) n.value = name;
      showLockError('Revalidating your licence\u2026');
    }
    validate(name, code).then(function (data) {
      if (mySeq !== seq) return; /* stale response / logged out meanwhile */
      var exp = data && expiryOf(data);
      if (data && data.ok === true && !(exp && exp < Date.now())) {
        lastValidated = Date.now();
        $('lock-screen').hidden = true;
        $('app').hidden = false;
        var bar = $('license-bar'); if (bar) bar.hidden = false;
        maskCode(); clearDefaultBusiness();
      } else if (exp && exp < Date.now()) {
        logout('Your licence has expired. Please contact support to renew it.');
      } else {
        logout('Your saved licence could not be revalidated (it may have expired or been revoked). Please enter a valid licence or contact support.');
      }
    }).catch(function () {
      if (mySeq !== seq) return;
      if (initial) showLockError('Could not revalidate your licence. Check your internet connection, then press Unlock to try again.');
      /* periodic check: a network blip does not log the buyer out */
    });
  }
  /* When a saved licence existed, app.js attached no form handler; add one
     so Unlock works after a failed revalidation. Also guard stale submits. */
  function guardForm(hadSaved) {
    var form = $('lock-form');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      if (submitPending) { ev.preventDefault(); ev.stopPropagation(); return; }
      submitPending = true;
      setTimeout(function () { submitPending = false; }, 25000);
      var obs = new MutationObserver(function () {
        if (!$('app').hidden) { submitPending = false; maskCode(); obs.disconnect(); }
      });
      obs.observe($('app'), { attributes: true, attributeFilter: ['hidden'] });
      if (!hadSaved) return; /* app.js handles the normal unlock */
      ev.preventDefault(); ev.stopPropagation();
      var name = val('lock-name'), code = val('lock-input').toUpperCase();
      var savedCode = '';
      try { savedCode = localStorage.getItem(CODE_KEY) || ''; } catch (e) {}
      if (!code) code = savedCode;
      if (!name || !code) { showLockError('Please enter both your name and your code.'); submitPending = false; return; }
      var btn = $('lock-submit'); btn.disabled = true; btn.textContent = 'Checking\u2026';
      var mySeq = ++seq;
      validate(name, code).then(function (data) {
        if (mySeq !== seq) return;
        var exp = data && expiryOf(data);
        if (data && data.ok === true && !(exp && exp < Date.now())) {
          try { localStorage.setItem(NAME_KEY, name); localStorage.setItem(CODE_KEY, code); } catch (e) {}
          lastValidated = Date.now();
          $('license-name').textContent = name;
          $('license-bar').hidden = false;
          $('lock-screen').hidden = true; $('app').hidden = false;
          maskCode(); clearDefaultBusiness();
        } else {
          showLockError(exp && exp < Date.now() ? 'This licence has expired. Please contact support to renew it.' : 'This code was not accepted for that name. Please check both and try again.');
        }
      }).catch(function () {
        if (mySeq === seq) showLockError('Could not verify your code. Please check your internet connection and try again.');
      }).finally(function () { btn.disabled = false; btn.textContent = 'Unlock'; submitPending = false; });
    }, true);
  }

  /* ---------- no default business ---------- */
  function clearDefaultBusiness() {
    var b = $('in-business');
    if (b && b.value.trim() === 'Songlap Deals') b.value = '';
  }

  /* ---------- partner name: cover / cards / tags / Who Said It ---------- */
  function wrapBuildBook() {
    if (!window.PartyBook || PartyBook.__ptgWrapped) return;
    var orig = PartyBook.buildBook;
    PartyBook.buildBook = function (pack, opts) {
      var partner = val('in-honoree2');
      var honoreeEntered = val('in-honoree');
      var oldHonoree = pack.tokens.honoree;
      var oldSaid = pack.occasion.saidBy;
      if (partner && oldHonoree.indexOf(partner) === -1) {
        pack.tokens.honoree = oldHonoree + ' & ' + partner;
      }
      if (oldSaid && oldSaid.length >= 2 && (honoreeEntered || partner)) {
        pack.occasion.saidBy = [honoreeEntered || oldSaid[0], partner || oldSaid[1]];
      }
      var book;
      try { book = orig.call(PartyBook, pack, opts); }
      finally { pack.tokens.honoree = oldHonoree; pack.occasion.saidBy = oldSaid; }
      if (!val('in-business') && book && book.html) {
        book.html = book.html.replace(/Songlap Deals/g, '');
      }
      if(book&&book.html&&oldSaid&&oldSaid.length>=2){ if(honoreeEntered) book.html=book.html.split('>'+oldSaid[0]+'<').join('>'+honoreeEntered.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'<'); if(partner) book.html=book.html.split('>'+oldSaid[1]+'<').join('>'+partner.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'<'); } return book;
    };
    PartyBook.__ptgWrapped = true;
  }
  /* ---------- partner name + no default business on the PNG cover ---------- */
  function patchPng() {
    if (!window.CanvasRenderingContext2D || CanvasRenderingContext2D.prototype.__ptgPatched) return;
    var orig = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, x, y, maxWidth) {
      var t = String(text);
      var partner = val('in-honoree2');
      if (partner && t.indexOf('For ') === 0 && t.indexOf(partner) === -1) t = t + ' & ' + partner;
      if (t === 'Songlap Deals' && !val('in-business')) return;
      return orig.call(this, t, x, y, maxWidth);
    };
    CanvasRenderingContext2D.prototype.__ptgPatched = true;
  }

  /* ---------- validation: copies + editors ---------- */
  var PAIR = { trivia: 1, tf: 1, emoji: 1, price: 1, overunder: 1, thisorthat: 1, mostlikely: 1 };
  function fail(msg, el) {
    var s = $('build-status'); if (s) s.textContent = '\u26a0\ufe0f ' + msg;
    if (el) { el.focus(); if (el.scrollIntoView) el.scrollIntoView({ block: 'center' }); }
    return false;
  }
  function validateBuild() {
    var copiesEl = $('in-copies');
    var copies = Number(copiesEl.value);
    if (!Number.isInteger(copies) || copies < 1 || copies > 12) {
      return fail('Copies per game must be a whole number between 1 and 12.', copiesEl);
    }
    var fields = [['in-honoree', 'Honoree name'], ['in-honoree2', 'Partner name'], ['in-host', 'Host name'], ['in-business', 'Business name']];
    for (var i = 0; i < fields.length; i++) {
      if (val(fields[i][0]).length > 60) return fail(fields[i][1] + ' is too long (60 characters max) so it fits the printed pages.', $(fields[i][0]));
    }
    var rows = document.querySelectorAll('#games-list .game-row');
    var anyChecked = false;
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      if (!row.querySelector('.game-check').checked) continue;
      anyChecked = true;
      var gid = row.dataset.game;
      var nameEl = row.querySelector('.game-name') || row.querySelector('.check');
      var gname = nameEl ? nameEl.textContent.trim() : gid;
      var title = row.querySelector('.ed-title');
      var gtitle = row.querySelector('.ed-gtitle');
      var text = row.querySelector('.ed-text');
      function openEditor() { var ed = row.querySelector('.game-editor'); if (ed) ed.hidden = false; }
      if (gtitle) { /* guess-the-number sign */
        if (!gtitle.value.trim() || !row.querySelector('.ed-gunit').value.trim()) { openEditor(); return fail(gname + ': give the sign a title and a unit (e.g. candies).', gtitle); }
        continue;
      }
      if (!text) continue; /* automatic game (tags / scorecard) */
      if (title) { /* madlibs story */
        if (!title.value.trim()) { openEditor(); return fail(gname + ': give the story a title.', title); }
        if (!text.value.trim() || text.value.indexOf('[') === -1) { openEditor(); return fail(gname + ': the story needs blanks like [adjective] or [noun] for guests to fill.', text); }
        continue;
      }
      var lines = text.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!lines.length) { openEditor(); return fail(gname + ': add at least one line, or untick this game.', text); }
      if (lines.length > 80) { openEditor(); return fail(gname + ': keep it to 80 lines or fewer so the pack stays printable.', text); }
      var seen = {}, dup = null;
      lines.forEach(function (ln) { var k = ln.toLowerCase(); if (seen[k]) dup = ln; seen[k] = 1; });
      if (dup) { openEditor(); return fail(gname + ': duplicate line \u201c' + dup + '\u201d — remove the copy.', text); }
      var pairCount = lines.filter(function (ln) { return ln.indexOf('|') !== -1; }).length;
      var needsPair = PAIR[gid] || pairCount > lines.length / 2;
      for (var j = 0; j < lines.length; j++) {
        var ln2 = lines[j];
        if (gid === 'wordsearch') {
          if (!/^[A-Za-z][A-Za-z ]*$/.test(ln2) || ln2.replace(/ /g, '').length < 3) { openEditor(); return fail(gname + ': \u201c' + ln2 + '\u201d must be letters only, at least 3 letters.', text); }
          continue;
        }
        if (needsPair) {
          var parts = ln2.split('|');
          if (parts.length < 2 || !parts[0].trim() || !parts.slice(1).join('|').trim()) {
            openEditor(); return fail(gname + ': line ' + (j + 1) + ' needs both sides — write it as Left | Right.', text);
          }
          var right = parts.slice(1).join('|').trim();
          if (gid === 'tf' && !/^(true|false|t|f)$/i.test(right)) { openEditor(); return fail(gname + ': line ' + (j + 1) + ' answer must be True or False.', text); }
          if (gid === 'price' && !/\d/.test(right)) { openEditor(); return fail(gname + ': line ' + (j + 1) + ' needs a price with a number, e.g. Item | $12.', text); }
          if (gid === 'overunder' && !/^(over|under)\b/i.test(right)) { openEditor(); return fail(gname + ': line ' + (j + 1) + ' answer must be Over or Under.', text); }
        }
      }
    }
    if (!anyChecked) return fail('Please tick at least one game first.', null);
    return true;
  }

  /* ---------- stale pack: disable print/PNG after any change ---------- */
  function markStale() {
    if (!built) return;
    built = false;
    $('print-btn').disabled = true;
    $('png-btn').disabled = true;
    var s = $('build-status');
    if (s) s.textContent = '\u26a0\ufe0f Settings changed — rebuild the pack before printing or saving the PNG cover.';
  }
  function wireStaleAndValidation() {
    document.addEventListener('click', function (ev) {
      if (ev.target.id === 'build-btn') {
        if (!validateBuild()) { ev.preventDefault(); ev.stopPropagation(); return; }
        setTimeout(function () { built = !$('print-btn').disabled; }, 0);
      }
      if (ev.target.classList && ev.target.classList.contains('ed-reset')) markStale();
      if (ev.target.textContent === 'Load' && ev.target.closest && ev.target.closest('.project-row')) {
        setTimeout(function () { clearDefaultBusiness(); markStale(); }, 0);
      }
    }, true);
    ['input', 'change'].forEach(function (type) {
      document.addEventListener(type, function (ev) {
        if (!built) return;
        if (!ev.target.closest || !ev.target.closest('#app')) return;
        if (ev.target.id === 'project-name') return;
        markStale();
      }, true);
    });
  }

  function init() {
    injectSupport();
    injectLogout();
    wrapBuildBook();
    patchPng();
    wireStaleAndValidation();
    clearDefaultBusiness();
    maskCode();
    var codeEl = $('license-code');
    if (codeEl) new MutationObserver(maskCode).observe(codeEl, { childList: true, characterData: true, subtree: true });
    var msg = null;
    try { msg = sessionStorage.getItem('ptg_lock_msg'); sessionStorage.removeItem('ptg_lock_msg'); } catch (e) {}
    if (msg) showLockError(msg);
    var hadSaved = false;
    try { hadSaved = !!(localStorage.getItem(NAME_KEY) && localStorage.getItem(CODE_KEY)); } catch (e) {}
    guardForm(hadSaved);
    if (hadSaved) revalidate(true);
    setInterval(function () { if (!$('app').hidden) revalidate(false); }, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !$('app').hidden && Date.now() - lastValidated > 15 * 60 * 1000) revalidate(false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
