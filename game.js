/* 星屑回响 — 游戏引擎 */
(function () {
  const S = window.STORY, ENDINGS = window.ENDINGS;
  const $ = (id) => document.getElementById(id);
  const screens = ['titleScreen', 'nameScreen', 'gameScreen', 'endScreen', 'galleryScreen', 'aboutScreen'];
  const AFF_KEYS = ['xingye', 'jiangche', 'shenyan'];

  let state = null;
  let current = null;
  let typing = false, typeTimer = null, fullText = '', typeIdx = 0;
  let autoMode = false, autoTimer = null;
  let log = [];
  let audioCtx = null;

  // ---------- 工具 ----------
  function show(id) {
    screens.forEach((s) => $(s).classList.toggle('hidden', s !== id));
  }
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.add('hidden'), 1600);
  }
  function beep(freq = 660, dur = 0.06, type = 'sine') {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.04, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (e) { /* 静默失败 */ }
  }
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  // ---------- 画面 ----------
  function setBg(src) {
    const bg = $('bg');
    bg.style.opacity = '0.35';
    setTimeout(() => { bg.style.backgroundImage = `url("${src}")`; bg.style.opacity = '1'; }, 180);
  }
  function setChars(chars = {}) {
    const map = { c: 'charCenter', l: 'charLeft', r: 'charRight' };
    Object.entries(map).forEach(([k, el]) => {
      const target = $(el);
      if (chars[k]) {
        target.style.backgroundImage = `url("assets/chara-${chars[k]}.png")`;
        target.style.opacity = '1';
        target.style.transform = 'translateY(0)';
      } else {
        target.style.opacity = '0';
        target.style.transform = 'translateY(12px)';
      }
    });
  }
  function updateAff() {
    document.querySelectorAll('.aff').forEach((el) => {
      const k = el.dataset.k, v = state.aff[k] || 0;
      const h = el.querySelector('.heart');
      h.className = 'heart' + (v >= 12 ? ' love' : v >= 7 ? ' like' : '');
      h.textContent = v >= 12 ? '♥' : v >= 7 ? '♡' : '♡';
    });
  }

  // ---------- 打字机 ----------
  function typeText(text, cb) {
    clearInterval(typeTimer);
    fullText = text; typeIdx = 0; typing = true;
    $('text').textContent = '';
    $('nextHint').style.opacity = '0';
    const step = () => {
      typeIdx += 1;
      $('text').textContent = fullText.slice(0, typeIdx);
      if (typeIdx % 3 === 0) beep(520 + Math.random() * 120, 0.02, 'square');
      if (typeIdx >= fullText.length) {
        clearInterval(typeTimer); typing = false;
        $('nextHint').style.opacity = '1';
        if (cb) cb();
      }
    };
    typeTimer = setInterval(step, 28);
  }
  function skipType() {
    if (!typing) return false;
    clearInterval(typeTimer); typing = false;
    $('text').textContent = fullText;
    $('nextHint').style.opacity = '1';
    return true;
  }

  // ---------- 节点执行 ----------
  function runNode(id) {
    if (!id || !S[id]) { console.error('未知节点', id); return; }
    current = id;
    const n = S[id];
    $('choices').classList.add('hidden');
    stopAuto();

    if (n.aff) {
      Object.entries(n.aff).forEach(([k, v]) => { state.aff[k] = (state.aff[k] || 0) + v; });
      updateAff();
    }
    if (n.bg) setBg(n.bg);
    setChars(n.chars || {});

    if (n.branch) {
      const b = n.branches.find((x) => x.cond(state)) || n.branches[n.branches.length - 1];
      setTimeout(() => runNode(b.to), 60);
      return;
    }
    if (n.end) { showEnding(n.end); return; }

    const speaker = n.speaker || '';
    $('speaker').textContent = speaker === '选择' ? '' : speaker;
    $('speaker').style.visibility = speaker ? 'visible' : 'hidden';

    if (n.choices) {
      typeText(n.text, () => showChoices(n));
    } else {
      typeText(n.text);
    }
    log.push({ speaker: speaker === '选择' ? '' : speaker, text: n.text });
    if (log.length > 200) log.shift();
  }

  function showChoices(n) {
    const box = $('choices');
    box.innerHTML = '';
    const q = document.createElement('div');
    q.className = 'q'; q.textContent = n.text;
    box.appendChild(q);
    n.choices.forEach((ch) => {
      const b = document.createElement('button');
      b.textContent = ch.text;
      b.onclick = () => {
        beep(880, 0.09, 'triangle');
        if (ch.aff) {
          Object.entries(ch.aff).forEach(([k, v]) => { state.aff[k] = (state.aff[k] || 0) + v; });
          updateAff();
        }
        box.classList.add('hidden');
        runNode(ch.to);
      };
      box.appendChild(b);
    });
    box.classList.remove('hidden');
  }

  function advance() {
    if (typing) { skipType(); return; }
    if (!$('choices').classList.contains('hidden')) return;
    const n = S[current];
    if (n && n.next) runNode(n.next);
  }

  // ---------- 自动播放 ----------
  function stopAuto() {
    autoMode = false; clearTimeout(autoTimer);
    document.querySelector('#saveStrip button:nth-child(6)').textContent = 'AUTO';
  }
  function toggleAuto() {
    autoMode = !autoMode;
    document.querySelector('#saveStrip button:nth-child(6)').textContent = autoMode ? 'AUTO●' : 'AUTO';
    if (autoMode) autoTick(); else clearTimeout(autoTimer);
  }
  function autoTick() {
    if (!autoMode) return;
    if (!$('choices').classList.contains('hidden')) { stopAuto(); return; }
    if (typing) { skipType(); autoTimer = setTimeout(autoTick, 900); }
    else { advance(); autoTimer = setTimeout(autoTick, 1600); }
  }

  // ---------- 结局 ----------
  function showEnding(key) {
    const e = ENDINGS[key] || ENDINGS.lonely;
    state.ending = key;
    const unlocked = load('se_unlocked') || [];
    if (!unlocked.includes(key)) { unlocked.push(key); save('se_unlocked', unlocked); }
    $('endTitle').textContent = e.title;
    $('endDesc').textContent = e.desc;
    $('endScreen').style.backgroundImage = `url("assets/bg-festival.png")`;
    $('endScreen').style.backgroundSize = 'cover';
    show('endScreen');
    beep(1046, 0.3, 'sine');
    setTimeout(() => beep(1318, 0.4, 'sine'), 180);
  }

  // ---------- 存档 ----------
  function doQuickSave() {
    if (!state) return;
    save('se_quick', { state, current, log });
    toast('已快速存档');
  }
  function doQuickLoad() {
    const d = load('se_quick');
    if (!d) { toast('没有快速存档'); return; }
    state = d.state; current = d.current; log = d.log || [];
    show('gameScreen'); updateAff(); runNode(current);
    toast('已读取快速存档');
  }
  function openSavePanel(mode) {
    const panel = $('savePanel');
    $('saveTitle').textContent = mode === 'save' ? '存档' : '读档';
    const box = $('slots'); box.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const d = load('se_slot' + i);
      const row = document.createElement('div'); row.className = 'slot';
      const info = document.createElement('span');
      info.innerHTML = d
        ? `<b>存档 ${i}</b> · ${d.state.name} · 好感 ${d.state.aff.xingye}/${d.state.aff.jiangche}/${d.state.aff.shenyan}`
        : `<span class="empty">存档 ${i} · 空</span>`;
      row.appendChild(info);
      const btn = document.createElement('button');
      btn.textContent = mode === 'save' ? '保存' : '读取';
      btn.disabled = mode === 'load' && !d;
      btn.onclick = () => {
        if (mode === 'save') {
          save('se_slot' + i, { state, current, log });
          toast('已保存到存档 ' + i);
          openSavePanel('save');
        } else {
          state = d.state; current = d.current; log = d.log || [];
          panel.classList.add('hidden');
          show('gameScreen'); updateAff(); runNode(current);
        }
      };
      row.appendChild(btn); box.appendChild(row);
    }
    panel.classList.remove('hidden');
  }

  // ---------- 流程 ----------
  function newGame() { show('nameScreen'); }
  function startGame(name) {
    state = { name: name || '林夏', aff: { xingye: 0, jiangche: 0, shenyan: 0 }, ending: null };
    log = [];
    show('gameScreen'); updateAff(); runNode('prologue1');
  }
  function continueGame() {
    const d = load('se_quick') || load('se_slot1') || load('se_slot2') || load('se_slot3');
    if (!d) { toast('还没有存档哦'); return; }
    state = d.state; current = d.current; log = d.log || [];
    show('gameScreen'); updateAff(); runNode(current);
  }
  function openGallery() {
    const unlocked = load('se_unlocked') || [];
    const box = $('endList'); box.innerHTML = '';
    Object.entries(ENDINGS).forEach(([k, e]) => {
      const got = unlocked.includes(k);
      const d = document.createElement('div');
      d.className = 'end-item' + (got ? '' : ' locked');
      d.innerHTML = got
        ? `<span class="name" style="color:${e.color}">${e.title}</span>${e.desc}`
        : `<span class="name">？？？</span>尚未解锁`;
      box.appendChild(d);
    });
    show('galleryScreen');
  }

  // ---------- 事件绑定 ----------
  document.querySelectorAll('.menu-btn').forEach((b) => {
    b.onclick = () => {
      beep(720, 0.08, 'triangle');
      const a = b.dataset.act;
      if (a === 'new') newGame();
      else if (a === 'load') continueGame();
      else if (a === 'gallery') openGallery();
      else if (a === 'about') show('aboutScreen');
    };
  });
  $('nameConfirm').onclick = () => startGame($('playerName').value.trim() || '林夏');
  $('nameBack').onclick = () => show('titleScreen');
  $('playerName').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('nameConfirm').click(); });

  $('dialogue').onclick = advance;
  $('endRestart').onclick = () => show('titleScreen');
  $('endTitleBtn').onclick = () => show('titleScreen');
  $('galleryBack').onclick = () => show('titleScreen');
  $('aboutBack').onclick = () => show('titleScreen');
  $('logClose').onclick = () => $('logPanel').classList.add('hidden');
  $('saveClose').onclick = () => $('savePanel').classList.add('hidden');

  const strip = $('saveStrip').querySelectorAll('button');
  strip[0].onclick = doQuickSave;
  strip[1].onclick = doQuickLoad;
  strip[2].onclick = () => openSavePanel('save');
  strip[3].onclick = () => openSavePanel('load');
  strip[4].onclick = () => {
    const box = $('logList'); box.innerHTML = '';
    log.slice(-40).forEach((l) => {
      const d = document.createElement('div'); d.className = 'entry';
      d.innerHTML = `<b>${l.speaker || '旁白'}</b>${l.text.replace(/\n/g, '<br>')}`;
      box.appendChild(d);
    });
    $('logPanel').classList.remove('hidden');
    setTimeout(() => { box.scrollTop = box.scrollHeight; }, 30);
  };
  strip[5].onclick = toggleAuto;
  strip[6].onclick = () => { stopAuto(); show('titleScreen'); };

  document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      if (!$('gameScreen').classList.contains('hidden')) { e.preventDefault(); advance(); }
    }
    if (e.key === 'Escape') { stopAuto(); $('logPanel').classList.add('hidden'); $('savePanel').classList.add('hidden'); }
    if (e.key.toLowerCase() === 'a' && !$('gameScreen').classList.contains('hidden')) toggleAuto();
  });

  // 初始化标题背景
  setBg('assets/bg-title.png');
  show('titleScreen');
})();
