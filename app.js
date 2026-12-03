(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const system = $('system');
  const mobile = () => matchMedia('(max-width: 680px)').matches;
  const icons = {
    brand: '<path d="M12 2l3 6 7 4-7 3-3 7-3-7-7-3 7-4z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    unlock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 7.5-2M12 15v2"/>',
    'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    'arrow-up-right': '<path d="M6 18 18 6M6 6h12v12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 5-7 7 7 7"/>',
    home: '<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8"/>',
    moon: '<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',
    wifi: '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01"/>',
    battery: '<rect x="2" y="6" width="17" height="12" rx="3"/><path d="M22 10v4"/><rect x="5" y="9" width="11" height="6" rx="1" fill="currentColor" stroke="none"/>',
    controls: '<path d="M3 7h6m4 0h8M3 17h10m4 0h4"/><circle cx="11" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
    wave: '<path d="M4 10v4m4-8v12m4-16v20m4-16v12m4-8v4"/>',
    settings: '<path d="m10 3-.5 3-2 .9L5 5.5l-2 3L5 11v2l-2 2.5 2 3L7.5 17l2 .9.5 3h4l.5-3 2-.9 2.5 1.5 2-3L19 13v-2l2-2.5-2-3L16.5 7l-2-.9L14 3z"/><circle cx="12" cy="12" r="3"/>',
    sparkles: '<path d="m9 3 2.5 6.5L18 12l-6.5 2.5L9 21l-2.5-6.5L0 12l6.5-2.5ZM20 2v6m-3-3h6"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    delete: '<path d="m9 5-7 7 7 7h12V5zM12 9l6 6m0-6-6 6"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-1 .7-1.7 1-1.7 2.7M12 17h.01"/>',
    folder: '<path d="M2 7a2 2 0 0 1 2-2h6l2 2h8a2 2 0 0 1 2 2v11H2z"/><path d="M2 10h20"/>',
    note: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16M8 11h8M8 15h8M8 19h5"/>',
    lines: '<path d="M4 5h16M4 10h16M4 15h16M4 20h10"/>',
    music: '<path d="M9 17V5l11-3v12M9 8l11-3"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="17" cy="15" rx="3" ry="3"/>',
    calculator: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 6h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1"/>',
    stats: '<path d="M4 20V12h4v8m2 0V7h4v13m2 0V3h4v17"/>',
    game: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M14 17h7m-3.5-3.5v7"/>',
    about: '<path d="M12 20S3 14.5 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1C21 14.5 12 20 12 20Z"/>',
    play: '<path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" stroke="none"/>',
    previous: '<path d="m18 5-10 7 10 7Z" fill="currentColor" stroke="none"/><path d="M5 5v14"/>',
    next: '<path d="m6 5 10 7-10 7Z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    repeat: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
    volume: '<path d="m11 4-6 5H2v6h3l6 5zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.sparkles}</svg>`;
  const paintIcons = (root = document) => root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const read = (key, fallback, storage = 'localStorage') => { try { return JSON.parse(window[storage].getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value, storage = 'localStorage') => { try { window[storage].setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const defaults = { mode: 'classic', volume: 50, musicVolume: 35, haptics: true, reducedMotion: false, wallpaper: 'aurora' };
  const storedSettings = read('cofre_os_settings_v3', {});
  const settings = { ...defaults, ...(storedSettings && typeof storedSettings === 'object' ? storedSettings : {}) };
  const modes = { classic: { rows: 4, repeats: false, label: 'Sem repetir' }, duplicates: { rows: 4, repeats: true, label: 'Repetidos' }, relaxed: { rows: 5, repeats: false, label: '5 chances' } };
  if (!modes[settings.mode]) settings.mode = 'classic';
  if (!['aurora', 'ocean', 'dusk'].includes(settings.wallpaper)) settings.wallpaper = 'aurora';
  settings.volume = Math.max(0, Math.min(100, Number(settings.volume) || 0));
  settings.musicVolume = Math.max(0, Math.min(100, Number(settings.musicVolume) || 0));
  const loadedHistory = read('cofre_os_history_v3', []);
  let history = Array.isArray(loadedHistory) ? loadedHistory.filter(item => item && typeof item.won === 'boolean' && modes[item.mode] && Number.isFinite(item.date) && Number.isFinite(item.attempts)).slice(0, 60) : [];
  const oldStreak = Number(read('cofre_os_streak_v2', 0)) || 0;
  const savedStats = read('cofre_os_stats_v3', {});
  const stats = { played: 0, wins: 0, streak: oldStreak, bestStreak: oldStreak };
  for (const key of Object.keys(stats)) if (Number.isFinite(savedStats?.[key]) && savedStats[key] >= 0) stats[key] = savedStats[key];
  const loadedNote = read('cofre_os_note_v3', null);
  let note = loadedNote && typeof loadedNote.title === 'string' && typeof loadedNote.body === 'string' ? loadedNote : { title: 'Ideias soltas', body: 'Você conseguiu entrar. Agora este espaço é seu.\n\nUma ideia, uma lista, um pensamento que merece ficar…\nEscreva o que vier à cabeça.', date: Date.now() };
  let screen = 'welcome';
  let unlocked = false;
  let secret = [];
  let guess = [];
  let row = 0;
  let busy = false;
  let round = 0;
  let gameMode = settings.mode;
  let keyStates = {};
  let timers = [];
  let toastTimer;
  let lastAttempts = history.find(item => item.won)?.attempts || 1;
  const windows = new Map();
  let zIndex = 10;
  let focusedApp = null;
  let searchOpener = null;
  const apps = [
    { id: 'game', name: 'Novo desafio', icon: 'game', description: 'Outra senha, outra descoberta', mobileDock: true },
    { id: 'notes', name: 'Notas', icon: 'lines', description: 'Guarde suas ideias', mobileDock: true },
    { id: 'photos', name: 'Cenários', icon: 'photos', description: 'Escolha seu papel de parede' },
    { id: 'music', name: 'Música', icon: 'music', description: 'Uma pausa em forma de som', mobileDock: true },
    { id: 'calculator', name: 'Calculadora', icon: 'calculator', description: 'Resolva as pequenas contas' },
    { id: 'stats', name: 'Conquistas', icon: 'stats', description: 'Cada desbloqueio conta' },
    { id: 'settings', name: 'Ajustes', icon: 'settings', description: 'Deixe tudo do seu jeito', mobileDock: true },
    { id: 'guide', name: 'Guia', icon: 'help', description: 'Seu mapa para o Cofre OS' },
    { id: 'about', name: 'Sobre', icon: 'about', description: 'Feito para você explorar' }
  ];
  const appIcon = app => `<span class="app-icon icon-${app.id}">${app.id === 'photos' ? '<span class="flower" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>' : icon(app.icon)}</span>`;
  $('dock').innerHTML = apps.map((app, i) => `${i === 6 ? '<span class="dock-separator" aria-hidden="true"></span>' : ''}<button class="dock-item ${app.mobileDock ? '' : 'mobile-hide'}" data-app="${app.id}" aria-label="${app.name}">${appIcon(app)}<span class="tooltip">${app.name}</span></button>`).join('');
  $('mobileApps').innerHTML = apps.filter(app => app.id !== 'game').map(app => `<button class="mobile-app" data-app="${app.id}">${appIcon(app)}<span>${app.name}</span></button>`).join('');
  paintIcons();

  function toast(message) {
    clearTimeout(toastTimer);
    $('toast').textContent = message;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3200);
  }
  const announce = message => { $('announcer').textContent = message; };
  const saveSettings = () => write('cofre_os_settings_v3', settings);
  function applyAppearance() {
    system.classList.remove('wallpaper-aurora', 'wallpaper-ocean', 'wallpaper-dusk');
    system.classList.add(`wallpaper-${settings.wallpaper}`);
    system.classList.toggle('reduce-motion', settings.reducedMotion);
  }
  applyAppearance();
  function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    $('largeClock').textContent = time;
    $('largeClock').dateTime = now.toISOString();
    $('menuClock').textContent = mobile() ? time : `${now.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '')}  ${time}`;
    $('menuClock').dateTime = now.toISOString();
    $('lockDate').textContent = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    $('widgetMonth').textContent = now.toLocaleDateString('pt-BR', { month: 'long' }).toUpperCase();
    $('widgetDay').textContent = now.getDate();
    $('widgetWeekday').textContent = now.toLocaleDateString('pt-BR', { weekday: 'long' });
    $('greeting').textContent = now.getHours() < 12 ? 'A manhã é sua.' : now.getHours() < 18 ? 'O dia é seu.' : 'A noite é sua.';
    const offset = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
    const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    $('miniCalendar').innerHTML = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => `<span class="weekday">${d}</span>`).join('') + '<span></span>'.repeat(offset) + Array.from({ length: days }, (_, i) => `<span class="${i + 1 === now.getDate() ? 'today' : ''}">${i + 1}</span>`).join('');
  }
  updateClock();
  setInterval(updateClock, 15000);

  let audioContext;
  let musicMaster;
  function audio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioContext ||= new AudioContext();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    return audioContext;
  }
  function tone(frequency, duration = .08, delay = 0) {
    if (!settings.volume) return;
    try {
      const ctx = audio();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + delay;
      osc.type = 'sine';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(.055 * settings.volume / 100, start + .01);
      gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + .02);
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    } catch { /* Audio is optional on browsers that block it. */ }
  }
  function haptic(pattern) { if (settings.haptics) try { navigator.vibrate?.(pattern); } catch { /* Optional hardware. */ } }
  const tracks = [
    { name: 'Um respiro', subtitle: 'Piano de nuvens · Ambient', chords: [[261.63, 329.63, 392], [220, 261.63, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66]] },
    { name: 'Maré calma', subtitle: 'Ondas de sintetizador · Ambient', chords: [[196, 246.94, 293.66], [164.81, 196, 246.94], [130.81, 164.81, 196], [146.83, 185, 220]] },
    { name: 'Depois das seis', subtitle: 'Luzes distantes · Ambient', chords: [[220, 261.63, 329.63], [174.61, 220, 261.63], [130.81, 164.81, 196], [196, 246.94, 293.66]] }
  ];
  let track = 0;
  let playing = false;
  let musicInterval;
  let chordIndex = 0;
  const voices = new Set();
  function playChord() {
    const ctx = audio();
    if (!ctx || !playing) return;
    const chord = tracks[track].chords[chordIndex++ % 4];
    chord.forEach((frequency, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = frequency / 2;
      const start = ctx.currentTime + i * .18;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(.065, start + 1.4);
      gain.gain.exponentialRampToValueAtTime(.0001, start + 6);
      osc.connect(gain).connect(musicMaster);
      osc.start(start); osc.stop(start + 6.2); voices.add(osc);
      osc.onended = () => { voices.delete(osc); osc.disconnect(); gain.disconnect(); };
    });
  }
  function stopMusic() {
    playing = false;
    clearInterval(musicInterval);
    if (musicMaster && audioContext) musicMaster.gain.setTargetAtTime(0, audioContext.currentTime, .2);
    // Stop existing voices after the fade, including notes scheduled in advance.
    for (const voice of voices) try { voice.stop((audioContext?.currentTime || 0) + .8); } catch { /* Already ended. */ }
    updateMusicUI();
  }
  function startMusic() {
    try {
      const ctx = audio();
      if (!ctx) { toast('Este navegador não oferece reprodução de áudio.'); return; }
      if (!musicMaster) { musicMaster = ctx.createGain(); musicMaster.connect(ctx.destination); }
      musicMaster.gain.setTargetAtTime(settings.musicVolume / 100, ctx.currentTime, .3);
      playing = true; chordIndex = 0; playChord();
      clearInterval(musicInterval); musicInterval = setInterval(playChord, 4200);
      updateMusicUI();
    } catch { toast('Não foi possível iniciar o som. Tente novamente.'); }
  }
  function updateMusicUI() {
    $('statusMusic').hidden = !playing;
    $('musicWidgetTitle').textContent = tracks[track].name;
    $('musicWidgetSubtitle').textContent = playing ? 'Tocando no seu espaço' : 'Uma trilha para explorar';
    document.querySelector('.music-widget > [data-icon]').innerHTML = icon(playing ? 'pause' : 'play');
    const content = windows.get('music')?.el.querySelector('.app-content');
    if (content) {
      content.querySelector('h2').textContent = tracks[track].name;
      content.querySelector('.music-content > p').textContent = tracks[track].subtitle;
      const playButton = content.querySelector('[data-action="music-toggle"]');
      playButton.innerHTML = icon(playing ? 'pause' : 'play');
      playButton.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproduzir música');
      content.querySelector('.music-meter').classList.toggle('playing', playing);
      content.querySelector('.music-status-text').textContent = playing ? 'Respire. Não há pressa.' : 'Toque para desacelerar.';
      content.querySelectorAll('[data-track]').forEach(btn => { btn.classList.toggle('selected', Number(btn.dataset.track) === track); btn.setAttribute('aria-pressed', Number(btn.dataset.track) === track); });
    }
  }

  function clearGameTimers() { timers.forEach(clearTimeout); timers = []; round++; busy = false; $('unlockOverlay').hidden = true; }
  function later(fn, delay) { const currentRound = round; const id = setTimeout(() => { if (currentRound === round) fn(); }, delay); timers.push(id); }
  function closeSystemMenu() { $('systemMenu').hidden = true; document.querySelector('[data-action="system-menu"]').setAttribute('aria-expanded', 'false'); }
  function setScreen(next) {
    clearTimeout(toastTimer);
    $('toast').hidden = true;
    closeAllWindows();
    closeSpotlight(false); closeSystemMenu();
    screen = next;
    system.dataset.screen = next;
    for (const name of ['welcome', 'game', 'result', 'desktop']) $(name + 'Screen').hidden = name !== next;
    $('dockWrap').hidden = next !== 'desktop';
    $('mobileHome').hidden = next !== 'desktop';
    $('menuApp').textContent = next === 'desktop' ? 'Finder' : 'Cofre OS';
    document.title = next === 'desktop' ? 'Cofre OS — Seu mundo, desbloqueado' : 'Cofre OS — Um pequeno mundo para desbloquear';
    if (next !== 'desktop') unlocked = false;
    if (next === 'desktop') {
      $('widgetAttempts').textContent = lastAttempts;
      $('widgetAttemptsLabel').innerHTML = `${lastAttempts === 1 ? 'tentativa' : 'tentativas'}<br>para entrar`;
    }
    const heading = $(next + 'Screen').querySelector('h1');
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    syncWindowState();
  }
  function generateSecret() {
    const pool = Array.from({ length: 10 }, (_, i) => String(i));
    const code = [];
    while (code.length < 4) {
      const random = new Uint32Array(1);
      crypto.getRandomValues(random);
      const index = random[0] % pool.length;
      code.push(pool[index]);
      if (!modes[gameMode].repeats) pool.splice(index, 1);
    }
    return code;
  }
  function buildBoard() {
    system.dataset.rows = modes[gameMode].rows;
    $('board').innerHTML = Array.from({ length: modes[gameMode].rows }, (_, r) => `<div class="board-row" id="row-${r}" role="group" aria-label="Tentativa ${r + 1}">${Array.from({ length: 4 }, (_, c) => `<div class="tile" id="tile-${r}-${c}" aria-label="Dígito ${c + 1}, vazio"></div>`).join('')}</div>`).join('');
  }
  function renderGuess() {
    for (let c = 0; c < 4; c++) {
      const tile = $(`tile-${row}-${c}`);
      if (!tile) return;
      tile.textContent = guess[c] || '';
      tile.classList.toggle('filled', !!guess[c]);
      tile.classList.add('current');
      tile.classList.toggle('cursor', !busy && c === Math.min(guess.length, 3));
      tile.setAttribute('aria-label', `Dígito ${c + 1}, ${guess[c] || 'vazio'}`);
    }
    $('attemptInfo').textContent = `Tentativa ${row + 1} de ${modes[gameMode].rows}`;
    $('modeBadge').innerHTML = modes[gameMode].label + icon('chevron-down');
  }
  function newGame() {
    clearGameTimers(); stopMusic();
    write('cofre_os_session_v3', false, 'sessionStorage');
    gameMode = settings.mode; secret = generateSecret(); guess = []; row = 0; keyStates = {};
    $('keypad').querySelectorAll('[data-key]').forEach(btn => { delete btn.dataset.state; btn.removeAttribute('aria-description'); });
    buildBoard(); setScreen('game'); renderGuess();
    feedback('Digite 4 números e confirme para descobrir as pistas.');
  }
  function feedback(message, error = false) { $('gameFeedback').textContent = message; $('gameFeedback').classList.toggle('error', error); }
  function evaluate(entered, target) {
    const result = Array(4).fill('gray');
    const remaining = [...target];
    entered.forEach((digit, i) => { if (digit === target[i]) { result[i] = 'green'; remaining[i] = null; } });
    entered.forEach((digit, i) => { if (result[i] !== 'green') { const index = remaining.indexOf(digit); if (index !== -1) { result[i] = 'yellow'; remaining[index] = null; } } });
    return result;
  }
  function recordGame(won) {
    stats.played++; if (won) stats.wins++;
    stats.streak = won ? stats.streak + 1 : 0;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
    history.unshift({ won, attempts: row + 1, mode: gameMode, date: Date.now() });
    history = history.slice(0, 60);
    write('cofre_os_history_v3', history); write('cofre_os_stats_v3', stats); write('cofre_os_streak_v2', stats.streak);
  }
  function submit() {
    if (guess.length !== 4) {
      feedback('Faltam números. Complete os 4 dígitos antes de confirmar.', true);
      const el = $(`row-${row}`); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      tone(180, .12); haptic(25); return;
    }
    busy = true;
    const entered = [...guess];
    const result = evaluate(entered, secret);
    const meanings = { green: 'posição certa', yellow: 'outro lugar', gray: 'não tem na senha' };
    const rank = { gray: 1, yellow: 2, green: 3 };
    renderGuess();
    result.forEach((state, c) => {
      const tile = $(`tile-${row}-${c}`);
      later(() => { tile.classList.add('flip'); }, c * 105);
      later(() => {
        tile.classList.remove('current', 'filled'); tile.classList.add(state, 'evaluated');
        tile.dataset.mark = state === 'green' ? '✓' : state === 'yellow' ? '↔' : '−';
        tile.setAttribute('aria-label', `${entered[c]}, ${meanings[state]}`);
        tone(state === 'green' ? 600 : state === 'yellow' ? 450 : 280, .07);
      }, c * 105 + 180);
      if (!keyStates[entered[c]] || rank[state] > rank[keyStates[entered[c]]]) keyStates[entered[c]] = state;
    });
    later(() => {
      for (const [digit, state] of Object.entries(keyStates)) {
        const button = $('keypad').querySelector(`[data-key="${digit}"]`);
        button.dataset.state = state; button.setAttribute('aria-description', meanings[state]);
      }
      const won = result.every(state => state === 'green');
      if (won) {
        recordGame(true); lastAttempts = row + 1;
        feedback('Combinação perfeita. Desbloqueando seu mundo…');
        tone(523.25, .25); tone(659.25, .25, .13); tone(783.99, .45, .26); haptic([20, 40, 40]);
        announce(`Senha correta em ${row + 1} ${row === 0 ? 'tentativa' : 'tentativas'}. Sistema desbloqueado.`);
        $('unlockOverlay').hidden = false;
        later(() => {
          unlocked = true; setScreen('desktop'); busy = false;
          write('cofre_os_session_v3', { unlocked: true, attempts: lastAttempts }, 'sessionStorage');
          $('unlockOverlay').hidden = true;
          if (!mobile()) toast('Bem-vindo ao seu espaço. Abra um app no dock para começar.');
        }, settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches ? 180 : 1550);
        return;
      }
      if (row + 1 >= modes[gameMode].rows) {
        recordGame(false); tone(190, .2); haptic([30, 30, 30]);
        $('secretCode').innerHTML = secret.map(digit => `<span>${digit}</span>`).join('');
        setScreen('result'); busy = false;
        announce(`As tentativas acabaram. A senha era ${secret.join(' ')}.`); return;
      }
      const greens = result.filter(x => x === 'green').length;
      const yellows = result.filter(x => x === 'yellow').length;
      const summary = `${greens} no lugar certo, ${yellows} em outro lugar.`;
      announce(`Tentativa ${row + 1}: ${entered.join(' ')}. ${result.map((s, i) => `${entered[i]}: ${meanings[s]}`).join('. ')}`);
      row++; guess = []; busy = false; renderGuess();
      feedback(summary + (row === modes[gameMode].rows - 1 ? ' Última chance. Você consegue!' : ' Use as pistas na próxima.'));
    }, 800);
  }
  function gameKey(key) {
    if (screen !== 'game' || busy || focusedApp || !$('spotlight').hidden) return;
    if (/^\d$/.test(key) && guess.length < 4) { guess.push(key); tone(420 + guess.length * 55, .055); haptic(8); renderGuess(); }
    else if (key === 'DEL' || key === 'Backspace') { guess.pop(); renderGuess(); }
    else if (key === 'ENTER' || key === 'Enter') submit();
  }

  function contentFor(id) {
    switch (id) {
      case 'notes': return `<div class="notes-toolbar"><span>${icon('folder')} Minhas notas</span><span>${icon('lock')} Só neste navegador</span></div><div class="notes-body"><div class="notes-date">${new Date(note.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</div><input id="noteTitle" aria-label="Título da nota" placeholder="Uma nova ideia" maxlength="120" value="${escapeHTML(note.title)}"><textarea id="noteBody" aria-label="Conteúdo da nota" placeholder="O que está passando pela sua cabeça?" maxlength="50000">${escapeHTML(note.body)}</textarea><span class="save-status" id="noteSaveStatus" role="status">Suas ideias ficam salvas automaticamente neste navegador.</span></div>`;
      case 'photos': return `<div class="app-section"><h2>Uma nova perspectiva.</h2><p class="subtitle">Um cenário para cada versão do seu dia.<br>Escolha um e veja seu espaço mudar.</p><div class="wallpaper-grid">${[['aurora', 'Aurora'], ['ocean', 'Maré'], ['dusk', 'Entardecer']].map(([id, name]) => `<button class="wallpaper-choice ${settings.wallpaper === id ? 'selected' : ''}" data-wallpaper="${id}" aria-pressed="${settings.wallpaper === id}"><span class="wallpaper-preview preview-${id}"></span><span>${name}${settings.wallpaper === id ? icon('check') : ''}</span></button>`).join('')}</div><div class="app-tip">${icon('sparkles')} Sua escolha acompanha você nas próximas visitas. Um detalhe que faz tudo parecer mais seu.</div></div>`;
      case 'music': return `<div class="music-content"><div class="album-art"><span>COFRE SESSIONS / 01</span></div><h2>${tracks[track].name}</h2><p>${tracks[track].subtitle}</p><div class="music-transport"><button data-action="music-prev" aria-label="Trilha anterior">${icon('previous')}</button><button class="play-button" data-action="music-toggle" aria-label="${playing ? 'Pausar' : 'Reproduzir'} música">${icon(playing ? 'pause' : 'play')}</button><button data-action="music-next" aria-label="Próxima trilha">${icon('next')}</button></div><div class="music-status"><span class="music-meter ${playing ? 'playing' : ''}" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="music-status-text">${playing ? 'Respire. Não há pressa.' : 'Toque para desacelerar.'}</span></div><div class="track-list">${tracks.map((item, index) => `<button data-track="${index}" class="${track === index ? 'selected' : ''}" aria-pressed="${track === index}">${item.name}</button>`).join('')}</div><div class="settings-row"><label for="musicVolume">${icon('volume')}<span class="sr-only">Volume da música</span></label><input type="range" min="0" max="100" id="musicVolume" value="${settings.musicVolume}" aria-label="Volume da música"><output for="musicVolume">${settings.musicVolume}%</output></div></div>`;
      case 'calculator': return `<div class="calculator"><div class="calc-expression" id="calcExpression"></div><output class="calc-display" id="calcDisplay" aria-live="polite">0</output><div class="calc-keys">${[['AC', 'utility'], ['±', 'utility'], ['%', 'utility'], ['÷', 'operator'], ['7', ''], ['8', ''], ['9', ''], ['×', 'operator'], ['4', ''], ['5', ''], ['6', ''], ['−', 'operator'], ['1', ''], ['2', ''], ['3', ''], ['+', 'operator'], ['0', 'zero'], [',', ''], ['=', 'operator']].map(([key, css]) => `<button data-calc="${key}" class="${css}" aria-label="${({ AC: 'Limpar', '±': 'Trocar sinal', '%': 'Porcentagem', '÷': 'Dividir', '×': 'Multiplicar', '−': 'Subtrair', '+': 'Somar', ',': 'Vírgula decimal', '=': 'Resultado' })[key] || key}">${key}</button>`).join('')}</div></div>`;
      case 'stats': return `<div class="app-section"><h2>Pequenas grandes conquistas.</h2><p class="subtitle">Cada combinação tem uma história. Estas são as suas.</p><div class="stats-grid"><div class="stat-card"><strong>${stats.wins}</strong><span>desbloqueios</span></div><div class="stat-card"><strong>${stats.streak}</strong><span>vitórias seguidas</span></div><div class="stat-card"><strong>${stats.played ? Math.round(stats.wins / stats.played * 100) : 0}%</strong><span>de aproveitamento</span></div></div><div class="section-label">Últimas partidas</div><div class="history-list">${history.length ? history.slice(0, 12).map(item => `<div class="history-row"><span class="history-dot ${item.won ? '' : 'lost'}">${icon(item.won ? 'unlock' : 'lock')}</span><div><strong>${item.won ? 'Acesso liberado' : 'Fica para a próxima'}</strong><small>${modes[item.mode].label} · ${item.attempts} ${item.attempts === 1 ? 'tentativa' : 'tentativas'}</small></div><span>${new Date(item.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</span></div>`).join('') : '<div class="empty-state">Toda história começa com uma tentativa.<br>Seu primeiro desafio está esperando.</div>'}</div><div class="app-tip">${icon('stats')} Seu recorde: ${stats.bestStreak} ${stats.bestStreak === 1 ? 'vitória seguida' : 'vitórias seguidas'}. As conquistas ficam salvas neste navegador.</div></div>`;
      case 'settings': return `<div class="app-section"><h2>Do seu jeito.</h2><p class="subtitle">Pequenos ajustes para uma experiência mais sua.</p><div class="section-label">Sons e sensações</div><div class="settings-group"><div class="settings-row"><label for="effectsVolume">Efeitos sonoros<small>Um toque de retorno a cada ação</small></label><input type="range" id="effectsVolume" min="0" max="100" value="${settings.volume}"><output for="effectsVolume">${settings.volume}%</output></div><div class="settings-row"><label id="hapticsLabel">Vibração<small>Em dispositivos compatíveis</small></label><button class="toggle" role="switch" aria-labelledby="hapticsLabel" aria-checked="${!!settings.haptics}" data-toggle="haptics"></button></div><div class="settings-row"><label id="motionLabel">Reduzir movimento<small>Transições mais discretas</small></label><button class="toggle" role="switch" aria-labelledby="motionLabel" aria-checked="${!!settings.reducedMotion}" data-toggle="reducedMotion"></button></div></div><div class="section-label">Seu próximo desafio</div><div class="settings-group"><div class="settings-row"><label>Escolha o modo<small>O novo modo será usado na próxima senha.</small></label></div><div class="mode-options">${[['classic', 'Clássico', '4 chances · sem repetir'], ['duplicates', 'Repetidos', '4 chances · com iguais'], ['relaxed', 'Sem pressa', '5 chances · sem repetir']].map(([id, name, sub]) => `<button class="mode-option ${settings.mode === id ? 'selected' : ''}" data-mode="${id}" aria-pressed="${settings.mode === id}">${name}<small>${sub}</small></button>`).join('')}</div></div><button class="app-button full" data-action="new-game">${icon('repeat')} Começar um novo desafio</button>${unlocked ? '<button class="text-button" data-app="photos">Escolher papel de parede ↗</button>' : ''}</div>`;
      case 'guide': return `<div class="app-section"><h2>${unlocked ? 'Sinta-se em casa.' : 'Vamos abrir esse cofre.'}</h2><p class="subtitle">${unlocked ? 'Você conquistou seu espaço. Agora aproveite os detalhes.' : 'Um pouco de lógica. Algumas pistas. Quatro dígitos.'}</p>${unlocked ? `<div class="guide-steps"><div class="guide-step"><span class="step-number">1</span><div><h3>Abra algo que desperte sua curiosidade</h3><p>Notas para escrever, Música para relaxar, Calculadora para resolver. Toque nos apps ${mobile() ? 'da tela inicial ou do dock' : 'do dock, na parte de baixo'}.</p></div></div><div class="guide-step"><span class="step-number">2</span><div><h3>Deixe o espaço com a sua cara</h3><p>Em Cenários, escolha uma nova paisagem. Suas notas e preferências são salvas neste navegador.</p></div></div><div class="guide-step"><span class="step-number">3</span><div><h3>${mobile() ? 'Um toque e você está em casa' : 'Janelas que se comportam como janelas'}</h3><p>${mobile() ? 'Use Início no topo do app ou a barrinha de baixo para voltar. Busque um app na tela inicial.' : 'Arraste pela barra superior. Vermelho fecha, amarelo minimiza, verde amplia. Use Ctrl K (ou ⌘ K) para buscar apps.'}</p></div></div></div><div class="app-tip">${icon('lock')} Quer mais um desafio? Abra o primeiro ícone do dock. Cada acerto desbloqueia este mundo de novo.</div>` : `<div class="guide-steps"><div class="guide-step"><span class="step-number">1</span><div><h3>Experimente uma combinação</h3><p>A senha tem 4 números, de 0 a 9. No modo clássico, os dígitos da senha não se repetem. Digite e confirme com a seta ou Enter.</p></div></div><div class="guide-step"><span class="step-number">2</span><div><h3>Deixe as cores guiarem você</h3><div class="guide-example" aria-label="Exemplo: 1 certo, 2 em outro lugar, 3 e 4 ausentes"><span class="green">1 ✓</span><span class="yellow">2 ↔</span><span class="gray">3 −</span><span class="gray">4 −</span></div><div class="guide-color-list"><b>Verde ✓</b> — Número certo, no lugar certo.<br><b>Dourado ↔</b> — Está na senha, mas em outro lugar.<br><b>Cinza −</b> — Não aparece na senha, ou já foi contado.</div></div></div><div class="guide-step"><span class="step-number">3</span><div><h3>Combine as pistas e desbloqueie</h3><p>Você tem ${modes[settings.mode].rows} chances no modo selecionado. Acerte e explore um sistema com apps que funcionam. Em Ajustes, escolha um modo com mais chances ou dígitos repetidos.</p></div></div></div><div class="app-tip">${icon('sparkles')} Dica: experimente quatro números diferentes no primeiro palpite. Você descobre mais pistas de uma vez.</div><button class="app-button full" data-action="guide-play" style="margin-top:18px">${screen === 'game' ? 'Continuar minha tentativa' : 'Entendi. Vamos jogar!'} ${icon('arrow-right')}</button>`}</div>`;
      case 'about': return `<div class="about-content"><div class="cofre-logo" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="eyebrow" style="color:#a08bab">UM PEQUENO MUNDO PARA DESBLOQUEAR</span><h2>Cofre OS</h2><p>O prazer de descobrir uma combinação.<br>A surpresa de encontrar algo do outro lado.<br>Um jogo de lógica feito para explorar sem pressa.</p><div class="creator-card"><div class="creator-avatar">DI</div><div><strong>@dev_inojoza_</strong><small>Por trás deste pequeno universo</small></div><a href="https://instagram.com/dev_inojoza_" target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram do desenvolvedor em nova aba">${icon('arrow-up-right')}</a></div><p class="about-footnote">Inspirado nos detalhes que tornam um sistema familiar.<br>Seus dados ficam neste navegador. Feito para funcionar offline.</p></div>`;
      default: return '';
    }
  }

  function syncWindowState() {
    const open = [...windows.values()].filter(win => !win.el.hidden && !win.closing).sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex));
    focusedApp = open[0]?.id || null;
    for (const win of windows.values()) {
      win.el.classList.toggle('focused', win.id === focusedApp);
      win.el.inert = !!win.closing || (mobile() && win.id !== focusedApp);
    }
    const backgroundInert = !!focusedApp && (mobile() || screen !== 'desktop');
    for (const name of ['welcome', 'game', 'result', 'desktop']) $(name + 'Screen').inert = backgroundInert;
    $('dockWrap').inert = mobile() && !!focusedApp;
    $('menuApp').textContent = focusedApp ? apps.find(app => app.id === focusedApp).name : screen === 'desktop' ? 'Finder' : 'Cofre OS';
    for (const btn of $('dock').querySelectorAll('[data-app]')) btn.classList.toggle('running', windows.has(btn.dataset.app));
    // The home indicator also closes help/settings before the device is unlocked.
    $('mobileHome').hidden = screen !== 'desktop' && !focusedApp;
  }
  function focusWindow(id, moveFocus = true) {
    const win = windows.get(id); if (!win) return;
    if (win.closing) {
      win.closing = false;
      win.closeAnimation?.cancel();
      win.el.classList.remove('is-closing');
      win.el.removeAttribute('aria-hidden');
    }
    win.el.hidden = false; win.el.style.zIndex = ++zIndex;
    syncWindowState();
    if (moveFocus) win.el.focus({ preventScroll: true });
  }
  function closeWindow(id, restore = true, animate = true) {
    const win = windows.get(id); if (!win) return;
    if (win.closing && animate) return;
    win.closing = true;
    const remove = () => {
      if (!win.closing || windows.get(id) !== win) return;
      win.el.remove(); windows.delete(id); syncWindowState();
    };
    if (animate && !win.el.hidden && !settings.reducedMotion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      win.el.classList.add('is-closing');
      win.el.setAttribute('aria-hidden', 'true');
      win.closeAnimation = win.el.animate([
        { opacity: getComputedStyle(win.el).opacity, transform: getComputedStyle(win.el).transform },
        { opacity: 0, transform: 'translateY(12px) scale(.96)' }
      ], { duration: 180, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
      win.closeAnimation.finished.then(remove, remove);
      syncWindowState();
    } else { win.closeAnimation?.cancel(); remove(); }
    if (restore) {
      if (focusedApp) windows.get(focusedApp).el.focus({ preventScroll: true });
      else if (win.opener?.isConnected && !win.opener.closest('[hidden]') && !win.opener.closest('[inert]')) win.opener.focus({ preventScroll: true });
      else { const heading = $(screen + 'Screen').querySelector('h1'); heading?.focus({ preventScroll: true }); }
    }
  }
  function closeAllWindows() { for (const id of [...windows.keys()]) closeWindow(id, false, false); }
  function home() { for (const win of windows.values()) win.el.hidden = true; syncWindowState(); $(screen + 'Screen').querySelector('h1')?.focus({ preventScroll: true }); }
  function openApp(id, opener = document.activeElement) {
    closeSpotlight(false); closeSystemMenu();
    if (id === 'game') { newGame(); return; }
    if (!apps.some(app => app.id === id)) return;
    if (!unlocked && !['guide', 'settings'].includes(id)) { toast('Acerte a senha para abrir os aplicativos.'); return; }
    if (windows.has(id)) { focusWindow(id); return; }
    const app = apps.find(app => app.id === id);
    const el = document.createElement('section');
    el.className = 'app-window'; el.dataset.app = id; el.tabIndex = -1;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', app.name);
    if (id === 'calculator') { el.style.width = '310px'; el.style.left = 'calc(50% - 155px)'; el.style.height = '445px'; }
    else if (id === 'music') { el.style.width = '380px'; el.style.left = 'calc(50% - 190px)'; }
    const offset = windows.size % 5 * 22;
    if (offset && !mobile()) { el.style.top = `${Math.min(60 + offset, 140)}px`; el.style.marginLeft = `${offset}px`; }
    el.innerHTML = `<header class="window-titlebar"><div class="traffic-lights"><button class="traffic close" data-window="close" aria-label="Fechar ${app.name}"></button><button class="traffic minimize" data-window="minimize" aria-label="Minimizar ${app.name}"></button><button class="traffic maximize" data-window="maximize" aria-label="Ampliar ${app.name}" aria-pressed="false"></button></div><button class="mobile-back" data-action="home">${icon('chevron-left')} ${unlocked ? 'Início' : 'Voltar'}</button><strong>${app.name}</strong><span class="window-title-icon">${icon(app.icon)}</span></header><div class="app-content">${contentFor(id)}</div>`;
    $('windowArea').appendChild(el);
    windows.set(id, { id, el, opener });
    el.addEventListener('pointerdown', () => { focusWindow(id, false); });
    makeDraggable(el);
    focusWindow(id);
    if (id === 'notes') bindNote(el);
    if (id === 'calculator') resetCalculator();
  }
  function refreshApp(id) {
    const el = windows.get(id)?.el;
    if (el) { el.querySelector('.app-content').innerHTML = contentFor(id); if (id === 'notes') bindNote(el); }
  }
  function makeDraggable(el) {
    const bar = el.querySelector('.window-titlebar');
    let drag = null;
    bar.addEventListener('pointerdown', e => {
      if (mobile() || e.button !== 0 || e.target.closest('button') || el.classList.contains('is-maximized')) return;
      const area = $('windowArea').getBoundingClientRect(); const rect = el.getBoundingClientRect();
      el.style.marginLeft = '0'; el.style.left = `${rect.left - area.left}px`; el.style.top = `${rect.top - area.top}px`;
      drag = { x: e.clientX, y: e.clientY, left: rect.left - area.left, top: rect.top - area.top };
      bar.setPointerCapture(e.pointerId); e.preventDefault();
    });
    bar.addEventListener('pointermove', e => {
      if (!drag) return;
      el.style.left = `${Math.max(0, Math.min($('windowArea').clientWidth - el.offsetWidth, drag.left + e.clientX - drag.x))}px`;
      el.style.top = `${Math.max(0, Math.min($('windowArea').clientHeight - 90, drag.top + e.clientY - drag.y))}px`;
    });
    const stop = () => { drag = null; };
    bar.addEventListener('pointerup', stop); bar.addEventListener('pointercancel', stop); bar.addEventListener('lostpointercapture', stop);
    bar.addEventListener('dblclick', e => { if (!mobile() && !e.target.closest('button')) toggleMaximize(el); });
  }
  function toggleMaximize(el) { el.classList.toggle('is-maximized'); el.querySelector('[data-window="maximize"]').setAttribute('aria-pressed', el.classList.contains('is-maximized')); }
  function bindNote(el) {
    const save = () => {
      note = { title: el.querySelector('#noteTitle').value, body: el.querySelector('#noteBody').value, date: Date.now() };
      const ok = write('cofre_os_note_v3', note);
      el.querySelector('#noteSaveStatus').textContent = ok ? 'Salvo. Sua ideia está em casa.' : 'Armazenamento indisponível. Copie sua nota antes de sair.';
    };
    el.querySelector('#noteTitle').addEventListener('input', save);
    el.querySelector('#noteBody').addEventListener('input', save);
  }

  let calc = { value: '0', stored: null, op: null, fresh: true, expression: '', lastOp: null, lastOperand: null };
  function resetCalculator() { calc = { value: '0', stored: null, op: null, fresh: true, expression: '', lastOp: null, lastOperand: null }; }
  const numberLabel = value => value.replace('.', ',');
  function calculate(a, op, b) { return op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : b === 0 ? NaN : a / b; }
  function cleanNumber(value) { return Number.isFinite(value) && Math.abs(value) < 1e15 ? String(Number(value.toPrecision(11))) : 'Erro'; }
  function calcKey(key) {
    if (!windows.has('calculator')) return;
    if (key === 'AC') resetCalculator();
    else if (/^\d$/.test(key)) {
      if (calc.fresh || calc.value === 'Erro') { calc.value = key; calc.fresh = false; }
      else if (calc.value.replace(/[-.]/g, '').length < 12) calc.value = calc.value === '0' ? key : calc.value + key;
    } else if (key === ',') { if (calc.fresh || calc.value === 'Erro') { calc.value = '0.'; calc.fresh = false; } else if (!calc.value.includes('.')) calc.value += '.'; }
    else if (key === 'DEL') { if (!calc.fresh) calc.value = calc.value.slice(0, -1) || '0'; }
    else if (key === '±' && calc.value !== 'Erro') calc.value = String(-Number(calc.value));
    else if (key === '%' && calc.value !== 'Erro') calc.value = cleanNumber(Number(calc.value) / 100);
    else if (['+', '−', '×', '÷'].includes(key) && calc.value !== 'Erro') {
      if (calc.op && !calc.fresh) calc.value = cleanNumber(calculate(calc.stored, calc.op, Number(calc.value)));
      calc.stored = Number(calc.value); calc.op = key; calc.fresh = true; calc.expression = `${numberLabel(calc.value)} ${key}`;
    } else if (key === '=' && calc.value !== 'Erro') {
      const operation = calc.op || calc.lastOp;
      const operand = calc.op ? Number(calc.value) : calc.lastOperand;
      if (operation && operand !== null) {
        const first = calc.op ? calc.stored : Number(calc.value);
        calc.expression = `${numberLabel(String(first))} ${operation} ${numberLabel(String(operand))} =`;
        calc.value = cleanNumber(calculate(first, operation, operand)); calc.lastOp = operation; calc.lastOperand = operand;
        calc.op = null; calc.stored = null; calc.fresh = true;
      }
    }
    if (calc.value === 'Erro') { calc.expression = 'Não é possível calcular. Toque em AC.'; calc.op = null; calc.lastOp = null; calc.fresh = true; }
    $('calcDisplay').textContent = numberLabel(calc.value); $('calcExpression').textContent = calc.expression;
  }

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function renderSearch() {
    const query = normalize($('spotlightInput').value.trim());
    const matches = apps.filter(app => normalize(`${app.name} ${app.description}`).includes(query));
    $('spotlightResults').innerHTML = matches.length ? matches.slice(0, 6).map(app => `<button class="spotlight-result" data-app="${app.id}">${appIcon(app)}<div>${app.name}<small>${app.description}</small></div></button>`).join('') : '<div class="spotlight-empty">Nenhum app por aqui. Tente outro nome.</div>';
  }
  function openSpotlight() {
    if (!unlocked) return;
    searchOpener = document.activeElement;
    closeSystemMenu(); $('spotlight').hidden = false;
    $('spotlightInput').value = ''; renderSearch();
    $('main').inert = true; $('dockWrap').inert = true; document.querySelector('.menu-bar').inert = true; $('mobileHome').inert = true;
    $('spotlightInput').focus();
  }
  function closeSpotlight(restore = true) {
    if ($('spotlight').hidden) return;
    $('spotlight').hidden = true;
    $('main').inert = false; document.querySelector('.menu-bar').inert = false; $('mobileHome').inert = false;
    syncWindowState();
    if (restore) searchOpener?.focus({ preventScroll: true });
  }
  $('spotlightInput').addEventListener('input', renderSearch);
  $('spotlight').addEventListener('click', e => { if (e.target === $('spotlight')) closeSpotlight(); });

  const actions = {
    start: newGame,
    'new-game': newGame,
    welcome: () => { clearGameTimers(); stopMusic(); write('cofre_os_session_v3', false, 'sessionStorage'); setScreen('welcome'); },
    home,
    'system-menu': () => { const open = $('systemMenu').hidden; $('systemMenu').hidden = !open; document.querySelector('[data-action="system-menu"]').setAttribute('aria-expanded', open); if (open) $('systemMenu').querySelector('button').focus(); },
    spotlight: openSpotlight,
    'close-spotlight': () => closeSpotlight(),
    'guide-play': () => { if (screen === 'game') closeWindow('guide'); else newGame(); },
    'music-toggle': () => playing ? stopMusic() : startMusic(),
    'music-prev': () => selectTrack((track + tracks.length - 1) % tracks.length),
    'music-next': () => selectTrack((track + 1) % tracks.length)
  };
  function selectTrack(index) { const resume = playing; if (playing) stopMusic(); track = index; if (resume) startMusic(); updateMusicUI(); }
  document.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!$('systemMenu').hidden && !e.target.closest('.system-menu') && !e.target.closest('[data-action="system-menu"]')) closeSystemMenu();
    if (focusedApp && !e.target.closest('.app-window, .dock-wrap, .menu-bar, .system-menu, .spotlight-backdrop, .mobile-home, .toast, button, a, input, textarea')) {
      closeWindow(focusedApp, false);
      return;
    }
    if (!button) return;
    if (button.dataset.window) {
      const el = button.closest('.app-window'); const id = el.dataset.app;
      if (button.dataset.window === 'close') closeWindow(id);
      if (button.dataset.window === 'minimize') { el.hidden = true; syncWindowState(); toast(`${apps.find(app => app.id === id).name} minimizado. Reabra pelo dock.`); }
      if (button.dataset.window === 'maximize') toggleMaximize(el);
    } else if (button.dataset.action) actions[button.dataset.action]?.();
    else if (button.dataset.key) gameKey(button.dataset.key);
    else if (button.dataset.calc) calcKey(button.dataset.calc);
    else if (button.dataset.wallpaper) {
      settings.wallpaper = button.dataset.wallpaper; applyAppearance(); saveSettings(); refreshApp('photos'); toast('Um novo cenário para o seu dia.');
    } else if (button.dataset.mode) {
      settings.mode = button.dataset.mode; saveSettings();
      document.querySelectorAll('[data-mode]').forEach(el => { el.classList.toggle('selected', el.dataset.mode === settings.mode); el.setAttribute('aria-pressed', el.dataset.mode === settings.mode); });
      toast('Modo salvo para o próximo desafio.');
    } else if (button.dataset.toggle) {
      const key = button.dataset.toggle; settings[key] = !settings[key];
      button.setAttribute('aria-checked', settings[key]); applyAppearance(); saveSettings(); if (key === 'haptics') haptic(15);
    } else if (button.dataset.track) selectTrack(Number(button.dataset.track));
    else if (button.dataset.app) openApp(button.dataset.app, button);
  });
  document.addEventListener('input', e => {
    const input = e.target;
    if (!['effectsVolume', 'musicVolume'].includes(input.id)) return;
    const key = input.id === 'effectsVolume' ? 'volume' : 'musicVolume';
    settings[key] = Number(input.value); saveSettings();
    input.parentElement.querySelector('output').textContent = `${input.value}%`;
    if (key === 'musicVolume' && musicMaster && audioContext) musicMaster.gain.setTargetAtTime(playing ? settings.musicVolume / 100 : 0, audioContext.currentTime, .1);
  });
  document.addEventListener('change', e => { if (e.target.id === 'effectsVolume') tone(550, .1); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && unlocked) { e.preventDefault(); if ($('spotlight').hidden) openSpotlight(); else closeSpotlight(); return; }
    if (e.key === 'Escape') {
      e.preventDefault(); if (!$('spotlight').hidden) closeSpotlight(); else if (!$('systemMenu').hidden) { closeSystemMenu(); document.querySelector('.brand-button').focus(); } else if (focusedApp) closeWindow(focusedApp);
      return;
    }
    if (!$('spotlight').hidden) {
      const results = [...$('spotlightResults').querySelectorAll('button')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const index = results.indexOf(document.activeElement); results[(index + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length]?.focus(); }
      if (e.key === 'Enter' && document.activeElement === $('spotlightInput')) { e.preventDefault(); results[0]?.click(); }
      trapTab(e, $('spotlight').querySelector('section')); return;
    }
    if (e.key === 'Tab' && focusedApp && (mobile() || screen !== 'desktop')) { trapTab(e, windows.get(focusedApp).el); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (focusedApp === 'calculator') {
      const mapped = ({ '/': '÷', '*': '×', '-': '−', '.': ',', Enter: '=', Backspace: 'DEL', Delete: 'AC' })[e.key] || e.key;
      if (/^\d$/.test(mapped) || ['+', '−', '×', '÷', ',', '=', 'DEL', 'AC', '%'].includes(mapped)) { e.preventDefault(); calcKey(mapped); }
      return;
    }
    // Native Enter/Space activation must remain available on focused controls.
    if (e.key === 'Enter' && e.target.closest('button,a')) return;
    if (/^\d$/.test(e.key) || ['Enter', 'Backspace'].includes(e.key)) { if (screen === 'game' && !focusedApp) e.preventDefault(); gameKey(e.key); }
  });
  function trapTab(e, root) {
    if (e.key !== 'Tab') return;
    const focusable = [...root.querySelectorAll('button,a,input,textarea,[tabindex="0"]')].filter(el => !el.disabled && !el.closest('[hidden]') && el.getClientRects().length);
    const first = focusable[0], last = focusable.at(-1);
    if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || document.activeElement === root)) { e.preventDefault(); first?.focus(); }
  }
  let swipeStart = null;
  $('mobileHome').addEventListener('touchstart', e => { swipeStart = e.touches[0].clientY; }, { passive: true });
  $('mobileHome').addEventListener('touchend', e => { if (swipeStart !== null && swipeStart - e.changedTouches[0].clientY > 15) home(); swipeStart = null; }, { passive: true });
  window.addEventListener('resize', () => {
    updateClock(); syncWindowState();
    if (!mobile()) for (const { el } of windows.values()) {
      if (el.style.left.endsWith('px')) el.style.left = `${Math.max(0, Math.min(parseFloat(el.style.left), $('windowArea').clientWidth - el.offsetWidth))}px`;
      if (el.style.top.endsWith('px')) el.style.top = `${Math.max(0, Math.min(parseFloat(el.style.top), $('windowArea').clientHeight - 90))}px`;
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stopMusic(); });
  const session = read('cofre_os_session_v3', null, 'sessionStorage');
  if (session?.unlocked) { unlocked = true; lastAttempts = Number(session.attempts) || 1; setScreen('desktop'); }
  else setScreen('welcome');
})();
