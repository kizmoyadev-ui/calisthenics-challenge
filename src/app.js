import {
  EXERCISES as BW_EXERCISES,
  WEEK_CONFIG,
  INTENSITY_PRESETS,
  MONTH_PLAN as BW_MONTH_PLAN,
  buildDayTimeline as buildBwDayTimeline
} from './data/program.js?v=13';
import {
  KB_EXERCISES,
  KB_MONTH_PLAN,
  buildKbDayTimeline
} from './data/kettlebell.js?v=13';
import {
  CARE_WEEK_CONFIG,
  CARE_EXERCISES_RESOLVED,
  CARE_MONTH_PLAN,
  buildCareDayTimeline
} from './data/lumbar_fatburn.js?v=13';
import {
  loadLocalSync,
  loadFromIndexedDb,
  saveDual,
  clearAllStorage,
  requestPersistentStorage
} from './storage.js?v=13';
import { ExerciseAnimator } from './animator.js?v=13';

const APP_VERSION = 'v2.3';
const TOTAL_SEC = 900;

const PROGRAMS = {
  care: {
    id: 'care',
    title: '15분 허리보호·뱃살 챌린지',
    shortLabel: '허리·뱃살 15분',
    exercises: CARE_EXERCISES_RESOLVED,
    monthPlan: CARE_MONTH_PLAN,
    weekConfig: CARE_WEEK_CONFIG,
    buildTimeline: buildCareDayTimeline,
    defaultLibEx: 'bird_dog',
    libCategories: ['전체', '허리·코어', '뱃살·유산소', '하체', '등·자세', '상체 밀기', '스트레칭'],
    storageField: 'careMonths'
  },
  bw: {
    id: 'bw',
    title: '15분 칼리스테닉스 챌린지',
    shortLabel: '칼리스테닉스 15분',
    exercises: BW_EXERCISES,
    monthPlan: BW_MONTH_PLAN,
    weekConfig: WEEK_CONFIG,
    buildTimeline: buildBwDayTimeline,
    defaultLibEx: 'archer_pushup',
    libCategories: ['전체', '스킬·플로우', '상체 밀기', '등·자세', '하체', '코어', '전신·유산소', '스트레칭'],
    storageField: 'months'
  },
  kb: {
    id: 'kb',
    title: '15분 하이브리드 벨 챌린지',
    shortLabel: '하이브리드 벨 15분',
    exercises: KB_EXERCISES,
    monthPlan: KB_MONTH_PLAN,
    weekConfig: WEEK_CONFIG,
    buildTimeline: buildKbDayTimeline,
    defaultLibEx: 'kb_chest_squeeze',
    libCategories: ['전체', '가슴', '이두·삼두', '어깨', '등·자세', '하체', '코어', '전신·유산소', '스트레칭'],
    storageField: 'kbMonths'
  }
};

function getProgram() {
  return PROGRAMS[appState.program] || PROGRAMS.care;
}

function getAllExerciseById(exId) {
  return getProgram().exercises[exId] || CARE_EXERCISES_RESOLVED[exId] || KB_EXERCISES[exId] || BW_EXERCISES[exId] || null;
}

// =========================================================================
// 1. MULTI-USER PROFILE STORE (localStorage + IndexedDB Dual Layer)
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

function makeProfileId() {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

const store = loadLocalSync();

function saveStore() {
  store.updatedAt = saveDual(store);
}

function hasAnyProfile() {
  return Object.keys(store.profiles || {}).length > 0;
}

function getActiveProfile() {
  if (!hasAnyProfile()) return null;
  if (store.activeProfileId && store.profiles[store.activeProfileId]) {
    return store.profiles[store.activeProfileId];
  }
  const firstId = Object.keys(store.profiles)[0];
  store.activeProfileId = firstId;
  return store.profiles[firstId];
}

function getActiveMonthsMap(programId = null, profileObj = null) {
  const prof = profileObj || getActiveProfile();
  if (!prof) return {};
  const field = (PROGRAMS[programId || appState.program] || PROGRAMS.care).storageField;
  if (!prof[field]) prof[field] = {};
  return prof[field];
}

function ensureMonth(monthKey, profileObj = null, programId = null) {
  const prof = profileObj || getActiveProfile();
  if (!prof) return { completedDays: {}, checkedSteps: {} };
  const field = (PROGRAMS[programId || appState.program] || PROGRAMS.care).storageField;
  if (!prof[field]) prof[field] = {};
  if (!prof[field][monthKey]) {
    prof[field][monthKey] = {
      completedDays: {},
      checkedSteps: {}
    };
  }
  return prof[field][monthKey];
}

function getSuggestedDay(monthKey) {
  const m = ensureMonth(monthKey);
  for (let d = 1; d <= 30; d++) {
    if (!m.completedDays[String(d)]) return d;
  }
  return 30;
}

function createProfile(name, avatar = '🔥', initialMonths = null, initialIntensity = 'auto', fixedId = null, initialKbMonths = null, initialCareMonths = null) {
  const id = fixedId && !store.profiles[fixedId] ? fixedId : makeProfileId();
  store.profiles[id] = {
    id,
    name: name.trim(),
    avatar: avatar || '🔥',
    intensity: initialIntensity || 'auto',
    activeProgram: 'care',
    months: initialMonths ? JSON.parse(JSON.stringify(initialMonths)) : {},
    kbMonths: initialKbMonths ? JSON.parse(JSON.stringify(initialKbMonths)) : {},
    careMonths: initialCareMonths ? JSON.parse(JSON.stringify(initialCareMonths)) : {}
  };
  store.activeProfileId = id;
  store.legacyMonths = null;
  saveStore();
  return store.profiles[id];
}

function selectProfile(profileId) {
  if (!store.profiles[profileId]) return;
  store.activeProfileId = profileId;
  saveStore();
  const prof = getActiveProfile();
  appState.program = (prof && prof.activeProgram && PROGRAMS[prof.activeProgram]) ? prof.activeProgram : (appState.program || 'care');
  appState.intensity = (prof && prof.intensity) || 'auto';
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  syncProgramButtons();
  renderCurrentView();
}

function findProfileByNameOrId(id, name) {
  if (id && store.profiles[id]) return store.profiles[id];
  const clean = String(name || '').trim().toLowerCase();
  if (!clean) return null;
  return Object.values(store.profiles).find((p) => p.name.trim().toLowerCase() === clean) || null;
}

// Recover from IndexedDB if iOS Safari cleared localStorage or if IndexedDB is newer
async function hydrateFromIndexedDb() {
  const idbData = await loadFromIndexedDb();
  if (idbData && typeof idbData === 'object') {
    const localCount = Object.keys(store.profiles || {}).length;
    const idbCount = Object.keys(idbData.profiles || {}).length;
    const idbHasLegacy = !!idbData.legacyMonths;
    const idbNewer = (idbData.updatedAt || 0) > (store.updatedAt || 0);

    if ((idbCount > 0 && (localCount === 0 || idbNewer)) || (localCount === 0 && !store.legacyMonths && idbHasLegacy)) {
      store.profiles = idbData.profiles || {};
      store.activeProfileId = idbData.activeProfileId || null;
      store.theme = idbData.theme || store.theme;
      store.legacyMonths = idbData.legacyMonths || store.legacyMonths;
      store.legacyIntensity = idbData.legacyIntensity || store.legacyIntensity;
      store.updatedAt = idbData.updatedAt || Date.now();
      saveDual(store);

      const prof = getActiveProfile();
      appState.intensity = (prof && prof.intensity) || 'auto';
      appState.selectedDay = getSuggestedDay(appState.monthKey);
      applyTheme(store.theme);
      renderCurrentView();

      if (hasAnyProfile()) {
        closeOnboardingModal();
      } else {
        openOnboardingModal({ mode: 'first' });
      }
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

function unlockAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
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
const initProfile = getActiveProfile();

const appState = {
  program: (initProfile && initProfile.activeProgram && PROGRAMS[initProfile.activeProgram]) ? initProfile.activeProgram : 'care',
  activeNav: 'today',
  monthKey: initialMonth,
  selectedDay: 1,
  intensity: (initProfile && initProfile.intensity) || 'auto',
  importMode: 'merge',
  onboardMode: 'first', // 'first' | 'add' | 'rename'
  onboardAvatar: '🔥',
  renameProfileId: null,
  modalExerciseId: null,
  soundOn: true,
  voiceOn: false,
  todaySpeed: 1.0,
  libCategory: '전체',
  libExerciseId: 'squat',
  libSpeed: 1.0,
  modalSpeed: 1.0,
  playerSpeed: 1.0,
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
appState.selectedDay = getSuggestedDay(initialMonth);
appState.libExerciseId = getProgram().defaultLibEx;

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
// 4. PROFILE ONBOARDING & FAMILY SWITCHER MODALS
// =========================================================================
function setAvatarSelection(emoji) {
  appState.onboardAvatar = emoji;
  document.querySelectorAll('#avatar-picker [data-avatar]').forEach((btn) => {
    btn.setAttribute('data-active', String(btn.getAttribute('data-avatar') === emoji));
  });
}

function openOnboardingModal({ mode = 'first', profileId = null } = {}) {
  appState.onboardMode = mode;
  appState.renameProfileId = profileId;

  const modal = document.getElementById('profile-onboard-modal');
  const title = document.getElementById('onboard-title');
  const subtitle = document.getElementById('onboard-subtitle');
  const cancelBtn = document.getElementById('btn-onboard-cancel');
  const submitBtn = document.getElementById('btn-onboard-submit');
  const legacyNote = document.getElementById('onboard-legacy-note');
  const importArea = document.getElementById('onboard-import-area');
  const input = document.getElementById('input-profile-name');
  const errEl = document.getElementById('onboard-error');

  errEl.classList.add('hidden');
  document.getElementById('onboard-code-box').classList.add('hidden');

  if (mode === 'first') {
    title.textContent = '환영합니다! 이름을 입력해 주세요';
    subtitle.textContent = '가족·사용자별로 운동 기록을 따로 저장하고 관리합니다';
    cancelBtn.classList.add('hidden');
    submitBtn.textContent = '이 이름으로 시작하기';
    legacyNote.classList.toggle('hidden', !store.legacyMonths);
    importArea.classList.remove('hidden');
    input.value = '';
    setAvatarSelection('🔥');
  } else if (mode === 'add') {
    title.textContent = '새 가족(사용자) 추가';
    subtitle.textContent = '이 기기에서 따로 기록할 가족 이름을 입력하세요';
    cancelBtn.classList.remove('hidden');
    submitBtn.textContent = '사용자 추가하기';
    legacyNote.classList.add('hidden');
    importArea.classList.remove('hidden');
    input.value = '';
    setAvatarSelection('🌟');
  } else if (mode === 'rename' && profileId && store.profiles[profileId]) {
    const p = store.profiles[profileId];
    title.textContent = '프로필 이름 · 아이콘 변경';
    subtitle.textContent = '변경된 이름은 다음 백업 파일에도 반영됩니다';
    cancelBtn.classList.remove('hidden');
    submitBtn.textContent = '변경 저장';
    legacyNote.classList.add('hidden');
    importArea.classList.add('hidden');
    input.value = p.name;
    setAvatarSelection(p.avatar || '🔥');
  }

  modal.classList.remove('hidden');
  setTimeout(() => input.focus(), 60);
}

function closeOnboardingModal() {
  document.getElementById('profile-onboard-modal').classList.add('hidden');
}

function openProfileManager() {
  renderProfileManager();
  document.getElementById('profile-manager-modal').classList.remove('hidden');
}

function closeProfileManager() {
  document.getElementById('profile-manager-modal').classList.add('hidden');
}

function renderProfileManager() {
  const listEl = document.getElementById('profile-list');
  const profiles = Object.values(store.profiles || {});
  const active = getActiveProfile();

  listEl.innerHTML = profiles.map((p) => {
    const isCurrent = active && p.id === active.id;
    const progMap = getActiveMonthsMap(appState.program, p);
    const mo = progMap[appState.monthKey] || { completedDays: {} };
    const done = Object.values(mo.completedDays || {}).filter(Boolean).length;
    const totalDone = countAllCompletedDays(p.careMonths || {}) + countAllCompletedDays(p.months || {}) + countAllCompletedDays(p.kbMonths || {});
    return `
      <div class="subcard" style="display:flex; align-items:center; justify-content:space-between; gap:8px; ${isCurrent ? 'border-color:var(--primary);' : ''}">
        <button data-select-profile="${p.id}" style="flex:1; background:none; border:none; color:var(--foreground); text-align:left; cursor:pointer; display:flex; align-items:center; gap:10px; padding:2px 0;">
          <span style="font-size:22px; line-height:1;">${p.avatar || '🔥'}</span>
          <div style="min-width:0;">
            <div style="font-size:14px; font-weight:800; display:flex; align-items:center; gap:6px;">
              <span>${p.name}</span>
              ${isCurrent ? '<span class="pill pill-primary" style="padding:1px 7px; font-size:11px;">현재</span>' : ''}
            </div>
            <div class="muted mono" style="font-size:12px;">${formatMonthLabel(appState.monthKey)} ${done}/30일 · 누적 ${totalDone * 15}분</div>
          </div>
        </button>
        <div style="display:flex; gap:4px; flex-shrink:0;">
          <button class="btn btn-sm" data-rename-profile="${p.id}">수정</button>
          ${profiles.length > 1 ? `<button class="btn btn-sm" data-delete-profile="${p.id}" style="color:var(--error);">삭제</button>` : ''}
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-select-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectProfile(btn.getAttribute('data-select-profile'));
      closeProfileManager();
    });
  });

  listEl.querySelectorAll('[data-rename-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-rename-profile');
      closeProfileManager();
      openOnboardingModal({ mode: 'rename', profileId: id });
    });
  });

  listEl.querySelectorAll('[data-delete-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-delete-profile');
      const target = store.profiles[id];
      if (!target) return;
      if (confirm(`"${target.name}" 프로필과 모든 운동 기록을 삭제할까요?`)) {
        delete store.profiles[id];
        if (store.activeProfileId === id) {
          store.activeProfileId = Object.keys(store.profiles)[0] || null;
        }
        saveStore();
        const nextP = getActiveProfile();
        appState.intensity = (nextP && nextP.intensity) || 'auto';
        appState.selectedDay = getSuggestedDay(appState.monthKey);
        renderProfileManager();
        renderCurrentView();
      }
    });
  });
}

// =========================================================================
// 5. HEADER, THEME-COLOR SYNC & NAVIGATION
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

function syncProgramButtons() {
  document.querySelectorAll('[data-program]').forEach((b) => {
    b.setAttribute('data-active', String(b.getAttribute('data-program') === appState.program));
  });
  const titleEl = document.getElementById('hdr-app-title');
  if (titleEl) titleEl.textContent = getProgram().title;
}

function switchProgram(programId) {
  if (!PROGRAMS[programId] || appState.program === programId) return;
  appState.program = programId;
  const prof = getActiveProfile();
  if (prof) {
    prof.activeProgram = programId;
    saveStore();
  }
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  appState.libCategory = '전체';
  appState.libExerciseId = getProgram().defaultLibEx;
  syncProgramButtons();
  renderCurrentView();
}

function renderHeader() {
  const prof = getActiveProfile();
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  document.getElementById('hdr-month-badge').textContent = formatMonthLabel(appState.monthKey);
  document.getElementById('hdr-progress-badge').textContent = `${doneCount} / 30일`;
  const verEl = document.getElementById('hdr-version-badge');
  if (verEl) verEl.textContent = APP_VERSION;
  syncProgramButtons();

  const pill = document.getElementById('btn-profile-pill');
  if (pill) {
    pill.textContent = prof ? `${prof.avatar || '🔥'} ${prof.name} ▾` : '사용자 등록';
  }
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
// 6. TODAY VIEW
// =========================================================================
function renderToday() {
  renderHeader();
  const prog = getProgram();
  const prof = getActiveProfile();
  const plan = prog.monthPlan[appState.selectedDay - 1];
  const weekCfg = (prog.weekConfig || WEEK_CONFIG)[plan.week];
  const m = ensureMonth(appState.monthKey);
  const dayKey = String(plan.day);
  const isDayDone = !!m.completedDays[dayKey];
  const checkedMap = m.checkedSteps[dayKey] || {};

  const timeline = prog.buildTimeline(plan.day, appState.intensity);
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

  const leadId = plan.isRecovery ? plan.recovery[0] : plan.main[0];
  const leadEx = prog.exercises[leadId] || getAllExerciseById(leadId);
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
        if (prof) {
          prof.intensity = appState.intensity;
          saveStore();
        }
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
    const handPill = step.hand === 'right'
      ? '<span class="pill" style="padding:1px 6px; font-size:11px; border-color:var(--warning); color:var(--warning);">오른손</span>'
      : step.hand === 'left'
        ? '<span class="pill" style="padding:1px 6px; font-size:11px; border-color:var(--primary); color:var(--primary);">왼손</span>'
        : step.hand === 'both'
          ? '<span class="pill" style="padding:1px 6px; font-size:11px;">양손</span>'
          : step.hand === 'alt'
            ? '<span class="pill" style="padding:1px 6px; font-size:11px;">교대</span>'
            : '';

    const gripPill = step.grip
      ? `<span class="pill" style="padding:1px 6px; font-size:11px; color:var(--muted-foreground);">${step.grip}</span>`
      : '';

    html += `
      <div class="ex-item" data-done="${checked}">
        <button class="check-btn" data-check-key="${step.stepKey}" data-checked="${checked}" aria-label="${step.title} 완료 체크">
          ${checked ? '✓' : ''}
        </button>
        <div style="flex:1; min-width:0; cursor:pointer;" data-open-ex="${step.exerciseId}">
          <div style="font-size:13.5px; font-weight:700; display:flex; align-items:center; gap:5px; flex-wrap:wrap; ${checked ? 'text-decoration:line-through; opacity:0.75;' : ''}">
            <span>${step.title}</span>${handPill}${gripPill}
          </div>
          <div class="muted" style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${step.duration}초 · ${step.target}
          </div>
        </div>
        <button class="btn btn-sm" data-open-ex="${step.exerciseId}">3D ▶</button>
      </div>
    `;
  });

  listEl.innerHTML = html;

  listEl.querySelectorAll('[data-check-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!getActiveProfile()) { openOnboardingModal({ mode: 'first' }); return; }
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
// 7. MONTH VIEW
// =========================================================================
function renderMonthView() {
  renderHeader();
  const prog = getProgram();
  const prof = getActiveProfile();
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  const pct = Math.round((doneCount / 30) * 100);

  document.getElementById('month-label').textContent = formatMonthLabel(appState.monthKey);
  document.getElementById('month-sub').textContent = prof
    ? `${prof.avatar || '🔥'} ${prof.name}님의 ${prog.shortLabel} 30일 챌린지`
    : `${prog.shortLabel} 30일 챌린지`;
  document.getElementById('month-progress-fill').style.width = `${pct}%`;
  document.getElementById('month-summary-left').textContent = `${doneCount} / 30일 완주 (${pct}%)`;

  const weeksBox = document.getElementById('month-weeks-container');
  const wk = prog.weekConfig || WEEK_CONFIG;
  const groups = [
    { label: wk[1].title, days: prog.monthPlan.slice(0, 7) },
    { label: wk[2].title, days: prog.monthPlan.slice(7, 14) },
    { label: wk[3].title, days: prog.monthPlan.slice(14, 21) },
    { label: wk[4].title, days: prog.monthPlan.slice(21, 30) }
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

  const plan = prog.monthPlan[appState.selectedDay - 1];
  const isDone = !!m.completedDays[String(plan.day)];
  const preview = document.getElementById('month-day-preview');
  const exIds = plan.isRecovery ? plan.recovery.slice(0, 6) : plan.main;
  const exNames = exIds.map((id) => (prog.exercises[id] || getAllExerciseById(id)).name);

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
    if (!getActiveProfile()) { openOnboardingModal({ mode: 'first' }); return; }
    m.completedDays[String(plan.day)] = !m.completedDays[String(plan.day)];
    saveStore();
    renderMonthView();
  });
}

// =========================================================================
// 8. ANIMATED EXERCISE LIBRARY VIEW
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
  const prog = getProgram();
  const ex = prog.exercises[appState.libExerciseId] || prog.exercises[prog.defaultLibEx];
  appState.libExerciseId = ex.id;
  libAnimator.setExercise(ex.anim, ex.muscles);
  libAnimator.setSpeed(appState.libSpeed);
  document.getElementById('btn-lib-speed').textContent = `${appState.libSpeed.toFixed(1)}x`;

  document.getElementById('lib-ex-name').textContent = `${ex.name} (${ex.en})`;
  document.getElementById('lib-ex-target').textContent = `${ex.grip ? `그립: ${ex.grip} · ` : ''}타겟: ${ex.target} · 호흡: ${ex.breath}`;
  document.getElementById('lib-ex-cat').textContent = ex.category;
  document.getElementById('lib-ex-cues').innerHTML = ex.cues.map((c) => `<li>${c}</li>`).join('');
  document.getElementById('lib-ex-avoid').textContent = ex.avoid ? `주의: ${ex.avoid}` : '';

  const filtersEl = document.getElementById('lib-filters');
  const cats = prog.libCategories || LIB_CATEGORIES;
  filtersEl.innerHTML = cats.map((cat) => `
    <button class="chip" data-lib-cat="${cat}" data-active="${appState.libCategory === cat}">${cat}</button>
  `).join('');
  filtersEl.querySelectorAll('[data-lib-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.libCategory = btn.getAttribute('data-lib-cat');
      renderLibraryView();
    });
  });

  const items = Object.values(prog.exercises).filter((e) => e.id !== 'rest' && (appState.libCategory === '전체' || e.category === appState.libCategory));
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
// 9. STATS VIEW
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

function countAllCompletedDays(monthsObj) {
  let total = 0;
  Object.values(monthsObj || {}).forEach((mo) => {
    total += Object.values((mo && mo.completedDays) || {}).filter(Boolean).length;
  });
  return total;
}

function renderStatsView() {
  renderHeader();
  const prof = getActiveProfile();
  const monthsMap = getActiveMonthsMap();
  const m = ensureMonth(appState.monthKey);
  const doneCount = Object.values(m.completedDays).filter(Boolean).length;
  const streak = calcStreak(m.completedDays);
  const allMonthsDone = countAllCompletedDays(monthsMap);

  document.getElementById('stat-done-days').textContent = `${doneCount} / 30`;
  document.getElementById('stat-streak').textContent = `${streak}일`;
  document.getElementById('stat-total-mins').textContent = `${allMonthsDone * 15}분`;

  const ownerLabel = document.getElementById('sync-owner-label');
  if (ownerLabel) {
    ownerLabel.textContent = prof
      ? `현재 사용자(${prof.avatar || '🔥'} ${prof.name})의 기록을 내보내고 이름별로 자동 병합합니다`
      : '사용자 이름을 먼저 등록해 주세요';
  }

  const keys = Object.keys(monthsMap).sort().reverse();
  if (!keys.includes(appState.monthKey)) keys.unshift(appState.monthKey);

  const histEl = document.getElementById('monthly-history-list');
  histEl.innerHTML = keys.map((mk) => {
    const cnt = Object.values((monthsMap[mk] && monthsMap[mk].completedDays) || {}).filter(Boolean).length;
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
// 10. POSTURE DETAIL MODAL
// =========================================================================
function openDetailModal(exId) {
  const ex = getAllExerciseById(exId);
  if (!ex) return;
  appState.modalExerciseId = ex.id;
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

  const flipBtn = document.getElementById('btn-modal-flip-hand');
  const counterpartId = ex.id.endsWith('_r')
    ? `${ex.id.slice(0, -2)}_l`
    : ex.id.endsWith('_l')
      ? `${ex.id.slice(0, -2)}_r`
      : null;
  if (flipBtn) {
    if (counterpartId && getAllExerciseById(counterpartId)) {
      flipBtn.textContent = ex.id.endsWith('_r') ? '왼손 보기 ⇄' : '오른손 보기 ⇄';
      flipBtn.classList.remove('hidden');
    } else {
      flipBtn.classList.add('hidden');
    }
  }

  document.getElementById('btn-modal-speed').textContent = `${appState.modalSpeed.toFixed(1)}x`;
  document.getElementById('modal-ex-name').textContent = ex.name;
  document.getElementById('modal-ex-en').textContent = ex.grip ? `${ex.en} · ${ex.grip}` : ex.en;
  document.getElementById('modal-ex-target').textContent = `타겟: ${ex.target}`;
  document.getElementById('modal-ex-cues').innerHTML = ex.cues.map((c) => `<li>${c}</li>`).join('');
  document.getElementById('modal-ex-avoid').textContent = ex.avoid ? `주의: ${ex.avoid}` : '';
}

function closeDetailModal() {
  document.getElementById('detail-modal').classList.add('hidden');
  if (modalAnimator) modalAnimator.setPaused(true);
}

// =========================================================================
// 11. FULLSCREEN 15-MIN LIVE WORKOUT PLAYER (Drift-Free Clock Engine)
// =========================================================================
function openWorkoutPlayer() {
  if (!getActiveProfile()) {
    openOnboardingModal({ mode: 'first' });
    return;
  }
  unlockAudio();
  appState.steps = getProgram().buildTimeline(appState.selectedDay, appState.intensity);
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
  unlockAudio();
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

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    if (appState.running) {
      requestWakeLock();
      tickClock();
    }
  }
});

// =========================================================================
// 12. PROFILE-AWARE EXPORT (AirDrop / JSON / Code) & MERGE IMPORT
// =========================================================================
function showSyncStatus(msg, isError = false) {
  const el = document.getElementById('sync-status-msg');
  if (!el) return;
  el.textContent = msg;
  el.style.color = isError ? 'var(--error)' : 'var(--success)';
  el.style.borderColor = isError ? 'var(--error)' : 'var(--success)';
  el.classList.remove('hidden');
}

function safeFileSlug(name) {
  return String(name || 'user').trim().replace(/[^\w가-힣-]+/g, '_') || 'user';
}

function buildBackupPayload() {
  const prof = getActiveProfile();
  return {
    app: 'calisthenics-15m',
    version: 4,
    exportedAt: new Date().toISOString(),
    profile: prof ? {
      id: prof.id,
      name: prof.name,
      avatar: prof.avatar || '🔥',
      intensity: prof.intensity || 'auto',
      months: prof.months || {},
      kbMonths: prof.kbMonths || {},
      careMonths: prof.careMonths || {}
    } : null,
    months: (prof && prof.months) || {},
    kbMonths: (prof && prof.kbMonths) || {},
    careMonths: (prof && prof.careMonths) || {},
    intensity: (prof && prof.intensity) || 'auto',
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
  if (!parsed || typeof parsed !== 'object') throw new Error('INVALID_SCHEMA');
  const hasProfile = parsed.profile && typeof parsed.profile === 'object';
  const hasMonths = parsed.months && typeof parsed.months === 'object';
  if (!hasProfile && !hasMonths) throw new Error('INVALID_SCHEMA');
  return parsed;
}

function mergeMonthsInto(dstProfile, incomingMonths, programId = 'bw') {
  Object.keys(incomingMonths || {}).forEach((mk) => {
    const inc = incomingMonths[mk] || {};
    const dst = ensureMonth(mk, dstProfile, programId);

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

function applyImportedBackup(parsed, mode) {
  const incProfile = parsed.profile || null;
  const incMonths = (incProfile && incProfile.months) || parsed.months || {};
  const incKbMonths = (incProfile && incProfile.kbMonths) || parsed.kbMonths || {};
  const incCareMonths = (incProfile && incProfile.careMonths) || parsed.careMonths || {};
  const incName = (incProfile && incProfile.name) || '';
  const incAvatar = (incProfile && incProfile.avatar) || '🔥';
  const incIntensity = (incProfile && incProfile.intensity) || parsed.intensity || 'auto';

  let targetProfile = incProfile
    ? findProfileByNameOrId(incProfile.id, incName)
    : getActiveProfile();

  let createdNew = false;
  if (!targetProfile) {
    const newName = incName || '내 프로필';
    targetProfile = createProfile(newName, incAvatar, {}, incIntensity, incProfile && incProfile.id, {}, {});
    createdNew = true;
  }

  const beforeTotal = countAllCompletedDays(targetProfile.careMonths || {}) + countAllCompletedDays(targetProfile.months || {}) + countAllCompletedDays(targetProfile.kbMonths || {});

  if (mode === 'overwrite') {
    targetProfile.months = JSON.parse(JSON.stringify(incMonths));
    targetProfile.kbMonths = JSON.parse(JSON.stringify(incKbMonths));
    targetProfile.careMonths = JSON.parse(JSON.stringify(incCareMonths));
    targetProfile.intensity = incIntensity;
  } else {
    mergeMonthsInto(targetProfile, incMonths, 'bw');
    mergeMonthsInto(targetProfile, incKbMonths, 'kb');
    mergeMonthsInto(targetProfile, incCareMonths, 'care');
  }

  store.activeProfileId = targetProfile.id;
  saveStore();

  appState.intensity = targetProfile.intensity || 'auto';
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  closeOnboardingModal();
  renderCurrentView();

  const afterTotal = countAllCompletedDays(targetProfile.careMonths || {}) + countAllCompletedDays(targetProfile.months || {}) + countAllCompletedDays(targetProfile.kbMonths || {});
  const added = Math.max(0, afterTotal - beforeTotal);

  if (createdNew) {
    showSyncStatus(`"${targetProfile.name}" 프로필을 새로 만들고 총 ${afterTotal}일(전체 프로그램) 기록을 불러왔습니다!`);
  } else if (mode === 'overwrite') {
    showSyncStatus(`"${targetProfile.name}" 덮어쓰기 완료! 총 ${afterTotal}일 기록 반영됨`);
  } else {
    showSyncStatus(`"${targetProfile.name}" 병합 완료! 총 ${afterTotal}일 기록 (신규 +${added}일)`);
  }
}

function getBackupFilename() {
  const prof = getActiveProfile();
  const slug = safeFileSlug(prof ? prof.name : 'user');
  return `calisthenics-${slug}-${appState.monthKey}.json`;
}

function downloadJsonFile(payload) {
  const jsonStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = getBackupFilename();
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

// =========================================================================
// 13. EVENT LISTENERS & PWA REGISTRATION
// =========================================================================
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchNav(btn.getAttribute('data-nav')));
});

document.querySelectorAll('[data-program]').forEach((btn) => {
  btn.addEventListener('click', () => switchProgram(btn.getAttribute('data-program')));
});

document.getElementById('btn-modal-flip-hand').addEventListener('click', () => {
  const id = appState.modalExerciseId;
  if (!id) return;
  const nextId = id.endsWith('_r') ? `${id.slice(0, -2)}_l` : id.endsWith('_l') ? `${id.slice(0, -2)}_r` : null;
  if (nextId && getAllExerciseById(nextId)) openDetailModal(nextId);
});

document.getElementById('btn-profile-pill').addEventListener('click', () => {
  if (!hasAnyProfile()) openOnboardingModal({ mode: 'first' });
  else openProfileManager();
});

document.getElementById('btn-close-profile-mgr').addEventListener('click', closeProfileManager);
document.getElementById('profile-manager-modal').addEventListener('click', (e) => {
  if (e.target.id === 'profile-manager-modal') closeProfileManager();
});
document.getElementById('btn-add-member').addEventListener('click', () => {
  closeProfileManager();
  openOnboardingModal({ mode: 'add' });
});

// Onboarding Modal handlers
document.querySelectorAll('#avatar-picker [data-avatar]').forEach((btn) => {
  btn.addEventListener('click', () => setAvatarSelection(btn.getAttribute('data-avatar')));
});

document.getElementById('btn-onboard-cancel').addEventListener('click', closeOnboardingModal);

function submitOnboarding() {
  const input = document.getElementById('input-profile-name');
  const errEl = document.getElementById('onboard-error');
  const name = input.value.trim();
  if (!name) {
    errEl.textContent = '사용할 이름(별명)을 입력해 주세요.';
    errEl.classList.remove('hidden');
    input.focus();
    return;
  }

  if (appState.onboardMode === 'rename' && appState.renameProfileId && store.profiles[appState.renameProfileId]) {
    const dup = Object.values(store.profiles).find(
      (p) => p.id !== appState.renameProfileId && p.name.trim().toLowerCase() === name.toLowerCase()
    );
    if (dup) {
      errEl.textContent = '이미 같은 이름의 가족 프로필이 있습니다.';
      errEl.classList.remove('hidden');
      return;
    }
    store.profiles[appState.renameProfileId].name = name;
    store.profiles[appState.renameProfileId].avatar = appState.onboardAvatar;
    saveStore();
    closeOnboardingModal();
    renderCurrentView();
    return;
  }

  const dup = findProfileByNameOrId(null, name);
  if (dup) {
    errEl.textContent = `"${name}" 이름이 이미 존재합니다. 다른 이름을 입력하거나 프로필 목록에서 선택해 주세요.`;
    errEl.classList.remove('hidden');
    return;
  }

  const initialMonths = appState.onboardMode === 'first' && store.legacyMonths ? store.legacyMonths : {};
  const initialIntensity = appState.onboardMode === 'first' ? (store.legacyIntensity || 'auto') : 'auto';
  createProfile(name, appState.onboardAvatar, initialMonths, initialIntensity);
  appState.intensity = initialIntensity;
  appState.selectedDay = getSuggestedDay(appState.monthKey);
  closeOnboardingModal();
  renderCurrentView();
}

document.getElementById('btn-onboard-submit').addEventListener('click', submitOnboarding);
document.getElementById('input-profile-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitOnboarding();
  }
});

// Quick import inside onboarding modal
document.getElementById('btn-onboard-code-toggle').addEventListener('click', () => {
  document.getElementById('onboard-code-box').classList.toggle('hidden');
});
document.getElementById('btn-onboard-code-apply').addEventListener('click', () => {
  const errEl = document.getElementById('onboard-error');
  const ta = document.getElementById('input-onboard-code');
  try {
    const parsed = parseIncomingBackup(ta.value);
    applyImportedBackup(parsed, 'merge');
    ta.value = '';
  } catch (_) {
    errEl.textContent = '올바른 백업 코드(CAL15:...) 또는 JSON 형식이 아닙니다.';
    errEl.classList.remove('hidden');
  }
});
document.getElementById('input-onboard-file').addEventListener('change', (e) => {
  const input = e.target;
  const errEl = document.getElementById('onboard-error');
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = parseIncomingBackup(String(reader.result));
      applyImportedBackup(parsed, 'merge');
    } catch (_) {
      errEl.textContent = '올바른 백업 JSON 파일이 아닙니다.';
      errEl.classList.remove('hidden');
    } finally {
      input.value = '';
    }
  };
  reader.readAsText(file);
});

// Theme & Today controls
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
  if (!getActiveProfile()) { openOnboardingModal({ mode: 'first' }); return; }
  const m = ensureMonth(appState.monthKey);
  const dk = String(appState.selectedDay);
  const nextVal = !m.completedDays[dk];
  m.completedDays[dk] = nextVal;
  if (nextVal) {
    const timeline = getProgram().buildTimeline(appState.selectedDay, appState.intensity);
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

// Sync buttons
document.querySelectorAll('[data-import-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    appState.importMode = btn.getAttribute('data-import-mode');
    document.querySelectorAll('[data-import-mode]').forEach((b) => {
      b.setAttribute('data-active', String(b.getAttribute('data-import-mode') === appState.importMode));
    });
  });
});

document.getElementById('btn-share-airdrop').addEventListener('click', async () => {
  const prof = getActiveProfile();
  if (!prof) { openOnboardingModal({ mode: 'first' }); return; }
  const payload = buildBackupPayload();
  const jsonStr = JSON.stringify(payload, null, 2);
  const filename = getBackupFilename();

  try {
    if (typeof navigator.share === 'function') {
      const file = new File([jsonStr], filename, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `15분 칼리스테닉스 기록 (${prof.name})`,
          text: `${prof.name}님의 ${formatMonthLabel(appState.monthKey)} 운동 기록입니다.`,
          files: [file]
        });
        showSyncStatus(`"${prof.name}" 기록을 공유 시트(AirDrop 등)로 전송했습니다.`);
        return;
      }
      const code = encodeSyncCode(payload);
      await navigator.share({
        title: `15분 칼리스테닉스 백업 코드 (${prof.name})`,
        text: code
      });
      showSyncStatus(`"${prof.name}" 백업 코드를 공유 시트로 전송했습니다.`);
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }

  const code = encodeSyncCode(payload);
  const copied = await copyTextSafe(code);
  downloadJsonFile(payload);
  showSyncStatus(
    copied
      ? `이 브라우저에서는 AirDrop 시트가 지원되지 않아 JSON 저장 + 백업 코드 복사로 대체했습니다.`
      : `${filename} 파일을 저장했습니다.`
  );
});

document.getElementById('btn-export-data').addEventListener('click', () => {
  if (!getActiveProfile()) { openOnboardingModal({ mode: 'first' }); return; }
  downloadJsonFile(buildBackupPayload());
  showSyncStatus(`${getBackupFilename()} 파일을 저장했습니다.`);
});

document.getElementById('btn-copy-code').addEventListener('click', async () => {
  const prof = getActiveProfile();
  if (!prof) { openOnboardingModal({ mode: 'first' }); return; }
  const code = encodeSyncCode(buildBackupPayload());
  const ok = await copyTextSafe(code);
  if (ok) {
    showSyncStatus(`"${prof.name}" 백업 코드를 복사했습니다! 다른 기기에 붙여넣어 병합하세요.`);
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
  const prof = getActiveProfile();
  if (!prof) return;
  const prog = getProgram();
  if (confirm(`"${prof.name}"님의 ${prog.shortLabel} ${formatMonthLabel(appState.monthKey)} 기록을 초기화할까요?`)) {
    const map = getActiveMonthsMap();
    delete map[appState.monthKey];
    saveStore();
    appState.selectedDay = 1;
    renderStatsView();
    showSyncStatus(`"${prof.name}"님의 ${prog.shortLabel} ${formatMonthLabel(appState.monthKey)} 기록을 초기화했습니다.`);
  }
});

document.getElementById('btn-reset-profile-data').addEventListener('click', () => {
  const prof = getActiveProfile();
  if (!prof) return;
  if (confirm(`"${prof.name}"님의 모든 월 운동 기록(허리·뱃살 + 칼리스테닉스 + 하이브리드 벨)을 전부 비울까요? (프로필 이름은 유지됩니다)`)) {
    prof.months = {};
    prof.kbMonths = {};
    prof.careMonths = {};
    prof.intensity = 'auto';
    saveStore();
    appState.intensity = 'auto';
    appState.selectedDay = 1;
    renderStatsView();
    showSyncStatus(`"${prof.name}"님의 모든 운동 기록을 비웠습니다.`);
  }
});

async function handleResetAll() {
  if (!confirm('이 기기에 저장된 모든 가족 프로필과 운동 데이터를 완전히 삭제하고 처음 상태로 초기화할까요?')) {
    return;
  }
  await clearAllStorage();
  store.profiles = {};
  store.activeProfileId = null;
  store.legacyMonths = null;
  store.legacyIntensity = 'auto';
  store.theme = 'system';
  store.updatedAt = 0;

  appState.intensity = 'auto';
  appState.monthKey = getCurrentMonthKey();
  appState.selectedDay = 1;

  closeProfileManager();
  applyTheme('system');
  switchNav('today');
  openOnboardingModal({ mode: 'first' });
}

document.getElementById('btn-reset-all').addEventListener('click', handleResetAll);
document.getElementById('btn-mgr-reset-all').addEventListener('click', handleResetAll);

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
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    reg.update().catch(() => {});
  }).catch(() => {});
  let swRefreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swRefreshing) {
      swRefreshing = true;
      window.location.reload();
    }
  });
}

if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', updateMetaThemeColor);
}

// Init
applyTheme(store.theme);
renderToday();
if (!hasAnyProfile()) {
  openOnboardingModal({ mode: 'first' });
}
hydrateFromIndexedDb();
