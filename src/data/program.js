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

  // --- UPPER PUSH (Calisthenics Progressions) ---
  archer_pushup: {
    id: 'archer_pushup',
    name: '아처 푸시업 (활시위 푸시업)',
    en: 'Archer Push-up',
    category: '상체 밀기',
    target: '가슴 편측 집중 · 삼두 · 한 팔 푸시업 기초',
    muscles: ['chest', 'arms', 'core'],
    anim: 'archer_pushup',
    breath: '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    cues: [
      '양손을 어깨너비 2배 가까이 넓게 짚고(손끝은 바깥 45°), 한쪽 팔을 굽혀 내려가며 반대쪽 팔은 곧게 폅니다.',
      '좌우를 번갈아 수행하며 굽힌 쪽 가슴과 삼두에 체중의 70% 이상을 실어주세요.'
    ],
    avoid: '반대쪽 뻗은 팔의 팔꿈치가 굽혀지거나 엉덩이가 뒤로 빠지지 않게 일자를 유지하세요.'
  },
  pseudo_planche_pushup: {
    id: 'pseudo_planche_pushup',
    name: '슈도 플란체 푸시업',
    en: 'Pseudo Planche Push-up',
    category: '상체 밀기',
    target: '전면 어깨 · 상부 가슴 · 플란체 기초',
    muscles: ['shoulders', 'chest', 'core'],
    anim: 'pseudo_planche_pushup',
    breath: '내려갈 때 마시고 · 밀어올릴 때 강하게 내쉬기',
    cues: [
      '손을 가슴보다 아래(배꼽 근처)에 두고 손끝을 바깥 또는 뒤로 향하게 짚습니다.',
      '어깨가 손목보다 앞쪽으로 쭉 나가도록 몸을 기울인(린) 상태를 끝까지 유지하며 푸시업합니다.'
    ],
    avoid: '올라올 때 엉덩이가 뒤로 밀려 린이 풀리지 않도록 발끝으로 몸을 앞쪽으로 계속 밀어주세요.'
  },
  hindu_pushup: {
    id: 'hindu_pushup',
    name: '힌두(다이브바머) 푸시업',
    en: 'Hindu / Dive Bomber Push-up',
    category: '상체 밀기',
    target: '어깨 · 가슴 · 삼두 · 척추 가동성',
    muscles: ['shoulders', 'chest', 'arms'],
    anim: 'hindu_pushup',
    breath: '낮게 다이브할 때 마시고 · 가슴 열며 내쉬기',
    cues: [
      '엉덩이를 높게 든 파이크 자세에서 시작해 가슴이 매트를 스치듯 앞으로 낮게 파고듭니다.',
      '그대로 팔을 펴며 가슴을 천장으로 활짝 열어 업독을 만든 뒤 엉덩이를 들어 원위치합니다.'
    ],
    avoid: '업독 구간에서 허리가 꺾이지 않게 둔근에 힘을 주고 어깨를 귀에서 멀리 내리세요.'
  },
  scapula_pushup: {
    id: 'scapula_pushup',
    name: '견갑 푸시업 (스캐퓰러)',
    en: 'Scapular Push-up',
    category: '상체 밀기',
    target: '전거근 · 날개뼈 안정 · 칼리스테닉스 기초',
    muscles: ['shoulders', 'back', 'core'],
    anim: 'scapula_pushup',
    breath: '모을 때 마시고 · 등 밀어올릴 때 내쉬기',
    cues: [
      '하이 플랭크 자세에서 팔꿈치는 완전히 편 채, 가슴만 아래로 내려 날개뼈를 모읍니다.',
      '다시 손바닥으로 바닥을 강하게 밀어 등 윗부분을 천장으로 둥글게 밀어 올립니다(전인).'
    ],
    avoid: '팔꿈치가 굽혀지지 않도록 완전히 잠근 상태에서 오직 날개뼈만 움직이세요.'
  },
  explosive_pushup: {
    id: 'explosive_pushup',
    name: '익스플로시브 푸시업',
    en: 'Explosive Push-up',
    category: '상체 밀기',
    target: '상체 폭발력 · 가슴 · 삼두',
    muscles: ['chest', 'arms'],
    anim: 'explosive_pushup',
    breath: '내려갈 때 마시고 · 튕겨올릴 때 강하게 "후!"',
    cues: [
      '컨트롤하며 내려간 뒤 가슴과 삼두를 폭발적으로 밀어 양손이 바닥에서 살짝 뜨게 합니다.',
      '착지할 때는 팔꿈치를 부드럽게 굽혀 충격을 흡수하며 다음 반복으로 연결하세요.'
    ],
    avoid: '팔꿈치를 쭉 편 채 바닥에 쿵 착지하면 손목·팔꿈치에 무리가 갑니다. (초급은 무릎 대고 수행)'
  },

  // --- POSTERIOR CHAIN / BACK (Additional Floor Pulls) ---
  reverse_snow_angel: {
    id: 'reverse_snow_angel',
    name: '리버스 스노우 엔젤',
    en: 'Reverse Snow Angel',
    category: '등·자세',
    target: '승모근 전체 · 후면 어깨 · 척추기립근',
    muscles: ['back', 'shoulders'],
    anim: 'reverse_snow_angel',
    breath: '뒤로 쓸어모을 때 길게 내쉬기',
    cues: [
      '바닥에 엎드려 가슴과 양팔을 살짝 띄운 채, 머리 위에서 엉덩이 뒤까지 큰 반원을 그리며 천천히 움직입니다.',
      '엉덩이 뒤쪽에서 엄지가 바깥을 향하게 돌려 등 중앙과 삼두를 1초 조여주세요.'
    ],
    avoid: '팔이 바닥에 닿지 않게 공중에 띄운 높이를 끝까지 유지하세요.'
  },
  floor_lat_pull: {
    id: 'floor_lat_pull',
    name: '프론 랫 풀다운 (바닥 턱걸이)',
    en: 'Prone Floor Lat Pull',
    category: '등·자세',
    target: '광배근 · 등 중부 · 턱걸이 감각 훈련',
    muscles: ['back', 'arms'],
    anim: 'floor_lat_pull',
    breath: '팔꿈치 당길 때 강하게 내쉬기',
    cues: [
      '엎드려 머리 위로 양팔을 길게 뻗은 뒤, 철봉을 당기듯 양 팔꿈치를 옆구리 아래쪽으로 강하게 끌어내립니다.',
      '가슴을 살짝 들며 광배근(겨드랑이 아래 등)이 쥐어짜이는 느낌을 2초간 유지하세요.'
    ],
    avoid: '어깨가 귀로 올라가지 않게 날개뼈를 아래쪽 주머니로 끌어내리는 느낌으로 당기세요.'
  },
  reverse_plank: {
    id: 'reverse_plank',
    name: '리버스 플랭크',
    en: 'Reverse Plank',
    category: '등·자세',
    target: '둔근 · 햄스트링 · 척추기립근 · 후면 어깨',
    muscles: ['back', 'glutes', 'shoulders'],
    anim: 'reverse_plank',
    breath: '가슴 활짝 열고 고르게 호흡',
    cues: [
      '앉아 다리를 뻗고 손을 엉덩이 뒤에 짚은 뒤(손끝은 발 또는 바깥 방향), 엉덩이를 들어 머리~발끝 일자를 만듭니다.',
      '가슴을 천장으로 열고 엉덩이와 허벅지 뒤쪽에 힘을 꽉 주어 골반이 처지지 않게 버티세요.'
    ],
    avoid: '고개를 뒤로 툭 떨구지 말고 턱을 살짝 당겨 목과 척추를 일직선으로 유지하세요.'
  },

  // --- LOWER BODY (Unilateral Calisthenics) ---
  cossack_squat: {
    id: 'cossack_squat',
    name: '코삭 스쿼트 (좌우 이동)',
    en: 'Cossack Squat',
    category: '하체',
    target: '내전근 · 대퇴사두 · 둔근 · 고관절 유연성',
    muscles: ['quads', 'glutes'],
    anim: 'cossack_squat',
    breath: '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    cues: [
      '다리를 매우 넓게 벌리고 한쪽 다리로 깊게 앉으며, 반대쪽 다리는 곧게 펴 발끝을 천장으로 세웁니다.',
      '앉은 쪽 발뒤꿈치가 바닥에 붙도록 유지하며 좌우를 번갈아 이동하세요.'
    ],
    avoid: '유연성이 부족하면 끝까지 내려가지 말고 발뒤꿈치가 뜨지 않는 높이까지만 안전하게 앉으세요.'
  },
  pistol_squat: {
    id: 'pistol_squat',
    name: '피스톨 스쿼트 (한 발 스쿼트)',
    en: 'Pistol Squat (Progression)',
    category: '하체',
    target: '하체 절대 근력 · 둔근 · 발목 가동성 · 밸런스',
    muscles: ['quads', 'glutes', 'core'],
    anim: 'pistol_squat',
    breath: '내려갈 때 마시고 · 일어설 때 강하게 내쉬기',
    cues: [
      '한 다리를 앞으로 곧게 뻗은 채 지지하는 한 발로 깊게 앉았다가 일어납니다. (절반 시간 후 다리 교대)',
      '어렵다면 의자·침대 끝에 엉덩이가 닿았다 올라오는 박스 피스톨로 시작해도 좋습니다.'
    ],
    avoid: '지지하는 발의 뒤꿈치가 뜨거나 무릎이 안쪽으로 무너지지 않게 집중하세요.'
  },
  shrimp_squat: {
    id: 'shrimp_squat',
    name: '쉬림프 스쿼트',
    en: 'Shrimp Squat',
    category: '하체',
    target: '대퇴사두 집중 · 둔근 · 무릎 안정성',
    muscles: ['quads', 'glutes'],
    anim: 'shrimp_squat',
    breath: '내려갈 때 마시고 · 밀어올릴 때 내쉬기',
    cues: [
      '한 다리로 서서 반대쪽 발을 뒤로 접어 띄운 채(또는 한 손으로 잡고), 뒤쪽 무릎이 바닥에 스치듯 앉습니다.',
      '앞발 전체로 바닥을 강하게 밀어 올라오며 절반 시간마다 좌우를 교대하세요.'
    ],
    avoid: '뒤쪽 무릎이 바닥에 쿵 부딪히지 않도록 천천히 컨트롤하며 내려가세요.'
  },
  single_leg_bridge: {
    id: 'single_leg_bridge',
    name: '싱글레그 글루트 브릿지',
    en: 'Single-Leg Glute Bridge',
    category: '하체',
    target: '한쪽 둔근 집중 · 햄스트링 · 골반 수평 안정',
    muscles: ['glutes', 'core'],
    anim: 'single_leg_bridge',
    breath: '밀어올릴 때 내쉬고 · 내릴 때 마시기',
    cues: [
      '누워서 한쪽 무릎을 세우고 반대쪽 다리를 천장으로 뻗은 채, 지지 발뒤꿈치로 밀어 엉덩이를 들어 올립니다.',
      '골반이 한쪽으로 기울지 않게 수평을 유지하며 절반 시간 후 다리를 교대하세요.'
    ],
    avoid: '허리를 과하게 꺾지 말고 지지하는 쪽 엉덩이 근육으로만 밀어 올리세요.'
  },

  // --- CORE (Gymnastics Core) ---
  v_up: {
    id: 'v_up',
    name: '브이업 (V-Up)',
    en: 'Calisthenics V-Up',
    category: '코어',
    target: '상·하복부 동시 수축 · 코어 폭발력',
    muscles: ['core'],
    anim: 'v_up',
    breath: '접어 올릴 때 강하게 내쉬기',
    cues: [
      '누워 팔다리를 길게 편 상태에서 상체와 두 다리를 동시에 V자로 접어 손끝으로 발끝을 터치합니다.',
      '내려갈 때 허리가 뜨지 않게 천천히 컨트롤하며 복부 긴장을 유지하세요.'
    ],
    avoid: '다리를 완전히 펴기 힘들면 무릎을 살짝 굽히는 턱업(Tuck-up)으로 조절하세요.'
  },
  leg_raise: {
    id: 'leg_raise',
    name: '플로어 레그 레이즈',
    en: 'Lying Straight Leg Raise',
    category: '코어',
    target: '하복부 · 고관절 굴곡근 · 엘싯 기초',
    muscles: ['core'],
    anim: 'leg_raise',
    breath: '올릴 때 내쉬고 · 천천히 내릴 때 마시기',
    cues: [
      '누워서 허리를 바닥에 밀착하고 두 다리를 모아 90도 수직까지 들어 올렸다 바닥 직전까지 천천히 내립니다.',
      '발뒤꿈치가 바닥에 닿기 직전에 멈추어 복근 긴장을 이어가세요.'
    ],
    avoid: '다리를 내릴 때 허리가 바닥에서 뜨면 손을 엉덩이 아래에 받치거나 내려가는 각도를 줄이세요.'
  },
  windshield_wiper: {
    id: 'windshield_wiper',
    name: '플로어 윈드실드 와이퍼',
    en: 'Floor Windshield Wiper',
    category: '코어',
    target: '복사근 · 회전 코어 · 척추 안정',
    muscles: ['core'],
    anim: 'windshield_wiper',
    breath: '중앙으로 끌어올릴 때 내쉬기',
    cues: [
      '누워 양팔을 T자로 바닥에 고정하고 두 다리를 수직으로 든 채, 자동차 와이퍼처럼 좌우로 천천히 기울입니다.',
      '양쪽 어깨가 바닥에서 떨어지지 않는 범위까지 내렸다가 옆구리 힘으로 중앙으로 당겨옵니다.'
    ],
    avoid: '초급은 무릎을 90도로 굽힌 상태로 수행하면 허리 부담 없이 복사근을 강하게 자극할 수 있습니다.'
  },
  bicycle_crunch: {
    id: 'bicycle_crunch',
    name: '슬로우 바이시클 크런치',
    en: 'Slow Bicycle Crunch',
    category: '코어',
    target: '복사근 · 복직근 전체',
    muscles: ['core'],
    anim: 'bicycle_crunch',
    breath: '교차 수축할 때마다 "후!" 내쉬기',
    cues: [
      '손을 귀 옆에 가볍게 대고 반대쪽 어깨(팔꿈치)와 무릎을 천천히 교차시키며 반대 다리는 곧게 뻗습니다.',
      '빠르게 흔들기보다 정점에서 0.5초 멈춰 옆구리를 확실히 쥐어짜세요.'
    ],
    avoid: '손으로 목을 세게 잡아당기지 말고 가슴을 회전시켜 올라오세요.'
  },

  // --- CALISTHENICS SKILLS & ANIMAL FLOW ---
  l_sit: {
    id: 'l_sit',
    name: '플로어 턱 엘싯 (L-Sit 홀드)',
    en: 'Tuck L-Sit / L-Sit Hold',
    category: '스킬·플로우',
    target: '코어 압축력 · 삼두 · 어깨 하강근 · 고관절',
    muscles: ['core', 'arms', 'shoulders'],
    anim: 'l_sit',
    breath: '복압 유지하며 짧고 규칙적으로 호흡',
    cues: [
      '앉아 양손을 엉덩이 옆 바닥에 짚고, 어깨를 아래로 강하게 눌러 엉덩이와 두 발을 바닥에서 띄웁니다.',
      '초·중급은 무릎을 가슴 쪽으로 접은 턱 엘싯(또는 한 발씩 번갈아 띄우기), 상급은 두 다리를 앞으로 쭉 펴 버팁니다.'
    ],
    avoid: '어깨가 귀로 으쓱 파묻히지 않게 손바닥으로 바닥을 끝까지 밀어내세요.'
  },
  crow_pose: {
    id: 'crow_pose',
    name: '크로우 포즈 (프로그 스탠드)',
    en: 'Crow Pose / Frog Stand',
    category: '스킬·플로우',
    target: '손목·어깨 밸런스 · 코어 · 플란체/물구나무 입문',
    muscles: ['shoulders', 'arms', 'core'],
    anim: 'crow_pose',
    breath: '시선 고정하고 차분하게 호흡',
    cues: [
      '쪼그려 앉아 양손을 어깨너비로 짚고 팔꿈치를 살짝 굽혀 정강이/무릎을 팔 뒤쪽(삼두)에 얹습니다.',
      '시선을 손 앞 30cm 바닥에 두고 천천히 체중을 앞으로 옮겨 한 발씩(익숙해지면 두 발 모두) 띄워 균형을 잡습니다.'
    ],
    avoid: '고개를 숙여 발을 보면 앞으로 구르기 쉽습니다. 반드시 손보다 앞쪽 바닥을 바라보세요.'
  },
  bear_crawl: {
    id: 'bear_crawl',
    name: '베어 크롤 (비스트 워크)',
    en: 'Bear Crawl / Beast Walk',
    category: '스킬·플로우',
    target: '전신 협응력 · 코어 · 어깨 · 대퇴사두',
    muscles: ['core', 'shoulders', 'quads'],
    anim: 'bear_crawl',
    breath: '발걸음에 맞춰 리드미컬하게 호흡',
    cues: [
      '네발기기 자세에서 무릎만 바닥에서 5cm 띄우고, 왼손+오른발 / 오른손+왼발을 교차해 앞뒤로 2~3보씩 이동합니다.',
      '등 위에 물컵을 올려놓은 것처럼 골반과 허리가 흔들리지 않게 수평을 유지하세요.'
    ],
    avoid: '엉덩이가 위로 너무 들리거나 무릎이 바닥에 닿지 않게 낮은 자세를 유지하세요.'
  },
  inchworm: {
    id: 'inchworm',
    name: '인치웜 워크아웃',
    en: 'Inchworm Walkout',
    category: '스킬·플로우',
    target: '햄스트링 가동성 · 코어 · 어깨 · 전신 예열',
    muscles: ['core', 'shoulders', 'glutes'],
    anim: 'inchworm',
    breath: '걸어나갈 때 내쉬고 · 일어설 때 마시기',
    cues: [
      '서서 상체를 숙여 바닥을 짚고 두 손으로 걸어나가 풀 플랭크 자세에서 1초 멈춥니다.',
      '다시 손으로 발 쪽으로 걸어 돌아와 일어섭니다. (상급은 플랭크에서 푸시업 1회 추가!)'
    ],
    avoid: '플랭크 지점에서 허리가 아래로 처지지 않게 복부에 먼저 힘을 주세요.'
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

// 6 Day Themes per Week + Day 7 Active Recovery — Rich Authentic Calisthenics Progression!
const WEEKLY_TEMPLATES = {
  1: [
    { tag: '전신', title: '칼리스테닉스 기초 밸런스', main: ['squat', 'pushup_knee', 'scapula_pushup', 'superman_pull', 'plank', 'inchworm'] },
    { tag: '상체·등', title: '밀기 기초 & 등 후면 깨우기', main: ['pushup_knee', 'floor_lat_pull', 'tricep_dip', 'reverse_snow_angel', 'scapula_pushup', 'reverse_plank'] },
    { tag: '하체·힙', title: '하체 탄력 & 고관절 가동성', main: ['squat', 'cossack_squat', 'lunge', 'glute_bridge', 'calf_pulse', 'bear_crawl'] },
    { tag: '코어', title: '체조 기초 코어 & 자세 안정', main: ['deadbug', 'plank', 'leg_raise', 'side_plank', 'bicycle_crunch', 'bear_crawl'] },
    { tag: '스킬·대사', title: '애니멀 플로우 & 전신 대사', main: ['inchworm', 'sumo_squat', 'pushup_knee', 'reverse_snow_angel', 'bear_crawl', 'jumping_jack'] },
    { tag: '전신+', title: '1주차 칼리스테닉스 종합', main: ['squat', 'scapula_pushup', 'floor_lat_pull', 'single_leg_bridge', 'deadbug', 'mountain_climber'] },
    { tag: '회복', title: '액티브 리커버리 & 모빌리티', isRecovery: true, recovery: ['arm_circles', 'hip_hinge', 'cat_cow', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'reverse_snow_angel', 'glute_bridge', 'child_pose'] }
  ],
  2: [
    { tag: '전신', title: '스탠다드 전신 칼리스테닉스', main: ['tempo_squat', 'pushup', 'floor_lat_pull', 'cossack_squat', 'plank_tap', 'bear_crawl'] },
    { tag: '상체·등', title: '힌두 푸시업 & 등 라인 조각', main: ['hindu_pushup', 'reverse_snow_angel', 'pike_pushup', 'floor_lat_pull', 'tricep_dip', 'reverse_plank'] },
    { tag: '하체·힙', title: '편측 하체 & 둔근 볼륨 업', main: ['tempo_squat', 'cossack_squat', 'lunge', 'single_leg_bridge', 'sumo_squat', 'calf_pulse'] },
    { tag: '코어', title: '레그레이즈 & 엘싯 입문', main: ['leg_raise', 'l_sit', 'side_plank', 'bicycle_crunch', 'hollow_hold', 'mountain_climber'] },
    { tag: '스킬·대사', title: '스킬 입문 & 전신 컨디셔닝', main: ['crow_pose', 'inchworm', 'pushup', 'superman_pull', 'bear_crawl', 'burpee'] },
    { tag: '전신+', title: '2주차 상·하체 균형 플로우', main: ['cossack_squat', 'hindu_pushup', 'prone_ytw', 'single_leg_bridge', 'plank_tap', 'mountain_climber'] },
    { tag: '회복', title: '전신 근막 이완 & 회복', isRecovery: true, recovery: ['arm_circles', 'cat_cow', 'hip_hinge', 'cobra', 'child_pose', 'figure_four', 'hamstring_stretch', 'prone_ytw', 'deadbug', 'child_pose'] }
  ],
  3: [
    { tag: '전신', title: '아처 푸시업 & 전신 강도 업', main: ['archer_pushup', 'cossack_squat', 'floor_lat_pull', 'l_sit', 'plank_updown', 'bear_crawl'] },
    { tag: '상체·등', title: '아처·파이크·다이아몬드 상체', main: ['archer_pushup', 'reverse_snow_angel', 'pike_pushup', 'diamond_pushup', 'floor_lat_pull', 'reverse_plank'] },
    { tag: '하체·힙', title: '쉬림프 스쿼트 & 폭발 하체', main: ['shrimp_squat', 'jump_squat', 'cossack_squat', 'single_leg_bridge', 'lunge', 'calf_pulse'] },
    { tag: '코어', title: '브이업·와이퍼 체조 코어', main: ['v_up', 'windshield_wiper', 'l_sit', 'hollow_hold', 'plank_updown', 'bicycle_crunch'] },
    { tag: '스킬·대사', title: '크로우·엘싯 스킬 & 버피', main: ['crow_pose', 'l_sit', 'explosive_pushup', 'reverse_snow_angel', 'inchworm', 'burpee'] },
    { tag: '전신+', title: '3주차 칼리스테닉스 컴플렉스', main: ['hindu_pushup', 'shrimp_squat', 'floor_lat_pull', 'windshield_wiper', 'crow_pose', 'burpee'] },
    { tag: '회복', title: '관절 가동성 & 깊은 스트레칭', isRecovery: true, recovery: ['cat_cow', 'arm_circles', 'hip_hinge', 'child_pose', 'cobra', 'hamstring_stretch', 'figure_four', 'reverse_snow_angel', 'glute_bridge', 'child_pose'] }
  ],
  4: [
    { tag: '전신', title: '4주차 마스터 플란체·피스톨', main: ['pseudo_planche_pushup', 'pistol_squat', 'floor_lat_pull', 'l_sit', 'v_up', 'burpee'] },
    { tag: '상체·등', title: '상체 스킬 완성 (슈도·아처)', main: ['pseudo_planche_pushup', 'archer_pushup', 'reverse_snow_angel', 'explosive_pushup', 'pike_pushup', 'reverse_plank'] },
    { tag: '하체·힙', title: '피스톨·쉬림프·코삭 하체 완성', main: ['pistol_squat', 'shrimp_squat', 'cossack_squat', 'jump_squat', 'single_leg_bridge', 'calf_pulse'] },
    { tag: '코어', title: '강철 체조 코어 올인원', main: ['l_sit', 'v_up', 'windshield_wiper', 'hollow_hold', 'leg_raise', 'plank_updown'] },
    { tag: '스킬·대사', title: '스킬 밸런스 & 폭발 컨디셔닝', main: ['crow_pose', 'explosive_pushup', 'pistol_squat', 'floor_lat_pull', 'bear_crawl', 'burpee'] },
    { tag: '전신+', title: '4주차 토탈 칼리스테닉스', main: ['pseudo_planche_pushup', 'cossack_squat', 'hindu_pushup', 'v_up', 'l_sit', 'burpee'] },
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
        title: '칼리스테닉스 스킬 피크 리허설',
        isRecovery: false,
        warmup: ['arm_circles', 'hip_hinge', 'high_knees'],
        main: ['archer_pushup', 'cossack_squat', 'floor_lat_pull', 'l_sit', 'v_up', 'bear_crawl'],
        recovery: [],
        cooldown: ['child_pose', 'cobra', 'hamstring_stretch']
      });
    } else {
      days.push({
        day: 30,
        week: 4,
        tag: '파이널',
        title: '30일 칼리스테닉스 마스터 파이널!',
        isRecovery: false,
        warmup: ['arm_circles', 'hip_hinge', 'high_knees'],
        main: ['pseudo_planche_pushup', 'pistol_squat', 'reverse_snow_angel', 'crow_pose', 'l_sit', 'burpee'],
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
