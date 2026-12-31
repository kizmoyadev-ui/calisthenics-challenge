// Real-time Articulated 2D Human Figure SVG Animation Engine
// Smooth cosine-eased multi-keyframe joint interpolation with depth layering,
// active muscle group glowing highlights, motion phase label, and breathing cue sync.

function pose(head, neck, shL, elL, wrL, shR, elR, wrR, hip, knL, anL, knR, anR, meta = {}) {
  return { head, neck, shL, elL, wrL, shR, elR, wrR, hip, knL, anL, knR, anR, ...meta };
}

// Coordinate space: viewBox="0 0 240 170", Floor mat at y=148
export const ANIMATIONS = {
  // 1. Arm Circles (front view)
  arm_circles: {
    cycleMs: 1800,
    frames: [
      pose([120, 34], [120, 48], [104, 54], [74, 54], [46, 54], [136, 54], [166, 54], [194, 54], [120, 96], [108, 122], [104, 146], [132, 122], [136, 146], { phase: '앞으로 크게 돌리기', breath: '고르게 호흡' }),
      pose([120, 34], [120, 48], [104, 54], [82, 34], [64, 22], [136, 54], [158, 34], [176, 22], [120, 96], [108, 122], [104, 146], [132, 122], [136, 146], { phase: '위로 끌어올리기', breath: '들이마시기' }),
      pose([120, 34], [120, 48], [104, 54], [82, 74], [64, 86], [136, 54], [158, 74], [176, 86], [120, 96], [108, 122], [104, 146], [132, 122], [136, 146], { phase: '뒤·아래로 열기', breath: '내쉬기' })
    ]
  },

  // 2. Standing Hip Hinge (side view)
  hip_hinge: {
    cycleMs: 2400,
    frames: [
      pose([126, 32], [124, 46], [122, 52], [122, 74], [124, 94], [126, 52], [126, 74], [128, 94], [120, 92], [122, 120], [120, 146], [116, 120], [114, 146], { phase: '바르게 서기', breath: '내쉬기' }),
      pose([166, 68], [154, 72], [148, 76], [146, 102], [144, 124], [152, 76], [150, 102], [148, 124], [100, 88], [116, 118], [118, 146], [110, 118], [112, 146], { phase: '엉덩이 뒤로 숙이기', breath: '들이마시기' })
    ]
  },

  // 3. Marching High Knees (side view)
  high_knees: {
    cycleMs: 950,
    frames: [
      pose([124, 30], [122, 44], [120, 50], [102, 66], [114, 52], [124, 50], [138, 66], [148, 54], [118, 88], [150, 84], [146, 114], [116, 118], [114, 146], { phase: '왼무릎 높게 들기', breath: '후!' }),
      pose([124, 30], [122, 44], [120, 50], [138, 66], [148, 54], [124, 50], [102, 66], [114, 52], [118, 88], [116, 118], [114, 146], [150, 84], [146, 114], { phase: '오른무릎 높게 들기', breath: '후!' })
    ]
  },

  // 4. Cat-Cow (side view on mat)
  cat_cow: {
    cycleMs: 3000,
    frames: [
      pose([178, 84], [162, 92], [154, 96], [156, 122], [156, 146], [150, 96], [150, 122], [150, 146], [88, 96], [90, 122], [60, 146], [84, 122], [54, 146], { phase: '카우 · 가슴 열기', breath: '들이마시기' }),
      pose([170, 108], [158, 96], [152, 88], [154, 118], [156, 146], [148, 88], [148, 118], [150, 146], [88, 90], [90, 122], [60, 146], [84, 122], [54, 146], { phase: '캣 · 등 둥글게 말기', breath: '길게 내쉬기' })
    ]
  },

  // 5. Squat / Tempo Squat (side view)
  squat: {
    cycleMs: 2400,
    frames: [
      pose([124, 30], [122, 44], [120, 50], [120, 74], [122, 94], [124, 50], [124, 74], [126, 94], [118, 90], [122, 118], [120, 146], [114, 118], [112, 146], { phase: '일어서며 둔근 조이기', breath: '내쉬기' }),
      pose([136, 56], [128, 68], [124, 74], [154, 70], [180, 68], [128, 74], [158, 72], [184, 70], [92, 108], [134, 108], [120, 146], [126, 108], [112, 146], { phase: '허벅지 평행까지 앉기', breath: '들이마시기' })
    ]
  },

  // 6. Sumo Squat (front view)
  sumo_squat: {
    cycleMs: 2200,
    frames: [
      pose([120, 32], [120, 46], [104, 52], [102, 74], [114, 82], [136, 52], [138, 74], [126, 82], [120, 92], [92, 120], [74, 146], [148, 120], [166, 146], { phase: '내전근 조이며 기립', breath: '내쉬기' }),
      pose([120, 58], [120, 72], [104, 78], [104, 96], [116, 98], [136, 78], [136, 96], [124, 98], [120, 114], [82, 116], [74, 146], [158, 116], [166, 146], { phase: '무릎 바깥으로 수직 앉기', breath: '들이마시기' })
    ]
  },

  // 7. Jump Squat (side view)
  jump_squat: {
    cycleMs: 1700,
    frames: [
      pose([134, 58], [126, 70], [122, 76], [102, 92], [86, 102], [126, 76], [106, 92], [90, 102], [92, 110], [132, 110], [120, 146], [124, 110], [112, 146], { phase: '깊게 앉아 탄성 모으기', breath: '들이마시기' }),
      pose([124, 14], [122, 26], [120, 32], [134, 16], [146, 8], [124, 32], [138, 16], [150, 8], [118, 68], [120, 96], [116, 124], [114, 96], [110, 124], { phase: '폭발적 수직 점프!', breath: '강하게 내쉬기' }),
      pose([132, 50], [124, 62], [120, 68], [144, 72], [164, 74], [124, 68], [148, 72], [168, 74], [98, 104], [130, 112], [120, 146], [122, 112], [112, 146], { phase: '무릎 굽혀 부드럽게 착지', breath: '들이마시기' })
    ]
  },

  // 8. Reverse Lunge (side view)
  lunge: {
    cycleMs: 2400,
    frames: [
      pose([120, 30], [120, 44], [118, 50], [118, 72], [120, 92], [122, 50], [122, 72], [124, 92], [118, 90], [122, 118], [120, 146], [114, 118], [112, 146], { phase: '중앙 복귀', breath: '내쉬기' }),
      pose([122, 52], [120, 66], [118, 72], [134, 88], [146, 82], [122, 72], [106, 88], [116, 94], [116, 108], [152, 110], [152, 146], [88, 138], [64, 146], { phase: '양 무릎 90도 하강', breath: '들이마시기' })
    ]
  },

  // 9. Glute Bridge (side view supine)
  glute_bridge: {
    cycleMs: 2200,
    frames: [
      pose([54, 136], [68, 140], [78, 142], [102, 144], [128, 146], [78, 142], [102, 144], [128, 146], [126, 142], [158, 110], [174, 146], [164, 110], [180, 146], { phase: '준비 · 발뒤꿈치 고정', breath: '들이마시기' }),
      pose([54, 136], [68, 140], [78, 140], [104, 144], [130, 146], [78, 140], [104, 144], [130, 146], [122, 108], [160, 96], [174, 146], [166, 96], [180, 146], { phase: '엉덩이 조여 일직선!', breath: '내쉬기' })
    ]
  },

  // 10. Squat & Calf Raise
  calf_raise: {
    cycleMs: 2000,
    frames: [
      pose([132, 54], [126, 66], [122, 72], [150, 70], [174, 68], [126, 72], [154, 72], [178, 70], [96, 106], [132, 110], [120, 146], [124, 110], [112, 146], { phase: '하프 스쿼트', breath: '들이마시기' }),
      pose([122, 20], [120, 34], [118, 40], [118, 64], [120, 84], [122, 40], [122, 64], [124, 84], [118, 80], [120, 108], [120, 136], [114, 108], [114, 136], { phase: '뒤꿈치 높게 들기!', breath: '내쉬기' })
    ]
  },

  // 11. Knee Push-up (side view)
  pushup_knee: {
    cycleMs: 2100,
    frames: [
      pose([182, 82], [168, 88], [160, 92], [162, 120], [164, 146], [156, 92], [158, 120], [160, 146], [108, 114], [76, 144], [52, 130], [72, 144], [48, 130], { phase: '팔 펴고 코어 고정', breath: '내쉬기' }),
      pose([186, 118], [172, 124], [164, 126], [148, 112], [164, 146], [160, 126], [144, 112], [160, 146], [110, 132], [76, 144], [52, 130], [72, 144], [48, 130], { phase: '가슴 바닥 가까이 하강', breath: '들이마시기' })
    ]
  },

  // 12. Standard / Diamond Push-up (side view)
  pushup: {
    cycleMs: 2000,
    frames: [
      pose([194, 86], [180, 92], [172, 96], [174, 122], [176, 146], [168, 96], [170, 122], [172, 146], [114, 114], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '힘차게 밀어 올리기', breath: '내쉬기' }),
      pose([198, 122], [184, 128], [176, 130], [158, 116], [176, 146], [172, 130], [154, 116], [172, 146], [116, 134], [80, 138], [44, 146], [76, 138], [40, 146], { phase: '몸 일자 유지하며 하강', breath: '들이마시기' })
    ]
  },

  // 13. Pike Push-up (inverted V)
  pike_pushup: {
    cycleMs: 2100,
    frames: [
      pose([158, 94], [148, 86], [144, 82], [158, 114], [172, 146], [140, 82], [154, 114], [168, 146], [104, 58], [84, 102], [66, 146], [78, 102], [60, 146], { phase: '어깨 힘으로 밀어올리기', breath: '내쉬기' }),
      pose([182, 126], [166, 114], [158, 108], [150, 124], [172, 146], [154, 108], [146, 124], [168, 146], [108, 66], [86, 106], [66, 146], [80, 106], [60, 146], { phase: '정수리 매트 쪽으로 하강', breath: '들이마시기' })
    ]
  },

  // 14. Floor Tricep Dip (crab position)
  tricep_dip: {
    cycleMs: 1900,
    frames: [
      pose([82, 76], [88, 90], [92, 96], [84, 122], [78, 146], [96, 96], [88, 122], [82, 146], [128, 114], [158, 108], [174, 146], [164, 108], [180, 146], { phase: '팔 펴며 삼두 수축', breath: '내쉬기' }),
      pose([84, 96], [90, 110], [94, 116], [72, 126], [78, 146], [98, 116], [76, 126], [82, 146], [130, 134], [158, 110], [174, 146], [164, 110], [180, 146], { phase: '팔꿈치 뒤로 굽히기', breath: '들이마시기' })
    ]
  },

  // 15. Superman Pull (prone back pull)
  superman_pull: {
    cycleMs: 2400,
    frames: [
      pose([178, 126], [164, 132], [156, 134], [186, 124], [212, 118], [152, 134], [182, 124], [208, 118], [104, 140], [72, 134], [40, 124], [68, 136], [36, 128], { phase: '팔다리 길게 뻗어 띄우기', breath: '들이마시기' }),
      pose([178, 112], [164, 120], [156, 124], [130, 110], [148, 116], [152, 124], [126, 112], [144, 118], [104, 140], [72, 130], [40, 116], [68, 132], [36, 120], { phase: '팔꿈치 뒤로 당겨 등 조이기!', breath: '내쉬기' })
    ]
  },

  // 16. Prone Y-T-W (angled top-down view feel)
  prone_ytw: {
    cycleMs: 3000,
    frames: [
      pose([178, 118], [164, 126], [156, 128], [184, 112], [208, 98], [152, 128], [180, 116], [204, 102], [104, 140], [72, 142], [40, 144], [68, 142], [36, 144], { phase: 'Y 자세 · 어깨 열기', breath: '들이마시기' }),
      pose([178, 114], [164, 124], [156, 126], [156, 100], [156, 78], [152, 126], [152, 104], [152, 82], [104, 140], [72, 142], [40, 144], [68, 142], [36, 144], { phase: 'T 자세 · 후면 어깨 조이기', breath: '내쉬기' }),
      pose([178, 112], [164, 122], [156, 124], [128, 108], [142, 98], [152, 124], [124, 112], [138, 102], [104, 140], [72, 142], [40, 144], [68, 142], [36, 144], { phase: 'W 자세 · 날개뼈 꽉 모으기', breath: '길게 내쉬기' })
    ]
  },

  // 17. Forearm Plank (steady with subtle breath pulse)
  plank: {
    cycleMs: 2600,
    frames: [
      pose([194, 106], [180, 110], [172, 112], [170, 144], [198, 144], [168, 112], [166, 144], [194, 144], [112, 116], [76, 130], [42, 146], [72, 130], [38, 146], { phase: '머리~발끝 일자 고정', breath: '들이마시기' }),
      pose([194, 104], [180, 108], [172, 110], [170, 144], [198, 144], [168, 110], [166, 144], [194, 144], [112, 113], [76, 129], [42, 146], [72, 129], [38, 146], { phase: '배꼽 당겨 코어 단단히', breath: '내쉬기' })
    ]
  },

  // 18. Plank Shoulder Tap
  plank_tap: {
    cycleMs: 1800,
    frames: [
      pose([194, 86], [180, 92], [172, 96], [174, 122], [176, 146], [168, 96], [156, 110], [170, 96], [114, 114], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '오른손으로 왼쪽 어깨 터치', breath: '후!' }),
      pose([194, 86], [180, 92], [172, 96], [174, 122], [176, 146], [168, 96], [170, 122], [172, 146], [114, 114], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '골반 흔들림 없이 지지', breath: '마시기' }),
      pose([194, 86], [180, 92], [172, 96], [158, 110], [168, 96], [168, 96], [170, 122], [172, 146], [114, 114], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '왼손으로 오른쪽 어깨 터치', breath: '후!' })
    ]
  },

  // 19. Plank Up-Down
  plank_updown: {
    cycleMs: 2200,
    frames: [
      pose([194, 106], [180, 110], [172, 112], [170, 144], [198, 144], [168, 112], [166, 144], [194, 144], [112, 116], [76, 130], [42, 146], [72, 130], [38, 146], { phase: '팔꿈치 플랭크', breath: '들이마시기' }),
      pose([194, 84], [180, 90], [172, 94], [174, 120], [176, 146], [168, 94], [170, 120], [172, 146], [114, 112], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '하이 플랭크로 밀어올리기', breath: '내쉬기' })
    ]
  },

  // 20. Side Plank Hip Dip
  side_plank: {
    cycleMs: 2000,
    frames: [
      pose([178, 86], [166, 94], [158, 98], [166, 124], [166, 144], [158, 92], [158, 66], [158, 42], [110, 108], [76, 126], [42, 144], [74, 128], [40, 146], { phase: '옆구리 조여 골반 높게!', breath: '내쉬기' }),
      pose([178, 94], [166, 102], [158, 106], [166, 128], [166, 144], [158, 100], [158, 76], [158, 54], [112, 136], [76, 140], [42, 144], [74, 142], [40, 146], { phase: '골반 살짝 바닥 쪽으로', breath: '들이마시기' })
    ]
  },

  // 21. Dead Bug (supine alternating opposite arm/leg)
  deadbug: {
    cycleMs: 2600,
    frames: [
      pose([62, 134], [76, 138], [86, 138], [86, 110], [86, 84], [86, 138], [58, 128], [32, 124], [134, 138], [166, 134], [198, 132], [136, 106], [164, 106], { phase: '반대쪽 팔·다리 길게 뻗기', breath: '길게 내쉬기' }),
      pose([62, 134], [76, 138], [86, 138], [86, 110], [86, 84], [86, 138], [88, 110], [88, 84], [134, 138], [136, 106], [164, 106], [134, 106], [162, 106], { phase: '허리 바닥 밀착 유지', breath: '들이마시기' }),
      pose([62, 134], [76, 138], [86, 138], [58, 128], [32, 124], [86, 138], [86, 110], [86, 84], [134, 138], [136, 106], [164, 106], [166, 134], [198, 132], { phase: '반대쪽 교대 뻗기', breath: '길게 내쉬기' })
    ]
  },

  // 22. Hollow Body Hold (gentle rock)
  hollow_hold: {
    cycleMs: 2200,
    frames: [
      pose([68, 114], [80, 124], [88, 128], [62, 114], [38, 102], [88, 128], [64, 116], [40, 104], [126, 140], [162, 130], [196, 116], [160, 132], [194, 118], { phase: '허리 바닥 밀착 · 바나나 형태', breath: '짧게 내쉬기' }),
      pose([64, 120], [78, 128], [86, 132], [58, 120], [34, 110], [86, 132], [60, 122], [36, 112], [126, 140], [162, 126], [194, 108], [160, 128], [192, 110], { phase: '코어 긴장 유지', breath: '들이마시기' })
    ]
  },

  // 23. Russian Twist (seated V-sit)
  russian_twist: {
    cycleMs: 1400,
    frames: [
      pose([86, 74], [94, 86], [98, 92], [116, 106], [132, 118], [92, 92], [110, 108], [126, 120], [118, 136], [150, 106], [176, 124], [154, 108], [180, 126], { phase: '오른쪽으로 가슴 회전', breath: '후!' }),
      pose([86, 74], [94, 86], [98, 92], [90, 112], [84, 126], [92, 92], [84, 110], [78, 124], [118, 136], [150, 106], [176, 124], [154, 108], [180, 126], { phase: '왼쪽으로 가슴 회전', breath: '후!' })
    ]
  },

  // 24. Mountain Climber (brisk alternating knees)
  mountain_climber: {
    cycleMs: 900,
    frames: [
      pose([194, 84], [180, 90], [172, 94], [174, 120], [176, 146], [168, 94], [170, 120], [172, 146], [114, 110], [152, 114], [134, 138], [78, 128], [44, 146], { phase: '왼무릎 가슴으로 당기기', breath: '후!' }),
      pose([194, 84], [180, 90], [172, 94], [174, 120], [176, 146], [168, 94], [170, 120], [172, 146], [114, 110], [78, 128], [44, 146], [152, 114], [134, 138], { phase: '오른무릎 가슴으로 당기기', breath: '후!' })
    ]
  },

  // 25. Jumping Jack (front view)
  jumping_jack: {
    cycleMs: 1000,
    frames: [
      pose([120, 32], [120, 46], [104, 52], [98, 76], [96, 98], [136, 52], [142, 76], [144, 98], [120, 94], [114, 120], [112, 146], [126, 120], [128, 146], { phase: '모으기', breath: '들이마시기' }),
      pose([120, 26], [120, 40], [104, 46], [88, 26], [108, 12], [136, 46], [152, 26], [132, 12], [120, 88], [94, 116], [78, 144], [146, 116], [162, 144], { phase: '팔다리 크게 벌리기!', breath: '내쉬기' })
    ]
  },

  // 26. Burpee (4-phase flow)
  burpee: {
    cycleMs: 2800,
    frames: [
      pose([124, 16], [122, 28], [120, 34], [128, 16], [134, 6], [124, 34], [132, 16], [138, 6], [118, 72], [120, 102], [118, 132], [114, 102], [112, 132], { phase: '1. 점프 업!', breath: '강하게 내쉬기' }),
      pose([152, 92], [140, 98], [134, 102], [146, 124], [156, 146], [130, 102], [142, 124], [152, 146], [98, 124], [128, 122], [112, 146], [122, 122], [106, 146], { phase: '2. 앉아 바닥 짚기', breath: '들이마시기' }),
      pose([194, 86], [180, 92], [172, 96], [174, 122], [176, 146], [168, 96], [170, 122], [172, 146], [114, 114], [78, 128], [44, 146], [74, 128], [40, 146], { phase: '3. 플랭크 킥백', breath: '코어 고정' }),
      pose([152, 92], [140, 98], [134, 102], [146, 124], [156, 146], [130, 102], [142, 124], [152, 146], [98, 124], [128, 122], [112, 146], [122, 122], [106, 146], { phase: '4. 두 발 당겨오기', breath: '들이마시기' })
    ]
  },

  // 27. Child's Pose (calm breathing)
  child_pose: {
    cycleMs: 3600,
    frames: [
      pose([154, 134], [140, 128], [132, 126], [164, 136], [198, 144], [130, 126], [162, 136], [196, 144], [76, 126], [106, 144], [62, 146], [102, 144], [58, 146], { phase: '등·어깨 깊게 늘리기', breath: '길게 내쉬기' }),
      pose([154, 130], [140, 123], [132, 121], [164, 133], [196, 144], [130, 121], [162, 133], [194, 144], [76, 124], [106, 144], [62, 146], [102, 144], [58, 146], { phase: '등 뒤로 숨 채우기', breath: '깊게 들이마시기' })
    ]
  },

  // 28. Cobra Stretch
  cobra: {
    cycleMs: 3400,
    frames: [
      pose([176, 86], [164, 96], [158, 102], [160, 124], [162, 146], [154, 102], [156, 124], [158, 146], [116, 140], [80, 144], [42, 146], [76, 144], [38, 146], { phase: '가슴 열어 복부 이완', breath: '깊게 들이마시기' }),
      pose([178, 96], [166, 106], [158, 112], [156, 130], [162, 146], [154, 112], [152, 130], [158, 146], [116, 140], [80, 144], [42, 146], [76, 144], [38, 146], { phase: '어깨 힘 빼고 내쉬기', breath: '길게 내쉬기' })
    ]
  },

  // 29. Seated Hamstring Stretch
  hamstring_stretch: {
    cycleMs: 3400,
    frames: [
      pose([114, 72], [104, 84], [100, 90], [126, 106], [152, 120], [96, 90], [122, 106], [148, 120], [84, 138], [134, 140], [184, 140], [130, 142], [180, 142], { phase: '등 펴고 숨 마시기', breath: '들이마시기' }),
      pose([134, 90], [122, 98], [116, 104], [146, 118], [176, 130], [112, 104], [142, 118], [172, 130], [84, 138], [134, 140], [184, 140], [130, 142], [180, 142], { phase: '허벅지 뒤쪽 부드럽게 늘리기', breath: '길게 내쉬기' })
    ]
  },

  // 30. Figure Four / Supine Glute Stretch
  figure_four: {
    cycleMs: 3400,
    frames: [
      pose([54, 134], [68, 138], [78, 138], [104, 122], [132, 104], [78, 138], [104, 124], [132, 106], [126, 138], [144, 104], [164, 122], [154, 96], [138, 96], { phase: '무릎 가슴 쪽으로 당기기', breath: '길게 내쉬기' }),
      pose([54, 134], [68, 138], [78, 138], [106, 124], [136, 110], [78, 138], [106, 126], [136, 112], [126, 138], [152, 110], [170, 128], [160, 102], [144, 102], { phase: '고관절 긴장 풀기', breath: '들이마시기' })
    ]
  },

  // 31. Rest (calm standing breathing)
  rest: {
    cycleMs: 3600,
    frames: [
      pose([120, 34], [120, 48], [106, 54], [98, 76], [96, 98], [134, 54], [142, 76], [144, 98], [120, 96], [112, 122], [110, 146], [128, 122], [130, 146], { phase: '코로 깊게 들이마시기', breath: '들이마시기' }),
      pose([120, 31], [120, 45], [104, 51], [92, 72], [86, 92], [136, 51], [148, 72], [154, 92], [120, 95], [112, 122], [110, 146], [128, 122], [130, 146], { phase: '입으로 천천히 내쉬기', breath: '길게 내쉬기' })
    ]
  }
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpPt(p1, p2, t) {
  return [lerp(p1[0], p2[0], t), lerp(p1[1], p2[1], t)];
}

function easeInOutSine(t) {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

/**
 * Interactive SVG Exercise Animator controller.
 * Mounts into any container element and animates articulated limbs smoothly at 60fps.
 */
export class ExerciseAnimator {
  constructor(containerEl, options = {}) {
    this.container = containerEl;
    this.speed = options.speed || 1.0; // 0.5 for slow-mo, 1.0 for normal
    this.paused = false;
    this.animKey = 'squat';
    this.muscles = [];
    this.rafId = null;
    this.accumMs = 0;
    this.lastTs = null;
    this.onPhaseUpdate = options.onPhaseUpdate || null;
    this._lastPhaseText = '';

    this._initSvg();
    this.start();
  }

  _initSvg() {
    this.container.innerHTML = `
      <svg viewBox="0 0 240 170" class="w-full h-full select-none" role="img" aria-label="운동 동작 애니메이션">
        <!-- Exercise Mat -->
        <rect x="24" y="148" width="192" height="6" rx="3" fill="var(--border)" opacity="0.9"/>
        <!-- Dynamic Ground Shadow -->
        <ellipse class="js-shadow" cx="120" cy="149" rx="36" ry="4" fill="var(--foreground)" opacity="0.12"/>
        <!-- Breathing Aura (shown on rest/stretch) -->
        <circle class="js-breath-ring" cx="120" cy="84" r="34" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 5" opacity="0"/>

        <!-- Back Limbs (depth layered) -->
        <g opacity="0.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polyline class="js-leg-r" stroke="var(--foreground)" stroke-width="8"/>
          <polyline class="js-arm-r" stroke="var(--foreground)" stroke-width="6.5"/>
        </g>

        <!-- Active Muscle Highlight Underlay -->
        <g class="js-muscle-glow" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.38">
          <line class="js-hl-torso" stroke="var(--primary)" stroke-width="20" opacity="0"/>
          <line class="js-hl-quad-l" stroke="var(--primary)" stroke-width="16" opacity="0"/>
          <line class="js-hl-quad-r" stroke="var(--primary)" stroke-width="16" opacity="0"/>
          <line class="js-hl-arm-l" stroke="var(--primary)" stroke-width="13" opacity="0"/>
          <circle class="js-hl-shoulder" r="12" fill="var(--primary)" stroke="none" opacity="0"/>
          <circle class="js-hl-glute" r="13" fill="var(--primary)" stroke="none" opacity="0"/>
        </g>

        <!-- Torso -->
        <line class="js-torso" stroke="var(--foreground)" stroke-width="11" stroke-linecap="round"/>

        <!-- Front Limbs -->
        <g stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polyline class="js-leg-l" stroke="var(--foreground)" stroke-width="8.5"/>
          <polyline class="js-arm-l" stroke="var(--primary)" stroke-width="7"/>
        </g>

        <!-- Joint Accents -->
        <circle class="js-joint-sh" r="4.5" fill="var(--primary)"/>
        <circle class="js-joint-hip" r="5" fill="var(--foreground)"/>
        <circle class="js-joint-kn" r="4" fill="var(--foreground)"/>

        <!-- Head -->
        <circle class="js-head" r="10.5" fill="var(--card)" stroke="var(--foreground)" stroke-width="3.2"/>
        <circle class="js-head-dot" r="2.2" fill="var(--primary)"/>
      </svg>
    `;

    const q = (sel) => this.container.querySelector(sel);
    this.el = {
      shadow: q('.js-shadow'),
      breathRing: q('.js-breath-ring'),
      legR: q('.js-leg-r'),
      armR: q('.js-arm-r'),
      torso: q('.js-torso'),
      legL: q('.js-leg-l'),
      armL: q('.js-arm-l'),
      jointSh: q('.js-joint-sh'),
      jointHip: q('.js-joint-hip'),
      jointKn: q('.js-joint-kn'),
      head: q('.js-head'),
      headDot: q('.js-head-dot'),
      hlTorso: q('.js-hl-torso'),
      hlQuadL: q('.js-hl-quad-l'),
      hlQuadR: q('.js-hl-quad-r'),
      hlArmL: q('.js-hl-arm-l'),
      hlShoulder: q('.js-hl-shoulder'),
      hlGlute: q('.js-hl-glute')
    };
  }

  setExercise(animKey, muscles = []) {
    this.animKey = ANIMATIONS[animKey] ? animKey : 'rest';
    this.muscles = muscles || [];
    this.accumMs = 0;
    this._lastPhaseText = '';
    this._renderFrame(0);
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) this.lastTs = null;
  }

  start() {
    if (this.rafId !== null) return;
    const tick = (ts) => {
      if (this.lastTs === null) this.lastTs = ts;
      const dt = Math.min(80, ts - this.lastTs);
      this.lastTs = ts;
      if (!this.paused) {
        this.accumMs += dt * this.speed;
      }
      this._renderFrame(this.accumMs);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _renderFrame(ms) {
    const def = ANIMATIONS[this.animKey] || ANIMATIONS.rest;
    const frames = def.frames;
    const n = frames.length;
    const cycle = def.cycleMs || 2200;

    // Loop smoothly across all frames (0 -> 1 -> ... -> n-1 -> 0)
    const rawProgress = (ms % cycle) / cycle;
    const scaled = rawProgress * n;
    const idxA = Math.floor(scaled) % n;
    const idxB = (idxA + 1) % n;
    const localT = easeInOutSine(scaled - Math.floor(scaled));

    const fA = frames[idxA];
    const fB = frames[idxB];

    const head = lerpPt(fA.head, fB.head, localT);
    const neck = lerpPt(fA.neck, fB.neck, localT);
    const shL = lerpPt(fA.shL, fB.shL, localT);
    const elL = lerpPt(fA.elL, fB.elL, localT);
    const wrL = lerpPt(fA.wrL, fB.wrL, localT);
    const shR = lerpPt(fA.shR, fB.shR, localT);
    const elR = lerpPt(fA.elR, fB.elR, localT);
    const wrR = lerpPt(fA.wrR, fB.wrR, localT);
    const hip = lerpPt(fA.hip, fB.hip, localT);
    const knL = lerpPt(fA.knL, fB.knL, localT);
    const anL = lerpPt(fA.anL, fB.anL, localT);
    const knR = lerpPt(fA.knR, fB.knR, localT);
    const anR = lerpPt(fA.anR, fB.anR, localT);

    const e = this.el;
    e.legR.setAttribute('points', `${hip[0]},${hip[1]} ${knR[0]},${knR[1]} ${anR[0]},${anR[1]}`);
    e.armR.setAttribute('points', `${shR[0]},${shR[1]} ${elR[0]},${elR[1]} ${wrR[0]},${wrR[1]}`);
    e.legL.setAttribute('points', `${hip[0]},${hip[1]} ${knL[0]},${knL[1]} ${anL[0]},${anL[1]}`);
    e.armL.setAttribute('points', `${shL[0]},${shL[1]} ${elL[0]},${elL[1]} ${wrL[0]},${wrL[1]}`);

    e.torso.setAttribute('x1', neck[0]);
    e.torso.setAttribute('y1', neck[1]);
    e.torso.setAttribute('x2', hip[0]);
    e.torso.setAttribute('y2', hip[1]);

    e.jointSh.setAttribute('cx', shL[0]);
    e.jointSh.setAttribute('cy', shL[1]);
    e.jointHip.setAttribute('cx', hip[0]);
    e.jointHip.setAttribute('cy', hip[1]);
    e.jointKn.setAttribute('cx', knL[0]);
    e.jointKn.setAttribute('cy', knL[1]);

    e.head.setAttribute('cx', head[0]);
    e.head.setAttribute('cy', head[1]);
    // Subtle face direction indicator
    const dirX = head[0] >= hip[0] ? 4 : -4;
    e.headDot.setAttribute('cx', head[0] + (Math.abs(head[0] - hip[0]) < 8 ? 0 : dirX));
    e.headDot.setAttribute('cy', head[1] - 1);

    // Dynamic ground shadow centered between feet/hands
    const cx = (hip[0] + neck[0] + anL[0]) / 3;
    const minFootY = Math.max(anL[1], anR[1], wrL[1]);
    const airFactor = Math.max(0.45, Math.min(1, minFootY / 146));
    e.shadow.setAttribute('cx', cx);
    e.shadow.setAttribute('rx', 34 * airFactor);

    // Rest breathing ring
    if (this.animKey === 'rest') {
      const pulse = 26 + 18 * (0.5 + 0.5 * Math.sin(rawProgress * Math.PI * 2));
      e.breathRing.setAttribute('r', pulse);
      e.breathRing.setAttribute('opacity', '0.45');
    } else {
      e.breathRing.setAttribute('opacity', '0');
    }

    // Active muscle highlights (pulsing gently with movement cycle)
    const pulseAlpha = (0.35 + 0.45 * Math.sin(rawProgress * Math.PI * 2) * Math.sin(rawProgress * Math.PI * 2)).toFixed(2);
    const has = (m) => this.muscles.includes(m);

    if (has('core') || has('back') || has('chest')) {
      e.hlTorso.setAttribute('x1', neck[0]);
      e.hlTorso.setAttribute('y1', neck[1]);
      e.hlTorso.setAttribute('x2', hip[0]);
      e.hlTorso.setAttribute('y2', hip[1]);
      e.hlTorso.setAttribute('opacity', pulseAlpha);
    } else {
      e.hlTorso.setAttribute('opacity', '0');
    }

    if (has('quads')) {
      e.hlQuadL.setAttribute('x1', hip[0]);
      e.hlQuadL.setAttribute('y1', hip[1]);
      e.hlQuadL.setAttribute('x2', knL[0]);
      e.hlQuadL.setAttribute('y2', knL[1]);
      e.hlQuadL.setAttribute('opacity', pulseAlpha);
      e.hlQuadR.setAttribute('x1', hip[0]);
      e.hlQuadR.setAttribute('y1', hip[1]);
      e.hlQuadR.setAttribute('x2', knR[0]);
      e.hlQuadR.setAttribute('y2', knR[1]);
      e.hlQuadR.setAttribute('opacity', (Number(pulseAlpha) * 0.6).toFixed(2));
    } else {
      e.hlQuadL.setAttribute('opacity', '0');
      e.hlQuadR.setAttribute('opacity', '0');
    }

    if (has('arms')) {
      e.hlArmL.setAttribute('x1', shL[0]);
      e.hlArmL.setAttribute('y1', shL[1]);
      e.hlArmL.setAttribute('x2', elL[0]);
      e.hlArmL.setAttribute('y2', elL[1]);
      e.hlArmL.setAttribute('opacity', pulseAlpha);
    } else {
      e.hlArmL.setAttribute('opacity', '0');
    }

    if (has('shoulders')) {
      e.hlShoulder.setAttribute('cx', shL[0]);
      e.hlShoulder.setAttribute('cy', shL[1]);
      e.hlShoulder.setAttribute('opacity', pulseAlpha);
    } else {
      e.hlShoulder.setAttribute('opacity', '0');
    }

    if (has('glutes')) {
      e.hlGlute.setAttribute('cx', hip[0]);
      e.hlGlute.setAttribute('cy', hip[1]);
      e.hlGlute.setAttribute('opacity', pulseAlpha);
    } else {
      e.hlGlute.setAttribute('opacity', '0');
    }

    // Callback for live phase & breathing pill
    const activeFrame = localT < 0.5 ? fA : fB;
    const phaseKey = `${activeFrame.phase || ''}|${activeFrame.breath || ''}`;
    if (this.onPhaseUpdate && phaseKey !== this._lastPhaseText) {
      this._lastPhaseText = phaseKey;
      this.onPhaseUpdate(activeFrame.phase || '', activeFrame.breath || '');
    }
  }
}
