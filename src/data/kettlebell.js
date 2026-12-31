// 30-Day Single Hybrid Bell (Kettlebell + Dumbbell / YBell) 15-Min Monthly Challenge
// Uses Center Grip (Dumbbell), Outer Grip (Kettlebell), Double Grip (Two-Hand), and Floor Grip (Push-up)
// Includes dedicated Chest, Biceps, Triceps, Back, Shoulders, Legs, and Core programming (900s exact/day).

import { EXERCISES as BW_EXERCISES, WEEK_CONFIG, INTENSITY_PRESETS } from './program.js?v=13';

function makeLRPair(baseId, baseName, baseEn, category, grip, target, muscles, breath, cuesR, avoid) {
  const cuesL = cuesR.map((c) =>
    c
      .replaceAll('오른손', '__L__').replaceAll('왼손', '오른손').replaceAll('__L__', '왼손')
      .replaceAll('오른발', '__LF__').replaceAll('왼발', '오른발').replaceAll('__LF__', '왼발')
      .replaceAll('오른팔', '__LA__').replaceAll('왼팔', '오른팔').replaceAll('__LA__', '왼팔')
      .replaceAll('오른쪽', '__LS__').replaceAll('왼쪽', '오른쪽').replaceAll('__LS__', '왼쪽')
  );
  return {
    [`${baseId}_r`]: {
      id: `${baseId}_r`,
      name: `${baseName} (오른손)`,
      en: `${baseEn} (Right)`,
      hand: 'right',
      grip,
      category,
      target,
      muscles,
      anim: `${baseId}_r`,
      breath,
      cues: cuesR,
      avoid
    },
    [`${baseId}_l`]: {
      id: `${baseId}_l`,
      name: `${baseName} (왼손)`,
      en: `${baseEn} (Left)`,
      hand: 'left',
      grip,
      category,
      target,
      muscles,
      anim: `${baseId}_l`,
      breath,
      cues: cuesL,
      avoid
    }
  };
}

export const KB_EXERCISES = {
  // Reuse warm-up/cool-down/rest movements
  hip_hinge: BW_EXERCISES.hip_hinge,
  cat_cow: BW_EXERCISES.cat_cow,
  child_pose: BW_EXERCISES.child_pose,
  cobra: BW_EXERCISES.cobra,
  hamstring_stretch: BW_EXERCISES.hamstring_stretch,
  figure_four: BW_EXERCISES.figure_four,
  rest: BW_EXERCISES.rest,

  // --- WARM-UP ---
  kb_halo: {
    id: 'kb_halo',
    name: '하이브리드 벨 헤일로',
    en: 'Hybrid Bell Halo',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '스트레칭',
    target: '어깨 가동성 · 흉추 · 코어 예열',
    muscles: ['shoulders', 'core'],
    anim: 'kb_halo',
    breath: '머리 뒤를 지날 때 천천히 내쉬기',
    cues: [
      '양쪽 바깥 손잡이를 두 손으로 잡고(더블 그립) 가슴 앞에서 시작해 머리 주위로 크게 원을 그립니다.',
      '절반(15초) 후 반대 방향으로 돌리며 갈비뼈가 들리지 않게 복부를 고정하세요.'
    ],
    avoid: '머리를 숙여 피하지 말고 머리 주위로 팔과 어깨만 부드럽게 돌리세요.'
  },
  kb_slingshot: {
    id: 'kb_slingshot',
    name: '어라운드 더 월드 (좌우 패스)',
    en: 'Around The World',
    hand: 'alt',
    grip: '아우터 그립(교대)',
    category: '전신·유산소',
    target: '코어 안정 · 악력 · 좌우 손 전환',
    muscles: ['core', 'arms'],
    anim: 'kb_slingshot',
    breath: '리듬에 맞춰 고르게 호흡',
    cues: [
      '바깥쪽 손잡이를 잡고 허리 주위로 오른손 → 앞 → 왼손 → 뒤로 부드럽게 넘겨 돌립니다.',
      '몸통이 흔들리지 않게 배와 엉덩이에 힘을 준 상태를 유지하세요.'
    ],
    avoid: '벨이 허벅지에 부딪히지 않도록 팔을 자연스럽게 펴서 돌립니다.'
  },

  // --- CHEST (가슴 전용) ---
  kb_chest_squeeze: {
    id: 'kb_chest_squeeze',
    name: '플로어 스퀴즈 체스트 프레스',
    en: 'Double-Grip Squeeze Chest Press',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '가슴',
    target: '대흉근 안쪽 · 가슴 중앙 · 삼두',
    muscles: ['chest', 'arms'],
    anim: 'kb_chest_squeeze',
    breath: '천장으로 밀며 내쉬고 · 내릴 때 마시기',
    cues: [
      '누워서 무릎을 세우고 양쪽 바깥 손잡이를 두 손으로 잡은 뒤, 양손을 안쪽으로 강하게 모아 짜줍니다.',
      '안쪽으로 조이는 힘을 유지한 채 가슴 중앙 위에서 천장으로 수직으로 밀어 올렸다 내립니다.'
    ],
    avoid: '팔 힘으로만 밀지 말고 가슴 중앙에 주름이 잡히듯 양손을 서로 모으는 압력을 끝까지 유지하세요.'
  },
  ...makeLRPair(
    'kb_floor_press', '원암 플로어 체스트 프레스', 'One-Arm Floor Chest Press', '가슴', '센터 그립(아령)',
    '대흉근 전체 · 삼두 · 전면 어깨', ['chest', 'arms'],
    '밀어올릴 때 내쉬고 · 내릴 때 마시기',
    [
      '사진처럼 가운데 손잡이(센터 그립)를 오른손으로 쥐고 바닥에 누워 무릎을 세웁니다.',
      '오른쪽 팔꿈치를 몸통 45도 각도로 내려 바닥에 가볍게 닿았다가 가슴 힘으로 천장으로 밀어 올립니다.'
    ],
    '팔꿈치가 어깨선(90도)까지 벌어지지 않게 45도 아래로 내려야 어깨가 안전하고 가슴 자극이 커집니다.'
  ),
  ...makeLRPair(
    'kb_floor_fly', '원암 플로어 체스트 플라이', 'One-Arm Floor Chest Fly', '가슴', '센터 그립(아령)',
    '대흉근 바깥쪽 · 가슴 라인 확장', ['chest'],
    '모아올릴 때 내쉬고 · 벌릴 때 마시기',
    [
      '센터 그립으로 오른손에 기구를 쥐고 누워 팔꿈치를 살짝 굽힌(15도) 채 천장으로 듭니다.',
      '큰 나무를 안듯 호를 그리며 오른팔을 옆 바닥 가까이 넓게 벌렸다가 가슴 근육으로 중앙으로 모아옵니다.'
    ],
    '팔꿈치를 완전히 펴거나 꺾지 말고, 굽힌 각도를 그대로 고정한 채 어깨 관절에서만 넓게 움직이세요.'
  ),
  ...makeLRPair(
    'kb_offset_pushup', '오프셋 가슴 푸시업 (바닥 그립)', 'Hybrid Offset Push-up', '가슴', '바닥 그립(푸시업)',
    '대흉근 깊은 가동범위 · 코어 · 삼두', ['chest', 'arms', 'core'],
    '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    [
      '기구를 바닥에 안정적으로 내려놓고 오른손은 상단 손잡이를, 왼손은 바닥을 짚고 푸시업 자세를 잡습니다.',
      '오른쪽 가슴이 더 깊게 늘어나도록 천천히 내려갔다가 양손으로 강하게 밀어 올립니다. (무릎 대고 수행 가능)'
    ],
    '기구가 흔들리지 않도록 평평한 매트 위에 두고 손목이 꺾이지 않게 수직으로 짚으세요.'
  ),

  // --- BICEPS & TRICEPS (이두 · 삼두 전용) ---
  ...makeLRPair(
    'kb_bicep_curl', '원암 이두 컬', 'One-Arm Bicep Curl', '이두·삼두', '센터 그립(아령)',
    '이두근(알통) · 전완근', ['arms'],
    '감아올릴 때 내쉬고 · 천천히 내릴 때 마시기',
    [
      '센터 그립(아령 모드)으로 오른손에 기구를 쥐고 손바닥이 앞을 향하게 팔꿈치를 옆구리에 고정합니다.',
      '반동 없이 오른손을 어깨 쪽으로 끝까지 감아올려 1초 쥐어짠 뒤, 2~3초에 걸쳐 천천히 내립니다.'
    ],
    '팔꿈치가 앞뒤로 크게 흔들리거나 허리를 뒤로 젖혀 반동으로 들지 마세요.'
  ),
  kb_hammer_curl_2h: {
    id: 'kb_hammer_curl_2h',
    name: '양손 더블그립 해머 컬',
    en: 'Double-Grip Hammer Curl',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '이두·삼두',
    target: '상완근 · 이두 바깥쪽 · 전완',
    muscles: ['arms'],
    anim: 'kb_hammer_curl_2h',
    breath: '올릴 때 내쉬고 · 내릴 때 마시기',
    cues: [
      '양쪽 바깥 손잡이를 두 손으로 마주 보게 잡고(더블 그립) 양 팔꿈치를 갈비뼈 옆에 단단히 붙입니다.',
      '기구를 가슴 앞까지 부드럽게 말아 올린 뒤 이두와 전완에 힘을 유지하며 천천히 내립니다.'
    ],
    avoid: '어깨가 앞으로 말리거나 으쓱 올라가지 않게 가슴을 펴고 팔꿈치만 굽혀주세요.'
  },
  kb_tricep_ext_2h: {
    id: 'kb_tricep_ext_2h',
    name: '양손 오버헤드 삼두 익스텐션',
    en: 'Overhead Tricep Extension',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '이두·삼두',
    target: '삼두근 장두(팔뚝 뒤쪽) 집중',
    muscles: ['arms'],
    anim: 'kb_tricep_ext_2h',
    breath: '위로 펼 때 내쉬고 · 머리 뒤로 내릴 때 마시기',
    cues: [
      '양쪽 바깥 손잡이를 두 손으로 잡고(더블 그립) 머리 위로 들어 올립니다.',
      '양 팔꿈치가 옆으로 벌어지지 않게 고정한 채 머리 뒤로 깊게 내렸다가 삼두 힘으로 천장으로 쭉 폅니다.'
    ],
    avoid: '허리가 과하게 꺾이지 않도록 복부와 엉덩이에 힘을 주고 상체를 곧게 세우세요.'
  },
  ...makeLRPair(
    'kb_tricep_kickback', '원암 삼두 킥백', 'One-Arm Tricep Kickback', '이두·삼두', '센터 그립(아령)',
    '삼두근 외측두 · 팔 뒤쪽 탄력', ['arms'],
    '뒤로 쭉 펼 때 내쉬고 · 접을 때 마시기',
    [
      '왼발을 앞으로 두고 상체를 45도 숙여 왼손으로 허벅지를 지지한 채, 오른손 센터 그립으로 팔꿈치를 등 높이에 고정합니다.',
      '윗팔은 절대 움직이지 말고 아랫팔만 뒤로 쭉 펴 1초간 삼두를 강하게 수축한 뒤 돌아옵니다.'
    ],
    '팔을 흔들어 반동으로 차올리지 말고, 팔꿈치를 몸통에 붙여 끝까지 펴는 데 집중하세요.'
  ),
  ...makeLRPair(
    'kb_tricep_ext', '원암 오버헤드 삼두 익스텐션', 'One-Arm Overhead Tricep Ext', '이두·삼두', '센터 그립(아령)',
    '삼두근 장두 · 좌우 팔 밸런스', ['arms'],
    '위로 펼 때 내쉬고 · 내릴 때 마시기',
    [
      '센터 그립으로 오른손에 기구를 쥐고 머리 위로 든 뒤, 왼손으로 오른쪽 윗팔을 살짝 받쳐 고정합니다.',
      '오른쪽 팔꿈치만 접어 기구를 뒤통수 뒤로 내렸다가 삼두 힘으로 수직으로 쭉 밀어 올립니다.'
    ],
    '무게가 무겁게 느껴지면 양손 오버헤드 익스텐션으로 안전하게 조절하세요.'
  ),

  // --- LOWER BODY / FULL BODY / BACK / SHOULDERS / CORE ---
  kb_deadlift: {
    id: 'kb_deadlift',
    name: '하이브리드 데드리프트',
    en: 'Hybrid Bell Deadlift',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '하체',
    target: '둔근 · 햄스트링 · 척추기립근',
    muscles: ['glutes', 'back', 'quads'],
    anim: 'kb_deadlift',
    breath: '내려갈 때 마시고 · 일어설 때 내쉬기',
    cues: [
      '두 발 사이 중앙에 기구를 두고 등을 곧게 편 채 엉덩이를 뒤로 빼 양쪽 손잡이를 잡습니다.',
      '발바닥으로 지면을 밀며 엉덩이를 앞으로 강하게 조여 일어섭니다.'
    ],
    avoid: '허리가 둥글게 말리지 않도록 가슴을 펴고 고관절 힌지에 집중하세요.'
  },
  kb_swing_2h: {
    id: 'kb_swing_2h',
    name: '양손 스윙 (아우터 그립)',
    en: 'Two-Hand Outer-Grip Swing',
    hand: 'both',
    grip: '아우터 그립(양손)',
    category: '전신·유산소',
    target: '둔근 · 햄스트링 · 코어 · 심폐',
    muscles: ['glutes', 'back', 'core'],
    anim: 'kb_swing_2h',
    breath: '뒤로 접을 때 마시고 · 스윙 업 시 "후!"',
    cues: [
      '바깥 손잡이를 양손으로 잡아 케틀벨 모드처럼 무게중심을 길게 만든 뒤 힙 힌지로 스윙합니다.',
      '팔 힘으로 들지 말고 엉덩이 탄성으로 가슴 높이까지 띄워주세요.'
    ],
    avoid: '정점에서 허리를 뒤로 젖히지 말고 복부에 힘을 주어 일자로 멈추세요.'
  },
  kb_goblet_squat: {
    id: 'kb_goblet_squat',
    name: '더블그립 고블릿 스쿼트',
    en: 'Double-Grip Goblet Squat',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '하체',
    target: '대퇴사두 · 둔근 · 상부 등',
    muscles: ['quads', 'glutes', 'core'],
    anim: 'kb_goblet_squat',
    breath: '앉을 때 마시고 · 올라올 때 내쉬기',
    cues: [
      '양쪽 바깥 손잡이를 잡고 기구를 가슴 앞 쇄골 높이에 바짝 밀착합니다.',
      '가슴을 펴고 팔꿈치가 무릎 안쪽을 스치듯 깊게 앉았다가 밀고 올라옵니다.'
    ],
    avoid: '기구가 가슴에서 멀어지면 허리에 부담이 갑니다. 몸에 바짝 붙여 유지하세요.'
  },
  kb_twist: {
    id: 'kb_twist',
    name: '더블그립 러시안 트위스트',
    en: 'Double-Grip Russian Twist',
    hand: 'both',
    grip: '더블 그립(양손)',
    category: '코어',
    target: '복사근 · 회전 코어',
    muscles: ['core'],
    anim: 'kb_twist',
    breath: '좌우 회전할 때마다 짧게 내쉬기',
    cues: [
      '앉아 상체를 45도 기울인 채 양쪽 바깥 손잡이를 잡고 좌우로 가슴과 함께 회전합니다.',
      '시선도 기구를 따라가며 옆구리 수축을 느껴주세요.'
    ],
    avoid: '허리가 말리면 발뒤꿈치를 바닥에 대고 척추를 곧게 세우세요.'
  },
  kb_plank_pull: {
    id: 'kb_plank_pull',
    name: '플랭크 벨 풀스루 (좌우 교대)',
    en: 'Plank Bell Pull-Through',
    hand: 'alt',
    grip: '바닥 교대 그립',
    category: '코어',
    target: '항회전 코어 · 등 · 어깨 안정',
    muscles: ['core', 'back', 'shoulders'],
    anim: 'kb_plank_pull',
    breath: '끌어당길 때마다 짧게 내쉬기',
    cues: [
      '하이 플랭크 자세에서 반대쪽 손으로 몸 아래의 기구를 옆으로 끌어옵니다.',
      '오른손·왼손 번갈아 끌어오며 골반이 흔들리지 않게 코어로 버티세요.'
    ],
    avoid: '엉덩이가 위로 솟거나 좌우로 크게 기울지 않게 천천히 컨트롤하세요.'
  },

  ...makeLRPair(
    'kb_swing', '원암 스윙', 'One-Arm Outer-Grip Swing', '전신·유산소', '아우터 그립(케틀벨)',
    '둔근 · 햄스트링 · 항회전 코어', ['glutes', 'core', 'back'],
    '힌지 시 마시고 · 힙 스냅 시 강하게 내쉬기',
    [
      '오른손으로 바깥쪽 손잡이(아우터 그립)를 잡아 케틀벨처럼 힙 힌지 탄성으로 스윙합니다.',
      '왼손은 자연스럽게 균형을 잡으며 몸통이 돌아가지 않게 복부로 버티세요.'
    ],
    '어깨가 앞으로 빠지지 않게 오른손 날개뼈를 뒤로 단단히 고정하세요.'
  ),
  ...makeLRPair(
    'kb_row', '원암 벤트오버 로우', 'One-Arm Center-Grip Row', '등·자세', '센터 그립(아령)',
    '광배근 · 승모근 · 후면 어깨 · 이두', ['back', 'arms'],
    '당길 때 내쉬고 · 내릴 때 마시기',
    [
      '왼발을 앞으로 두고 상체를 45도 숙여 왼손을 허벅지에 살짝 지지합니다.',
      '오른손 센터 그립(아령 모드)으로 기구를 골반 쪽으로 당겨 등 근육을 1초 조입니다.'
    ],
    '팔꿈치를 옆으로 벌리지 말고 옆구리에 스치듯 뒤로 당겨주세요.'
  ),
  ...makeLRPair(
    'kb_press', '원암 오버헤드 프레스', 'One-Arm Center-Grip Press', '어깨', '센터 그립(아령)',
    '어깨(삼각근) · 삼두 · 코어', ['shoulders', 'arms', 'core'],
    '밀어올릴 때 내쉬고 · 내릴 때 마시기',
    [
      '센터 그립(아령 모드)으로 오른손 어깨 옆에 기구를 두고 머리 위로 곧게 밀어 올립니다.',
      '아령처럼 손목 중심이 안정되어 있어 수직으로 깔끔하게 밀어 올릴 수 있습니다.'
    ],
    '허리가 뒤로 꺾이거나 몸이 왼쪽으로 기울지 않게 복부와 둔근에 힘을 주세요.'
  ),
  ...makeLRPair(
    'kb_push_press', '원암 푸시 프레스', 'One-Arm Push Press', '어깨', '센터 그립(아령)',
    '어깨 · 하체 협응 · 삼두', ['shoulders', 'quads', 'arms'],
    '무릎 굽힐 때 마시고 · 밀 때 내쉬기',
    [
      '오른손 센터 그립으로 어깨 옆에서 무릎을 살짝 굽혔다가(딥) 하체 탄성으로 머리 위로 밀어 올립니다.',
      '내릴 때는 천천히 컨트롤하며 어깨 옆으로 돌아오세요.'
    ],
    '무릎을 너무 깊게 앉지 말고 짧은 딥으로 수직 추진력을 만드세요.'
  ),
  ...makeLRPair(
    'kb_clean', '원암 하이브리드 클린', 'One-Arm Hybrid Clean', '전신·유산소', '아우터 그립(케틀벨)',
    '전신 협응 · 둔근 · 등 · 전완', ['glutes', 'back', 'arms'],
    '스윙 시 마시고 · 랙 착지 시 내쉬기',
    [
      '오른손 아우터 그립으로 백스윙 후 골반을 펴며 기구를 가슴 앞 랙 자세로 감아올립니다.',
      '팔꿈치를 몸에 붙여 지퍼를 올리듯 부드럽게 받아주세요.'
    ],
    '팔로 크게 포물선을 그리지 말고 몸에 가깝게 끌어올리세요.'
  ),
  ...makeLRPair(
    'kb_high_pull', '원암 하이 풀', 'One-Arm High Pull', '등·자세', '아우터 그립(케틀벨)',
    '후면 어깨 · 승모근 · 둔근 · 심폐', ['back', 'shoulders', 'glutes'],
    '당길 때 강하게 내쉬기',
    [
      '오른손 아우터 그립 스윙 탄력으로 올라올 때 팔꿈치를 뒤로 힘차게 당겨 어깨 높이까지 끌어올립니다.',
      '잠시 멈춘 뒤 자연스럽게 앞으로 밀어 백스윙으로 연결하세요.'
    ],
    '팔꿈치가 손목보다 낮아지지 않게 수평으로 뒤를 향해 당기세요.'
  ),
  ...makeLRPair(
    'kb_rack_squat', '원암 랙 스쿼트', 'Single-Arm Rack Squat', '하체', '센터 그립(아령)',
    '대퇴사두 · 둔근 · 비대칭 코어', ['quads', 'glutes', 'core'],
    '앉을 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손 센터 그립으로 기구를 어깨 앞 랙 자세에 안정시키고 깊게 스쿼트합니다.',
      '무게가 한쪽에 실려도 상체가 기울지 않게 복부에 힘을 주세요.'
    ],
    '오른쪽 어깨가 말리지 않게 가슴을 활짝 열고 정면을 보세요.'
  ),
  ...makeLRPair(
    'kb_lunge', '원암 랙 리버스 런지', 'Racked Reverse Lunge', '하체', '센터 그립(아령)',
    '둔근 · 허벅지 · 밸런스', ['quads', 'glutes', 'core'],
    '내려갈 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손 센터 그립으로 어깨 앞에 기구를 두고 오른발을 뒤로 크게 빼 양 무릎 90도로 앉습니다.',
      '앞쪽(왼발) 뒤꿈치로 바닥을 밀며 일어납니다.'
    ],
    '상체가 오른쪽으로 기울지 않게 코어와 엉덩이를 단단히 잡으세요.'
  ),
  ...makeLRPair(
    'kb_rdl', '원암 싱글레그 데드리프트', 'Single-Leg RDL', '하체', '센터 그립(아령)',
    '햄스트링 · 둔근 · 발목 안정', ['glutes', 'back'],
    '숙일 때 마시고 · 일어설 때 내쉬기',
    [
      '오른손 센터 그립으로 기구를 들고 왼발 중심을 잡은 채 오른다리를 뒤로 뻗으며 상체를 숙입니다.',
      'T자 일직선을 만든 뒤 왼엉덩이 힘으로 돌아옵니다.'
    ],
    '중심이 흔들리면 오른발 끝을 바닥에 살짝 대는 킥스탠드로 안정적으로 수행하세요.'
  ),
  ...makeLRPair(
    'kb_suitcase_march', '원암 수트케이스 행진', 'Suitcase March', '코어', '센터 그립(아령)',
    '옆구리(복사근) · 척추 안정 · 악력', ['core', 'shoulders'],
    '무릎 들 때마다 복부 조이며 내쉬기',
    [
      '오른손 센터 그립으로 기구를 몸 옆에 들고 상체가 기울지 않게 버티며 제자리 하이니 행진을 합니다.',
      '반대쪽 옆구리(왼쪽 복사근)가 단단히 버티는 느낌에 집중하세요.'
    ],
    '왼쪽으로 몸을 과하게 젖히지 말고 머리부터 골반까지 수직을 유지하세요.'
  ),
  ...makeLRPair(
    'kb_windmill', '원암 하프 윈드밀', 'Half Windmill', '코어', '센터 그립(아령)',
    '복사근 · 어깨 안정 · 고관절 유연성', ['core', 'shoulders', 'glutes'],
    '내려갈 때 마시고 · 올라올 때 내쉬기',
    [
      '오른손 센터 그립으로 기구를 머리 위에 수직 고정하고 시선은 항상 위쪽 기구를 바라봅니다.',
      '오른쪽 엉덩이를 뒤·옆으로 밀며 왼손이 왼쪽 다리를 타고 내려갔다 올라옵니다.'
    ],
    '머리 위 오른팔 팔꿈치가 굽혀지지 않게 단단히 잠가 유지하세요.'
  )
};

// 30-Day Hybrid Bell Monthly Curriculum — Rich Chest, Biceps, Triceps + Full Body Balance (900s exact!)
const KB_WEEKLY_TEMPLATES = {
  1: [
    { tag: '전신', title: '하이브리드 전신 기초 밸런스', main: ['kb_goblet_squat', 'kb_chest_squeeze', 'kb_row_r', 'kb_row_l', 'kb_hammer_curl_2h', 'kb_tricep_ext_2h'] },
    { tag: '가슴·삼두', title: '가슴 탄력 & 삼두 기초', main: ['kb_chest_squeeze', 'kb_floor_press_r', 'kb_floor_press_l', 'kb_tricep_ext_2h', 'kb_tricep_kickback_r', 'kb_tricep_kickback_l'] },
    { tag: '하체·힙', title: '하체 탄력 & 힙 힌지', main: ['kb_goblet_squat', 'kb_deadlift', 'kb_lunge_r', 'kb_lunge_l', 'kb_rdl_r', 'kb_rdl_l'] },
    { tag: '등·이두', title: '등 라인 & 이두 집중 조각', main: ['kb_row_r', 'kb_row_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l', 'kb_hammer_curl_2h', 'kb_swing_2h'] },
    { tag: '어깨·코어', title: '어깨 프레스 & 코어 안정', main: ['kb_press_r', 'kb_press_l', 'kb_suitcase_march_r', 'kb_suitcase_march_l', 'kb_plank_pull', 'kb_twist'] },
    { tag: '상체콤보', title: '가슴·이두·삼두 상체 올인원', main: ['kb_floor_fly_r', 'kb_floor_fly_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l', 'kb_tricep_ext_2h', 'kb_swing_2h'] },
    { tag: '회복', title: '하이브리드 모빌리티 & 이완', isRecovery: true, recovery: ['kb_halo', 'hip_hinge', 'kb_slingshot', 'cat_cow', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'kb_halo', 'child_pose'] }
  ],
  2: [
    { tag: '전신', title: '2주차 전신 스윙 & 팔·가슴', main: ['kb_swing_2h', 'kb_goblet_squat', 'kb_chest_squeeze', 'kb_row_r', 'kb_row_l', 'kb_tricep_ext_2h'] },
    { tag: '가슴·삼두', title: '오프셋 푸시업 & 가슴·삼두', main: ['kb_offset_pushup_r', 'kb_offset_pushup_l', 'kb_floor_fly_r', 'kb_floor_fly_l', 'kb_tricep_kickback_r', 'kb_tricep_kickback_l'] },
    { tag: '하체·힙', title: '원암 랙 스쿼트 & 하체 집중', main: ['kb_rack_squat_r', 'kb_rack_squat_l', 'kb_swing_2h', 'kb_lunge_r', 'kb_lunge_l', 'kb_deadlift'] },
    { tag: '등·이두', title: '원암 로우 & 이두 볼륨 업', main: ['kb_row_r', 'kb_row_l', 'kb_high_pull_r', 'kb_high_pull_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l'] },
    { tag: '어깨·코어', title: '프레스·윈드밀 코어 조각', main: ['kb_press_r', 'kb_press_l', 'kb_windmill_r', 'kb_windmill_l', 'kb_plank_pull', 'kb_twist'] },
    { tag: '상체콤보', title: '가슴·팔·어깨 펌핑 서킷', main: ['kb_floor_press_r', 'kb_floor_press_l', 'kb_hammer_curl_2h', 'kb_tricep_ext_r', 'kb_tricep_ext_l', 'kb_chest_squeeze'] },
    { tag: '회복', title: '어깨·가슴·고관절 회복', isRecovery: true, recovery: ['kb_halo', 'cat_cow', 'hip_hinge', 'kb_slingshot', 'cobra', 'child_pose', 'figure_four', 'hamstring_stretch', 'kb_halo', 'child_pose'] }
  ],
  3: [
    { tag: '전신', title: '원암 스윙·클린 전신 파워', main: ['kb_swing_r', 'kb_swing_l', 'kb_clean_r', 'kb_clean_l', 'kb_chest_squeeze', 'kb_hammer_curl_2h'] },
    { tag: '가슴·삼두', title: '대흉근 깊은 자극 & 삼두 완성', main: ['kb_offset_pushup_r', 'kb_offset_pushup_l', 'kb_floor_press_r', 'kb_floor_press_l', 'kb_tricep_ext_r', 'kb_tricep_ext_l'] },
    { tag: '하체·힙', title: '싱글레그 RDL & 랙 하체', main: ['kb_rack_squat_r', 'kb_rack_squat_l', 'kb_rdl_r', 'kb_rdl_l', 'kb_lunge_r', 'kb_lunge_l'] },
    { tag: '등·이두', title: '등·이두 슈퍼세트 챌린지', main: ['kb_row_r', 'kb_row_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l', 'kb_hammer_curl_2h', 'kb_plank_pull'] },
    { tag: '어깨·코어', title: '푸시프레스 & 하드스타일 코어', main: ['kb_push_press_r', 'kb_push_press_l', 'kb_windmill_r', 'kb_windmill_l', 'kb_suitcase_march_r', 'kb_suitcase_march_l'] },
    { tag: '상체콤보', title: '가슴 플라이·이두·삼두 조각', main: ['kb_floor_fly_r', 'kb_floor_fly_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l', 'kb_tricep_kickback_r', 'kb_tricep_kickback_l'] },
    { tag: '회복', title: '깊은 스트레칭 & 관절 리셋', isRecovery: true, recovery: ['cat_cow', 'kb_halo', 'hip_hinge', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'kb_slingshot', 'kb_halo', 'child_pose'] }
  ],
  4: [
    { tag: '전신', title: '4주차 마스터 하이브리드 전신', main: ['kb_swing_r', 'kb_swing_l', 'kb_rack_squat_r', 'kb_rack_squat_l', 'kb_offset_pushup_r', 'kb_offset_pushup_l'] },
    { tag: '가슴·삼두', title: '가슴·삼두 피크 컴플렉스', main: ['kb_chest_squeeze', 'kb_floor_fly_r', 'kb_floor_fly_l', 'kb_tricep_ext_2h', 'kb_tricep_kickback_r', 'kb_tricep_kickback_l'] },
    { tag: '하체·힙', title: '하체 파워 & 힙 완성', main: ['kb_goblet_squat', 'kb_swing_2h', 'kb_lunge_r', 'kb_lunge_l', 'kb_rdl_r', 'kb_rdl_l'] },
    { tag: '등·이두', title: '등·이두 피크 스트렝스', main: ['kb_clean_r', 'kb_clean_l', 'kb_row_r', 'kb_row_l', 'kb_bicep_curl_r', 'kb_bicep_curl_l'] },
    { tag: '어깨·코어', title: '어깨·코어 올인원 완성', main: ['kb_push_press_r', 'kb_push_press_l', 'kb_windmill_r', 'kb_windmill_l', 'kb_plank_pull', 'kb_twist'] },
    { tag: '상체콤보', title: '상체(가슴·등·팔) 토탈 완성', main: ['kb_floor_press_r', 'kb_floor_press_l', 'kb_hammer_curl_2h', 'kb_tricep_ext_2h', 'kb_high_pull_r', 'kb_high_pull_l'] },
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
        title: '가슴·팔·전신 피크 리허설',
        isRecovery: false,
        warmup: ['kb_halo', 'hip_hinge', 'kb_slingshot'],
        main: ['kb_chest_squeeze', 'kb_goblet_squat', 'kb_bicep_curl_r', 'kb_bicep_curl_l', 'kb_tricep_ext_2h', 'kb_swing_2h'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else {
      days.push({
        day: 30,
        week: 4,
        tag: '파이널',
        title: '30일 하이브리드 벨 파이널 완주!',
        isRecovery: false,
        warmup: ['kb_halo', 'hip_hinge', 'kb_slingshot'],
        main: ['kb_swing_r', 'kb_swing_l', 'kb_offset_pushup_r', 'kb_offset_pushup_l', 'kb_hammer_curl_2h', 'kb_tricep_ext_2h'],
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
        grip: ex.grip || null,
        phase: 'cooldown',
        phaseLabel: `하이브리드 회복 (${idx + 1}/10)`,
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
        grip: null,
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
      grip: ex.grip || null,
      phase: 'warmup',
      phaseLabel: `1단계 · 워밍업 (${idx + 1}/3)`,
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
      const gripLabel = ex.grip ? ` · ${ex.grip}` : '';
      steps.push({
        stepKey: `r${round}-${idx}`,
        exerciseId: ex.id,
        hand: ex.hand || null,
        grip: ex.grip || null,
        phase: 'work',
        round,
        phaseLabel: `2단계 · 서킷 (${round}/2R · ${handTag}${gripLabel})`,
        typeLabel: `${handTag}${gripLabel}`,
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
        grip: null,
        phase: 'rest',
        round,
        phaseLabel: isEndR2 ? '본 운동 완료 · 쿨다운 준비' : `휴식 & 그립 전환 (${round}/2R)`,
        typeLabel: '휴식',
        title: isEndR2
          ? '서킷 완주! 기구 내려놓기'
          : isEndR1
            ? '1라운드 완료! 2라운드 준비'
            : '짧은 휴식 & 그립 전환',
        en: `다음: ${nextEx.name}${nextEx.grip ? ` (${nextEx.grip})` : ''}`,
        duration: restSec,
        startSec: cursor,
        target: '호흡 회복 · 안전한 그립 전환',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 입으로 길게 내쉬기',
        cues: [
          '허리를 곧게 펴고 호흡을 정돈하세요.',
          `다음 동작: "${nextEx.name}"${nextEx.grip ? ` — ${nextEx.grip}` : ''}`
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
      grip: null,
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

  return steps;
}
