// 30-Day Monthly Calisthenics Challenge Data & Exact 15:00 (900s) Timeline Builder
// Designed for zero-equipment physique maintenance, progressive weekly overload, and monthly repeatability.

export const EXERCISES = {
  // --- WARM-UP ---
  arm_circles: {
    id: 'arm_circles',
    name: '암 서클 & 어깨 돌리기',
    en: 'Arm Circles',
    category: '스트레칭',
    target: '어깨 관절 · 흉곽 예열',
    muscles: ['shoulders'],
    anim: 'arm_circles',
    breath: '편안하게 고른 호흡',
    cues: [
      '양팔을 양옆으로 길게 뻗어 앞으로 15초, 뒤로 15초 큰 원을 그립니다.',
      '어깨가 귀로 올라가지 않게 목을 길게 유지하세요.'
    ],
    avoid: '팔을 너무 빠르게 휘두르지 말고 관절 끝까지 부드럽게 돌리세요.'
  },
  hip_hinge: {
    id: 'hip_hinge',
    name: '스탠딩 힙 힌지 & 굿모닝',
    en: 'Standing Hip Hinge',
    category: '스트레칭',
    target: '고관절 · 햄스트링 · 척추',
    muscles: ['glutes', 'back'],
    anim: 'hip_hinge',
    breath: '숙일 때 마시고 · 올라올 때 내쉬기',
    cues: [
      '등을 곧게 편 채 엉덩이를 뒤로 밀며 상체를 45~70도 숙입니다.',
      '허벅지 뒤쪽이 당기는 지점에서 엉덩이에 힘을 주며 올라옵니다.'
    ],
    avoid: '허리가 둥글게 말리지 않도록 시선은 사선 앞 바닥을 유지하세요.'
  },
  high_knees: {
    id: 'high_knees',
    name: '제자리 하이니 (마칭)',
    en: 'Marching High Knees',
    category: '전신·유산소',
    target: '심박수 상승 · 고관절 굴곡근',
    muscles: ['quads', 'core'],
    anim: 'high_knees',
    breath: '리듬에 맞춰 짧게 내쉬기',
    cues: [
      '무릎을 골반 높이까지 번갈아 끌어올리며 팔을 자연스럽게 흔듭니다.',
      '발 앞꿈치로 부드럽게 착지해 무릎 충격을 줄이세요.'
    ],
    avoid: '상체가 뒤로 젖혀지지 않게 복부에 살짝 힘을 주세요.'
  },
  cat_cow: {
    id: 'cat_cow',
    name: '캣-카우 척추 풀기',
    en: 'Cat-Cow Mobility',
    category: '스트레칭',
    target: '흉추 · 요추 유연성',
    muscles: ['back', 'core'],
    anim: 'cat_cow',
    breath: '고개 들 때 마시고 · 등 말 때 내쉬기',
    cues: [
      '네발기기 자세에서 숨을 마시며 가슴을 열고, 내쉬며 등을 둥글게 말아 올립니다.',
      '척추 마디마디가 천천히 움직이는 감각에 집중하세요.'
    ],
    avoid: '목만 과하게 꺾지 말고 날개뼈와 골반을 함께 움직이세요.'
  },

  // --- LOWER BODY ---
  squat: {
    id: 'squat',
    name: '에어 스쿼트',
    en: 'Air Squat',
    category: '하체',
    target: '대퇴사두 · 둔근',
    muscles: ['quads', 'glutes'],
    anim: 'squat',
    breath: '내려갈 때 마시고 · 올라올 때 내쉬기',
    cues: [
      '발을 어깨너비보다 살짝 넓히고 발끝은 15도 바깥을 향하게 둡니다.',
      '의자에 앉듯 엉덩이를 뒤로 빼며 허벅지가 바닥과 평행할 때까지 앉습니다.'
    ],
    avoid: '무릎이 안쪽으로 모이거나 발뒤꿈치가 뜨지 않게 주의하세요.'
  },
  tempo_squat: {
    id: 'tempo_squat',
    name: '템포 스쿼트 (3초 하강)',
    en: 'Tempo Squat',
    category: '하체',
    target: '허벅지 전반 · 힙업',
    muscles: ['quads', 'glutes'],
    anim: 'squat',
    breath: '3초 마시며 하강 · 1초 내쉬며 기립',
    cues: [
      '하나-둘-셋 천천히 내려가 1초 멈춘 뒤 힘차게 밀고 올라옵니다.',
      '올라올 때 엉덩이 근육을 단단히 조여주세요.'
    ],
    avoid: '반동으로 튕겨 올라오지 말고 근육 긴장을 끝까지 유지하세요.'
  },
  sumo_squat: {
    id: 'sumo_squat',
    name: '와이드 스모 스쿼트',
    en: 'Wide Sumo Squat',
    category: '하체',
    target: '허벅지 안쪽(내전근) · 둔근',
    muscles: ['quads', 'glutes'],
    anim: 'sumo_squat',
    breath: '내려갈 때 마시고 · 올라올 때 내쉬기',
    cues: [
      '다리를 어깨너비 1.5배로 넓게 벌리고 발끝을 45도 바깥으로 둡니다.',
      '상체를 곧게 세운 채 수직으로 앉아 허벅지 안쪽 자극을 느낍니다.'
    ],
    avoid: '무릎이 발끝 방향과 어긋나지 않게 바깥쪽으로 밀어주세요.'
  },
  jump_squat: {
    id: 'jump_squat',
    name: '점프 스쿼트',
    en: 'Jump Squat',
    category: '하체',
    target: '하체 폭발력 · 심폐 대사',
    muscles: ['quads', 'glutes'],
    anim: 'jump_squat',
    breath: '착지 시 마시고 · 점프 시 강하게 내쉬기',
    cues: [
      '스쿼트 자세에서 팔을 뒤로 밀며 수직으로 가볍게 점프합니다.',
      '발 앞꿈치 → 뒤꿈치 순으로 스쿼트 자세로 부드럽게 착지하세요.'
    ],
    avoid: '무릎을 편 채 쿵 하고 착지하면 관절에 무리가 갑니다. (층간소음 시 스쿼트 펄스로 대체)'
  },
  lunge: {
    id: 'lunge',
    name: '교차 리버스 런지',
    en: 'Alternating Reverse Lunge',
    category: '하체',
    target: '둔근 · 햄스트링 · 밸런스',
    muscles: ['quads', 'glutes'],
    anim: 'lunge',
    breath: '내려갈 때 마시고 · 돌아올 때 내쉬기',
    cues: [
      '한 발을 뒤로 길게 빼며 양 무릎이 90도가 되도록 수직으로 내려갑니다.',
      '앞발 뒤꿈치로 바닥을 밀어 올라오며 좌우를 번갈아 진행합니다.'
    ],
    avoid: '앞무릎이 좌우로 흔들리거나 상체가 과하게 앞으로 쏠리지 않게 하세요.'
  },
  glute_bridge: {
    id: 'glute_bridge',
    name: '글루트 브릿지',
    en: 'Glute Bridge',
    category: '하체',
    target: '둔근 · 햄스트링 · 골반 안정',
    muscles: ['glutes', 'core'],
    anim: 'glute_bridge',
    breath: '올릴 때 내쉬고 · 내릴 때 마시기',
    cues: [
      '누워서 무릎을 세우고 발뒤꿈치로 바닥을 밀며 엉덩이를 들어 올립니다.',
      '어깨-골반-무릎이 일직선이 되는 정점에서 엉덩이를 1초 강하게 조입니다.'
    ],
    avoid: '허리를 과하게 꺾어 올리지 말고 갈비뼈를 살짝 닫아 둔근에 집중하세요.'
  },
  calf_pulse: {
    id: 'calf_pulse',
    name: '스쿼트 홀드 & 카프 레이즈',
    en: 'Squat & Calf Raise',
    category: '하체',
    target: '종아리 · 대퇴사두 · 발목 안정',
    muscles: ['quads', 'glutes'],
    anim: 'calf_raise',
    breath: '올라갈 때 내쉬고 · 내려올 때 마시기',
    cues: [
      '스쿼트에서 올라온 뒤 뒤꿈치를 높게 들어 종아리까지 수축합니다.',
      '발목이 바깥으로 꺾이지 않게 엄지발가락 뿌리에 체중을 실으세요.'
    ],
    avoid: '너무 빠르게 흔들리지 말고 정점에서 0.5초 멈춰 균형을 잡으세요.'
  },

  // --- UPPER PUSH ---
  pushup_knee: {
    id: 'pushup_knee',
    name: '무릎 푸시업',
    en: 'Knee Push-up',
    category: '상체 밀기',
    target: '가슴 · 전면 어깨 · 삼두',
    muscles: ['chest', 'arms'],
    anim: 'pushup_knee',
    breath: '내려갈 때 마시고 · 밀 때 내쉬기',
    cues: [
      '무릎을 바닥에 대고 머리부터 무릎까지 일직선을 유지합니다.',
      '팔꿈치를 몸통에서 45도 각도로 접으며 가슴을 바닥 가까이 내립니다.'
    ],
    avoid: '엉덩이만 뒤로 빠지지 않게 복부와 엉덩이에 힘을 유지하세요.'
  },
  pushup: {
    id: 'pushup',
    name: '스탠다드 푸시업',
    en: 'Standard Push-up',
    category: '상체 밀기',
    target: '가슴 · 어깨 · 삼두 · 코어',
    muscles: ['chest', 'arms', 'core'],
    anim: 'pushup',
    breath: '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    cues: [
      '손을 어깨너비보다 살짝 넓게 짚고 머리부터 발끝까지 단단한 일자를 만듭니다.',
      '가슴이 바닥에 닿기 직전까지 컨트롤하며 내려갔다가 강하게 밀어 올립니다.'
    ],
    avoid: '허리가 아래로 푹 꺼지거나 팔꿈치가 90도로 과하게 벌어지지 않게 하세요.'
  },
  diamond_pushup: {
    id: 'diamond_pushup',
    name: '다이아몬드 푸시업',
    en: 'Diamond Push-up',
    category: '상체 밀기',
    target: '삼두 · 안쪽 가슴 · 코어',
    muscles: ['arms', 'chest'],
    anim: 'pushup',
    breath: '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    cues: [
      '양손 엄지와 검지를 모아 가슴 중앙 아래에 다이아몬드 모양으로 둡니다.',
      '팔꿈치를 옆구리 쪽으로 접으며 삼두와 가슴 안쪽에 집중합니다.'
    ],
    avoid: '손목이 불편하면 양손 간격을 주먹 하나 정도 살짝 벌려 진행하세요.'
  },
  pike_pushup: {
    id: 'pike_pushup',
    name: '파이크 푸시업',
    en: 'Pike Push-up',
    category: '상체 밀기',
    target: '어깨(삼각근) · 상부 가슴 · 삼두',
    muscles: ['shoulders', 'arms'],
    anim: 'pike_pushup',
    breath: '내려갈 때 마시고 · 밀 때 내쉬기',
    cues: [
      '엉덩이를 천장으로 높게 들어 몸을 거꾸로 된 V자 모양으로 만듭니다.',
      '정수리가 양손 앞 삼각형 꼭짓점을 향하도록 팔꿈치를 굽혔다 밀어 올립니다.'
    ],
    avoid: '팔꿈치를 옆으로 벌리기보다 약간 뒤쪽으로 접어야 어깨가 안전합니다.'
  },
  tricep_dip: {
    id: 'tricep_dip',
    name: '플로어 크랩 딥 (삼두)',
    en: 'Floor Tricep Dip',
    category: '상체 밀기',
    target: '팔 뒤쪽(삼두) · 어깨 전면',
    muscles: ['arms', 'shoulders'],
    anim: 'tricep_dip',
    breath: '굽힐 때 마시고 · 펼 때 내쉬기',
    cues: [
      '앉아서 손을 엉덩이 뒤에 짚고(손끝은 발 방향) 엉덩이를 바닥에서 살짝 띄웁니다.',
      '팔꿈치를 뒤로 굽혀 엉덩이가 바닥에 스치기 직전까지 내렸다 밀어 올립니다.'
    ],
    avoid: '엉덩이만 위아래로 흔들지 말고 팔꿈치 굽힘과 폄에 집중하세요.'
  },

  // --- POSTERIOR CHAIN / BACK ---
  superman_pull: {
    id: 'superman_pull',
    name: '슈퍼맨 등 당기기',
    en: 'Superman Back Pull',
    category: '등·자세',
    target: '등 상부 · 광배근 · 척추기립근',
    muscles: ['back', 'glutes'],
    anim: 'superman_pull',
    breath: '당길 때 내쉬고 · 뻗을 때 마시기',
    cues: [
      '바닥에 엎드려 가슴을 살짝 띄우고 팔을 앞으로 뻗었다가 팔꿈치를 옆구리로 당깁니다.',
      '날개뼈를 등 중앙으로 1~2초 꽉 조여 말린 어깨를 펴주세요.'
    ],
    avoid: '고개를 들어 천장을 보지 말고 시선은 매트 바닥을 향해 목을 보호하세요.'
  },
  prone_ytw: {
    id: 'prone_ytw',
    name: '프론 Y-T-W 자세교정',
    en: 'Prone Y-T-W Raise',
    category: '등·자세',
    target: '후면 삼각근 · 승모근 중하부 · 등',
    muscles: ['back', 'shoulders'],
    anim: 'prone_ytw',
    breath: '들어올릴 때 내쉬며 천천히 조절',
    cues: [
      '엎드려 엄지가 천장을 향하게 양팔을 Y → T → W 형태로 부드럽게 움직입니다.',
      '팔 무게를 등 뒤쪽 근육으로 들어 올린다는 느낌으로 천천히 수행합니다.'
    ],
    avoid: '어깨를 으쓱하지 말고 날개뼈를 아래·안쪽으로 끌어내리세요.'
  },

  // --- CORE ---
  plank: {
    id: 'plank',
    name: '포암 플랭크',
    en: 'Forearm Plank',
    category: '코어',
    target: '복직근 · 심부 코어 · 어깨 안정',
    muscles: ['core'],
    anim: 'plank',
    breath: '배에 힘 유지하며 얕고 고르게 호흡',
    cues: [
      '어깨 바로 아래 팔꿈치를 두고 머리-등-엉덩이-발뒤꿈치를 일자로 맞춥니다.',
      '배꼽을 등 쪽으로 당기고 엉덩이를 살짝 조여 허리 꺾임을 막으세요.'
    ],
    avoid: '숨을 참거나 엉덩이가 산처럼 솟아오르지 않게 유지하세요.'
  },
  plank_tap: {
    id: 'plank_tap',
    name: '플랭크 숄더 탭',
    en: 'Plank Shoulder Tap',
    category: '코어',
    target: '항회전 코어 · 복사근 · 어깨',
    muscles: ['core', 'shoulders'],
    anim: 'plank_tap',
    breath: '터치할 때마다 짧게 내쉬기',
    cues: [
      '하이 플랭크 자세에서 발을 어깨너비로 벌려 지지면을 안정시킵니다.',
      '골반이 좌우로 흔들리지 않게 한 손씩 반대쪽 어깨를 가볍게 터치합니다.'
    ],
    avoid: '속도보다 골반을 수평으로 고정하는 것이 핵심입니다.'
  },
  plank_updown: {
    id: 'plank_updown',
    name: '플랭크 업다운',
    en: 'Plank Up-Down',
    category: '코어',
    target: '코어 전체 · 삼두 · 어깨',
    muscles: ['core', 'arms'],
    anim: 'plank_updown',
    breath: '올라올 때 내쉬고 · 내려갈 때 마시기',
    cues: [
      '팔꿈치 플랭크에서 한 손씩 바닥을 짚고 하이 플랭크로 올라왔다가 다시 내려갑니다.',
      '좌우 먼저 짚는 팔을 번갈아 균형 있게 단련하세요.'
    ],
    avoid: '몸통이 크게 좌우로 뒤틀리지 않게 코어를 단단히 잡으세요.'
  },
  side_plank: {
    id: 'side_plank',
    name: '사이드 플랭크 힙 딥',
    en: 'Side Plank Hip Dip',
    category: '코어',
    target: '옆구리(복사근) · 중둔근',
    muscles: ['core'],
    anim: 'side_plank',
    breath: '골반 들 때 내쉬고 · 내릴 때 마시기',
    cues: [
      '옆으로 누워 팔꿈치로 지지하고 골반을 들었다가 바닥 가까이 내리기를 반복합니다.',
      '절반 시간(약 20초)이 지나면 반대쪽으로 전환해 좌우 균형을 맞추세요.'
    ],
    avoid: '어깨가 귀로 파묻히지 않게 지지하는 팔로 바닥을 단단히 밀어내세요.'
  },
  deadbug: {
    id: 'deadbug',
    name: '데드버그 코어',
    en: 'Dead Bug',
    category: '코어',
    target: '심부 복근(복횡근) · 허리 보호',
    muscles: ['core'],
    anim: 'deadbug',
    breath: '팔다리 뻗을 때 길게 내쉬기',
    cues: [
      '누워서 양팔을 천장으로, 무릎을 90도로 들어 올린 뒤 허리를 바닥에 밀착합니다.',
      '반대쪽 팔과 다리를 바닥 가까이 천천히 뻗었다가 복근 힘으로 당겨옵니다.'
    ],
    avoid: '다리를 뻗을 때 허리가 바닥에서 뜨면 다리 각도를 조금 더 높게 유지하세요.'
  },
  hollow_hold: {
    id: 'hollow_hold',
    name: '할로우 바디 홀드',
    en: 'Hollow Body Hold',
    category: '코어',
    target: '복근 전체 · 칼리스테닉스 기초 코어',
    muscles: ['core'],
    anim: 'hollow_hold',
    breath: '복압 유지하며 짧고 규칙적으로 호흡',
    cues: [
      '누워서 허리를 바닥에 꾹 누른 채 날개뼈와 두 다리를 바닥에서 띄워 바나나 모양을 만듭니다.',
      '힘들면 무릎을 살짝 굽히거나 팔을 몸 옆에 두어 허리가 뜨지 않게 조절하세요.'
    ],
    avoid: '허리와 바닥 사이에 공간이 생기면 즉시 난이도를 낮춰 허리를 밀착하세요.'
  },
  russian_twist: {
    id: 'russian_twist',
    name: '러시안 트위스트',
    en: 'Russian Twist',
    category: '코어',
    target: '복사근 · 회전 코어',
    muscles: ['core'],
    anim: 'russian_twist',
    breath: '회전할 때마다 짧게 내쉬기',
    cues: [
      '앉아서 등을 곧게 편 채 상체를 45도 뒤로 기울이고 좌우로 가슴을 회전합니다.',
      '초급은 뒤꿈치를 바닥에 대고, 중·상급은 발을 살짝 띄워 진행하세요.'
    ],
    avoid: '팔만 좌우로 흔들지 말고 어깨와 가슴 전체가 함께 돌아가야 합니다.'
  },

  // --- FULL BODY / CONDITIONING ---
  mountain_climber: {
    id: 'mountain_climber',
    name: '마운틴 클라이머',
    en: 'Mountain Climber',
    category: '전신·유산소',
    target: '심폐 · 하복부 · 전신 체지방',
    muscles: ['core', 'quads'],
    anim: 'mountain_climber',
    breath: '무릎 당길 때마다 리드미컬하게 내쉬기',
    cues: [
      '하이 플랭크 자세에서 양 무릎을 가슴 쪽으로 번갈아 경쾌하게 당깁니다.',
      '어깨가 손목 바로 위에 있도록 유지하며 코어를 단단히 고정하세요.'
    ],
    avoid: '엉덩이가 위로 너무 들리거나 발을 바닥에 쿵쿵 치지 않도록 주의하세요.'
  },
  jumping_jack: {
    id: 'jumping_jack',
    name: '점핑잭 (또는 스텝잭)',
    en: 'Jumping Jacks',
    category: '전신·유산소',
    target: '전신 유산소 · 어깨 · 종아리',
    muscles: ['shoulders', 'quads'],
    anim: 'jumping_jack',
    breath: '팔 올릴 때 내쉬며 경쾌하게 호흡',
    cues: [
      '다리를 벌리며 양팔을 머리 위로 크게 모으고, 다시 모으며 원위치합니다.',
      '층간소음이 걱정되면 좌우 발을 한쪽씩 번갈아 뻗는 스텝잭으로 대체하세요.'
    ],
    avoid: '어깨에 긴장을 빼고 팔을 큰 호를 그리며 움직이세요.'
  },
  burpee: {
    id: 'burpee',
    name: '버피 (노푸시업 / 풀)',
    en: 'Bodyweight Burpee',
    category: '전신·유산소',
    target: '전신 근지구력 · 최대 대사 자극',
    muscles: ['quads', 'core', 'chest'],
    anim: 'burpee',
    breath: '일어나 점프할 때 강하게 내쉬기',
    cues: [
      '스쿼트 자세로 손을 짚고 → 다리를 뒤로 뻗어 플랭크 → 다시 당겨 스쿼트 → 기립(또는 점프)!',
      '체력에 맞춰 점프 대신 두 팔을 위로 뻗으며 뒤꿈치 들기로 조절 가능합니다.'
    ],
    avoid: '플랭크 구간에서 허리가 아래로 꺾이지 않게 복부에 힘을 먼저 주세요.'
  },

  // --- COOL-DOWN & MOBILITY ---
  child_pose: {
    id: 'child_pose',
    name: '차일드 포즈',
    en: 'Child’s Pose',
    category: '스트레칭',
    target: '광배근 · 어깨 · 허리 이완',
    muscles: ['back', 'shoulders'],
    anim: 'child_pose',
    breath: '코로 4초 마시고 입으로 6초 내쉬기',
    cues: [
      '무릎을 꿇고 엉덩이를 뒤꿈치에 붙인 채 양팔을 앞으로 길게 뻗어 이마를 숙입니다.',
      '내쉬는 숨마다 겨드랑이와 가슴이 바닥으로 부드럽게 가라앉게 두세요.'
    ],
    avoid: '어깨에 힘을 주지 말고 중력에 몸을 맡겨 깊게 이완하세요.'
  },
  cobra: {
    id: 'cobra',
    name: '코브라 스트레칭',
    en: 'Cobra Stretch',
    category: '스트레칭',
    target: '복부 · 가슴 · 고관절 앞쪽',
    muscles: ['core', 'chest'],
    anim: 'cobra',
    breath: '가슴 열며 천천히 깊은 호흡',
    cues: [
      '엎드린 상태에서 손으로 바닥을 밀며 가슴을 앞·위로 부드럽게 열어줍니다.',
      '어깨를 귀에서 멀리 끌어내리고 시선은 정면을 향하세요.'
    ],
    avoid: '허리에 뻐근한 압박이 느껴지면 팔꿈치를 바닥에 대는 스핑크스 자세로 낮추세요.'
  },
  hamstring_stretch: {
    id: 'hamstring_stretch',
    name: '좌식 햄스트링 스트레칭',
    en: 'Seated Hamstring Stretch',
    category: '스트레칭',
    target: '허벅지 뒤쪽 · 종아리 · 허리',
    muscles: ['glutes', 'quads'],
    anim: 'hamstring_stretch',
    breath: '내쉬며 상체를 조금씩 앞으로',
    cues: [
      '앉아서 다리를 앞으로 뻗고 등을 최대한 곧게 편 채 배꼽을 허벅지 쪽으로 기울입니다.',
      '반동을 주지 말고 기분 좋게 당기는 지점에서 호흡하며 유지하세요.'
    ],
    avoid: '발끝을 잡으려고 등만 둥글게 말기보다 무릎을 살짝 굽혀도 등을 펴는 것이 좋습니다.'
  },
  figure_four: {
    id: 'figure_four',
    name: '누워서 둔근·고관절 풀기',
    en: 'Supine Hip & Glute Stretch',
    category: '스트레칭',
    target: '둔근 · 이상근 · 고관절 외회전',
    muscles: ['glutes'],
    anim: 'figure_four',
    breath: '천천히 길게 내쉬며 고관절 이완',
    cues: [
      '누워서 한쪽 발목을 반대쪽 무릎 위에 올리고(숫자 4 모양) 다리를 가슴 쪽으로 당깁니다.',
      '절반 시간마다 좌우를 바꿔 양쪽 엉덩이를 골고루 풀어주세요.'
    ],
    avoid: '머리와 어깨가 바닥에서 과하게 들리지 않도록 편안히 내려놓으세요.'
  },
  rest: {
    id: 'rest',
    name: '호흡 정리 & 다음 동작 준비',
    en: 'Rest & Transition',
    category: '스트레칭',
    target: '심박수 회복 · 자세 전환',
    muscles: [],
    anim: 'rest',
    breath: '코로 깊게 들이마시고 입으로 천천히 내쉬기',
    cues: [
      '물 한 모금이나 가벼운 털기로 근육 긴장을 풀고 다음 동작 자세를 미리 준비하세요.'
    ],
    avoid: '완전히 주저앉기보다 가볍게 호흡을 정돈하면 다음 세트가 훨씬 수월합니다.'
  }
};

// Weekly progression parameters (exact 60s per main circuit slot => 12 min main + 1.5m warm + 1.5m cool = 15:00)
export const WEEK_CONFIG = {
  1: { week: 1, title: '1주차 · 기초 적응 & 자세 확립', workSec: 35, restSec: 25, badge: '기초 적응' },
  2: { week: 2, title: '2주차 · 리듬 & 근지구력 강화', workSec: 40, restSec: 20, badge: '지구력 업' },
  3: { week: 3, title: '3주차 · 체형 조각 & 강도 상승', workSec: 45, restSec: 15, badge: '체형 조각' },
  4: { week: 4, title: '4주차 · 마스터 & 완주 챌린지', workSec: 50, restSec: 10, badge: '피크 마스터' }
};

export const INTENSITY_PRESETS = {
  auto: { id: 'auto', label: '주차 자동', desc: '1~4주차별 자동 상승' },
  light: { id: 'light', label: '가볍게 (35/25)', workSec: 35, restSec: 25 },
  standard: { id: 'standard', label: '표준 (45/15)', workSec: 45, restSec: 15 },
  intense: { id: 'intense', label: '강하게 (50/10)', workSec: 50, restSec: 10 }
};

// 6 Day Themes per Week + Day 7 Active Recovery
const WEEKLY_TEMPLATES = {
  1: [
    { tag: '전신', title: '전신 밸런스 기초', main: ['squat', 'pushup_knee', 'superman_pull', 'glute_bridge', 'plank', 'high_knees'] },
    { tag: '상체·등', title: '상체 밀기 & 바른 자세', main: ['pushup_knee', 'superman_pull', 'tricep_dip', 'prone_ytw', 'deadbug', 'jumping_jack'] },
    { tag: '하체·힙', title: '하체 탄력 & 둔근 기초', main: ['squat', 'lunge', 'sumo_squat', 'glute_bridge', 'calf_pulse', 'plank'] },
    { tag: '코어', title: '심부 코어 & 허리 안정', main: ['deadbug', 'plank', 'glute_bridge', 'side_plank', 'russian_twist', 'mountain_climber'] },
    { tag: '유산소', title: '전신 대사 리듬 서킷', main: ['squat', 'pushup_knee', 'superman_pull', 'lunge', 'plank', 'jumping_jack'] },
    { tag: '전신+', title: '주말 전신 리캡 서킷', main: ['sumo_squat', 'pushup_knee', 'prone_ytw', 'lunge', 'deadbug', 'mountain_climber'] },
    { tag: '회복', title: '액티브 리커버리 & 모빌리티', isRecovery: true, recovery: ['arm_circles', 'hip_hinge', 'cat_cow', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'superman_pull', 'glute_bridge', 'child_pose'] }
  ],
  2: [
    { tag: '전신', title: '전신 밸런스 스탠다드', main: ['tempo_squat', 'pushup', 'superman_pull', 'lunge', 'plank_tap', 'mountain_climber'] },
    { tag: '상체·등', title: '가슴·어깨 & 등 라인', main: ['pushup', 'prone_ytw', 'pike_pushup', 'superman_pull', 'tricep_dip', 'plank_tap'] },
    { tag: '하체·힙', title: '하체 볼륨 & 힙업 집중', main: ['tempo_squat', 'lunge', 'sumo_squat', 'glute_bridge', 'calf_pulse', 'jumping_jack'] },
    { tag: '코어', title: '복근 & 옆구리 조각', main: ['plank_tap', 'deadbug', 'side_plank', 'russian_twist', 'hollow_hold', 'mountain_climber'] },
    { tag: '유산소', title: '체지방 연소 전신 서킷', main: ['squat', 'pushup', 'superman_pull', 'lunge', 'plank', 'burpee'] },
    { tag: '전신+', title: '2주차 종합 체형 서킷', main: ['tempo_squat', 'pushup', 'prone_ytw', 'glute_bridge', 'plank_tap', 'mountain_climber'] },
    { tag: '회복', title: '전신 근막 이완 & 회복', isRecovery: true, recovery: ['arm_circles', 'cat_cow', 'hip_hinge', 'cobra', 'child_pose', 'figure_four', 'hamstring_stretch', 'prone_ytw', 'deadbug', 'child_pose'] }
  ],
  3: [
    { tag: '전신', title: '전신 강도 업 서킷', main: ['tempo_squat', 'pushup', 'prone_ytw', 'lunge', 'plank_updown', 'mountain_climber'] },
    { tag: '상체·등', title: '어깨·삼두 & 등 조각', main: ['pike_pushup', 'superman_pull', 'diamond_pushup', 'prone_ytw', 'tricep_dip', 'plank_updown'] },
    { tag: '하체·힙', title: '파워 하체 & 둔근 강화', main: ['jump_squat', 'lunge', 'sumo_squat', 'glute_bridge', 'calf_pulse', 'mountain_climber'] },
    { tag: '코어', title: '칼리스테닉스 코어 집중', main: ['hollow_hold', 'plank_updown', 'side_plank', 'russian_twist', 'plank_tap', 'mountain_climber'] },
    { tag: '유산소', title: '고밀도 전신 컨디셔닝', main: ['jump_squat', 'pushup', 'superman_pull', 'lunge', 'plank_tap', 'burpee'] },
    { tag: '전신+', title: '3주차 상·하체 복합 플로우', main: ['sumo_squat', 'diamond_pushup', 'prone_ytw', 'lunge', 'hollow_hold', 'burpee'] },
    { tag: '회복', title: '관절 가동성 & 깊은 스트레칭', isRecovery: true, recovery: ['cat_cow', 'arm_circles', 'hip_hinge', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'prone_ytw', 'glute_bridge', 'child_pose'] }
  ],
  4: [
    { tag: '전신', title: '4주차 마스터 전신 A', main: ['jump_squat', 'diamond_pushup', 'superman_pull', 'lunge', 'plank_updown', 'burpee'] },
    { tag: '상체·등', title: '상체 완성 & 자세교정', main: ['pike_pushup', 'prone_ytw', 'diamond_pushup', 'superman_pull', 'tricep_dip', 'hollow_hold'] },
    { tag: '하체·힙', title: '하체 피크 & 탄력 완성', main: ['jump_squat', 'tempo_squat', 'lunge', 'sumo_squat', 'glute_bridge', 'calf_pulse'] },
    { tag: '코어', title: '강철 코어 올인원', main: ['hollow_hold', 'plank_updown', 'plank_tap', 'side_plank', 'russian_twist', 'mountain_climber'] },
    { tag: '유산소', title: '전신 폭발 메타볼릭', main: ['jump_squat', 'pushup', 'superman_pull', 'lunge', 'plank_updown', 'burpee'] },
    { tag: '전신+', title: '4주차 토탈 스트렝스', main: ['tempo_squat', 'pike_pushup', 'prone_ytw', 'lunge', 'hollow_hold', 'burpee'] },
    { tag: '회복', title: '파이널 전 액티브 리커버리', isRecovery: true, recovery: ['arm_circles', 'cat_cow', 'hip_hinge', 'child_pose', 'cobra', 'figure_four', 'hamstring_stretch', 'superman_pull', 'deadbug', 'child_pose'] }
  ]
};

// Build exact 30-Day Monthly Plan
export const MONTH_PLAN = (() => {
  const days = [];
  for (let d = 1; d <= 30; d++) {
    if (d <= 28) {
      const week = Math.ceil(d / 7);
      const dayInWeek = (d - 1) % 7;
      const tpl = WEEKLY_TEMPLATES[week][dayInWeek];
      days.push({
        day: d,
        week,
        tag: tpl.tag,
        title: tpl.title,
        isRecovery: !!tpl.isRecovery,
        warmup: ['arm_circles', 'hip_hinge', 'high_knees'],
        main: tpl.main || [],
        recovery: tpl.recovery || [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else if (d === 29) {
      days.push({
        day: 29,
        week: 4,
        tag: '리허설',
        title: '전신 밸런스 피크 플로우',
        isRecovery: false,
        warmup: ['arm_circles', 'hip_hinge', 'high_knees'],
        main: ['tempo_squat', 'pushup', 'prone_ytw', 'lunge', 'plank_tap', 'mountain_climber'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else {
      days.push({
        day: 30,
        week: 4,
        tag: '파이널',
        title: '30일 완주 파이널 챌린지!',
        isRecovery: false,
        warmup: ['arm_circles', 'hip_hinge', 'high_knees'],
        main: ['jump_squat', 'pushup', 'superman_pull', 'lunge', 'hollow_hold', 'burpee'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'figure_four']
      });
    }
  }
  return days;
})();

/**
 * Builds the exact 15:00 (900s) step-by-step timeline for any day (1..30).
 */
export function buildDayTimeline(dayNumber, intensityId = 'auto') {
  const plan = MONTH_PLAN[Math.max(0, Math.min(29, dayNumber - 1))];
  const steps = [];
  let cursor = 0;

  if (plan.isRecovery) {
    // 10 mobility/stretch blocks x (75s stretch + 15s transition) = 900s exact (15:00)
    plan.recovery.forEach((exId, idx) => {
      const ex = EXERCISES[exId];
      steps.push({
        stepKey: `rec-${idx}`,
        exerciseId: ex.id,
        phase: 'cooldown',
        phaseLabel: `액티브 리커버리 (${idx + 1}/10)`,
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

      const nextEx = idx < plan.recovery.length - 1 ? EXERCISES[plan.recovery[idx + 1]] : null;
      steps.push({
        stepKey: `rec-rest-${idx}`,
        exerciseId: 'rest',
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
    return steps; // 10 * 90 = 900s
  }

  const weekCfg = WEEK_CONFIG[plan.week];
  const preset = INTENSITY_PRESETS[intensityId] || INTENSITY_PRESETS.auto;
  const workSec = preset.id === 'auto' ? weekCfg.workSec : preset.workSec;
  const restSec = preset.id === 'auto' ? weekCfg.restSec : preset.restSec;

  // 1. Warm-up: 3 x 30s = 90s
  plan.warmup.forEach((exId, idx) => {
    const ex = EXERCISES[exId];
    steps.push({
      stepKey: `wu-${idx}`,
      exerciseId: ex.id,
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
      const ex = EXERCISES[exId];
      steps.push({
        stepKey: `r${round}-${idx}`,
        exerciseId: ex.id,
        phase: 'work',
        round,
        phaseLabel: `2단계 · 메인 서킷 (${round}/2R · ${idx + 1}/6)`,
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
      const nextId = isEndR2
        ? plan.cooldown[0]
        : isEndR1
          ? plan.main[0]
          : plan.main[idx + 1];
      const nextEx = EXERCISES[nextId];

      steps.push({
        stepKey: `r${round}-rest-${idx}`,
        exerciseId: 'rest',
        phase: 'rest',
        round,
        phaseLabel: isEndR2 ? '본 운동 완료 · 쿨다운 준비' : `휴식 (${round}/2R)`,
        typeLabel: '휴식',
        title: isEndR2
          ? '메인 서킷 완주! 호흡 정리'
          : isEndR1
            ? '1라운드 완료! 2라운드 준비'
            : '짧은 휴식 & 자세 전환',
        en: `다음: ${nextEx.name}`,
        duration: restSec,
        startSec: cursor,
        target: '호흡 회복 · 자세 전환',
        anim: 'rest',
        muscles: [],
        breath: '코로 깊게 마시고 입으로 길게 내쉬기',
        cues: [
          '호흡을 가다듬고 목과 어깨의 불필요한 긴장을 푸세요.',
          `다음 동작: "${nextEx.name}"`
        ],
        avoid: ''
      });
      cursor += restSec;
    });
  }

  // 3. Cool-down: 3 x 30s = 90s
  plan.cooldown.forEach((exId, idx) => {
    const ex = EXERCISES[exId];
    steps.push({
      stepKey: `cd-${idx}`,
      exerciseId: ex.id,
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
