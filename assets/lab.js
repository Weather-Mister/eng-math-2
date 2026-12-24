/* Eng Math 2 Lab: slide-by-slide lesson player in the Eng Math 1 Lab format.
   Content comes from content/chNN.js (EM.chapter); the whiteboard is the Eng Math 1 one (assets/old/whiteboard.js). */
(function(){
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* chapters that have content files; others show as coming soon */
const READY = new Set([4, 5, 6, 7, 8, 9, 15, 16, 17, 18, 19, 20, 21, 22, 23]);
const UNITCOL = { vec: '#3d5aad', cx: '#6f4cb5', fo: '#a7671f', pde: '#b8405a' };

/* ---------- catalog ---------- */
const CH = {}, SEC = {}, ORDER = [];
CATALOG.units.forEach(u => u.chapters.forEach(c => {
  CH[c.n] = Object.assign({ unit: u }, c); ORDER.push(c.n);
  c.sections.forEach(([id, title]) => { SEC[id] = { id, title, ch: c.n }; });
}));

/* ---------- content store ---------- */
const DATA = {}, waiting = {}, requested = {};
window.EM = { chapter(n, obj){ DATA[n] = obj; (waiting[n] || []).forEach(f => f()); delete waiting[n]; } };
function loadChapter(n){
  if (DATA[n]) return Promise.resolve(DATA[n]);
  return new Promise((res, rej) => {
    (waiting[n] = waiting[n] || []).push(() => res(DATA[n]));
    if (requested[n]) return; requested[n] = true;
    const s = document.createElement('script');
    s.src = 'content/ch' + String(n).padStart(2, '0') + '.js?v=1798108298';
    s.onerror = () => { requested[n] = false; delete waiting[n]; rej(new Error('missing')); };
    document.head.appendChild(s);
  });
}

/* ---------- math ---------- */
const MACROS = { '\\R':'\\mathbb{R}', '\\C':'\\mathbb{C}', '\\grad':'\\nabla', '\\curl':'\\nabla\\times', '\\dive':'\\nabla\\cdot', '\\dd':'\\,\\mathrm{d}', '\\Res':'\\operatorname{Res}', '\\Re':'\\operatorname{Re}', '\\Im':'\\operatorname{Im}', '\\Log':'\\operatorname{Log}', '\\sech':'\\operatorname{sech}' };
function typeset(el){
  if (!el) return;
  if (!window.renderMathInElement){ setTimeout(() => typeset(el), 120); return; }
  try { renderMathInElement(el, { delimiters: [{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:'ignore', macros: MACROS }); } catch(e){ console.warn(e); }
}
window.EM_typeset = typeset;
const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };

/* ---------- state ---------- */
const SKEY = 'em2.lab';
let S = { ch: 15, sec: '15.1', part: 0, screen: 0, done: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch(e){}
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); } catch(e){} };

/* ---------- turning a section into parts and screens ---------- */
function splitBody(html, firstTitle){
  const box = document.createElement('div'); box.innerHTML = html || '';
  const chunks = []; let cur = { title: firstTitle, nodes: [] };
  [...box.childNodes].forEach(n => {
    if (n.nodeType === 1 && n.tagName === 'H3'){ if (cur.nodes.some(x => (x.textContent || '').trim() || x.nodeType === 1)) chunks.push(cur); cur = { title: n.innerHTML, nodes: [] }; }
    else cur.nodes.push(n);
  });
  if (cur.nodes.some(x => (x.textContent || '').trim() || x.nodeType === 1)) chunks.push(cur);
  /* keep each slide short: break long chunks at block boundaries (~850 characters of text) */
  const out = [];
  chunks.forEach(c => {
    const blocks = c.nodes.filter(n => n.nodeType === 1 || (n.textContent || '').trim());
    let page = [], len = 0, k = 0;
    const flush = () => { if (!page.length) return; out.push({ title: c.title + (k ? ' <span class="contd">(continued)</span>' : ''), html: page.map(n => n.nodeType === 1 ? n.outerHTML : `<p>${esc(n.textContent)}</p>`).join('') }); page = []; len = 0; k++; };
    blocks.forEach(n => {
      const t = n.nodeType === 1 && n.classList.contains('w') ? 500 : (n.textContent || '').length;
      if (page.length && len + t > 850) flush();
      page.push(n); len += t;
    });
    flush();
  });
  return out;
}

function sectionParts(id){
  const d = DATA[SEC[id].ch], x = (d && d.sections[id]) || {};
  const parts = [];
  /* Learn */
  const learn = [];
  if (x.idea) learn.push({ type: 'teach', title: 'The idea', html: x.idea + (x.pages ? `<p class="pageTag"><span class="supplementalTag">O'Neil pages ${esc(x.pages)}</span></p>` : '') });
  splitBody(x.body, SEC[id].title).forEach(c => learn.push({ type: 'teach', title: c.title, html: c.html }));
  if ((x.formulas || []).length) learn.push({ type: 'teach', title: 'Key formulas', html: formulasHTML(x.formulas) });
  if (learn.length) parts.push({ title: 'Learn it', kind: 'learn', screens: learn });
  /* Worked examples */
  if ((x.examples || []).length) parts.push({ title: 'Worked examples', kind: 'ex', screens: x.examples.map(e => ({ type: 'board', kind: 'Worked example', item: e })) });
  /* Book problems */
  if ((x.problems || []).length){
    const ps = x.problems.map(p => ({ type: 'board', kind: 'Book problem', item: p }));
    if (x.more) ps.push({ type: 'teach', title: 'More from this problem set', html: `<p>${x.more}</p>` });
    parts.push({ title: 'Book problems', kind: 'pr', screens: ps });
  }
  /* Check */
  const mix = q => { let h = 7; for (const ch of String(q.q)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--){ h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; const j = (h >>> 8) % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return { options: idx.map(i => q.o[i]), answer: idx.indexOf(q.a) }; };
  const chk = (x.check || []).map((q, i) => { const m = mix(q); return { type: 'quiz', title: `Check ${i + 1}`, q: q.q, options: m.options, answer: m.answer, why: q.why || '' }; });
  if ((x.mistakes || []).length) chk.push({ type: 'teach', title: 'Mistakes to avoid', html: `<div class="warn"><ul class="mistakes">${x.mistakes.map(m => `<li>${m}</li>`).join('')}</ul></div>` });
  if (chk.length) parts.push({ title: 'Check yourself', kind: 'ck', screens: chk });
  return parts;
}
function formulasHTML(list){
  return `<div class="fsheet">${list.map(([n, t]) => `<div class="fitem"><div class="fname">${n}</div><div class="eq">${t}</div></div>`).join('')}</div>`;
}

/* ---------- sidebar ---------- */
function renderCourseMap(){
  const c = CH[S.ch];
  $('#courseMap').innerHTML = `
   <div class="courseMapTitle"><b>Course chapters</b><span>choose a chapter</span></div>
   <div class="courseLessonPicker">
     <span class="courseLessonPickerLabel">Chapter</span>
     <div class="courseLessonSelectWrap">
       <select id="courseLessonSelect" class="courseLessonSelect" aria-label="Chapter">
         ${CATALOG.units.map(u => `<optgroup label="${esc(u.name)}">${u.chapters.map(x => `<option value="${x.n}" ${x.n === S.ch ? 'selected' : ''}>Chapter ${x.n} — ${esc(x.title)}${x.optional ? ' (extra)' : ''}${READY.has(x.n) ? '' : ' (coming soon)'}</option>`).join('')}</optgroup>`).join('')}
       </select>
     </div>
     <div class="courseLessonPickerMeta">
       <span>${esc(c.unit.name)} · book pages ${esc(c.pages)}${c.optional ? ' · check whether your class covers it' : ''}</span>
       <span class="${READY.has(S.ch) ? 'ready' : ''}">${READY.has(S.ch) ? 'Available now' : 'Coming soon'}</span>
     </div>
   </div>`;
  $('#courseLessonSelect').onchange = e => goChapter(+e.target.value);
}
function renderSidebar(){
  const host = $('#unitList'); host.innerHTML = '';
  const c = CH[S.ch], col = UNITCOL[c.unit.id];
  const lab = document.createElement('div'); lab.className = 'unitSectionLabel'; lab.textContent = `Chapter ${c.n} sections`; host.appendChild(lab);
  if (!DATA[S.ch]) return;
  c.sections.forEach(([id, title]) => {
    const box = document.createElement('div'); box.className = 'unit';
    const d = DATA[S.ch].sections[id] || {};
    const ne = (d.examples || []).length, np = (d.problems || []).length;
    box.innerHTML = `<div class="unitHead"><div class="badge" style="background:${col}">${id.split('.')[1]}</div><div><h3>${esc(id)} ${esc(title)}</h3><small>${[ne && ne + (ne === 1 ? ' example' : ' examples'), np && np + (np === 1 ? ' book problem' : ' book problems')].filter(Boolean).join(' · ') || 'learn'}</small></div></div>`;
    sectionParts(id).forEach((p, pi) => {
      const b = document.createElement('button');
      const cur = S.sec === id && S.part === pi, done = !!S.done[id + '|' + pi];
      b.className = 'lessonNode' + (cur ? ' active' : '');
      b.innerHTML = `<span class="dot ${done ? 'done' : (cur ? 'current' : '')}">${done ? '✓' : ''}</span><span>${p.title}</span>`;
      b.onclick = () => { S.sec = id; S.part = pi; S.screen = 0; save(); render(); };
      box.appendChild(b);
    });
    host.appendChild(box);
  });
}
function updateProgress(){
  const c = CH[S.ch]; let tot = 0, dn = 0;
  if (DATA[S.ch]) c.sections.forEach(([id]) => sectionParts(id).forEach((p, pi) => { tot++; if (S.done[id + '|' + pi]) dn++; }));
  const pct = tot ? Math.round(dn / tot * 100) : 0;
  $('#progressLabel').textContent = `Chapter ${c.n} progress`;
  $('#progressPct').textContent = pct + '%'; $('#progressFill').style.width = pct + '%';
}

/* ---------- board markup (the Eng Math 1 whiteboard) ---------- */
function toolbarHTML(six){
  const cols = [['#172033','Black'],['#2f62d0','Blue'],['#d44855','Red'],['#21845e','Green'],['#7651b8','Purple']].concat(six ? [['#d77b28','Orange']] : []);
  return `<div class="scratchToolbar">
     <div class="toolGroup">
       ${cols.map(([c, n], i) => `<button class="colorBtn${i ? '' : ' active'}" data-color="${c}" aria-label="${n} pencil" title="${n} pencil · double-tap for color picker" style="background:${c}" onclick="presetColorTap('${c}',this)"></button>`).join('')}
       <label class="customColorControl" title="Choose any pencil color"><input class="customColorPicker" type="color" value="${penColor}" aria-label="Choose custom pencil color" oninput="chooseColor(this.value,this.parentElement)"></label>
     </div>
     <div class="toolGroup">
       <button id="eraserBtn" class="toolBtn iconBtn" onclick="eraserTap(event)" aria-label="Eraser" title="Eraser · hold E on keyboard for temporary eraser">${whiteboardIcon("eraser")}</button>
       <button id="undoBtn" class="toolBtn iconBtn" onclick="undoScratch()" aria-label="Undo" title="Undo (Ctrl/Cmd+Z)">${whiteboardIcon("undo")}</button>
       <button id="redoBtn" class="toolBtn iconBtn" onclick="redoScratch()" aria-label="Redo" title="Redo (Ctrl+Y / Cmd+Shift+Z)">${whiteboardIcon("redo")}</button>
       <button class="toolBtn iconBtn" onclick="clearScratch()" aria-label="Clear board" title="Clear board · undo is available">${whiteboardIcon("trash")}</button>
       <button id="panBtn" class="toolBtn iconBtn" onclick="setPanMode()" aria-label="Drag board" aria-pressed="false" title="Drag board manually · trackpad: two-finger pan, pinch zoom · Space+drag">${whiteboardIcon("drag")}</button>
     </div>
     <div class="toolGroup">
       <span class="widthLabel">Size <span id="widthNum">${penWidth}</span></span>
       <input class="widthRange" type="range" min="1" max="8" value="${penWidth}" step="1" oninput="setPenWidth(this.value)">
     </div>
     <div class="toolGroup fullscreenToolGroup">
       <button id="questionToggleBtn" class="toolBtn iconBtn questionToggleBtn" onclick="toggleFullscreenQuestion()" aria-label="Show question" aria-pressed="false" title="Show question/reference">${whiteboardIcon("question")}</button>
       <button id="fullscreenBtn" class="toolBtn iconBtn" onclick="toggleScratchFullscreen()" aria-label="Fullscreen" aria-pressed="false" title="Fullscreen (F)">${whiteboardIcon("fullscreen")}</button>
     </div>
   </div>`;
}
const canvasHTML = hint => `<div class="canvasShell" id="canvasShell">
     <div class="boardScaleSurface"><div class="boardStage"><canvas id="scratchCanvas" class="scratchCanvas"></canvas></div></div>
     <div class="canvasHint">${hint}</div>
   </div>`;

function exampleBoardHTML(sc){
  const it = sc.item;
  const steps = it.steps || [];
  return `<div class="scratchWrap exampleScratch" id="scratchWrap">
   <div class="scratchTop">
     <div class="scratchQuestion">${esc(it.ref)}${it.title ? ' · ' + esc(it.title) : ''}</div>
     <div class="scratchTopActions"><div class="scratchStatus">Session only · not saved</div></div>
   </div>
   <div class="exampleReference">
     <div class="exampleQuestionBlock">
       <div class="exampleQuestionLabel">${sc.kind === 'Book problem' ? 'Book problem' : 'Question'}</div>
       <div class="exampleQuestionText">${it.q}</div>
       ${it.hint ? `<div class="hintRow"><button class="hintBtn" id="hintBtn">Show a hint</button><div class="tip hintBody" id="hintBody" hidden><b>Hint:</b> ${it.hint}</div></div>` : ''}
     </div>
     <button id="exampleSolutionToggle" class="exampleSolutionToggle">${steps.length ? 'Show the first step' : 'Show the answer'}</button>
     <div id="exampleSolutionBody" class="exampleSolutionBody">
       <div class="exampleSolutionBlock">
         <div class="exampleSolutionLabel">Worked solution</div>
         <div class="exampleSolutionText"><div class="steps" id="solSteps">${steps.map((s, i) => `<div class="step" data-i="${i}" hidden><span class="stepNo">Step ${i + 1}</span>${s}</div>`).join('')}</div>
         <div class="answerBox" id="answerBox" hidden><span class="answerLab">Answer</span><div>${it.ans || ''}</div></div>
         <div class="revealRow"><button class="revealAll" id="revealAll">Show the whole solution</button></div></div>
       </div>
     </div>
   </div>
   ${toolbarHTML(false)}
   ${canvasHTML('Work it here first · pinch to zoom · two fingers to pan')}
 </div>`;
}
function quizBoardHTML(sc){
  return `<div class="scratchWrap" id="scratchWrap">
     <div class="scratchTop">
       <div class="scratchQuestion"><div class="scratchQuestionCompact">${esc(sc.title)}</div><div class="scratchQuestionFull">${sc.q}</div></div>
       <div class="scratchTopActions"><div class="scratchStatus">Session only · not saved</div></div>
     </div>
     <div class="scratchAnswers">
       <div class="options">${sc.options.map((o, i) => `<button class="option" data-i="${i}">${o}</button>`).join('')}</div>
       <div id="feedback" class="feedback"></div>
     </div>
     ${toolbarHTML(true)}
     ${canvasHTML('Scratch work · pinch to zoom · two fingers to pan')}
   </div>`;
}

/* ---------- main render ---------- */
let answered = false;
const SHORT = { learn: 'Learn', ex: 'Examples', pr: 'Problems', ck: 'Check' };
function nextLabel(){
  const parts = sectionParts(S.sec);
  if (S.part < parts.length - 1) return 'Next: ' + SHORT[parts[S.part + 1].kind];
  const secs = CH[S.ch].sections.map(x => x[0]), k = secs.indexOf(S.sec);
  if (k < secs.length - 1) return 'Next: section ' + secs[k + 1];
  const j = ORDER.indexOf(S.ch), nx = ORDER.slice(j + 1).find(n => READY.has(n));
  return nx ? 'Next: Chapter ' + nx : 'Finish';
}
function actionsHTML(canContinue, n, total, last){
  return `<div class="actions"><button class="secondary" id="prevBtn" ${S.screen === 0 && S.part === 0 && isFirstSection() ? 'disabled' : ''}>Back</button><span class="counter">${n} / ${total}</span><button id="nextBtn" class="primary" ${canContinue ? '' : 'disabled'}>${last ? nextLabel() : 'Continue'}</button></div>`;
}
function tabsHTML(parts){
  return `<nav class="partTabs" aria-label="Parts of section ${S.sec}">${parts.map((p, i) => `<button class="partTab${i === S.part ? ' on' : ''}${S.done[S.sec + '|' + i] ? ' done' : ''}" data-p="${i}" ${i === S.part ? 'aria-current="step"' : ''}>${S.done[S.sec + '|' + i] ? '<span class="tick">✓</span>' : ''}${SHORT[p.kind]}<span class="n">${p.kind === 'learn' ? '' : p.screens.filter(x => x.type !== 'teach').length}</span></button>`).join('')}</nav>`;
}
const isFirstSection = () => CH[S.ch].sections[0][0] === S.sec;
const welcomeHTML = () => S.tipSeen ? '' : `<div class="welcomeTip" id="welcomeTip"><b>How to use this:</b> go through Learn one slide at a time. In Examples and Problems, try each question on the whiteboard first, then open the solution one step at a time. Check gives you a short quiz. Your place and progress are saved on this device.<button class="welcomeOk" id="welcomeOk">Got it</button></div>`;

function render(){
  const c = CH[S.ch];
  renderCourseMap();
  const banner = $('#banner'), card = $('#card');
  banner.style.background = UNITCOL[c.unit.id];
  if (!READY.has(S.ch)){
    $('#unitList').innerHTML = '';
    $('#bannerEyebrow').textContent = `Chapter ${c.n} · ${c.unit.name}`;
    $('#bannerTitle').textContent = `Chapter ${c.n} — ${c.title}`;
    $('#bannerDesc').textContent = 'This chapter is being written now.';
    card.className = 'reservedLessonCard';
    card.innerHTML = `<div class="reservedLessonInner"><div class="reservedLessonNum">${c.n}</div><h3>Chapter ${c.n} is on its way.</h3><p>Its slides, worked examples and book problems are being written. Pick another chapter from the list for now.</p></div>`;
    updateProgress(); return;
  }
  if (!DATA[S.ch]){
    card.className = 'card'; card.innerHTML = '<p>Loading the chapter…</p>';
    loadChapter(S.ch).then(render).catch(() => { card.innerHTML = '<p>This chapter could not be loaded. Check your connection and reload.</p>'; });
    return;
  }
  if (!SEC[S.sec] || SEC[S.sec].ch !== S.ch){ S.sec = c.sections[0][0]; S.part = 0; S.screen = 0; }
  let parts = sectionParts(S.sec);
  if (!(S.part >= 0 && S.part < parts.length)){ S.part = 0; S.screen = 0; }
  const part = parts[S.part];
  if (!(S.screen >= 0 && S.screen < part.screens.length)) S.screen = 0;
  const sc = part.screens[S.screen], d = DATA[S.ch].sections[S.sec] || {};
  window.EM_SCRATCH_KEY = `${S.sec}|${S.part}|${S.screen}`;
  location.replace('#/' + S.sec + '/' + (S.part + 1) + '/' + (S.screen + 1));

  $('#bannerEyebrow').textContent = `Chapter ${c.n} · ${c.unit.name} · Part ${S.part + 1} of ${parts.length}`;
  $('#bannerTitle').textContent = `${S.sec} ${SEC[S.sec].title} — ${part.title}`;
  $('#bannerDesc').textContent = (S.part === 0 && S.screen === 0) ? '' : (plain(d.idea || '').split(/(?<=\.)\s/)[0] || '');
  typeset($('#banner'));
  const total = part.screens.length, last = S.screen === total - 1;

  card.className = 'card';
  answered = false;
  if (sc.type === 'teach'){
    card.innerHTML = tabsHTML(parts) + welcomeHTML() + `<div class="type">Learn</div><h3>${sc.title}</h3><div class="teachBody">${sc.html}</div><div class="spacer"></div>${actionsHTML(true, S.screen + 1, total, last)}`;
  } else if (sc.type === 'board'){
    const it = sc.item;
    card.innerHTML = tabsHTML(parts) + `<div class="type">${sc.kind}</div><h3>${esc(it.ref)}${it.title ? ' · ' + esc(it.title) : ''}</h3><p class="boardLead">${sc.kind === 'Book problem' ? 'Try it on the board first, then open the solution one step at a time.' : 'Try the first move yourself, then step through the solution.'}</p>${exampleBoardHTML(sc)}<div class="spacer"></div>${actionsHTML(true, S.screen + 1, total, last)}`;
    wireReveal(it);
    setTimeout(setupScratchCanvas, 0);
  } else {
    card.innerHTML = tabsHTML(parts) + `<div class="type">Check your understanding</div><h3>${esc(sc.title)}</h3><div class="quizQ">${sc.q}</div>${quizBoardHTML(sc)}<div class="spacer"></div>${actionsHTML(false, S.screen + 1, total, last)}`;
    card.querySelectorAll('.option').forEach(b => b.onclick = () => choose(sc, +b.dataset.i));
    setTimeout(setupScratchCanvas, 0);
  }
  $('#prevBtn').onclick = prev; $('#nextBtn').onclick = next;
  card.querySelectorAll('.partTab').forEach(b => b.onclick = () => { S.part = +b.dataset.p; S.screen = 0; save(); render(); });
  const wok = $('#welcomeOk'); if (wok) wok.onclick = () => { S.tipSeen = true; save(); $('#welcomeTip').remove(); };
  typeset(card);
  if (window.EMW) EMW.mount(card);
  renderSidebar(); updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function wireReveal(it){
  const body = $('#exampleSolutionBody'), tog = $('#exampleSolutionToggle');
  const steps = [...document.querySelectorAll('#solSteps .step')], ans = $('#answerBox');
  let shown = 0;
  const refresh = () => {
    const allShown = shown >= steps.length && !ans.hidden;
    tog.textContent = !body.classList.contains('open') ? (steps.length ? 'Show the first step' : 'Show the answer') : allShown ? 'Hide worked solution' : (shown < steps.length ? `Show step ${shown + 1} of ${steps.length}` : 'Show the answer');
    $('#revealAll').parentElement.hidden = allShown;
    setTimeout(() => { if (typeof resizeScratchCanvas === 'function'){ resizeScratchCanvas(); renderScratch(); } }, 30);
  };
  const step = () => {
    if (!body.classList.contains('open')) body.classList.add('open');
    if (shown < steps.length){ steps[shown].hidden = false; shown++; }
    else ans.hidden = false;
    refresh();
  };
  tog.onclick = () => {
    const allShown = shown >= steps.length && !ans.hidden;
    if (allShown && body.classList.contains('open')){ body.classList.remove('open'); refresh(); return; }
    if (!body.classList.contains('open') && shown){ body.classList.add('open'); refresh(); return; }
    step();
    if (typeof playUiSound === 'function') playUiSound('tap');
  };
  $('#revealAll').onclick = () => { body.classList.add('open'); steps.forEach(s => s.hidden = false); shown = steps.length; ans.hidden = false; refresh(); };
  const hb = $('#hintBtn'); if (hb) hb.onclick = () => { const h = $('#hintBody'); h.hidden = !h.hidden; hb.textContent = h.hidden ? 'Show a hint' : 'Hide the hint'; };
  if (!steps.length) { /* answer only */ }
  refresh();
}

function choose(sc, i){
  if (answered) return; answered = true;
  document.querySelectorAll('.option').forEach((el, idx) => {
    if (idx === sc.answer) el.classList.add('correct'); else if (idx === i) el.classList.add('wrong');
    el.disabled = true;
  });
  const f = $('#feedback');
  if (i === sc.answer){ f.className = 'feedback good'; f.innerHTML = `<b>Correct.</b> ${sc.why}`; if (typeof playUiSound === 'function') playUiSound('correct'); }
  else { f.className = 'feedback bad'; f.innerHTML = `<b>Not quite.</b> ${sc.why}`; if (typeof playUiSound === 'function') playUiSound('wrong'); }
  typeset(f);
  $('#nextBtn').disabled = false;
}

function next(){
  const parts = sectionParts(S.sec), part = parts[S.part];
  if (S.screen < part.screens.length - 1){ S.screen++; save(); render(); return; }
  S.done[S.sec + '|' + S.part] = true;
  if (S.part < parts.length - 1){ S.part++; S.screen = 0; }
  else {
    const secs = CH[S.ch].sections.map(x => x[0]), k = secs.indexOf(S.sec);
    if (k < secs.length - 1){ S.sec = secs[k + 1]; S.part = 0; S.screen = 0; }
    else {
      const j = ORDER.indexOf(S.ch), nx = ORDER.slice(j + 1).find(n => READY.has(n));
      if (nx){ save(); goChapter(nx); return; }
    }
  }
  save(); render();
}
function prev(){
  if (S.screen > 0){ S.screen--; save(); render(); return; }
  if (S.part > 0){ S.part--; S.screen = sectionParts(S.sec)[S.part].screens.length - 1; save(); render(); return; }
  const secs = CH[S.ch].sections.map(x => x[0]), k = secs.indexOf(S.sec);
  if (k > 0){ S.sec = secs[k - 1]; const ps = sectionParts(S.sec); S.part = ps.length - 1; S.screen = ps[S.part].screens.length - 1; save(); render(); }
}
function goChapter(n){
  S.ch = n; S.sec = CH[n].sections[0][0]; S.part = 0; S.screen = 0; save();
  if (READY.has(n)) loadChapter(n).then(render).catch(render); else render();
}

/* ---------- tools ---------- */
window.toggleHeroTools = function(force){
  const panel = $('#heroPanel'), btn = $('#heroToggle');
  const open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
  panel.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
};
window.openFormulas = function(){
  const c = CH[S.ch], d = DATA[S.ch]; if (!d) return;
  $('#formulaTitle').textContent = `Chapter ${c.n} formula sheet`;
  $('#formulaBody').innerHTML = c.sections.map(([id, t]) => { const f = (d.sections[id] || {}).formulas || []; return f.length ? `<h3>${id} ${esc(t)}</h3>${formulasHTML(f)}` : ''; }).join('');
  $('#formulaModal').classList.add('open'); typeset($('#formulaBody'));
};
window.closeFormulas = () => $('#formulaModal').classList.remove('open');
$('#formulaModal').addEventListener('click', e => { if (e.target.id === 'formulaModal') closeFormulas(); });
window.resetProgress = function(){
  if (!confirm('Reset your progress on every chapter and clear this session’s whiteboards?')) return;
  S.done = {}; S.part = 0; S.screen = 0; save();
  if (typeof clearSessionWhiteboards === 'function') clearSessionWhiteboards();
  render();
};

/* ---------- start ---------- */
function fromHash(){
  const m = location.hash.match(/^#\/(\d+\.\d+)(?:\/(\d+))?(?:\/(\d+))?/);
  if (m && SEC[m[1]]){ S.sec = m[1]; S.ch = SEC[m[1]].ch; S.part = m[2] ? +m[2] - 1 : 0; S.screen = m[3] ? +m[3] - 1 : 0; }
}
fromHash();
window.addEventListener('hashchange', () => {
  const want = location.hash, have = '#/' + S.sec + '/' + (S.part + 1) + '/' + (S.screen + 1);
  if (want === have) return;
  fromHash(); save(); render();
});
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
  if (document.querySelector('.scratchWrap.fsMode') || document.querySelector('#formulaModal.open')) return;
  const nb = $('#nextBtn'), pb = $('#prevBtn');
  if (e.key === 'ArrowRight' && nb && !nb.disabled){ e.preventDefault(); next(); }
  else if (e.key === 'ArrowLeft' && pb && !pb.disabled){ e.preventDefault(); prev(); }
});
if (typeof updateSoundButtons === 'function') updateSoundButtons();
if (READY.has(S.ch)) loadChapter(S.ch).then(render).catch(render); else render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
