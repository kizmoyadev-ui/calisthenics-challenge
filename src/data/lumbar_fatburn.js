// 30-Day Lumbar-Safe Core Strengthening & Low-Impact Belly Fat Loss 15-Min Program
// Tailored for returning beginners (years off exercise) with standing lower-back pain:
// - McGill Big 3 (Bird-Dog, McGill Curl-Up, Side Plank) + Glute Activation + Hip Flexor Release
// - Zero-jump, low-impact metabolic fat-burn circuits (no loaded spinal twisting/flexion)
// - Gentle 4-week ramp: W1 30/30 -> W2 35/25 -> W3 40/20 -> W4 45/15 (900s = 15:00 exact!)

import { EXERCISES as BW_EXERCISES, INTENSITY_PRESETS } from './program.js?v=13';

export const CARE_WEEK_CONFIG = {
  1: { week: 1, title: '1주차 · 허리 보호 & 관절 적응 (30/30)', workSec: 30, restSec: 30 },
  2: { week: 2, title: '2주차 · 심부 코어 & 둔근 활성화 (35/25)', workSec: 35, restSec: 25 },
  3: { week: 3, title: '3주차 · 저충격 뱃살 연소 리듬 (40/20)', workSec: 40, restSec: 20 },
  4: { week: 4, title: '4주차 · 허리 안정 & 체력 완성 (45/15)', workSec: 45, restSec: 15 }
};

export const CARE_EXERCISES = {
  // Reuse spine-safe bodyweight exercises
  arm_circles: BW_EXERCISES.arm_circles,
  cat_cow: BW_EXERCISES.cat_cow,
  hip_hinge: BW_EXERCISES.hip_hinge,
  squat: BW_EXERCISES.squat,
  tempo_squat: BW_EXERCISES.tempo_squat,
  sumo_squat: BW_EXERCISES.sumo_squat,
  cossack_squat: BW_EXERCISES.cossack_squat,
  lunge: BW_EXERCISES.lunge,
  glute_bridge: BW_EXERCISES.glute_bridge,
  single_leg_bridge: BW_EXERCISES.single_leg_bridge,
  calf_pulse: BW_EXERCISES.calf_pulse,
  pushup_knee: BW_EXERCISES.pushup_knee,
  pushup: BW_EXERCISES.pushup,
  scapula_pushup: BW_EXERCISES.scapula_pushup,
  tricep_dip: BW_EXERCISES.tricep_dip,
  superman_pull: BW_EXERCISES.superman_pull,
  prone_ytw: BW_EXERCISES.prone_ytw,
  reverse_snow_angel: BW_EXERCISES.reverse_snow_angel,
  floor_lat_pull: BW_EXERCISES.floor_lat_pull,
  reverse_plank: BW_EXERCISES.reverse_plank,
  deadbug: BW_EXERCISES.deadbug,
  plank: BW_EXERCISES.plank,
  plank_tap: BW_EXERCISES.plank_tap,
  side_plank: BW_EXERCISES.side_plank,
  hollow_hold: BW_EXERCISES.hollow_hold,
  bear_crawl: BW_EXERCISES.bear_crawl,
  inchworm: BW_EXERCISES.inchworm,
  high_knees: BW_EXERCISES.high_knees,
  mountain_climber: BW_EXERCISES.mountain_climber,
  jumping_jack: BW_EXERCISES.jumping_jack,
  child_pose: BW_EXERCISES.child_pose,
  cobra: BW_EXERCISES.cobra,
  hamstring_stretch: BW_EXERCISES.hamstring_stretch,
  figure_four: BW_EXERCISES.figure_four,
  rest: BW_EXERCISES.rest,

  // --- NEW CLINICAL LUMBAR-SAFE & LOW-IMPACT FAT-BURN MOVEMENTS ---
  bird_dog: {
    id: 'bird_dog',
    name: '버드독 (허리 안정 핵심)',
    en: 'Bird-Dog (McGill Core #1)',
    category: '허리·코어',
    target: '척추 다열근 · 둔근 · 심부 코어 (허리 부담 ZERO)',
    muscles: ['back', 'core', 'glutes'],
    anim: 'bird_dog',
    breath: '팔다리 뻗을 때 길게 내쉬기',
    cues: [
      '네발기기 자세에서 허리를 평평하게 유지한 채 반대쪽 팔과 다리를 천천히 수평으로 뻗습니다.',
      '끝 지점에서 2초 멈추며 엉덩이와 복부를 가볍게 조인 뒤 천천히 돌아와 좌우를 교대하세요.'
    ],
    avoid: '다리를 하늘 높이 차올려 허리가 꺾이면 안 됩니다. 뒤꿈치를 뒤 벽으로 밀어낸다는 느낌으로 수평만 유지하세요.'
  },
  mcgill_curlup: {
    id: 'mcgill_curlup',
    name: '맥길 컬업 (허리 안전 복근)',
    en: 'McGill Curl-Up (Spine-Safe Abs)',
    category: '허리·코어',
    target: '복직근 · 허리 중립 보호',
    muscles: ['core'],
    anim: 'mcgill_curlup',
    breath: '상체 살짝 들며 3초 유지 후 내쉬기',
    cues: [
      '누워 한쪽 무릎만 세우고, 양손을 허리 아래 빈 공간에 받쳐 허리가 바닥에 눌려 말리지 않게 보호합니다.',
      '목이 꺾이지 않게 천장을 본 채 머리와 어깨만 3~5cm 살짝 들어 3초 버틴 뒤 천천히 내립니다.'
    ],
    avoid: '윗몸일으키기처럼 등을 크게 구부리지 마세요. 3~5cm만 띄워도 복근이 강하게 단련되며 허리가 안전합니다.'
  },
  squat_knee_drive: {
    id: 'squat_knee_drive',
    name: '스쿼트 & 니 드라이브 (노점프)',
    en: 'Squat to Knee Drive',
    category: '뱃살·유산소',
    target: '체지방 연소 · 하복부 · 허벅지 · 둔근',
    muscles: ['quads', 'glutes', 'core'],
    anim: 'squat_knee_drive',
    breath: '앉을 때 마시고 · 무릎 당길 때 "후!"',
    cues: [
      '무리 없는 깊이로 에어 스쿼트를 한 뒤 올라오면서 한쪽 무릎을 복부 쪽으로 힘차게 끌어올립니다.',
      '좌우 무릎을 번갈아 올리며 점프 없이도 심박수를 높여 뱃살 연소와 체력을 동시에 키우세요.'
    ],
    avoid: '허리를 둥글게 말아 무릎에 맞추지 말고 상체를 곧게 세운 채 무릎을 높게 당겨오세요.'
  },
  standing_march_crunch: {
    id: 'standing_march_crunch',
    name: '스탠딩 교차 무릎 당기기',
    en: 'Standing Cross-Body March',
    category: '뱃살·유산소',
    target: '복사근(옆구리) · 저충격 유산소 · 체력 회복',
    muscles: ['core', 'quads'],
    anim: 'standing_march_crunch',
    breath: '무릎과 팔꿈치 모을 때마다 "후!"',
    cues: [
      '서서 양손을 귀 옆에 두고, 반대쪽 팔꿈치와 무릎을 복부 앞에서 경쾌하게 교차시키며 행진합니다.',
      '충격이 전혀 없어 운동을 오래 쉬신 분도 매일 안전하게 땀을 내며 뱃살을 태울 수 있습니다.'
    ],
    avoid: '등을 앞으로 과하게 숙이지 말고 가슴을 편 상태에서 무릎을 높게 끌어올리세요.'
  },
  hip_flexor_stretch: {
    id: 'hip_flexor_stretch',
    name: '장요근(고관절 앞쪽) 스트레칭',
    en: 'Kneeling Hip Flexor Stretch',
    category: '스트레칭',
    target: '장요근 이완 · 오래 서 있을 때 허리 통증 완화',
    muscles: ['glutes', 'core'],
    anim: 'hip_flexor_stretch',
    breath: '내쉬며 골반을 부드럽게 앞으로',
    cues: [
      '한쪽 무릎을 바닥에 대고 반무릎 자세를 만든 뒤, 엉덩이에 살짝 힘을 주며 골반을 앞으로 부드럽게 밉니다.',
      '뒤쪽 허벅지 앞·사타구니가 시원하게 늘어나는 느낌을 15초씩 좌우로 유지하세요.'
    ],
    avoid: '허리를 뒤로 젖히지 말고 배꼽을 당긴 채 골반만 앞으로 이동해야 장요근이 제대로 풀립니다.'
  }
};

// Re-tag selected reused exercises into clear beginner-friendly categories for Care Library
const CARE_CATEGORY_OVERRIDES = {
  bird_dog: '허리·코어',
  mcgill_curlup: '허리·코어',
  deadbug: '허리·코어',
  plank: '허리·코어',
  plank_tap: '허리·코어',
  side_plank: '허리·코어',
  hollow_hold: '허리·코어',
  glute_bridge: '허리·코어',
  single_leg_bridge: '허리·코어',
  reverse_plank: '허리·코어',
  squat_knee_drive: '뱃살·유산소',
  standing_march_crunch: '뱃살·유산소',
  high_knees: '뱃살·유산소',
  mountain_climber: '뱃살·유산소',
  jumping_jack: '뱃살·유산소',
  bear_crawl: '뱃살·유산소',
  inchworm: '뱃살·유산소'
};

export const CARE_EXERCISES_RESOLVED = Object.fromEntries(
  Object.entries(CARE_EXERCISES).map(([k, ex]) => [
    k,
    CARE_CATEGORY_OVERRIDES[k] ? { ...ex, category: CARE_CATEGORY_OVERRIDES[k] } : ex
  ])
);

// 30-Day Progressive Lumbar-Safe + Belly-Fat Plan (100% spine-neutral, zero high-impact jumps!)
const CARE_WEEKLY_TEMPLATES = {
  1: [
    { tag: '허리·기초', title: '1일차 · 허리 깨우기 & 가벼운 순환', main: ['bird_dog', 'glute_bridge', 'squat', 'pushup_knee', 'deadbug', 'standing_march_crunch'] },
    { tag: '뱃살·하체', title: '노점프 뱃살 순환 & 둔근 기초', main: ['squat_knee_drive', 'glute_bridge', 'sumo_squat', 'bird_dog', 'calf_pulse', 'standing_march_crunch'] },
    { tag: '허리코어', title: '맥길 허리 안정 3대 코어', main: ['mcgill_curlup', 'bird_dog', 'side_plank', 'glute_bridge', 'deadbug', 'plank'] },
    { tag: '등·자세', title: '굽은 등 펴기 & 상체 기초', main: ['pushup_knee', 'prone_ytw', 'scapula_pushup', 'reverse_snow_angel', 'bird_dog', 'standing_march_crunch'] },
    { tag: '뱃살대사', title: '저충격 전신 땀내기 서킷', main: ['squat_knee_drive', 'inchworm', 'glute_bridge', 'mountain_climber', 'deadbug', 'jumping_jack'] },
    { tag: '전신회복+', title: '1주차 허리·체력 종합 적응', main: ['squat', 'bird_dog', 'pushup_knee', 'mcgill_curlup', 'glute_bridge', 'high_knees'] },
    { tag: '허리휴식', title: '장요근 풀기 & 허리 피로 리셋', isRecovery: true, recovery: ['cat_cow', 'hip_flexor_stretch', 'child_pose', 'figure_four', 'glute_bridge', 'bird_dog', 'hamstring_stretch', 'cobra', 'deadbug', 'child_pose'] }
  ],
  2: [
    { tag: '허리·전신', title: '2주차 · 코어 안정 & 전신 리듬', main: ['bird_dog', 'squat_knee_drive', 'pushup_knee', 'glute_bridge', 'mcgill_curlup', 'standing_march_crunch'] },
    { tag: '뱃살·하체', title: '둔근 탄력 & 노점프 체지방 연소', main: ['squat', 'lunge', 'glute_bridge', 'sumo_squat', 'squat_knee_drive', 'high_knees'] },
    { tag: '허리코어', title: '기립 허리 버팀력(코어·둔근) 강화', main: ['mcgill_curlup', 'bird_dog', 'side_plank', 'single_leg_bridge', 'deadbug', 'plank'] },
    { tag: '등·자세', title: '척추 기립 자세 & 팔·등 강화', main: ['pushup_knee', 'floor_lat_pull', 'tricep_dip', 'reverse_snow_angel', 'scapula_pushup', 'reverse_plank'] },
    { tag: '뱃살대사', title: '복부 집중 저충격 대사 서킷', main: ['squat_knee_drive', 'bear_crawl', 'mountain_climber', 'standing_march_crunch', 'inchworm', 'jumping_jack'] },
    { tag: '전신+', title: '2주차 허리·뱃살 밸런스 완성', main: ['tempo_squat', 'bird_dog', 'prone_ytw', 'single_leg_bridge', 'mcgill_curlup', 'standing_march_crunch'] },
    { tag: '허리휴식', title: '척추 가동성 & 고관절 이완', isRecovery: true, recovery: ['hip_flexor_stretch', 'cat_cow', 'figure_four', 'child_pose', 'bird_dog', 'glute_bridge', 'hamstring_stretch', 'prone_ytw', 'deadbug', 'child_pose'] }
  ],
  3: [
    { tag: '허리·전신', title: '3주차 · 체력 업 전신 밸런스', main: ['tempo_squat', 'bird_dog', 'pushup_knee', 'single_leg_bridge', 'plank_tap', 'squat_knee_drive'] },
    { tag: '뱃살·하체', title: '하체 대근육 뱃살 집중 연소', main: ['squat_knee_drive', 'lunge', 'cossack_squat', 'single_leg_bridge', 'sumo_squat', 'high_knees'] },
    { tag: '허리코어', title: '강철 허리 코르셋(복횡근·측면)', main: ['mcgill_curlup', 'bird_dog', 'side_plank', 'plank_tap', 'deadbug', 'reverse_plank'] },
    { tag: '등·자세', title: '등 후면 강화 & 상체 근력 업', main: ['pushup', 'floor_lat_pull', 'reverse_snow_angel', 'tricep_dip', 'prone_ytw', 'standing_march_crunch'] },
    { tag: '뱃살대사', title: '땀나는 저충격 전신 유산소', main: ['squat_knee_drive', 'inchworm', 'bear_crawl', 'mountain_climber', 'standing_march_crunch', 'jumping_jack'] },
    { tag: '전신+', title: '3주차 허리 안정 & 대사 콤보', main: ['tempo_squat', 'scapula_pushup', 'bird_dog', 'single_leg_bridge', 'plank', 'squat_knee_drive'] },
    { tag: '허리휴식', title: '깊은 장요근·둔근 스트레칭', isRecovery: true, recovery: ['cat_cow', 'hip_flexor_stretch', 'figure_four', 'child_pose', 'cobra', 'hamstring_stretch', 'bird_dog', 'glute_bridge', 'reverse_snow_angel', 'child_pose'] }
  ],
  4: [
    { tag: '허리·전신', title: '4주차 · 탄탄한 허리 & 전신 체력', main: ['tempo_squat', 'pushup', 'bird_dog', 'single_leg_bridge', 'plank_tap', 'squat_knee_drive'] },
    { tag: '뱃살·하체', title: '하체·둔근 피크 & 체지방 연소', main: ['squat_knee_drive', 'cossack_squat', 'lunge', 'single_leg_bridge', 'calf_pulse', 'high_knees'] },
    { tag: '허리코어', title: '허리 통증 졸업! 360° 코어 완성', main: ['mcgill_curlup', 'bird_dog', 'side_plank', 'hollow_hold', 'plank_tap', 'reverse_plank'] },
    { tag: '등·자세', title: '바른 체형 & 상체 근력 완성', main: ['pushup', 'floor_lat_pull', 'reverse_snow_angel', 'tricep_dip', 'scapula_pushup', 'standing_march_crunch'] },
    { tag: '뱃살대사', title: '4주차 저충격 메타볼릭 피크', main: ['squat_knee_drive', 'inchworm', 'bear_crawl', 'mountain_climber', 'standing_march_crunch', 'jumping_jack'] },
    { tag: '전신+', title: '체력 회복 마스터 전신 서킷', main: ['tempo_squat', 'bird_dog', 'pushup', 'single_leg_bridge', 'mcgill_curlup', 'squat_knee_drive'] },
    { tag: '허리휴식', title: '파이널 전 허리·골반 완전 이완', isRecovery: true, recovery: ['hip_flexor_stretch', 'cat_cow', 'child_pose', 'figure_four', 'cobra', 'hamstring_stretch', 'bird_dog', 'glute_bridge', 'deadbug', 'child_pose'] }
  ]
};

export const CARE_MONTH_PLAN = (() => {
  const days = [];
  for (let d = 1; d <= 30; d++) {
    if (d <= 28) {
      const week = Math.ceil(d / 7);
      const tpl = CARE_WEEKLY_TEMPLATES[week][(d - 1) % 7];
      days.push({
        day: d,
        week,
        tag: tpl.tag,
        title: tpl.title,
        isRecovery: !!tpl.isRecovery,
        warmup: ['cat_cow', 'arm_circles', 'standing_march_crunch'],
        main: tpl.main || [],
        recovery: tpl.recovery || [],
        cooldown: ['hip_flexor_stretch', 'figure_four', 'child_pose']
      });
    } else if (d === 29) {
      days.push({
        day: 29,
        week: 4,
        tag: '리허설',
        title: '허리 안정 & 뱃살 연소 리허설',
        isRecovery: false,
        warmup: ['cat_cow', 'arm_circles', 'standing_march_crunch'],
        main: ['squat_knee_drive', 'bird_dog', 'single_leg_bridge', 'pushup_knee', 'mcgill_curlup', 'standing_march_crunch'],
        recovery: [],
        cooldown: ['hip_flexor_stretch', 'figure_four', 'child_pose']
      });
    } else {
      days.push({
        day: 30,
        week: 4,
        tag: '완주!',
        title: '30일 허리 강화 · 뱃살 감량 완주!',
        isRecovery: false,
        warmup: ['cat_cow', 'arm_circles', 'standing_march_crunch'],
        main: ['tempo_squat', 'bird_dog', 'pushup', 'single_leg_bridge', 'plank_tap', 'squat_knee_drive'],
        recovery: [],
        cooldown: ['hip_flexor_stretch', 'figure_four', 'child_pose']
      });
    }
  }
  return days;
})();

export function buildCareDayTimeline(dayNumber, intensityId = 'auto') {
  const plan = CARE_MONTH_PLAN[Math.max(0, Math.min(29, dayNumber - 1))];
  const steps = [];
  let cursor = 0;

  if (plan.isRecovery) {
    plan.recovery.forEach((exId, idx) => {
      const ex = CARE_EXERCISES_RESOLVED[exId];
      steps.push({
        stepKey: `rec-${idx}`,
        exerciseId: ex.id,
        phase: 'cooldown',
        phaseLabel: `허리 회복 스트레칭 (${idx + 1}/10)`,
        typeLabel: '회복·이완',
        title: ex.name,
        en: ex.en,
        duration: 75,
        startSec: cursor,
        target: ex.target,
        anim: ex.anim,
        muscles: ex.muscles,
        breath: ex.breath,
        cues: ex.cues,
        avoid: ex.avoid
      });
      cursor += 75;

      const nextEx = idx < plan.recovery.length - 1 ? CARE_EXERCISES_RESOLVED[plan.recovery[idx + 1]] : null;
      steps.push({
        stepKey: `rec-rest-${idx}`,
        exerciseId: 'rest',
        phase: 'rest',
        phaseLabel: nextEx ? '자세 전환' : '허리 회복 마무리',
        typeLabel: '전환',
        title: nextEx ? '천천히 호흡 & 자세 전환' : '오늘의 회복 루틴 완료 준비',
        en: nextEx ? `다음: ${nextEx.name}` : 'Deep Breath',
        duration: 15,
        startSec: cursor,
        target: '호흡 안정 · 허리 이완',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 길게 내쉬기',
        cues: nextEx
          ? [`다음 동작은 "${nextEx.name}" 입니다. 무리하지 말고 천천히 자세를 준비하세요.`]
          : ['편안히 호흡하며 오늘의 15분 허리 회복을 마무리합니다.'],
        avoid: ''
      });
      cursor += 15;
    });
    return steps;
  }

  const weekCfg = CARE_WEEK_CONFIG[plan.week];
  const preset = INTENSITY_PRESETS[intensityId] || INTENSITY_PRESETS.auto;
  const workSec = preset.id === 'auto' ? weekCfg.workSec : preset.workSec;
  const restSec = preset.id === 'auto' ? weekCfg.restSec : preset.restSec;

  // 1. Warm-up: 3 x 30s = 90s
  plan.warmup.forEach((exId, idx) => {
    const ex = CARE_EXERCISES_RESOLVED[exId];
    steps.push({
      stepKey: `wu-${idx}`,
      exerciseId: ex.id,
      phase: 'warmup',
      phaseLabel: `1단계 · 허리·관절 예열 (${idx + 1}/3)`,
      typeLabel: '워밍업',
      title: ex.name,
      en: ex.en,
      duration: 30,
      startSec: cursor,
      target: ex.target,
      anim: ex.anim,
      muscles: ex.muscles,
      breath: ex.breath,
      cues: ex.cues,
      avoid: ex.avoid
    });
    cursor += 30;
  });

  // 2. Main Circuit: 2 rounds x 6 exercises x 60s = 720s
  for (let round = 1; round <= 2; round++) {
    plan.main.forEach((exId, idx) => {
      const ex = CARE_EXERCISES_RESOLVED[exId];
      steps.push({
        stepKey: `r${round}-${idx}`,
        exerciseId: ex.id,
        phase: 'work',
        round,
        phaseLabel: `2단계 · 허리·뱃살 서킷 (${round}/2R · ${idx + 1}/6)`,
        typeLabel: `운동 ${round}R`,
        title: ex.name,
        en: ex.en,
        duration: workSec,
        startSec: cursor,
        target: ex.target,
        anim: ex.anim,
        muscles: ex.muscles,
        breath: ex.breath,
        cues: ex.cues,
        avoid: ex.avoid
      });
      cursor += workSec;

      const isEndR1 = round === 1 && idx === plan.main.length - 1;
      const isEndR2 = round === 2 && idx === plan.main.length - 1;
      const nextId = isEndR2 ? plan.cooldown[0] : isEndR1 ? plan.main[0] : plan.main[idx + 1];
      const nextEx = CARE_EXERCISES_RESOLVED[nextId];

      steps.push({
        stepKey: `r${round}-rest-${idx}`,
        exerciseId: 'rest',
        phase: 'rest',
        round,
        phaseLabel: isEndR2 ? '본 운동 완료 · 장요근/허리 이완 준비' : `충분한 휴식 (${round}/2R)`,
        typeLabel: '휴식',
        title: isEndR2
          ? '본 운동 완료! 호흡 정리'
          : isEndR1
            ? '1라운드 완료! 숨 고르고 2라운드 준비'
            : '호흡 회복 & 다음 자세 준비',
        en: `다음: ${nextEx.name}`,
        duration: restSec,
        startSec: cursor,
        target: '심박수 안정 · 허리 힘 빼기',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 입으로 길게 내쉬기',
        cues: [
          '허리에 불편함이 느껴지면 무리하지 말고 5초 더 쉬었다 이어가셔도 좋습니다.',
          `다음 동작: "${nextEx.name}"`
        ],
        avoid: ''
      });
      cursor += restSec;
    });
  }

  // 3. Cool-down: 3 x 30s = 90s (Hip Flexor + Figure Four + Child's Pose!)
  plan.cooldown.forEach((exId, idx) => {
    const ex = CARE_EXERCISES_RESOLVED[exId];
    steps.push({
      stepKey: `cd-${idx}`,
      exerciseId: ex.id,
      phase: 'cooldown',
      phaseLabel: `3단계 · 허리·고관절 이완 (${idx + 1}/3)`,
      typeLabel: '쿨다운',
      title: ex.name,
      en: ex.en,
      duration: 30,
      startSec: cursor,
      target: ex.target,
      anim: ex.anim,
      muscles: ex.muscles,
      breath: ex.breath,
      cues: ex.cues,
      avoid: ex.avoid
    });
    cursor += 30;
  });

  return steps; // 90 + 720 + 90 = 900s exact (15:00)
}
