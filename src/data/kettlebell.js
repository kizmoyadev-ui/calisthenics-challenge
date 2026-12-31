// 30-Day Single-Kettlebell 15-Min Monthly Challenge Data & Timeline Builder
// Symmetrical Left/Right hand programming, exact 15:00 (900s) for every day.

import { EXERCISES as BW_EXERCISES, WEEK_CONFIG, INTENSITY_PRESETS } from './program.js';

function makeLRPair(baseId, baseName, baseEn, category, target, muscles, breath, cuesR, avoid, extra = {}) {
  const cuesL = cuesR.map((c) =>
    c
      .replaceAll('오른손', '__L__')
      .replaceAll('왼손', '오른손')
      .replaceAll('__L__', '왼손')
      .replaceAll('오른발', '__LF__')
      .replaceAll('왼발', '오른발')
      .replaceAll('__LF__', '왼발')
      .replaceAll('오른쪽', '__LS__')
      .replaceAll('왼쪽', '오른쪽')
      .replaceAll('__LS__', '왼쪽')
  );
  return {
    [`${baseId}_r`]: {
      id: `${baseId}_r`,
      name: `${baseName} (오른손)`,
      en: `${baseEn} (Right)`,
      hand: 'right',
      category,
      target,
      muscles,
      anim: `${baseId}_r`,
      breath,
      cues: cuesR,
      avoid,
      ...extra
    },
    [`${baseId}_l`]: {
      id: `${baseId}_l`,
      name: `${baseName} (왼손)`,
      en: `${baseEn} (Left)`,
      hand: 'left',
      category,
      target,
      muscles,
      anim: `${baseId}_l`,
      breath,
      cues: cuesL,
      avoid,
      ...extra
    }
  };
}

export const KB_EXERCISES = {
  // Reuse select bodyweight warm-up/cool-down/rest movements
  hip_hinge: BW_EXERCISES.hip_hinge,
  cat_cow: BW_EXERCISES.cat_cow,
  child_pose: BW_EXERCISES.child_pose,
  cobra: BW_EXERCISES.cobra,
  hamstring_stretch: BW_EXERCISES.hamstring_stretch,
  figure_four: BW_EXERCISES.figure_four,
  rest: BW_EXERCISES.rest,

  // --- KETTLEBELL WARM-UP ---
  kb_halo: {
    id: 'kb_halo',
    name: '케틀벨 헤일로 (어깨 풀기)',
    en: 'Kettlebell Halo',
    hand: 'both',
    category: '스트레칭',
    target: '어깨 가동성 · 흉추 · 코어 예열',
    muscles: ['shoulders', 'core'],
    anim: 'kb_halo',
    breath: '머리 뒤를 지날 때 천천히 내쉬기',
    cues: [
      '케틀벨 손잡이 양옆(혼)을 잡고 가슴 앞에서 시작해 머리 주위로 크게 원을 그립니다.',
      '절반(15초) 후 반대 방향으로 돌리며 갈비뼈가 들리지 않게 복부를 고정하세요.'
    ],
    avoid: '머리를 숙여 피하지 말고 머리 주위로 팔과 어깨만 부드럽게 돌리세요.'
  },
  kb_slingshot: {
    id: 'kb_slingshot',
    name: '케틀벨 어라운드 더 월드',
    en: 'Kettlebell Slingshot',
    hand: 'alt',
    category: '전신·유산소',
    target: '코어 안정 · 악력 · 좌우 손 전환',
    muscles: ['core', 'arms'],
    anim: 'kb_slingshot',
    breath: '리듬에 맞춰 고르게 호흡',
    cues: [
      '허리 주위로 케틀벨을 오른손 → 앞 → 왼손 → 뒤로 부드럽게 넘겨 돌립니다.',
      '몸통이 흔들리지 않게 배와 엉덩이에 힘을 준 상태를 유지하세요.'
    ],
    avoid: '케틀벨이 허벅지에 부딪히지 않도록 팔 길이를 자연스럽게 펴서 돌립니다.'
  },

  // --- TWO-HAND KETTLEBELL FOUNDATIONS ---
  kb_deadlift: {
    id: 'kb_deadlift',
    name: '케틀벨 데드리프트 (양손)',
    en: 'Kettlebell Deadlift',
    hand: 'both',
    category: '하체',
    target: '둔근 · 햄스트링 · 척추기립근',
    muscles: ['glutes', 'back', 'quads'],
    anim: 'kb_deadlift',
    breath: '내려갈 때 마시고 · 일어설 때 내쉬기',
    cues: [
      '두 발 사이 중앙에 케틀벨을 두고, 등을 곧게 편 채 엉덩이를 뒤로 빼 손잡이를 잡습니다.',
      '겨드랑이를 조이고 발바닥으로 지면을 밀며 엉덩이를 앞으로 강하게 조여 일어섭니다.'
    ],
    avoid: '스쿼트처럼 무릎만 앞으로 밀지 말고 고관절을 뒤로 접는 힙 힌지에 집중하세요.'
  },
  kb_swing_2h: {
    id: 'kb_swing_2h',
    name: '양손 케틀벨 스윙',
    en: 'Two-Hand Kettlebell Swing',
    hand: 'both',
    category: '전신·유산소',
    target: '둔근 · 햄스트링 · 코어 · 심폐',
    muscles: ['glutes', 'back', 'core'],
    anim: 'kb_swing_2h',
    breath: '뒤로 접을 때 마시고 · 스윙 업 시 강하게 "후!"',
    cues: [
      '엉덩이를 뒤로 강하게 접었다가(힌지) 골반을 폭발적으로 펴며 케틀벨을 가슴 높이로 띄웁니다.',
      '팔 힘으로 들어 올리지 말고 엉덩이 탄성으로 벨이 자연스럽게 떠오르게 하세요.'
    ],
    avoid: '정점에서 허리를 뒤로 젖히지 말고 머리부터 발끝까지 단단한 플랭크처럼 멈추세요.'
  },
  kb_goblet_squat: {
    id: 'kb_goblet_squat',
    name: '고블릿 스쿼트 (양손)',
    en: 'Kettlebell Goblet Squat',
    hand: 'both',
    category: '하체',
    target: '대퇴사두 · 둔근 · 상부 등 자세',
    muscles: ['quads', 'glutes', 'core'],
    anim: 'kb_goblet_squat',
    breath: '앉을 때 마시고 · 올라올 때 내쉬기',
    cues: [
      '케틀벨을 가슴 앞 쇄골 높이에 바짝 붙이고 팔꿈치를 아래로 모아 줍니다.',
      '가슴을 펴고 팔꿈치가 무릎 안쪽을 스치듯 깊게 앉았다가 밀고 올라옵니다.'
    ],
    avoid: '케틀벨이 가슴에서 멀어지면 허리에 부담이 갑니다. 몸에 바짝 붙여 유지하세요.'
  },
  kb_twist: {
    id: 'kb_twist',
    name: '케틀벨 러시안 트위스트 (양손)',
    en: 'Kettlebell Russian Twist',
    hand: 'both',
    category: '코어',
    target: '복사근 · 회전 코어',
    muscles: ['core'],
    anim: 'kb_twist',
    breath: '좌우 회전할 때마다 짧게 내쉬기',
    cues: [
      '앉아 상체를 45도 뒤로 기울인 채 케틀벨을 양손으로 잡고 좌우로 천천히 회전합니다.',
      '시선과 가슴이 케틀벨과 함께 따라가도록 몸통을 돌려주세요.'
    ],
    avoid: '허리가 둥글게 무너지면 발뒤꿈치를 바닥에 대고 척추를 길게 세우세요.'
  },
  kb_plank_pull: {
    id: 'kb_plank_pull',
    name: '플랭크 케틀벨 풀스루 (좌우 교대)',
    en: 'Plank Kettlebell Pull-Through',
    hand: 'alt',
    category: '코어',
    target: '항회전 코어 · 등 · 어깨 안정',
    muscles: ['core', 'back', 'shoulders'],
    anim: 'kb_plank_pull',
    breath: '끌어당길 때마다 짧게 내쉬기',
    cues: [
      '하이 플랭크 자세에서 발을 넓게 벌리고, 반대쪽 손으로 몸 아래의 케틀벨을 옆으로 끌어옵니다.',
      '오른손·왼손을 번갈아 끌어오며 골반이 좌우로 뒤틀리지 않게 버티세요.'
    ],
    avoid: '엉덩이가 위로 솟거나 좌우로 크게 흔들리지 않게 속도를 천천히 컨트롤하세요.'
  },

  // --- UNILATERAL RIGHT / LEFT PAIRS (Exact Mirrored 3D Animations!) ---
  ...makeLRPair(
    'kb_swing', '원암 케틀벨 스윙', 'One-Arm KB Swing', '전신·유산소',
    '둔근 · 햄스트링 · 항회전 코어 · 악력', ['glutes', 'core', 'back'],
    '힌지 시 마시고 · 힙 스냅 시 강하게 내쉬기',
    [
      '오른손으로 케틀벨을 잡고 양손 스윙과 동일하게 힙 힌지 탄성으로 가슴 높이까지 띄웁니다.',
      '왼손은 자연스럽게 리듬을 맞추며 몸통이 오른쪽으로 돌아가지 않게 복부로 버티세요.'
    ],
    '어깨가 앞으로 빠지지 않도록 오른손 날개뼈를 뒤로 단단히 고정하세요.'
  ),

  ...makeLRPair(
    'kb_row', '원암 벤트오버 로우', 'One-Arm KB Row', '등·자세',
    '광배근 · 승모근 · 후면 어깨 · 이두', ['back', 'arms'],
    '당길 때 내쉬고 · 내릴 때 마시기',
    [
      '왼발을 앞으로 두고 상체를 45도 숙여 왼손을 왼쪽 허벅지에 살짝 지지합니다.',
      '오른손으로 케틀벨을 골반(바지 주머니) 쪽으로 당기며 등 근육을 1초 수축합니다.'
    ],
    '팔꿈치를 옆으로 벌려 어깨로 들지 말고, 팔꿈치를 옆구리에 스치듯 뒤로 당기세요.'
  ),

  ...makeLRPair(
    'kb_press', '원암 오버헤드 프레스', 'One-Arm Overhead Press', '상체 밀기',
    '어깨(삼각근) · 삼두 · 코어 안정', ['shoulders', 'arms', 'core'],
    '밀어올릴 때 강하게 내쉬고 · 내릴 때 마시기',
    [
      '오른손 프론트 랙 자세(주먹을 턱 아래, 전완 수직)에서 시작해 머리 위로 곧게 밀어 올립니다.',
      '정점에서 오른팔 이두가 귀 옆에 오도록 펴고, 왼손은 주먹을 쥐어 균형을 잡으세요.'
    ],
    '허리가 뒤로 꺾이거나 몸통이 왼쪽으로 기울지 않게 둔근과 복부를 단단히 조이세요.'
  ),

  ...makeLRPair(
    'kb_push_press', '원암 푸시 프레스', 'One-Arm Push Press', '상체 밀기',
    '어깨 · 하체 협응 · 삼두 · 전신 파워', ['shoulders', 'quads', 'arms'],
    '무릎 굽힐 때 마시고 · 폭발적으로 밀 때 내쉬기',
    [
      '오른손 랙 자세에서 무릎을 살짝 굽혔다가(딥) 하체 반동으로 케틀벨을 머리 위로 밀어 올립니다.',
      '내릴 때는 천천히 컨트롤하며 오른손 랙 자세로 부드럽게 돌아오세요.'
    ],
    '무릎을 너무 깊게 앉지 말고 10~15cm 짧은 딥으로 수직 추진력을 만드세요.'
  ),

  ...makeLRPair(
    'kb_clean', '원암 케틀벨 클린', 'One-Arm KB Clean', '전신·유산소',
    '전신 협응 · 둔근 · 등 · 전완', ['glutes', 'back', 'arms'],
    '스윙 시 마시고 · 랙 착지 시 "칫!" 내쉬기',
    [
      '오른손으로 다리 사이 백스윙 후 골반을 펴며 팔꿈치를 몸에 붙여 케틀벨을 가슴 앞 랙 자세로 감아올립니다.',
      '케틀벨이 손목을 치지 않도록 벨이 올라오는 순간 손이 손잡이 안쪽으로 쏙 들어가게 받으세요.'
    ],
    '팔로 크게 포물선을 그리면 전완에 충격이 갑니다. 지퍼를 올리듯 몸에 바짝 붙여 올리세요.'
  ),

  ...makeLRPair(
    'kb_high_pull', '원암 케틀벨 하이 풀', 'One-Arm KB High Pull', '등·자세',
    '후면 어깨 · 승모근 · 둔근 · 심폐', ['back', 'shoulders', 'glutes'],
    '당길 때 강하게 내쉬기',
    [
      '오른손 원암 스윙 탄력으로 올라올 때 팔꿈치를 뒤로 힘차게 당겨 어깨 높이까지 끌어올립니다.',
      '잠시 정점에서 멈춘 뒤 자연스럽게 앞으로 밀어내며 다리 사이 백스윙으로 연결하세요.'
    ],
    '팔꿈치가 손목보다 낮게 처지지 않게 수평으로 뒤쪽을 향해 당겨주세요.'
  ),

  ...makeLRPair(
    'kb_rack_squat', '원암 프론트 랙 스쿼트', 'Single-Arm Rack Squat', '하체',
    '대퇴사두 · 둔근 · 비대칭 코어 안정', ['quads', 'glutes', 'core'],
    '앉을 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손 랙 자세로 케틀벨을 가슴 앞에 안정시키고 왼팔은 옆으로 살짝 뻗어 균형을 잡습니다.',
      '무게가 한쪽에 실려도 상체가 기울어지지 않게 코어에 힘을 주며 깊게 스쿼트합니다.'
    ],
    '오른쪽 어깨가 말리지 않게 가슴을 활짝 열고 정면을 바라보세요.'
  ),

  ...makeLRPair(
    'kb_lunge', '원암 랙 리버스 런지', 'Racked Reverse Lunge', '하체',
    '둔근 · 허벅지 · 골반 밸런스', ['quads', 'glutes', 'core'],
    '내려갈 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손 프론트 랙 자세를 유지한 채 오른발을 뒤로 길게 빼 양 무릎 90도로 앉습니다.',
      '앞쪽(왼발) 뒤꿈치로 바닥을 밀며 시작 자세로 힘차게 돌아오세요.'
    ],
    '케틀벨 무게 때문에 상체가 오른쪽으로 기울지 않도록 복부와 엉덩이를 단단히 잡으세요.'
  ),

  ...makeLRPair(
    'kb_rdl', '원암 싱글레그 데드리프트', 'Single-Leg KB RDL', '하체',
    '햄스트링 · 둔근 · 발목 안정', ['glutes', 'back'],
    '숙일 때 마시고 · 일어설 때 내쉬기',
    [
      '오른손에 케틀벨을 들고 왼발로 중심을 잡은 채, 오른다리를 뒤로 뻗으며 상체를 숙입니다.',
      '머리부터 뒤로 뻗은 발뒤꿈치까지 T자 일직선을 만든 뒤 왼엉덩이 힘으로 돌아옵니다.'
    ],
    '중심이 흔들리면 오른발 끝을 바닥에 살짝 대는 킥스탠드(B-스탠스)로 안정적으로 수행하세요.'
  ),

  ...makeLRPair(
    'kb_floor_press', '원암 플로어 프레스', 'One-Arm Floor Press', '상체 밀기',
    '가슴 · 삼두 · 전면 어깨', ['chest', 'arms'],
    '밀어올릴 때 내쉬고 · 내릴 때 마시기',
    [
      '바닥에 누워 무릎을 세우고 오른손에 케틀벨을 든 채 천장으로 수직으로 밀어 올립니다.',
      '오른쪽 팔꿈치를 몸통 45도 각도로 천천히 내려 바닥에 가볍게 닿았다가 다시 밀어 올립니다.'
    ],
    '팔꿈치를 바닥에 쿵 내려놓지 말고 컨트롤하며 1초 멈춘 뒤 밀어 올리세요.'
  ),

  ...makeLRPair(
    'kb_suitcase_march', '원암 수트케이스 행진', 'Suitcase March', '코어',
    '옆구리(복사근) · 척추 안정 · 악력', ['core', 'shoulders'],
    '무릎 들 때마다 복부 조이며 내쉬기',
    [
      '오른손에 여행가방을 들듯 케틀벨을 몸 옆에 자연스럽게 들고 섭니다.',
      '상체가 오른쪽으로 기울지 않게 옆구리에 힘을 꽉 준 채 제자리에서 무릎을 천천히 높게 듭니다.'
    ],
    '반대쪽(왼쪽)으로 과하게 몸을 젖히지 말고 머리부터 골반까지 수직을 유지하세요.'
  ),

  ...makeLRPair(
    'kb_windmill', '원암 하프 윈드밀', 'Kettlebell Windmill', '코어',
    '복사근 · 어깨 안정 · 고관절 유연성', ['core', 'shoulders', 'glutes'],
    '내려갈 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손으로 케틀벨을 머리 위로 수직 고정하고 시선은 항상 위쪽 케틀벨을 바라봅니다.',
      '오른쪽 엉덩이를 뒤·옆으로 밀며 왼손이 왼쪽 다리를 타고 내려갔다가 옆구리 힘으로 올라옵니다.'
    ],
    '머리 위 오른팔 팔꿈치가 굽혀지지 않게 단단히 잠근 상태를 유지하세요.'
  )
};

// 30-Day Monthly Single-Kettlebell Curriculum (Every day = exact 900s = 15:00!)
// All unilateral exercises appear as exact Right -> Left pairs for 100% symmetrical development.
const KB_WEEKLY_TEMPLATES = {
  1: [
    { tag: '전신', title: '케틀벨 기초 전신 밸런스', main: ['kb_deadlift', 'kb_goblet_squat', 'kb_row_r', 'kb_row_l', 'kb_press_r', 'kb_press_l'] },
    { tag: '상체·등', title: '오른손/왼손 상체 기초', main: ['kb_press_r', 'kb_press_l', 'kb_row_r', 'kb_row_l', 'kb_floor_press_r', 'kb_floor_press_l'] },
    { tag: '하체·힙', title: '케틀벨 하체 & 힙 힌지', main: ['kb_goblet_squat', 'kb_deadlift', 'kb_lunge_r', 'kb_lunge_l', 'kb_rdl_r', 'kb_rdl_l'] },
    { tag: '코어', title: '비대칭 코어 & 자세 안정', main: ['kb_suitcase_march_r', 'kb_suitcase_march_l', 'kb_plank_pull', 'kb_twist', 'kb_floor_press_r', 'kb_floor_press_l'] },
    { tag: '파워', title: '케틀벨 스윙 & 전신 대사', main: ['kb_swing_2h', 'kb_goblet_squat', 'kb_row_r', 'kb_row_l', 'kb_suitcase_march_r', 'kb_suitcase_march_l'] },
    { tag: '전신+', title: '1주차 케틀벨 종합 리캡', main: ['kb_swing_2h', 'kb_deadlift', 'kb_press_r', 'kb_press_l', 'kb_lunge_r', 'kb_lunge_l'] },
    { tag: '회복', title: '케틀벨 모빌리티 & 전신 이완', isRecovery: true, recovery: ['kb_halo', 'hip_hinge', 'kb_slingshot', 'cat_cow', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'kb_halo', 'child_pose'] }
  ],
  2: [
    { tag: '전신', title: '원암 스윙 & 스쿼트 스탠다드', main: ['kb_swing_r', 'kb_swing_l', 'kb_goblet_squat', 'kb_row_r', 'kb_row_l', 'kb_plank_pull'] },
    { tag: '상체·등', title: '어깨 프레스 & 등 집중', main: ['kb_clean_r', 'kb_clean_l', 'kb_press_r', 'kb_press_l', 'kb_row_r', 'kb_row_l'] },
    { tag: '하체·힙', title: '원암 랙 스쿼트 & 런지', main: ['kb_rack_squat_r', 'kb_rack_squat_l', 'kb_swing_2h', 'kb_lunge_r', 'kb_lunge_l', 'kb_deadlift'] },
    { tag: '코어', title: '윈드밀 & 풀스루 코어', main: ['kb_windmill_r', 'kb_windmill_l', 'kb_plank_pull', 'kb_twist', 'kb_suitcase_march_r', 'kb_suitcase_march_l'] },
    { tag: '파워', title: '원암 클린 & 하이풀 서킷', main: ['kb_swing_2h', 'kb_clean_r', 'kb_clean_l', 'kb_high_pull_r', 'kb_high_pull_l', 'kb_goblet_squat'] },
    { tag: '전신+', title: '2주차 전신 균형 챌린지', main: ['kb_swing_r', 'kb_swing_l', 'kb_rack_squat_r', 'kb_rack_squat_l', 'kb_floor_press_r', 'kb_floor_press_l'] },
    { tag: '회복', title: '어깨·고관절 모빌리티 회복', isRecovery: true, recovery: ['kb_halo', 'cat_cow', 'hip_hinge', 'kb_slingshot', 'cobra', 'child_pose', 'figure_four', 'hamstring_stretch', 'kb_halo', 'child_pose'] }
  ],
  3: [
    { tag: '전신', title: '클린·프레스·스쿼트 트라이오', main: ['kb_clean_r', 'kb_clean_l', 'kb_press_r', 'kb_press_l', 'kb_rack_squat_r', 'kb_rack_squat_l'] },
    { tag: '상체·등', title: '푸시프레스 & 하이풀 조각', main: ['kb_push_press_r', 'kb_push_press_l', 'kb_high_pull_r', 'kb_high_pull_l', 'kb_floor_press_r', 'kb_floor_press_l'] },
    { tag: '하체·힙', title: '싱글레그 RDL & 랙 하체', main: ['kb_rack_squat_r', 'kb_rack_squat_l', 'kb_rdl_r', 'kb_rdl_l', 'kb_lunge_r', 'kb_lunge_l'] },
    { tag: '코어', title: '하드스타일 코어 집중', main: ['kb_windmill_r', 'kb_windmill_l', 'kb_suitcase_march_r', 'kb_suitcase_march_l', 'kb_plank_pull', 'kb_twist'] },
    { tag: '파워', title: '고밀도 원암 스윙 대사', main: ['kb_swing_r', 'kb_swing_l', 'kb_push_press_r', 'kb_push_press_l', 'kb_row_r', 'kb_row_l'] },
    { tag: '전신+', title: '3주차 상·하체 콤보 플로우', main: ['kb_swing_2h', 'kb_clean_r', 'kb_clean_l', 'kb_lunge_r', 'kb_lunge_l', 'kb_plank_pull'] },
    { tag: '회복', title: '깊은 스트레칭 & 관절 리셋', isRecovery: true, recovery: ['cat_cow', 'kb_halo', 'hip_hinge', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'kb_slingshot', 'kb_halo', 'child_pose'] }
  ],
  4: [
    { tag: '전신', title: '4주차 마스터 케틀벨 전신', main: ['kb_swing_r', 'kb_swing_l', 'kb_push_press_r', 'kb_push_press_l', 'kb_rack_squat_r', 'kb_rack_squat_l'] },
    { tag: '상체·등', title: '상체 스트렝스 완성', main: ['kb_clean_r', 'kb_clean_l', 'kb_press_r', 'kb_press_l', 'kb_row_r', 'kb_row_l'] },
    { tag: '하체·힙', title: '하체 피크 & 힙 파워', main: ['kb_goblet_squat', 'kb_swing_2h', 'kb_lunge_r', 'kb_lunge_l', 'kb_rdl_r', 'kb_rdl_l'] },
    { tag: '코어', title: '강철 항회전 코어 완성', main: ['kb_windmill_r', 'kb_windmill_l', 'kb_plank_pull', 'kb_twist', 'kb_suitcase_march_r', 'kb_suitcase_march_l'] },
    { tag: '파워', title: '전신 폭발 컨디셔닝', main: ['kb_swing_r', 'kb_swing_l', 'kb_high_pull_r', 'kb_high_pull_l', 'kb_push_press_r', 'kb_push_press_l'] },
    { tag: '전신+', title: '4주차 토탈 케틀벨 플로우', main: ['kb_clean_r', 'kb_clean_l', 'kb_rack_squat_r', 'kb_rack_squat_l', 'kb_floor_press_r', 'kb_floor_press_l'] },
    { tag: '회복', title: '파이널 전 액티브 리커버리', isRecovery: true, recovery: ['kb_halo', 'cat_cow', 'hip_hinge', 'child_pose', 'cobra', 'figure_four', 'hamstring_stretch', 'kb_slingshot', 'kb_halo', 'child_pose'] }
  ]
};

export const KB_MONTH_PLAN = (() => {
  const days = [];
  for (let d = 1; d <= 30; d++) {
    if (d <= 28) {
      const week = Math.ceil(d / 7);
      const tpl = KB_WEEKLY_TEMPLATES[week][(d - 1) % 7];
      days.push({
        day: d,
        week,
        tag: tpl.tag,
        title: tpl.title,
        isRecovery: !!tpl.isRecovery,
        warmup: ['kb_halo', 'hip_hinge', 'kb_slingshot'],
        main: tpl.main || [],
        recovery: tpl.recovery || [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else if (d === 29) {
      days.push({
        day: 29,
        week: 4,
        tag: '리허설',
        title: '케틀벨 밸런스 피크 플로우',
        isRecovery: false,
        warmup: ['kb_halo', 'hip_hinge', 'kb_slingshot'],
        main: ['kb_swing_2h', 'kb_goblet_squat', 'kb_row_r', 'kb_row_l', 'kb_press_r', 'kb_press_l'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else {
      days.push({
        day: 30,
        week: 4,
        tag: '파이널',
        title: '30일 싱글 케틀벨 파이널 완주!',
        isRecovery: false,
        warmup: ['kb_halo', 'hip_hinge', 'kb_slingshot'],
        main: ['kb_swing_r', 'kb_swing_l', 'kb_clean_r', 'kb_clean_l', 'kb_push_press_r', 'kb_push_press_l'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'figure_four']
      });
    }
  }
  return days;
})();

export function buildKbDayTimeline(dayNumber, intensityId = 'auto') {
  const plan = KB_MONTH_PLAN[Math.max(0, Math.min(29, dayNumber - 1))];
  const steps = [];
  let cursor = 0;

  if (plan.isRecovery) {
    plan.recovery.forEach((exId, idx) => {
      const ex = KB_EXERCISES[exId];
      steps.push({
        stepKey: `rec-${idx}`,
        exerciseId: ex.id,
        hand: ex.hand || null,
        phase: 'cooldown',
        phaseLabel: `케틀벨 회복 (${idx + 1}/10)`,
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

      const nextEx = idx < plan.recovery.length - 1 ? KB_EXERCISES[plan.recovery[idx + 1]] : null;
      steps.push({
        stepKey: `rec-rest-${idx}`,
        exerciseId: 'rest',
        hand: null,
        phase: 'rest',
        phaseLabel: nextEx ? '자세 전환' : '회복 루틴 마무리',
        typeLabel: '전환',
        title: nextEx ? '편안히 호흡 & 자세 전환' : '오늘의 회복 루틴 완료 준비',
        en: nextEx ? `다음: ${nextEx.name}` : 'Deep Breath',
        duration: 15,
        startSec: cursor,
        target: '호흡 안정 · 근육 이완',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 길게 내쉬기',
        cues: nextEx
          ? [`다음 동작은 "${nextEx.name}" 입니다. 천천히 자세를 준비하세요.`]
          : ['편안히 호흡하며 오늘의 회복 15분을 마무리합니다.'],
        avoid: ''
      });
      cursor += 15;
    });
    return steps;
  }

  const weekCfg = WEEK_CONFIG[plan.week];
  const preset = INTENSITY_PRESETS[intensityId] || INTENSITY_PRESETS.auto;
  const workSec = preset.id === 'auto' ? weekCfg.workSec : preset.workSec;
  const restSec = preset.id === 'auto' ? weekCfg.restSec : preset.restSec;

  // 1. Warm-up: 3 x 30s = 90s
  plan.warmup.forEach((exId, idx) => {
    const ex = KB_EXERCISES[exId];
    steps.push({
      stepKey: `wu-${idx}`,
      exerciseId: ex.id,
      hand: ex.hand || null,
      phase: 'warmup',
      phaseLabel: `1단계 · 케틀벨 워밍업 (${idx + 1}/3)`,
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

  // 2. Main Circuit: 2 rounds x 6 exercises x (workSec + restSec = 60s) = 720s
  for (let round = 1; round <= 2; round++) {
    plan.main.forEach((exId, idx) => {
      const ex = KB_EXERCISES[exId];
      const handTag = ex.hand === 'right' ? '오른손' : ex.hand === 'left' ? '왼손' : ex.hand === 'both' ? '양손' : '교대';
      steps.push({
        stepKey: `r${round}-${idx}`,
        exerciseId: ex.id,
        hand: ex.hand || null,
        phase: 'work',
        round,
        phaseLabel: `2단계 · 케틀벨 서킷 (${round}/2R · ${handTag})`,
        typeLabel: `${handTag} · ${round}R`,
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
      const nextEx = KB_EXERCISES[nextId];

      steps.push({
        stepKey: `r${round}-rest-${idx}`,
        exerciseId: 'rest',
        hand: null,
        phase: 'rest',
        round,
        phaseLabel: isEndR2 ? '본 운동 완료 · 쿨다운 준비' : `휴식 & 손 전환 (${round}/2R)`,
        typeLabel: '휴식',
        title: isEndR2
          ? '케틀벨 서킷 완주! 벨 내려놓기'
          : isEndR1
            ? '1라운드 완료! 2라운드 준비'
            : '짧은 휴식 & 파지 전환',
        en: `다음: ${nextEx.name}`,
        duration: restSec,
        startSec: cursor,
        target: '호흡 회복 · 안전한 벨 파지',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 입으로 길게 내쉬기',
        cues: [
          '허리를 곧게 펴고 안전하게 호흡을 정돈하세요.',
          `다음 동작: "${nextEx.name}"`
        ],
        avoid: ''
      });
      cursor += restSec;
    });
  }

  // 3. Cool-down: 3 x 30s = 90s
  plan.cooldown.forEach((exId, idx) => {
    const ex = KB_EXERCISES[exId];
    steps.push({
      stepKey: `cd-${idx}`,
      exerciseId: ex.id,
      hand: null,
      phase: 'cooldown',
      phaseLabel: `3단계 · 쿨다운 (${idx + 1}/3)`,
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
