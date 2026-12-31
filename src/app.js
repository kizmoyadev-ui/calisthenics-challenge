import {
  EXERCISES,
  WEEK_CONFIG,
  INTENSITY_PRESETS,
  MONTH_PLAN,
  buildDayTimeline
} from './data/program.js';
import {
  loadLocalSync,
  loadFromIndexedDb,
  saveDual,
  requestPersistentStorage
} from './storage.js';
import { ExerciseAnimator } from './animator.js';

const TOTAL_SEC = 900;

// =========================================================================
// 1. PERSISTENT MONTHLY STORAGE (localStorage + IndexedDB Dual Layer)
// =========================================================================
function getCurrentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function shiftMonthKey(monthKey, delta) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function formatMonthLabel(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return `${y}년 ${m}월`;
}

const store = loadLocalSync();

function saveStore() {
  store.updatedAt = saveDual(store);
}

function ensureMonth(monthKey) {
  if (!store.months[monthKey]) {
    store.months[monthKey] = {
      completedDays: {},
      checkedSteps: {}
    };
  }
  return store.months[monthKey];
}

function getSuggestedDay(monthKey) {
  const m = ensureMonth(monthKey);
  for (let d = 1; d <= 30; d++) {
    if (!m.completedDays[String(d)]) return d;
  }
  return 30;
}

// Recover from IndexedDB if iOS Safari cleared localStorage or if IndexedDB is newer
async function hydrateFromIndexedDb() {
  const idbData = await loadFromIndexedDb();
  if (idbData && typeof idbData === 'object') {
    const localHasData = Object.keys(store.months || {}).length > 0;
    const idbHasData = Object.keys(idbData.months || {}).length > 0;
    const idbNewer = (idbData.updatedAt || 0) > (store.updatedAt || 0);
    if (idbHasData && (!localHasData || idbNewer)) {
      store.months = idbData.months || {};
      store.intensity = idbData.intensity || store.intensity;
      store.theme = idbData.theme || store.theme;
      store.updatedAt = idbData.updatedAt || Date.now();
      saveDual(store);
      appState.intensity = store.intensity;
      appState.selectedDay = getSuggestedDay(appState.monthKey);
      applyTheme(store.theme);
      renderCurrentView();
    }
  }

  const persisted = await requestPersistentStorage();
  const statusEl = document.getElementById('storage-persist-status');
  if (statusEl) {
    statusEl.textContent = persisted
      ? '영구 저장 승인됨 (IndexedDB + localStorage 이중 백업)'
      : 'IndexedDB + localStorage 이중 백업 활성화됨';
  }
}

// =========================================================================
// 2. iOS SAFARI AUDIO UNLOCK & WAKE LOCK HELPERS
// =========================================================================
let audioCtx = null;
let audioUnlocked = false;
let wakeLock = null;

// Must be called synchronously inside a user tap handler for iOS Safari
function unlockAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (!audioUnlocked) {
      const buffer = audioCtx.createBuffer(1, 1, 22050);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
      audioUnlocked = true;
    }
  } catch (_) {}
}

function playBeep(freq, ms, type = 'sine', vol = 0.16) {
  if (!appState.soundOn) return;
  try {
    if (!audioCtx) unlockAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + ms / 1000);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + ms / 1000);
  } catch (_) {}
}

function playPhaseSound(phase) {
  if (phase === 'work') {
    playBeep(660, 110, 'triangle', 0.18);
    setTimeout(() => playBeep(880, 190, 'triangle', 0.2), 115);
  } else if (phase === 'rest') {
    playBeep(500, 130, 'sine', 0.15);
    setTimeout(() => playBeep(400, 160, 'sine', 0.15), 135);
  } else if (phase === 'complete') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playBeep(f, i === 3 ? 360 : 130, 'triangle', 0.19), i * 135);
    });
  } else {
    playBeep(587.33, 150, 'sine', 0.16);
  }
}

function speak(text) {
  if (!appState.voiceOn) return;
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  } catch (_) {}
}

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch (_) {}
}

async function releaseWakeLock() {
  try {
    if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (_) {}
}

// =========================================================================
// 3. APP STATE
// =========================================================================
const initialMonth = getCurrentMonthKey();
const appState = {
  activeNav: 'today',
  monthKey: initialMonth,
  selectedDay: getSuggestedDay(initialMonth),
  intensity: store.intensity || 'auto',
  importMode: 'merge',
  soundOn: true,
  voiceOn: false,
  todaySpeed: 1.0,
  libCategory: '전체',
  libExerciseId: 'squat',
  libSpeed: 1.0,
  modalSpeed: 1.0,
  playerSpeed: 1.0,
  // Live clock-accurate player state
  playerOpen: false,
  steps: [],
  stepIdx: 0,
  remSec: 30,
  stepEndTs: null,
  lastBeepSec: null,
  running: false,
  finished: false,
  timerId: null
};

let todayAnimator = null;
let libAnimator = null;
let playerAnimator = null;
let modalAnimator = null;

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function getActionableSteps(steps) {
  return steps.filter((s) => s.phase !== 'rest');
}

// =========================================================================
// 4. HEADER, THEME-COLOR SYNC & NAVIGATION
// =========================================================================
function updateMetaThemeColor() {
  const meta = document.getElementById('meta-theme-color');
  if (!meta) return;
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  const isLight = store.theme === 'light' || (store.theme === 'system' && prefersLight);
  meta.setAttribute('content', isLight ? '#f1f5f9' : '#0b1120');
}

function applyTheme(theme) {
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = theme === 'light' ? '라이트' : theme === 'dark' ? '다크' : '자동테마';
  updateMetaThemeColor();
}

function renderHeader() {
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  document.getElementById('hdr-month-badge').textContent = formatMonthLabel(appState.monthKey);
  document.getElementById('hdr-progress-badge').textContent = `${doneCount} / 30일`;
}

function renderCurrentView() {
  if (appState.activeNav === 'today') renderToday();
  else if (appState.activeNav === 'month') renderMonthView();
  else if (appState.activeNav === 'library') renderLibraryView();
  else if (appState.activeNav === 'stats') renderStatsView();
}

function switchNav(navId) {
  appState.activeNav = navId;
  ['today', 'month', 'library', 'stats'].forEach((id) => {
    document.getElementById(`view-${id}`).classList.toggle('hidden', id !== navId);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.setAttribute('data-active', String(btn.getAttribute('data-nav') === navId));
  });
  if (todayAnimator) todayAnimator.setPaused(navId !== 'today' || appState.playerOpen);
  if (libAnimator) libAnimator.setPaused(navId !== 'library');
  renderCurrentView();
}

// =========================================================================
// 5. TODAY VIEW (Live Lead Animation + Daily Checklist)
// =========================================================================
function renderToday() {
  renderHeader();
  const plan = MONTH_PLAN[appState.selectedDay - 1];
  const weekCfg = WEEK_CONFIG[plan.week];
  const m = ensureMonth(appState.monthKey);
  const dayKey = String(plan.day);
  const isDayDone = !!m.completedDays[dayKey];
  const checkedMap = m.checkedSteps[dayKey] || {};

  const timeline = buildDayTimeline(plan.day, appState.intensity);
  const actionable = getActionableSteps(timeline);
  const doneSteps = actionable.filter((s) => checkedMap[s.stepKey]).length;

  document.getElementById('today-day-pill').textContent = `DAY ${plan.day}`;
  document.getElementById('today-week-pill').textContent = `${plan.week}주차 · ${plan.tag}`;
  document.getElementById('today-done-pill').classList.toggle('hidden', !isDayDone);
  document.getElementById('today-title').textContent = plan.title;

  const preset = INTENSITY_PRESETS[appState.intensity] || INTENSITY_PRESETS.auto;
  const wSec = preset.id === 'auto' ? weekCfg.workSec : preset.workSec;
  const rSec = preset.id === 'auto' ? weekCfg.restSec : preset.restSec;

  document.getElementById('today-meta').textContent = plan.isRecovery
    ? '총 15분 00초 · 액티브 리커버리 10동작 (75초 이완 / 15초 전환)'
    : `총 15분 00초 · 6동작 × 2라운드 · 운동 ${wSec}초 / 휴식 ${rSec}초`;

  // Live animated preview of today's lead exercise
  const leadId = plan.isRecovery ? plan.recovery[2] : plan.main[0];
  const leadEx = EXERCISES[leadId];
  if (!todayAnimator) {
    todayAnimator = new ExerciseAnimator(document.getElementById('today-anim-box'), {
      speed: appState.todaySpeed,
      onPhaseUpdate: (phase, breath) => {
        const mEl = document.getElementById('today-motion-pill');
        const bEl = document.getElementById('today-breath-pill');
        if (mEl) mEl.textContent = phase || '자세 가이드';
        if (bEl) bEl.textContent = breath || '호흡 유지';
      }
    });
  }
  todayAnimator.setPaused(appState.activeNav !== 'today' || appState.playerOpen);
  todayAnimator.setExercise(leadEx.anim, leadEx.muscles);
  todayAnimator.setSpeed(appState.todaySpeed);
  document.getElementById('today-preview-label').textContent = `대표 동작 미리보기 · ${leadEx.name}`;
  document.getElementById('btn-today-speed').textContent = `${appState.todaySpeed.toFixed(1)}x`;

  const intBar = document.getElementById('intensity-bar');
  if (plan.isRecovery) {
    intBar.innerHTML = `<span class="pill">회복일 · 관절과 근육을 천천히 풀어주세요</span>`;
  } else {
    intBar.innerHTML = Object.values(INTENSITY_PRESETS).map((p) => `
      <button class="chip" data-intensity="${p.id}" data-active="${appState.intensity === p.id}">
        ${p.label}
      </button>
    `).join('');
    intBar.querySelectorAll('[data-intensity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.intensity = btn.getAttribute('data-intensity');
        store.intensity = appState.intensity;
        saveStore();
        renderToday();
      });
    });
  }

  const pct = actionable.length ? Math.round((doneSteps / actionable.length) * 100) : 0;
  document.getElementById('today-check-stat').textContent = `${doneSteps} / ${actionable.length} 완료 (${pct}%)`;
  document.getElementById('today-check-bar').style.width = `${pct}%`;

  const toggleBtn = document.getElementById('btn-toggle-day-complete');
  toggleBtn.textContent = isDayDone ? '완료 해제' : '오늘 완료 체크';

  const listEl = document.getElementById('today-checklist');
  let html = '';
  let lastGroup = '';

  actionable.forEach((step) => {
    const groupTitle = plan.isRecovery
      ? '액티브 리커버리 & 전신 스트레칭 (15분)'
      : step.phase === 'warmup'
        ? '1단계 · 워밍업 (1분 30초)'
        : step.phase === 'work'
          ? `2단계 · 메인 서킷 ${step.round}라운드 (6분)`
          : '3단계 · 쿨다운 스트레칭 (1분 30초)';

    if (groupTitle !== lastGroup) {
      lastGroup = groupTitle;
      html += `<div style="font-size:12px; font-weight:700; color:var(--primary); margin-top:6px;">${groupTitle}</div>`;
    }

    const checked = !!checkedMap[step.stepKey];
    html += `
      <div class="ex-item" data-done="${checked}">
        <button class="check-btn" data-check-key="${step.stepKey}" data-checked="${checked}" aria-label="${step.title} 완료 체크">
          ${checked ? '✓' : ''}
        </button>
        <div style="flex:1; min-width:0; cursor:pointer;" data-open-ex="${step.exerciseId}">
          <div style="font-size:13.5px; font-weight:700; ${checked ? 'text-decoration:line-through; opacity:0.75;' : ''}">
            ${step.title}
          </div>
          <div class="muted" style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${step.duration}초 · ${step.target}
          </div>
        </div>
        <button class="btn btn-sm" data-open-ex="${step.exerciseId}">자세 ▶</button>
      </div>
    `;
  });

  listEl.innerHTML = html;

  listEl.querySelectorAll('[data-check-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-check-key');
      if (!m.checkedSteps[dayKey]) m.checkedSteps[dayKey] = {};
      m.checkedSteps[dayKey][k] = !m.checkedSteps[dayKey][k];

      const allDone = actionable.every((s) => m.checkedSteps[dayKey][s.stepKey]);
      if (allDone) m.completedDays[dayKey] = true;
      saveStore();
      renderToday();
    });
  });

  listEl.querySelectorAll('[data-open-ex]').forEach((el) => {
    el.addEventListener('click', () => openDetailModal(el.getAttribute('data-open-ex')));
  });
}

// =========================================================================
// 6. MONTH VIEW
// =========================================================================
function renderMonthView() {
  renderHeader();
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  const pct = Math.round((doneCount / 30) * 100);

  document.getElementById('month-label').textContent = formatMonthLabel(appState.monthKey);
  document.getElementById('month-progress-fill').style.width = `${pct}%`;
  document.getElementById('month-summary-left').textContent = `${doneCount} / 30일 완주 (${pct}%)`;

  const weeksBox = document.getElementById('month-weeks-container');
  const groups = [
    { label: WEEK_CONFIG[1].title, days: MONTH_PLAN.slice(0, 7) },
    { label: WEEK_CONFIG[2].title, days: MONTH_PLAN.slice(7, 14) },
    { label: WEEK_CONFIG[3].title, days: MONTH_PLAN.slice(14, 21) },
    { label: WEEK_CONFIG[4].title, days: MONTH_PLAN.slice(21, 30) }
  ];

  weeksBox.innerHTML = groups.map((g) => `
    <div style="display:flex; flex-direction:column; gap:6px;">
      <div style="font-size:12px; font-weight:700; color:var(--muted-foreground);">${g.label}</div>
      <div class="cal-grid">
        ${g.days.map((d) => {
          const isDone = !!m.completedDays[String(d.day)];
          const isSel = d.day === appState.selectedDay;
          return `
            <button class="day-tile" data-cal-day="${d.day}" data-done="${isDone}" data-selected="${isSel}" data-recovery="${d.isRecovery}">
              <span class="mono" style="font-size:13px; font-weight:800;">${d.day}</span>
              <span style="font-size:12px; color:${isDone ? 'var(--success)' : 'var(--muted-foreground)'}; font-weight:600;">
                ${isDone ? '완료 ✓' : d.tag}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  weeksBox.querySelectorAll('[data-cal-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.selectedDay = Number(btn.getAttribute('data-cal-day'));
      renderMonthView();
    });
  });

  const plan = MONTH_PLAN[appState.selectedDay - 1];
  const isDone = !!m.completedDays[String(plan.day)];
  const preview = document.getElementById('month-day-preview');
  const exIds = plan.isRecovery ? plan.recovery.slice(0, 6) : plan.main;
  const exNames = exIds.map((id) => EXERCISES[id].name);

  preview.innerHTML = `
    <div class="row-between">
      <div class="row-wrap">
        <span class="pill pill-primary mono">DAY ${plan.day}</span>
        <span class="pill">${plan.tag}</span>
        ${isDone ? '<span class="pill pill-success">완료됨 ✓</span>' : ''}
      </div>
      <span class="mono muted" style="font-size:12px;">15:00</span>
    </div>
    <div>
      <div style="font-size:16px; font-weight:800;">${plan.title}</div>
      <div class="muted" style="font-size:12px; margin-top:4px;">
        핵심 동작: ${exNames.join(' · ')}
      </div>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <button id="btn-cal-open-today" class="btn btn-primary">이 날짜 운동 열기</button>
      <button id="btn-cal-toggle-done" class="btn">${isDone ? '완료 취소' : '완료로 체크'}</button>
    </div>
  `;

  document.getElementById('btn-cal-open-today').addEventListener('click', () => switchNav('today'));
  document.getElementById('btn-cal-toggle-done').addEventListener('click', () => {
    m.completedDays[String(plan.day)] = !m.completedDays[String(plan.day)];
    saveStore();
    renderMonthView();
  });
}

// =========================================================================
// 7. ANIMATED EXERCISE LIBRARY VIEW
// =========================================================================
const LIB_CATEGORIES = ['전체', '하체', '상체 밀기', '등·자세', '코어', '전신·유산소', '스트레칭'];

function renderLibraryView() {
  if (!libAnimator) {
    libAnimator = new ExerciseAnimator(document.getElementById('lib-anim-box'), {
      speed: appState.libSpeed,
      onPhaseUpdate: (phase, breath) => {
        const pEl = document.getElementById('lib-phase-pill');
        const bEl = document.getElementById('lib-breath-pill');
        if (pEl) pEl.textContent = phase || '움직임 가이드';
        if (bEl) bEl.textContent = breath || '호흡 유지';
      }
    });
  }

  libAnimator.setPaused(false);
  const ex = EXERCISES[appState.libExerciseId] || EXERCISES.squat;
  libAnimator.setExercise(ex.anim, ex.muscles);
  libAnimator.setSpeed(appState.libSpeed);
  document.getElementById('btn-lib-speed').textContent = `${appState.libSpeed.toFixed(1)}x`;

  document.getElementById('lib-ex-name').textContent = `${ex.name} (${ex.en})`;
  document.getElementById('lib-ex-target').textContent = `타겟: ${ex.target} · 호흡: ${ex.breath}`;
  document.getElementById('lib-ex-cat').textContent = ex.category;
  document.getElementById('lib-ex-cues').innerHTML = ex.cues.map((c) => `<li>${c}</li>`).join('');
  document.getElementById('lib-ex-avoid').textContent = ex.avoid ? `주의: ${ex.avoid}` : '';

  const filtersEl = document.getElementById('lib-filters');
  filtersEl.innerHTML = LIB_CATEGORIES.map((cat) => `
    <button class="chip" data-lib-cat="${cat}" data-active="${appState.libCategory === cat}">${cat}</button>
  `).join('');
  filtersEl.querySelectorAll('[data-lib-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.libCategory = btn.getAttribute('data-lib-cat');
      renderLibraryView();
    });
  });

  const items = Object.values(EXERCISES).filter((e) => e.id !== 'rest' && (appState.libCategory === '전체' || e.category === appState.libCategory));
  const listEl = document.getElementById('lib-list');
  listEl.innerHTML = items.map((e) => `
    <button class="btn" data-lib-ex="${e.id}"
      style="justify-content:flex-start; text-align:left; flex-direction:column; align-items:flex-start; gap:2px; padding:9px 10px; ${e.id === appState.libExerciseId ? 'border-color:var(--primary); background:color-mix(in srgb, var(--primary) 14%, var(--content));' : ''}">
      <span style="font-size:12.5px; font-weight:700;">${e.name}</span>
      <span class="muted" style="font-size:12px;">${e.category}</span>
    </button>
  `).join('');

  listEl.querySelectorAll('[data-lib-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.libExerciseId = btn.getAttribute('data-lib-ex');
      renderLibraryView();
    });
  });
}

// =========================================================================
// 8. STATS VIEW
// =========================================================================
function calcStreak(completedMap) {
  let maxS = 0;
  let cur = 0;
  for (let d = 1; d <= 30; d++) {
    if (completedMap[String(d)]) {
      cur++;
      if (cur > maxS) maxS = cur;
    } else {
      cur = 0;
    }
  }
  return maxS;
}

function renderStatsView() {
  renderHeader();
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  const streak = calcStreak(m.completedDays);

  let allMonthsDone = 0;
  Object.values(store.months).forEach((mo) => {
    allMonthsDone += Object.values(mo.completedDays || {}).filter(Boolean).length;
  });

  document.getElementById('stat-done-days').textContent = `${doneCount} / 30`;
  document.getElementById('stat-streak').textContent = `${streak}일`;
  document.getElementById('stat-total-mins').textContent = `${allMonthsDone * 15}분`;

  const keys = Object.keys(store.months).sort().reverse();
  if (!keys.includes(appState.monthKey)) keys.unshift(appState.monthKey);

  const histEl = document.getElementById('monthly-history-list');
  histEl.innerHTML = keys.map((mk) => {
    const cnt = Object.values((store.months[mk] && store.months[mk].completedDays) || {}).filter(Boolean).length;
    const pct = Math.round((cnt / 30) * 100);
    return `
      <div style="display:flex; flex-direction:column; gap:4px;">
        <div class="row-between" style="font-size:12px;">
          <strong style="${mk === appState.monthKey ? 'color:var(--primary);' : ''}">${formatMonthLabel(mk)}</strong>
          <span class="mono muted">${cnt} / 30일 (${pct}%)</span>
        </div>
        <div class="progress-track" style="height:6px;">
          <div class="progress-fill" style="width:${pct}%; background:var(--success);"></div>
        </div>
      </div>
    `;
  }).join('');
}

// =========================================================================
// 9. POSTURE DETAIL MODAL
// =========================================================================
function openDetailModal(exId) {
  const ex = EXERCISES[exId];
  if (!ex) return;
  document.getElementById('detail-modal').classList.remove('hidden');

  if (!modalAnimator) {
    modalAnimator = new ExerciseAnimator(document.getElementById('modal-anim-box'), {
      speed: appState.modalSpeed,
      onPhaseUpdate: (phase, breath) => {
        document.getElementById('modal-motion-pill').textContent = phase || '자세 가이드';
        document.getElementById('modal-breath-pill').textContent = breath || ex.breath;
      }
    });
  }
  modalAnimator.setPaused(false);
  modalAnimator.setExercise(ex.anim, ex.muscles);
  modalAnimator.setSpeed(appState.modalSpeed);

  document.getElementById('btn-modal-speed').textContent = `${appState.modalSpeed.toFixed(1)}x`;
  document.getElementById('modal-ex-name').textContent = ex.name;
  document.getElementById('modal-ex-en').textContent = ex.en;
  document.getElementById('modal-ex-target').textContent = `타겟: ${ex.target}`;
  document.getElementById('modal-ex-cues').innerHTML = ex.cues.map((c) => `<li>${c}</li>`).join('');
  document.getElementById('modal-ex-avoid').textContent = ex.avoid ? `주의: ${ex.avoid}` : '';
}

function closeDetailModal() {
  document.getElementById('detail-modal').classList.add('hidden');
  if (modalAnimator) modalAnimator.setPaused(true);
}

// =========================================================================
// 10. FULLSCREEN 15-MIN LIVE WORKOUT PLAYER (Drift-Free Clock Engine)
// =========================================================================
function openWorkoutPlayer() {
  unlockAudio(); // Unlock iOS Safari audio immediately on tap
  appState.steps = buildDayTimeline(appState.selectedDay, appState.intensity);
  appState.stepIdx = 0;
  appState.remSec = appState.steps[0].duration;
  appState.stepEndTs = null;
  appState.lastBeepSec = null;
  appState.running = false;
  appState.finished = false;
  appState.playerOpen = true;

  if (todayAnimator) todayAnimator.setPaused(true);
  document.getElementById('workout-overlay').classList.remove('hidden');

  if (!playerAnimator) {
    playerAnimator = new ExerciseAnimator(document.getElementById('player-anim-box'), {
      speed: appState.playerSpeed,
      onPhaseUpdate: (phase, breath) => {
        const mEl = document.getElementById('player-motion-pill');
        const bEl = document.getElementById('player-breath-pill');
        if (mEl) mEl.textContent = phase || '움직임';
        if (bEl) bEl.textContent = breath || '호흡 유지';
      }
    });
  }
  playerAnimator.setPaused(false);
  renderPlayer();
}

function stopPlayerTimer() {
  if (appState.timerId !== null) {
    clearInterval(appState.timerId);
    appState.timerId = null;
  }
  if (appState.running && appState.stepEndTs) {
    appState.remSec = Math.max(0, Math.ceil((appState.stepEndTs - Date.now()) / 1000));
  }
  appState.stepEndTs = null;
  appState.running = false;
  releaseWakeLock();
}

function closeWorkoutPlayer() {
  stopPlayerTimer();
  appState.playerOpen = false;
  document.getElementById('workout-overlay').classList.add('hidden');
  if (playerAnimator) playerAnimator.setPaused(true);
  renderToday();
}

function markStepChecked(step) {
  if (!step || step.phase === 'rest') return;
  const m = ensureMonth(appState.monthKey);
  const dk = String(appState.selectedDay);
  if (!m.checkedSteps[dk]) m.checkedSteps[dk] = {};
  m.checkedSteps[dk][step.stepKey] = true;
  saveStore();
}

function renderPlayer() {
  const step = appState.steps[appState.stepIdx];
  const nextStep = appState.steps[appState.stepIdx + 1];
  const elapsed = appState.finished ? TOTAL_SEC : step.startSec + (step.duration - appState.remSec);

  document.getElementById('player-phase-badge').textContent = `DAY ${appState.selectedDay} · ${step.phaseLabel}`;
  document.getElementById('player-elapsed').textContent = fmtTime(elapsed);
  document.getElementById('player-overall-bar').style.width = `${Math.min(100, (elapsed / TOTAL_SEC) * 100)}%`;
  document.getElementById('player-step-count').textContent = `${appState.stepIdx + 1} / ${appState.steps.length}`;
  document.getElementById('player-type-label').textContent = step.typeLabel;
  document.getElementById('player-timer').textContent = fmtTime(appState.remSec);

  const stepPct = step.duration > 0 ? (appState.remSec / step.duration) * 100 : 0;
  const stepBar = document.getElementById('player-step-bar');
  stepBar.style.width = `${stepPct}%`;
  stepBar.style.background = step.phase === 'rest'
    ? 'var(--warning)'
    : step.phase === 'cooldown'
      ? 'var(--success)'
      : 'var(--primary)';

  document.getElementById('player-ex-title').textContent = step.title;
  document.getElementById('player-ex-target').textContent = step.target;
  document.getElementById('player-ex-cue').textContent = step.cues.join(' ');
  document.getElementById('player-next-name').textContent = nextStep ? `${nextStep.title} (${nextStep.duration}초)` : '15분 완주!';

  document.getElementById('btn-player-toggle').textContent = appState.finished
    ? '다시 시작'
    : appState.running
      ? '일시정지'
      : elapsed > 0
        ? '이어서 시작'
        : '운동 시작';

  document.getElementById('player-complete-card').classList.toggle('hidden', !appState.finished);

  if (playerAnimator && playerAnimator.animKey !== step.anim) {
    playerAnimator.setExercise(step.anim, step.muscles);
  }
}

function tickClock() {
  if (!appState.running || appState.stepEndTs === null) return;
  const now = Date.now();
  let remainingMs = appState.stepEndTs - now;

  // Catch up cleanly across step boundaries (even after returning from background/lock screen)
  let advanced = false;
  while (remainingMs <= 0 && appState.running) {
    markStepChecked(appState.steps[appState.stepIdx]);
    if (appState.stepIdx < appState.steps.length - 1) {
      appState.stepIdx += 1;
      const nxt = appState.steps[appState.stepIdx];
      appState.stepEndTs += nxt.duration * 1000;
      remainingMs = appState.stepEndTs - now;
      appState.lastBeepSec = null;
      advanced = true;
    } else {
      appState.remSec = 0;
      appState.finished = true;
      stopPlayerTimer();
      const m = ensureMonth(appState.monthKey);
      m.completedDays[String(appState.selectedDay)] = true;
      saveStore();
      playPhaseSound('complete');
      speak('오늘의 15분 칼리스테닉스 챌린지를 완주했습니다!');
      renderPlayer();
      return;
    }
  }

  const nextRemSec = Math.max(1, Math.ceil(remainingMs / 1000));
  if (advanced) {
    const cur = appState.steps[appState.stepIdx];
    playPhaseSound(cur.phase);
    speak(cur.phase === 'rest' ? `휴식 ${cur.duration}초. ${cur.en}` : `${cur.title}, ${cur.duration}초`);
  }

  if (nextRemSec !== appState.remSec || advanced) {
    appState.remSec = nextRemSec;
    if (nextRemSec <= 3 && nextRemSec >= 1 && appState.lastBeepSec !== nextRemSec) {
      appState.lastBeepSec = nextRemSec;
      playBeep(780, 90, 'sine', 0.16);
    }
    renderPlayer();
  }
}

function startPlayerTimer() {
  unlockAudio(); // Guarantee iOS Safari audio context is awake on tap
  if (appState.finished) {
    appState.stepIdx = 0;
    appState.remSec = appState.steps[0].duration;
    appState.finished = false;
  }
  if (appState.running) return;
  appState.running = true;
  appState.stepEndTs = Date.now() + appState.remSec * 1000;
  appState.lastBeepSec = null;
  requestWakeLock();

  const cur = appState.steps[appState.stepIdx];
  if (appState.remSec === cur.duration) {
    playPhaseSound(cur.phase);
    speak(`${cur.title}, ${cur.duration}초 시작`);
  }

  appState.timerId = setInterval(tickClock, 200);
  renderPlayer();
}

function jumpPlayerStep(idx) {
  unlockAudio();
  const clamped = Math.max(0, Math.min(appState.steps.length - 1, idx));
  appState.stepIdx = clamped;
  appState.remSec = appState.steps[clamped].duration;
  appState.lastBeepSec = null;
  appState.finished = false;
  if (appState.running) {
    appState.stepEndTs = Date.now() + appState.remSec * 1000;
    playPhaseSound(appState.steps[clamped].phase);
  }
  renderPlayer();
}

// Re-sync clock, audio, and Wake Lock immediately when iPhone returns from background
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (appState.running) {
      requestWakeLock();
      tickClock();
    }
  }
});

// =========================================================================
// 11. EVENT LISTENERS & PWA REGISTRATION
// =========================================================================
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchNav(btn.getAttribute('data-nav')));
});

document.getElementById('btn-theme').addEventListener('click', () => {
  const order = ['system', 'dark', 'light'];
  const next = order[(order.indexOf(store.theme) + 1) % order.length];
  store.theme = next;
  saveStore();
  applyTheme(next);
});

document.getElementById('btn-day-prev').addEventListener('click', () => {
  appState.selectedDay = appState.selectedDay > 1 ? appState.selectedDay - 1 : 30;
  renderToday();
});
document.getElementById('btn-day-next').addEventListener('click', () => {
  appState.selectedDay = appState.selectedDay < 30 ? appState.selectedDay + 1 : 1;
  renderToday();
});

document.getElementById('btn-today-speed').addEventListener('click', () => {
  appState.todaySpeed = appState.todaySpeed === 1.0 ? 0.5 : 1.0;
  renderToday();
});

document.getElementById('btn-start-workout').addEventListener('click', openWorkoutPlayer);

document.getElementById('btn-toggle-day-complete').addEventListener('click', () => {
  const m = ensureMonth(appState.monthKey);
  const dk = String(appState.selectedDay);
  const nextVal = !m.completedDays[dk];
  m.completedDays[dk] = nextVal;
  if (nextVal) {
    const timeline = buildDayTimeline(appState.selectedDay, appState.intensity);
    if (!m.checkedSteps[dk]) m.checkedSteps[dk] = {};
    getActionableSteps(timeline).forEach((s) => { m.checkedSteps[dk][s.stepKey] = true; });
  }
  saveStore();
  renderToday();
});

document.getElementById('btn-month-prev').addEventListener('click', () => {
  appState.monthKey = shiftMonthKey(appState.monthKey, -1);
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  renderMonthView();
});
document.getElementById('btn-month-next').addEventListener('click', () => {
  appState.monthKey = shiftMonthKey(appState.monthKey, 1);
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  renderMonthView();
});
document.getElementById('btn-month-current').addEventListener('click', () => {
  appState.monthKey = getCurrentMonthKey();
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  renderMonthView();
});

document.getElementById('btn-lib-speed').addEventListener('click', () => {
  appState.libSpeed = appState.libSpeed === 1.0 ? 0.5 : 1.0;
  renderLibraryView();
});
document.getElementById('btn-modal-speed').addEventListener('click', () => {
  appState.modalSpeed = appState.modalSpeed === 1.0 ? 0.5 : 1.0;
  if (modalAnimator) modalAnimator.setSpeed(appState.modalSpeed);
  document.getElementById('btn-modal-speed').textContent = `${appState.modalSpeed.toFixed(1)}x`;
});
document.getElementById('btn-player-speed').addEventListener('click', () => {
  appState.playerSpeed = appState.playerSpeed === 1.0 ? 0.5 : 1.0;
  if (playerAnimator) playerAnimator.setSpeed(appState.playerSpeed);
  document.getElementById('btn-player-speed').textContent = `${appState.playerSpeed.toFixed(1)}x`;
});

document.getElementById('btn-close-modal').addEventListener('click', closeDetailModal);
document.getElementById('detail-modal').addEventListener('click', (e) => {
  if (e.target.id === 'detail-modal') closeDetailModal();
});

document.getElementById('btn-close-player').addEventListener('click', closeWorkoutPlayer);
document.getElementById('btn-player-toggle').addEventListener('click', () => {
  if (appState.running) { stopPlayerTimer(); renderPlayer(); }
  else startPlayerTimer();
});
document.getElementById('btn-player-prev').addEventListener('click', () => jumpPlayerStep(appState.stepIdx - 1));
document.getElementById('btn-player-next').addEventListener('click', () => jumpPlayerStep(appState.stepIdx + 1));
document.getElementById('btn-player-reset').addEventListener('click', () => {
  stopPlayerTimer();
  appState.stepIdx = 0;
  appState.remSec = appState.steps[0].duration;
  appState.lastBeepSec = null;
  appState.finished = false;
  renderPlayer();
});
document.getElementById('btn-player-sound').addEventListener('click', () => {
  unlockAudio();
  appState.soundOn = !appState.soundOn;
  document.getElementById('btn-player-sound').textContent = appState.soundOn ? '효과음 ON' : '효과음 OFF';
  if (appState.soundOn) playBeep(660, 100, 'sine', 0.14);
});
document.getElementById('btn-player-voice').addEventListener('click', () => {
  unlockAudio();
  appState.voiceOn = !appState.voiceOn;
  document.getElementById('btn-player-voice').textContent = appState.voiceOn ? '음성 ON' : '음성 OFF';
  if (appState.voiceOn) speak('음성 안내가 켜졌습니다');
});
document.getElementById('btn-finish-close').addEventListener('click', () => {
  closeWorkoutPlayer();
  switchNav('month');
});

// Multi-Device Export (AirDrop / Web Share / JSON File / Compact Code) & Merge/Overwrite Import
function showSyncStatus(msg, isError = false) {
  const el = document.getElementById('sync-status-msg');
  if (!el) return;
  el.textContent = msg;
  el.style.color = isError ? 'var(--error)' : 'var(--success)';
  el.style.borderColor = isError ? 'var(--error)' : 'var(--success)';
  el.classList.remove('hidden');
}

function buildBackupPayload() {
  return {
    app: 'calisthenics-15m',
    version: 1,
    exportedAt: new Date().toISOString(),
    months: store.months || {},
    intensity: store.intensity || 'auto',
    theme: store.theme || 'system'
  };
}

function encodeSyncCode(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return `CAL15:${btoa(bin)}`;
}

function parseIncomingBackup(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) throw new Error('EMPTY');
  let jsonStr = trimmed;
  if (trimmed.startsWith('CAL15:')) {
    const b64 = trimmed.slice(6).replace(/\s+/g, '');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    jsonStr = new TextDecoder().decode(bytes);
  }
  const parsed = JSON.parse(jsonStr);
  if (!parsed || typeof parsed !== 'object' || !parsed.months || typeof parsed.months !== 'object') {
    throw new Error('INVALID_SCHEMA');
  }
  return parsed;
}

function countAllCompletedDays(monthsObj) {
  let total = 0;
  Object.values(monthsObj || {}).forEach((mo) => {
    total += Object.values((mo && mo.completedDays) || {}).filter(Boolean).length;
  });
  return total;
}

function applyImportedBackup(parsed, mode) {
  const beforeTotal = countAllCompletedDays(store.months);

  if (mode === 'overwrite') {
    store.months = parsed.months || {};
    if (parsed.intensity) store.intensity = parsed.intensity;
    if (parsed.theme) store.theme = parsed.theme;
  } else {
    // Union Merge: preserves all completed days & checked exercises from both devices
    const incomingMonths = parsed.months || {};
    Object.keys(incomingMonths).forEach((mk) => {
      const inc = incomingMonths[mk] || {};
      const dst = ensureMonth(mk);

      const incDays = inc.completedDays || {};
      Object.keys(incDays).forEach((dk) => {
        if (incDays[dk]) dst.completedDays[dk] = true;
      });

      const incSteps = inc.checkedSteps || {};
      Object.keys(incSteps).forEach((dk) => {
        if (!dst.checkedSteps[dk]) dst.checkedSteps[dk] = {};
        const stepMap = incSteps[dk] || {};
        Object.keys(stepMap).forEach((sk) => {
          if (stepMap[sk]) dst.checkedSteps[dk][sk] = true;
        });
      });
    });
  }

  saveStore();
  appState.intensity = store.intensity || 'auto';
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  applyTheme(store.theme || 'system');
  renderStatsView();

  const afterTotal = countAllCompletedDays(store.months);
  const monthCnt = Object.keys(store.months).length;
  if (mode === 'overwrite') {
    showSyncStatus(`덮어쓰기 완료! 총 ${monthCnt}개월 · ${afterTotal}일 기록으로 교체했습니다.`);
  } else {
    const added = Math.max(0, afterTotal - beforeTotal);
    showSyncStatus(`병합 완료! 총 ${monthCnt}개월 · ${afterTotal}일 기록 반영됨 (신규 +${added}일)`);
  }
}

function downloadJsonFile(payload) {
  const jsonStr = JSON.stringify(payload, null, 2);
  const filename = `calisthenics-backup-${appState.monthKey}.json`;
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (_) {
    return false;
  }
}

document.querySelectorAll('[data-import-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    appState.importMode = btn.getAttribute('data-import-mode');
    document.querySelectorAll('[data-import-mode]').forEach((b) => {
      b.setAttribute('data-active', String(b.getAttribute('data-import-mode') === appState.importMode));
    });
  });
});

document.getElementById('btn-share-airdrop').addEventListener('click', async () => {
  const payload = buildBackupPayload();
  const jsonStr = JSON.stringify(payload, null, 2);
  const filename = `calisthenics-backup-${appState.monthKey}.json`;

  try {
    if (typeof navigator.share === 'function') {
      const file = new File([jsonStr], filename, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: '15분 칼리스테닉스 운동 기록 백업',
          text: `${formatMonthLabel(appState.monthKey)} 운동 기록 파일입니다. 다른 기기에서 JSON 불러오기로 병합하세요.`,
          files: [file]
        });
        showSyncStatus('공유 시트(AirDrop 등)를 통해 기록을 전송했습니다.');
        return;
      }
      // Fallback: share compact sync code via iOS Share Sheet (AirDrop / Messages / Notes)
      const code = encodeSyncCode(payload);
      await navigator.share({
        title: '15분 칼리스테닉스 백업 코드',
        text: code
      });
      showSyncStatus('공유 시트로 백업 코드를 전송했습니다.');
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }

  // Fallback on non-HTTPS local HTTP or desktop without Web Share
  const code = encodeSyncCode(payload);
  const copied = await copyTextSafe(code);
  downloadJsonFile(payload);
  showSyncStatus(
    copied
      ? '현재 주소(HTTP)에서는 AirDrop 시트가 제한되어 JSON 파일 저장 + 백업 코드 복사로 대체했습니다. (HTTPS 배포 시 AirDrop 바로 작동)'
      : 'JSON 파일을 저장했습니다. (HTTPS 배포 시 아이폰 AirDrop 공유 시트가 바로 열립니다)'
  );
});

document.getElementById('btn-export-data').addEventListener('click', () => {
  downloadJsonFile(buildBackupPayload());
  showSyncStatus(`calisthenics-backup-${appState.monthKey}.json 파일을 저장했습니다.`);
});

document.getElementById('btn-copy-code').addEventListener('click', async () => {
  const code = encodeSyncCode(buildBackupPayload());
  const ok = await copyTextSafe(code);
  if (ok) {
    showSyncStatus('백업 코드를 복사했습니다! 다른 기기에서 붙여넣기 후 불러오기를 누르세요.');
  } else {
    document.getElementById('input-sync-code').value = code;
    showSyncStatus('아래 입력창에 백업 코드를 표시했습니다. 전체 선택해 복사하세요.');
  }
});

document.getElementById('btn-apply-code').addEventListener('click', () => {
  const ta = document.getElementById('input-sync-code');
  try {
    const parsed = parseIncomingBackup(ta.value);
    applyImportedBackup(parsed, appState.importMode);
    ta.value = '';
  } catch (_) {
    showSyncStatus('올바른 백업 코드(CAL15:...) 또는 JSON 형식이 아닙니다.', true);
  }
});

document.getElementById('input-import-data').addEventListener('change', (e) => {
  const input = e.target;
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = parseIncomingBackup(String(reader.result));
      applyImportedBackup(parsed, appState.importMode);
    } catch (_) {
      showSyncStatus('올바른 백업 JSON 파일이 아닙니다.', true);
    } finally {
      input.value = '';
    }
  };
  reader.readAsText(file);
});

document.getElementById('btn-reset-month').addEventListener('click', () => {
  if (confirm(`${formatMonthLabel(appState.monthKey)} 기록을 초기화할까요?`)) {
    delete store.months[appState.monthKey];
    saveStore();
    appState.selectedDay = 1;
    renderStatsView();
    showSyncStatus(`${formatMonthLabel(appState.monthKey)} 기록을 초기화했습니다.`);
  }
});

// PWA Install Prompt & Service Worker
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('btn-pwa-install').classList.remove('hidden');
});

document.getElementById('btn-pwa-install').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById('btn-pwa-install').classList.add('hidden');
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', updateMetaThemeColor);
}

// Init
applyTheme(store.theme);
renderToday();
hydrateFromIndexedDb();
