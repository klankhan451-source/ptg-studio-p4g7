/* Party Games Studio Pro - audit fixes (ChatGPT/Gemini audit round)
   Loaded after book.js and before app.js. Enriches every game with
   category / players / time / materials, separates bonus extras from
   main games, gives blank names a write-in line, makes answer keys and
   scoring explicit and consistent, and removes privacy-sensitive
   trivia / MadLibs / phone / purse / photo prompts. */
'use strict';
(function () {
  var META = {
    know:       ['Quiz', '4-30 players', '10-15 min', 'Pens', '1 point per match', 'Host answer sheet'],
    thisorthat: ['Icebreaker', '4-30 players', '5-10 min', 'Pens', '1 point per match', 'Host answer sheet'],
    rather:     ['Icebreaker', '4-30 players', '5-10 min', 'Pens', 'Most matches wins', 'No key - compare aloud'],
    emoji:      ['Quiz', '4-30 players', '10 min', 'Pens', '1 point per correct answer', 'Answer key in Host Guide'],
    scramble:   ['Word game', '4-30 players', '10 min', 'Pens, optional timer', '1 point per correct word', 'Answer key in Host Guide'],
    trivia:     ['Quiz', '4-30 players', '10-15 min', 'Pens', '1 point per correct answer', 'Answer key in Host Guide'],
    tf:         ['Quiz', '4-30 players', '10 min', 'Pens', '1 point per correct answer', 'Answer key in Host Guide'],
    whoami:     ['Guessing game', '4-30 players', '10 min', 'Pens', '1 point per correct guess', 'Answer key in Host Guide'],
    finish:     ['Word game', '4-30 players', '10 min', 'Pens', '1 point per correct phrase', 'Answer key in Host Guide'],
    pairs:      ['Matching game', '4-30 players', '10 min', 'Pens', '1 point per correct pair', 'Answer key in Host Guide'],
    advice:     ['Keepsake', '1-30 players', '5-10 min', 'Pens', 'Not scored - keepsake', 'No answer key'],
    predictions:['Keepsake', '1-30 players', '5-10 min', 'Pens', 'Not scored - keepsake', 'No answer key'],
    wishes:     ['Keepsake', '1-30 players', '5-10 min', 'Pens', 'Not scored - keepsake', 'No answer key'],
    madlibs:    ['Creative writing', '4-30 players', '10-15 min', 'Pens', 'Not scored - read aloud', 'No answer key'],
    story:      ['Creative writing', '4-30 players', '10-15 min', 'Pens', 'Not scored - read aloud', 'No answer key'],
    bingo:      ['Bingo', '4-30 players', '10-20 min', 'Pens or small markers', 'First completed line wins', 'Host calls the items'],
    phone:      ['Points hunt', '4-30 players', '5-10 min', 'Own phone, pens - tick only, show nothing private', 'Add up the points', 'No answer key'],
    purse:      ['Points hunt', '4-30 players', '5-10 min', 'Own bag, pens - tick only, show nothing private', 'Add up the points', 'No answer key'],
    never:      ['Icebreaker', '4-30 players', '10 min', 'No materials - fingers up, passing is allowed', 'Most fingers left wins', 'No answer key'],
    photo:      ['Photo challenge', '4-30 players', '15-30 min', 'Phone or camera - ask permission first', 'Most challenges completed wins', 'No answer key'],
    scavenger:  ['Hunt', '4-30 players', '15-20 min', 'Bag or box, pens', 'Most items found wins', 'No answer key'],
    ringhunt:   ['Hunt', '4-30 players', '10-20 min', 'Hidden rings or tokens, small prize', 'Most rings found wins', 'Host hides the rings'],
    icebreaker: ['Conversation', '4-30 players', '10-15 min', 'Pens optional', 'Not scored - mingle and chat', 'No answer key'],
    guess:      ['Station game', '1-50 players', 'All party', 'Jar, countable items, guess slips, pens', 'Closest guess wins; ties share the prize', 'Host keeps the count secret'],
    certificates:['Bonus extra', '1-50 players', '2 min each', 'Printed certificates, pen', 'Not scored - award keepsake', 'No answer key'],
    tags:       ['Bonus extra', '1-50 players', '5 min to set up', 'Printed tags, scissors, ribbon or string, hole punch', 'Not scored - favor tags', 'No answer key'],
    scorecard:  ['Bonus extra', '4-30 players', 'All party', 'Printed scorecard, pen', 'Highest total wins', 'Use with Host Guide keys']
  };
  var PRIVACY = {
    trivia: ' Privacy: the host should check every question before printing and remove anything the guest of honor would not want shared.',
    know: ' Privacy: only use questions the guest of honor is happy to answer in front of guests.',
    madlibs: ' Privacy: use invented or first names only - never real addresses, phone numbers or private details.',
    story: ' Privacy: use invented or first names only - never real addresses, phone numbers or private details.',
    phone: ' Privacy: guests only tick items off - nobody has to show messages, photos, contacts or apps, and any item may be skipped.',
    purse: ' Privacy: guests only tick items off - nobody has to show cards, money, receipts or personal items, and any item may be skipped.',
    photo: ' Privacy: ask permission before photographing anyone, and never post a photo without that person\'s consent.',
    never: ' Anyone may pass on any prompt, no questions asked.',
    scavenger: ' Only collect items that are clearly part of the game, and return everything afterwards.'
  };
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var games = (typeof PTG_GAMES !== 'undefined') ? PTG_GAMES : [];
  games.forEach(function (g) {
    var m = META[g.id] || ['Party game', '4-30 players', '10 min', 'Pens', g.scored ? 'Highest score wins' : 'Not scored', g.answers ? 'Answer key in Host Guide' : 'No answer key'];
    g.category = m[0]; g.players = m[1]; g.time = m[2]; g.materials = m[3]; g.scoring = m[4]; g.answerKey = m[5];
    g.bonus = !!g.extra;
    if (g.id === 'know' || g.id === 'thisorthat') { g.answers = true; g.scored = true; }
    if (['advice','predictions','wishes','madlibs','story','icebreaker','certificates','tags'].indexOf(g.id) >= 0) { g.scored = false; g.answers = false; }
    if (g.how && g.how.indexOf('Scoring:') < 0) g.how += ' Scoring: ' + g.scoring + '. Answer key: ' + g.answerKey + '.';
    if (PRIVACY[g.id] && g.how && g.how.indexOf('Privacy:') < 0 && g.how.indexOf('may pass') < 0) g.how += PRIVACY[g.id];
    if (g.blurb && g.blurb.indexOf(g.category) < 0) g.blurb = g.category + ' - ' + g.blurb;
  });
  /* Bonus separation: main games first, bonus extras last, everywhere. */
  games.sort(function (a, b) { return (a.bonus ? 1 : 0) - (b.bonus ? 1 : 0); });
  /* Blank-name grammar: defaults like "the Bride-to-Be" produced
     "the the Bride-to-Be"; strip the article, templates add it back. */
  var defaults = [];
  if (typeof PTG_OCCASIONS !== 'undefined') Object.keys(PTG_OCCASIONS).forEach(function (k) {
    var o = PTG_OCCASIONS[k];
    if (o && o.defaultHonoree) { defaults.push(o.defaultHonoree); o.defaultHonoree = o.defaultHonoree.replace(/^the\s+/i, ''); defaults.push(o.defaultHonoree); }
  });
  /* Privacy-safe content: replace sensitive prompts and items. */
  var SAFE = ['What is a favorite song to sing along to?', 'What is a favorite holiday memory?', 'What is a favorite snack?', 'What is a favorite film to rewatch?', 'What is a dream place to visit?', 'What is a favorite board game?'];
  var safeIdx = 0;
  var SENSITIVE = /(drink of choice|first kiss|salary|income|how much.*earn|body weight|how old|home address|phone number|password|ex-boyfriend|ex-girlfriend|bank account|credit card)/i;
  var ITEM_FIX = {
    'a text from a family member': 'a family photo you are happy to mention',
    'a photo of a pet': 'a photo you are happy to mention',
    'a receipt': 'a pen', 'a loyalty card': 'a hair tie', 'a photo': 'a tissue pack',
    'cash': 'a coin purse', 'a bank card': 'a notebook', 'an ID card': 'a key ring'
  };
  function cleanString(s) {
    if (ITEM_FIX[s.trim().toLowerCase()]) return ITEM_FIX[s.trim().toLowerCase()];
    if (s.length < 90 && SENSITIVE.test(s) && /\?/.test(s)) return SAFE[(safeIdx++) % SAFE.length];
    return s.replace(/\[drink\]/gi, '[beverage]').replace(/glass of \[beverage\]/gi, 'cup of [beverage]')
            .replace(/\bHer best friends\b/g, 'Their best friends').replace(/\bher best friends\b/g, 'their best friends');
  }
  function walk(o) {
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) { if (typeof o[i] === 'string') o[i] = cleanString(o[i]); else walk(o[i]); } }
    else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { if (typeof o[k] === 'string') o[k] = cleanString(o[k]); else walk(o[k]); });
  }
  if (typeof PTG_LIBRARIES !== 'undefined') walk(PTG_LIBRARIES);
  /* ---- beautiful, realistic finish ---- */
  var css = [
    'body{background:radial-gradient(1200px 600px at 20% -10%,#ffe9f3,transparent),radial-gradient(1000px 500px at 110% 0,#e6f4ff,transparent),linear-gradient(180deg,#fffafc,#f6eef7)}',
    '.lock-card{border-radius:22px;box-shadow:0 24px 60px rgba(60,20,50,.28),0 4px 14px rgba(60,20,50,.18)}',
    '.panel,.game-row{box-shadow:0 6px 22px rgba(80,40,80,.08)}',
    '.game-row{border-radius:16px;background:linear-gradient(180deg,#ffffff,#fffafd);transition:transform .15s,box-shadow .15s}',
    '.game-row:hover{transform:translateY(-1px);box-shadow:0 10px 26px rgba(80,40,80,.14)}',
    '.audit-head{margin:22px 2px 10px;font-size:17px;font-weight:800;color:#57245a;letter-spacing:.2px}',
    '.audit-head small{display:block;font-size:12.5px;font-weight:500;color:#8d7a94;margin-top:2px}',
    '.audit-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}',
    '.audit-chip{font-size:11.5px;font-weight:650;background:#f7eef8;color:#57245a;border:1px solid #ecd9ef;border-radius:999px;padding:3px 9px}',
    '.audit-chip.bonus{background:#fff3d6;color:#7a5200;border-color:#ffe1a1}',
    '.audit-chip.key{background:#e9f7ef;color:#14532d;border-color:#bfe8cf}',
    '.audit-hint{font-size:12.5px;color:#8d7a94;margin-top:6px;line-height:1.5}',
    '.gcard{box-shadow:0 10px 28px rgba(60,30,60,.14)}',
    '.audit-meta{font-size:7.6pt;line-height:1.45;text-align:center;opacity:.82;margin:1.2mm 2mm 0}',
    '.audit-name{font-size:9pt;margin:2mm 3mm 0;text-align:left}',
    '.audit-name span{display:inline-block;min-width:52mm;border-bottom:1.4px dotted currentColor;height:4.5mm;vertical-align:bottom}',
    '.audit-host{font-size:10pt;font-weight:700;letter-spacing:.4px;background:#fff3d6;border:1.2px solid #e8c96a;border-radius:3mm;padding:2.2mm 3mm;margin:0 0 4mm}',
    '.audit-guide-meta{font-size:9.5pt;opacity:.8;margin:-2mm 0 3.5mm}',
    '.audit-bonus-divider{text-align:center;padding:38mm 10mm}',
    '.audit-bonus-divider h2{font-size:26pt;margin:0 0 4mm}',
    '.audit-bonus-divider p{font-size:12pt;line-height:1.6;opacity:.85}',
    '@media print{.gcard{box-shadow:none}}'
  ].join('\n');
  function injectCss(){ if(document.getElementById('audit-css'))return; var s=document.createElement('style'); s.id='audit-css'; s.textContent=css; document.head.appendChild(s); }
  function metaText(g){ return g.category+' \u2022 '+g.players+' \u2022 '+g.time+' \u2022 Materials: '+g.materials; }
  function byId(id){ for (var i=0;i<games.length;i++) if (games[i].id===id) return games[i]; return null; }
  function norm(s){ return String(s||'').toLowerCase().replace(/\{[^}]+\}/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); }
  function matchTitle(title){
    var t=norm(title), best=null, bestScore=0;
    games.forEach(function(g){ var n=norm(g.name), words=n.split(' ').filter(function(w){return w.length>2;});
      var score=0; words.forEach(function(w){ if(t.indexOf(w)>=0) score++; });
      if (t && n && (t.indexOf(n)>=0 || n.indexOf(t)>=0)) score+=10;
      if (score>bestScore){bestScore=score;best=g;} });
    return bestScore>=2 ? best : null;
  }
  function decoratePicker(){
    var list=document.getElementById('games-list'); if(!list) return;
    var rows=list.querySelectorAll('.game-row'), seenMain=false, seenBonus=false;
    rows.forEach(function(row){
      var cb=row.querySelector('input[type=checkbox]');
      var g=cb?byId(cb.value):matchTitle(row.textContent);
      if(!g) return;
      if(!g.bonus && !seenMain){ seenMain=true;
        if(!list.querySelector('.audit-head-main')){ var h=document.createElement('div'); h.className='audit-head audit-head-main';
          h.innerHTML='Main games<small>Every card shows its category, players, time and materials. Answer keys stay in the Host Guide - never on guest cards.</small>';
          list.insertBefore(h,row); } }
      if(g.bonus && !seenBonus){ seenBonus=true;
        if(!list.querySelector('.audit-head-bonus')){ var b=document.createElement('div'); b.className='audit-head audit-head-bonus';
          b.innerHTML='\u2728 Bonus extras<small>Certificates, favor tags and the scorecard - printed after the games, not counted as games.</small>';
          list.insertBefore(b,row); } }
      if(row.querySelector('.audit-chips')) return;
      var chips=document.createElement('div'); chips.className='audit-chips';
      chips.innerHTML='<span class="audit-chip">'+esc(g.category)+'</span><span class="audit-chip">\uD83D\uDC65 '+esc(g.players)+'</span>'+
        '<span class="audit-chip">\u23F1 '+esc(g.time)+'</span><span class="audit-chip">\uD83E\uDDF0 '+esc(g.materials)+'</span>'+
        '<span class="audit-chip key">\uD83D\uDD11 '+esc(g.answerKey)+'</span><span class="audit-chip key">\uD83C\uDFC6 '+esc(g.scoring)+'</span>'+
        (g.bonus?'<span class="audit-chip bonus">BONUS</span>':'');
      row.appendChild(chips);
    });
  }
  function fieldVal(id){ var el=document.getElementById(id); return el?el.value.trim():''; }
  function cleanPreviewText(root){
    var honoreeBlank=!fieldVal('in-honoree'), hostBlank=!fieldVal('in-host'), dateBlank=!fieldVal('in-date');
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(n){ var v=n.nodeValue, orig=v;
      v=v.replace(/\bthe the\b/gi,'the');
      if(dateBlank) v=v.replace(/Date:\s*the party day/gi,'Date: ____________________');
      if(hostBlank) v=v.replace(/Host:\s*the host/gi,'Host: ____________________');
      if(honoreeBlank){
        defaults.forEach(function(d){ if(!d)return;
          v=v.split('for the '+d).join('for ____________________').split('for '+d).join('for ____________________')
             .split('Name: the '+d).join('Name: ____________________').split('Name: '+d).join('Name: ____________________'); });
        v=v.replace(/for the Guest of Honor/g,'for ____________________');
      }
      if(v!==orig) n.nodeValue=v;
    });
  }
  function decoratePreview(){
    var prev=document.getElementById('book-preview'); if(!prev||!prev.querySelector('.bk-page')) return;
    cleanPreviewText(prev);
    prev.querySelectorAll('.gcard').forEach(function(card){
      if(card.closest('.cov-mini')||card.querySelector('.audit-meta')) return;
      var title=card.querySelector('.gc-title'); var g=matchTitle(title?title.textContent:''); if(!g) return;
      var head=card.querySelector('.gc-head');
      var meta=document.createElement('div'); meta.className='audit-meta'; meta.textContent=metaText(g);
      if(head&&head.nextSibling) card.insertBefore(meta,head.nextSibling); else card.insertBefore(meta,card.firstChild);
      if(!g.bonus){ var name=document.createElement('div'); name.className='audit-name';
        name.innerHTML='Guest name: <span></span>';
        var foot=card.querySelector('.gc-foot'); if(foot) card.insertBefore(name,foot); else card.appendChild(name); }
    });
    prev.querySelectorAll('.bk-guide .g-how').forEach(function(p){
      if(p.dataset.auditGuide) return; p.dataset.auditGuide='1';
      var b=p.querySelector('b'); var g=matchTitle(b?b.textContent:''); if(!g) return;
      var d=document.createElement('div'); d.className='audit-guide-meta';
      d.textContent=metaText(g)+' \u2022 Scoring: '+g.scoring+' \u2022 Answer key: '+g.answerKey;
      p.parentNode.insertBefore(d,p.nextSibling);
    });
    prev.querySelectorAll('.bk-keys, .bk-guide').forEach(function(page){
      var h=page.querySelector('h2'); if(!h||page.querySelector('.audit-host')) return;
      if(/Answer Key|Answer Sheet|Word Collection/.test(h.textContent)){
        var note=document.createElement('div'); note.className='audit-host';
        note.textContent='HOST ONLY - keep this page separate; do not hand it to guests. Score 1 point per match unless the game says otherwise, then copy totals to the bonus Scorecard.';
        h.parentNode.insertBefore(note,h.nextSibling);
      }
    });
    var bonusPages=[];
    prev.querySelectorAll('.bk-page').forEach(function(page){
      var h=page.querySelector('h2');
      if(page.querySelector('.bk-cert')||page.querySelector('.bk-tags')||(h&&/^Scorecard/.test(h.textContent))) bonusPages.push(page);
    });
    if(bonusPages.length && !prev.querySelector('.audit-bonus-divider')){
      var div=document.createElement('div'); div.className='bk-page audit-bonus-divider';
      div.innerHTML='<div style="font-size:34pt">\u2728</div><h2>Bonus Extras</h2><p>Certificates, favor tags and the scorecard follow.<br>These are extras - they are not counted in the game total on the cover.</p>';
      bonusPages[0].parentNode.insertBefore(div,bonusPages[0]);
      var cover=prev.querySelector('.bk-cover');
      if(cover&&!cover.querySelector('.audit-cover-bonus')){ var p=document.createElement('p'); p.className='audit-cover-bonus';
        p.textContent='Plus bonus extras: certificates, favor tags & scorecard'; cover.appendChild(p); }
    }
  }
  function decorateFields(){
    var map={'in-honoree':'Name (leave blank for a write-in line)','in-host':'Host name (leave blank for a write-in line)','in-date':'Party date (leave blank for a write-in line)'};
    Object.keys(map).forEach(function(id){ var el=document.getElementById(id); if(el) el.placeholder=map[id]; });
    var hon=document.getElementById('in-honoree');
    if(hon&&!document.querySelector('.audit-hint')){ var hint=document.createElement('div'); hint.className='audit-hint';
      hint.textContent='Tip: leave a name or the date blank and the printed pack gets a neat write-in line instead of a made-up name.';
      hon.parentNode.appendChild(hint); }
  }
  function decorate(){ injectCss(); decoratePicker(); decoratePreview(); decorateFields(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',decorate); else decorate();
  setInterval(decorate,900);
  window.PTG_AUDIT={version:'2026-12-20',meta:META,games:games.length,bonus:games.filter(function(g){return g.bonus;}).length};
})();
