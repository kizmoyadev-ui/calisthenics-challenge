// Authentic 3D Single-Kettlebell Exercise Animations (Right / Left Mirrored + Two-Hand)
// World axes: +x = forward, +y = up (mat at y=0), +z = character's left, -z = character's right.

function makePose(p) {
  const pelvis = p.pelvis || [0, 0.90, 0];
  const chest = p.chest || [pelvis[0], pelvis[1] + 0.42, pelvis[2]];
  const neck = p.neck || [chest[0], chest[1] + 0.12, chest[2]];
  const head = p.head || [neck[0], neck[1] + 0.14, neck[2]];
  const face = p.face || [1, 0, 0];

  const hipL = p.hipL || [pelvis[0], pelvis[1], pelvis[2] + 0.12];
  const hipR = p.hipR || [pelvis[0], pelvis[1], pelvis[2] - 0.12];
  const shL = p.shL || [chest[0], chest[1] + 0.05, chest[2] + 0.20];
  const shR = p.shR || [chest[0], chest[1] + 0.05, chest[2] - 0.20];

  const knL = p.knL || [hipL[0] + 0.02, 0.48, hipL[2]];
  const knR = p.knR || [hipR[0] + 0.02, 0.48, hipR[2]];
  const anL = p.anL || [hipL[0], 0.06, hipL[2]];
  const anR = p.anR || [hipR[0], 0.06, hipR[2]];
  const ftL = p.ftL || [anL[0] + 0.13, Math.max(0.02, anL[1] - 0.03), anL[2]];
  const ftR = p.ftR || [anR[0] + 0.13, Math.max(0.02, anR[1] - 0.03), anR[2]];

  const elL = p.elL || [shL[0], shL[1] - 0.29, shL[2] + 0.03];
  const elR = p.elR || [shR[0], shR[1] - 0.29, shR[2] - 0.03];
  const wrL = p.wrL || [elL[0] + 0.04, elL[1] - 0.26, elL[2]];
  const wrR = p.wrR || [elR[0] + 0.04, elR[1] - 0.26, elR[2]];

  return {
    head, neck, chest, pelvis, face,
    shL, elL, wrL, shR, elR, wrR,
    hipL, knL, anL, ftL, hipR, knR, anR, ftR,
    kb: p.kb || null,
    phase: p.phase || '',
    breath: p.breath || ''
  };
}

function mirrorPt(pt) {
  return [pt[0], pt[1], -pt[2]];
}

function mirrorText(txt) {
  return String(txt || '')
    .replaceAll('오른손', '__L__').replaceAll('왼손', '오른손').replaceAll('__L__', '왼손')
    .replaceAll('오른발', '__LF__').replaceAll('왼발', '오른발').replaceAll('__LF__', '왼발')
    .replaceAll('오른쪽', '__LS__').replaceAll('왼쪽', '오른쪽').replaceAll('__LS__', '왼쪽');
}

function mirrorKb(kb) {
  if (!kb) return null;
  const out = { ...kb };
  if (kb.hand === 'right') out.hand = 'left';
  else if (kb.hand === 'left') out.hand = 'right';
  if (kb.offset) out.offset = [kb.offset[0], kb.offset[1], -kb.offset[2]];
  if (kb.pos) out.pos = mirrorPt(kb.pos);
  return out;
}

// Exact mathematical 3D Left-Right mirror of any Right-hand animation
function mirrorAnim(animR) {
  const frames = animR.frames.map((f) => ({
    head: mirrorPt(f.head),
    neck: mirrorPt(f.neck),
    chest: mirrorPt(f.chest),
    pelvis: mirrorPt(f.pelvis),
    face: mirrorPt(f.face),
    shL: mirrorPt(f.shR), elL: mirrorPt(f.elR), wrL: mirrorPt(f.wrR),
    shR: mirrorPt(f.shL), elR: mirrorPt(f.elL), wrR: mirrorPt(f.wrL),
    hipL: mirrorPt(f.hipR), knL: mirrorPt(f.knR), anL: mirrorPt(f.anR), ftL: mirrorPt(f.ftR),
    hipR: mirrorPt(f.hipL), knR: mirrorPt(f.knL), anR: mirrorPt(f.anL), ftR: mirrorPt(f.ftL),
    kb: mirrorKb(f.kb),
    phase: mirrorText(f.phase),
    breath: f.breath
  }));
  return {
    ...animR,
    kbHand: animR.kbHand === 'right' ? 'left' : animR.kbHand,
    kbGrip: animR.kbGrip || 'center',
    defaultYaw: animR.defaultYaw !== undefined ? -animR.defaultYaw - Math.PI : -2.35,
    frames
  };
}

// Right-hand unilateral definitions (mirrored automatically to create exact _l twins!)
const RIGHT_ANIMS = {
  // 1. One-Arm KB Swing (Right — Outer Grip)
  kb_swing: {
    cycleMs: 1450,
    targetY: 0.78,
    dist: 3.45,
    kbHand: 'right',
    kbGrip: 'outer',
    defaultYaw: -0.65,
    frames: [
      makePose({
        pelvis: [-0.24, 0.74, 0], chest: [0.16, 0.92, 0], neck: [0.28, 0.98, 0], head: [0.40, 1.03, 0],
        face: [0.65, -0.75, 0],
        shL: [0.16, 0.95, 0.20], elL: [-0.08, 0.80, 0.34], wrL: [-0.28, 0.74, 0.42],
        shR: [0.16, 0.95, -0.20], elR: [-0.02, 0.74, -0.10], wrR: [-0.18, 0.56, -0.02],
        hipL: [-0.24, 0.74, 0.17], knL: [0.02, 0.46, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [-0.24, 0.74, -0.17], knR: [0.02, 0.46, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'right', offset: [-0.10, -0.12, 0] },
        phase: '오른손 백스윙 · 힙 힌지', breath: '들이마시기'
      }),
      makePose({
        pelvis: [0.04, 0.92, 0], chest: [0.02, 1.34, 0], neck: [0.02, 1.46, 0], head: [0.02, 1.60, 0],
        shL: [0.02, 1.38, 0.20], elL: [0.12, 1.18, 0.36], wrL: [0.26, 1.24, 0.32],
        shR: [0.04, 1.38, -0.20], elR: [0.32, 1.32, -0.14], wrR: [0.60, 1.28, -0.06],
        hipL: [0.04, 0.92, 0.17], knL: [0.03, 0.48, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [0.04, 0.92, -0.17], knR: [0.03, 0.48, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'right', offset: [0.15, -0.02, 0] },
        phase: '오른손 힙 스냅 · 가슴 높이!', breath: '강하게 "후!"'
      })
    ]
  },

  // 2. One-Arm Bent-Over Row (Right)
  kb_row: {
    cycleMs: 1900,
    targetY: 0.72,
    dist: 3.35,
    kbHand: 'right',
    defaultYaw: -0.58,
    frames: [
      makePose({
        pelvis: [-0.20, 0.74, 0], chest: [0.22, 0.94, 0], neck: [0.34, 1.00, 0], head: [0.46, 1.06, 0],
        face: [0.65, -0.75, 0],
        shL: [0.22, 0.96, 0.20], elL: [0.28, 0.72, 0.22], wrL: [0.28, 0.54, 0.16],
        shR: [0.22, 0.96, -0.20], elR: [0.24, 0.66, -0.22], wrR: [0.24, 0.38, -0.20],
        hipL: [-0.20, 0.74, 0.14], knL: [0.24, 0.48, 0.15], anL: [0.22, 0.06, 0.15],
        hipR: [-0.20, 0.74, -0.14], knR: [-0.30, 0.42, -0.15], anR: [-0.46, 0.06, -0.15],
        kb: { hand: 'right', offset: [0, -0.15, 0] },
        phase: '오른손 팔 길게 내리기', breath: '들이마시기'
      }),
      makePose({
        pelvis: [-0.20, 0.74, 0], chest: [0.22, 0.94, 0], neck: [0.34, 1.00, 0], head: [0.46, 1.06, 0],
        face: [0.65, -0.75, 0],
        shL: [0.22, 0.96, 0.20], elL: [0.28, 0.72, 0.22], wrL: [0.28, 0.54, 0.16],
        shR: [0.22, 0.98, -0.20], elR: [-0.08, 1.02, -0.25], wrR: [0.02, 0.76, -0.20],
        hipL: [-0.20, 0.74, 0.14], knL: [0.24, 0.48, 0.15], anL: [0.22, 0.06, 0.15],
        hipR: [-0.20, 0.74, -0.14], knR: [-0.30, 0.42, -0.15], anR: [-0.46, 0.06, -0.15],
        kb: { hand: 'right', offset: [0, -0.14, 0] },
        phase: '오른손 골반 쪽으로 당겨 등 수축!', breath: '내쉬기'
      })
    ]
  },

  // 3. One-Arm Strict Overhead Press (Right)
  kb_press: {
    cycleMs: 2200,
    targetY: 0.96,
    dist: 3.65,
    kbHand: 'right',
    defaultYaw: -1.12,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.12, 0.34], wrL: [0.08, 1.02, 0.42],
        shR: [0, 1.37, -0.20], elR: [0.12, 1.08, -0.22], wrR: [0.18, 1.34, -0.10],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 프론트 랙 준비', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.12, 0.36], wrL: [0.08, 1.02, 0.46],
        shR: [0, 1.40, -0.20], elR: [0.04, 1.70, -0.20], wrR: [0.02, 1.98, -0.16],
        kb: { hand: 'right', offset: [-0.08, -0.03, -0.06] },
        phase: '오른손 머리 위 수직 프레스!', breath: '강하게 내쉬기'
      })
    ]
  },

  // 4. One-Arm Push Press (Right — dip + explosive drive!)
  kb_push_press: {
    cycleMs: 2100,
    targetY: 0.94,
    dist: 3.65,
    kbHand: 'right',
    defaultYaw: -1.05,
    frames: [
      makePose({
        pelvis: [-0.08, 0.72, 0], chest: [-0.04, 1.14, 0], neck: [-0.03, 1.26, 0], head: [-0.02, 1.40, 0],
        shL: [-0.04, 1.18, 0.20], elL: [-0.02, 0.96, 0.34], wrL: [0.06, 0.88, 0.42],
        shR: [-0.04, 1.18, -0.20], elR: [0.08, 0.92, -0.22], wrR: [0.14, 1.16, -0.10],
        hipL: [-0.08, 0.72, 0.14], knL: [0.14, 0.46, 0.16], anL: [0, 0.06, 0.16],
        hipR: [-0.08, 0.72, -0.14], knR: [0.14, 0.46, -0.16], anR: [0, 0.06, -0.16],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 랙 · 짧은 무릎 딥', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.38, 0.20], elL: [0, 1.14, 0.38], wrL: [0.08, 1.04, 0.48],
        shR: [0, 1.42, -0.20], elR: [0.04, 1.72, -0.20], wrR: [0.02, 2.00, -0.16],
        kb: { hand: 'right', offset: [-0.08, -0.03, -0.06] },
        phase: '하체 반동 + 오른손 수직 밀기!', breath: '폭발적 내쉬기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.12, 0.34], wrL: [0.08, 1.02, 0.42],
        shR: [0, 1.37, -0.20], elR: [0.12, 1.08, -0.22], wrR: [0.18, 1.34, -0.10],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 랙으로 부드럽게 회수', breath: '들이마시기'
      })
    ]
  },

  // 5. One-Arm Clean (Right — Outer Grip)
  kb_clean: {
    cycleMs: 1850,
    targetY: 0.80,
    dist: 3.45,
    kbHand: 'right',
    kbGrip: 'outer',
    defaultYaw: -0.75,
    frames: [
      makePose({
        pelvis: [-0.22, 0.74, 0], chest: [0.14, 0.94, 0], neck: [0.26, 1.00, 0], head: [0.38, 1.06, 0],
        face: [0.65, -0.75, 0],
        shL: [0.14, 0.96, 0.20], elL: [-0.08, 0.80, 0.32], wrL: [-0.24, 0.74, 0.38],
        shR: [0.14, 0.96, -0.20], elR: [-0.02, 0.74, -0.10], wrR: [-0.16, 0.56, -0.02],
        hipL: [-0.22, 0.74, 0.16], knL: [0.02, 0.46, 0.18], anL: [0, 0.06, 0.18],
        hipR: [-0.22, 0.74, -0.16], knR: [0.02, 0.46, -0.18], anR: [0, 0.06, -0.18],
        kb: { hand: 'right', offset: [-0.10, -0.12, 0] },
        phase: '오른손 다리 사이 백스윙', breath: '들이마시기'
      }),
      makePose({
        pelvis: [0.02, 0.92, 0], chest: [0.02, 1.34, 0], neck: [0.02, 1.46, 0], head: [0.02, 1.60, 0],
        shL: [0.02, 1.38, 0.20], elL: [0.04, 1.14, 0.34], wrL: [0.10, 1.04, 0.40],
        shR: [0.02, 1.38, -0.20], elR: [-0.08, 1.16, -0.24], wrR: [0.14, 1.14, -0.14],
        hipL: [0.02, 0.92, 0.16], knL: [0.02, 0.48, 0.18], anL: [0, 0.06, 0.18],
        hipR: [0.02, 0.92, -0.16], knR: [0.02, 0.48, -0.18], anR: [0, 0.06, -0.18],
        kb: { hand: 'right', offset: [0.08, -0.06, -0.04] },
        phase: '몸에 붙여 지퍼 올리듯 당기기', breath: '힙 스냅!'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.12, 0.32], wrL: [0.08, 1.02, 0.38],
        shR: [0, 1.37, -0.20], elR: [0.12, 1.08, -0.22], wrR: [0.18, 1.34, -0.10],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 프론트 랙 부드럽게 착지!', breath: '"칫!" 내쉬기'
      })
    ]
  },

  // 6. One-Arm High Pull (Right — Outer Grip)
  kb_high_pull: {
    cycleMs: 1550,
    targetY: 0.80,
    dist: 3.45,
    kbHand: 'right',
    kbGrip: 'outer',
    defaultYaw: -0.65,
    frames: [
      makePose({
        pelvis: [-0.24, 0.74, 0], chest: [0.16, 0.92, 0], neck: [0.28, 0.98, 0], head: [0.40, 1.03, 0],
        face: [0.65, -0.75, 0],
        shL: [0.16, 0.95, 0.20], elL: [-0.08, 0.80, 0.34], wrL: [-0.26, 0.74, 0.40],
        shR: [0.16, 0.95, -0.20], elR: [-0.02, 0.74, -0.10], wrR: [-0.18, 0.56, -0.02],
        hipL: [-0.24, 0.74, 0.17], knL: [0.02, 0.46, 0.20], anL: [0, 0.06, 0.20],
        hipR: [-0.24, 0.74, -0.17], knR: [0.02, 0.46, -0.20], anR: [0, 0.06, -0.20],
        kb: { hand: 'right', offset: [-0.10, -0.12, 0] },
        phase: '오른손 백스윙 · 힙 힌지', breath: '들이마시기'
      }),
      makePose({
        pelvis: [0.04, 0.92, 0], chest: [0.02, 1.34, 0], neck: [0.02, 1.46, 0], head: [0.02, 1.60, 0],
        shL: [0.02, 1.38, 0.20], elL: [0.08, 1.16, 0.36], wrL: [0.20, 1.20, 0.34],
        shR: [0.02, 1.38, -0.20], elR: [-0.22, 1.42, -0.34], wrR: [0.18, 1.38, -0.24],
        hipL: [0.04, 0.92, 0.17], knL: [0.03, 0.48, 0.20], anL: [0, 0.06, 0.20],
        hipR: [0.04, 0.92, -0.17], knR: [0.03, 0.48, -0.20], anR: [0, 0.06, -0.20],
        kb: { hand: 'right', offset: [0.12, -0.04, -0.03] },
        phase: '오른쪽 팔꿈치 뒤로 하이 풀!', breath: '강하게 내쉬기'
      })
    ]
  },

  // 7. Single-Arm Front Rack Squat (Right)
  kb_rack_squat: {
    cycleMs: 2400,
    targetY: 0.78,
    dist: 3.4,
    kbHand: 'right',
    defaultYaw: -0.95,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.04, 1.16, 0.42], wrL: [0.12, 1.12, 0.60],
        shR: [0, 1.37, -0.20], elR: [0.12, 1.08, -0.22], wrR: [0.18, 1.34, -0.10],
        hipL: [0, 0.90, 0.16], knL: [0.02, 0.48, 0.18], anL: [0, 0.06, 0.18],
        hipR: [0, 0.90, -0.16], knR: [0.02, 0.48, -0.18], anR: [0, 0.06, -0.18],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 랙 고정 · 코어 세우기', breath: '내쉬기'
      }),
      makePose({
        pelvis: [-0.26, 0.50, 0], chest: [-0.04, 0.88, 0], neck: [0.01, 0.99, 0], head: [0.06, 1.12, 0],
        shL: [-0.02, 0.92, 0.20], elL: [0.12, 0.86, 0.44], wrL: [0.24, 0.88, 0.62],
        shR: [-0.02, 0.92, -0.20], elR: [0.12, 0.66, -0.22], wrR: [0.18, 0.90, -0.10],
        hipL: [-0.26, 0.50, 0.16], knL: [0.16, 0.48, 0.21], anL: [0, 0.06, 0.18],
        hipR: [-0.26, 0.50, -0.16], knR: [0.16, 0.48, -0.21], anR: [0, 0.06, -0.18],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '상체 기울지 않게 깊게 스쿼트', breath: '들이마시기'
      })
    ]
  },

  // 8. Racked Reverse Lunge (Right)
  kb_lunge: {
    cycleMs: 2400,
    targetY: 0.78,
    dist: 3.45,
    kbHand: 'right',
    defaultYaw: -0.78,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.02, 1.14, 0.36], wrL: [0.08, 1.06, 0.48],
        shR: [0, 1.37, -0.20], elR: [0.12, 1.08, -0.22], wrR: [0.18, 1.34, -0.10],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른손 랙 유지 · 시작 자세', breath: '내쉬기'
      }),
      makePose({
        pelvis: [-0.04, 0.58, 0], chest: [-0.02, 1.00, 0], neck: [-0.02, 1.12, 0], head: [-0.02, 1.26, 0],
        shL: [-0.02, 1.05, 0.20], elL: [0.04, 0.88, 0.38], wrL: [0.12, 0.84, 0.52],
        shR: [-0.02, 1.05, -0.20], elR: [0.10, 0.76, -0.22], wrR: [0.16, 1.02, -0.10],
        hipL: [-0.04, 0.58, 0.13], knL: [0.38, 0.52, 0.13], anL: [0.38, 0.06, 0.13],
        hipR: [-0.04, 0.58, -0.13], knR: [-0.30, 0.14, -0.13], anR: [-0.66, 0.08, -0.13], ftR: [-0.60, 0.03, -0.13],
        kb: { hand: 'right', offset: [-0.06, -0.05, -0.08] },
        phase: '오른발 뒤로 90° 리버스 런지', breath: '들이마시기'
      })
    ]
  },

  // 9. Single-Leg KB RDL (Right hand holds KB, Left leg planted!)
  kb_rdl: {
    cycleMs: 2500,
    targetY: 0.82,
    dist: 3.55,
    kbHand: 'right',
    defaultYaw: -0.60,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.12, 0.28], wrL: [0.04, 0.88, 0.32],
        shR: [0, 1.37, -0.20], elR: [0.02, 1.08, -0.20], wrR: [0.06, 0.82, -0.16],
        kb: { hand: 'right', offset: [0, -0.15, 0] },
        phase: '왼발 중심 · 오른손 케틀벨 파지', breath: '내쉬기'
      }),
      makePose({
        pelvis: [-0.06, 0.86, 0], chest: [0.36, 0.92, 0], neck: [0.48, 0.94, 0], head: [0.62, 0.96, 0],
        face: [0.35, -0.93, 0],
        shL: [0.36, 0.94, 0.20], elL: [0.30, 0.86, 0.44], wrL: [0.24, 0.82, 0.64],
        shR: [0.36, 0.94, -0.20], elR: [0.36, 0.64, -0.18], wrR: [0.36, 0.38, -0.14],
        hipL: [-0.06, 0.86, 0.11], knL: [-0.02, 0.46, 0.11], anL: [0, 0.06, 0.11],
        hipR: [-0.06, 0.86, -0.11], knR: [-0.46, 0.88, -0.11], anR: [-0.88, 0.90, -0.11], ftR: [-0.92, 0.78, -0.11],
        kb: { hand: 'right', offset: [0, -0.15, 0] },
        phase: '오른다리 뒤로 뻗어 T자 힌지!', breath: '들이마시기'
      })
    ]
  },

  // 10. One-Arm Floor Press (Right)
  kb_floor_press: {
    cycleMs: 2100,
    targetY: 0.34,
    dist: 3.0,
    kbHand: 'right',
    defaultYaw: -0.92,
    defaultPitch: 0.42,
    frames: [
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.12, 0.20], elL: [-0.26, 0.08, 0.42], wrL: [-0.12, 0.05, 0.56],
        shR: [-0.38, 0.12, -0.20], elR: [-0.28, 0.09, -0.40], wrR: [-0.28, 0.36, -0.36],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'right', offset: [-0.07, -0.04, -0.06] },
        phase: '오른쪽 팔꿈치 45° 바닥 터치', breath: '들이마시기'
      }),
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.12, 0.20], elL: [-0.26, 0.08, 0.42], wrL: [-0.12, 0.05, 0.56],
        shR: [-0.38, 0.13, -0.20], elR: [-0.36, 0.42, -0.20], wrR: [-0.36, 0.68, -0.16],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'right', offset: [-0.08, -0.03, -0.05] },
        phase: '오른손 천장으로 수직 프레스!', breath: '내쉬기'
      })
    ]
  },

  // 11. Suitcase High-Knee March (Right)
  kb_suitcase_march: {
    cycleMs: 1400,
    targetY: 0.85,
    dist: 3.45,
    kbHand: 'right',
    defaultYaw: -1.15,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.02, 1.12, 0.36], wrL: [0.08, 0.94, 0.44],
        shR: [0, 1.37, -0.20], elR: [0, 1.07, -0.24], wrR: [0, 0.80, -0.24],
        hipL: [0, 0.90, 0.12], knL: [0.38, 0.92, 0.13], anL: [0.34, 0.50, 0.13], ftL: [0.45, 0.46, 0.13],
        hipR: [0, 0.90, -0.12], knR: [0.02, 0.48, -0.12], anR: [0, 0.06, -0.12],
        kb: { hand: 'right', offset: [0, -0.16, 0] },
        phase: '오른손 수트케이스 파지 · 왼무릎 들기', breath: '후!'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.02, 1.12, 0.36], wrL: [0.08, 0.94, 0.44],
        shR: [0, 1.37, -0.20], elR: [0, 1.07, -0.24], wrR: [0, 0.80, -0.24],
        hipL: [0, 0.90, 0.12], knL: [0.02, 0.48, 0.12], anL: [0, 0.06, 0.12],
        hipR: [0, 0.90, -0.12], knR: [0.38, 0.92, -0.13], anR: [0.34, 0.50, -0.13], ftR: [0.45, 0.46, -0.13],
        kb: { hand: 'right', offset: [0, -0.16, 0] },
        phase: '몸통 수직 유지 · 오른무릎 들기', breath: '후!'
      })
    ]
  },

  // 12. Half Windmill (Right arm locked overhead!)
  kb_windmill: {
    cycleMs: 2800,
    targetY: 0.92,
    dist: 3.65,
    kbHand: 'right',
    defaultYaw: -1.35,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.08, 0.24], wrL: [0.04, 0.82, 0.24],
        shR: [0, 1.40, -0.20], elR: [0, 1.70, -0.20], wrR: [0, 1.98, -0.18],
        hipL: [0, 0.90, 0.16], knL: [0.02, 0.48, 0.20], anL: [0, 0.06, 0.24],
        hipR: [0, 0.90, -0.16], knR: [0.02, 0.48, -0.20], anR: [0, 0.06, -0.24],
        kb: { hand: 'right', offset: [-0.07, -0.03, -0.06] },
        phase: '오른손 머리 위 수직 고정', breath: '내쉬기'
      }),
      makePose({
        pelvis: [-0.06, 0.84, -0.14], chest: [0.06, 1.04, 0.20], neck: [0.08, 1.10, 0.30], head: [0.10, 1.18, 0.40],
        face: [-0.1, 0.85, -0.5],
        shL: [0.08, 0.92, 0.32], elL: [0.08, 0.64, 0.30], wrL: [0.06, 0.36, 0.26],
        shR: [0.04, 1.22, 0.10], elR: [0.02, 1.52, 0.06], wrR: [0.0, 1.80, 0.04],
        hipL: [-0.06, 0.84, 0.02], knL: [0.02, 0.46, 0.14], anL: [0, 0.06, 0.24],
        hipR: [-0.06, 0.84, -0.28], knR: [-0.02, 0.46, -0.26], anR: [0, 0.06, -0.24],
        kb: { hand: 'right', offset: [-0.07, -0.03, -0.05] },
        phase: '시선은 오른손 케틀벨 · 왼쪽으로 힌지!', breath: '들이마시기'
      })
    ]
  },

  // 13. One-Arm Bicep Curl (Right — Center Grip Dumbbell Mode!)
  kb_bicep_curl: {
    cycleMs: 2100,
    targetY: 0.90,
    dist: 3.45,
    kbHand: 'right',
    kbGrip: 'center',
    defaultYaw: -1.02,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.08, 0.24], wrL: [0.04, 0.82, 0.24],
        shR: [0, 1.37, -0.20], elR: [0.02, 1.07, -0.22], wrR: [0.06, 0.79, -0.22],
        kb: { hand: 'right', offset: [0.0, -0.02, 0.0], style: 'center' },
        phase: '오른손 팔꿈치 고정 · 천천히 내리기', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0, 1.08, 0.24], wrL: [0.04, 0.82, 0.24],
        shR: [0, 1.37, -0.20], elR: [0.06, 1.07, -0.22], wrR: [0.16, 1.34, -0.20],
        kb: { hand: 'right', offset: [0.02, 0.0, 0.0], style: 'center' },
        phase: '오른손 이두근 끝까지 감아 수축!', breath: '내쉬기'
      })
    ]
  },

  // 14. One-Arm Tricep Kickback (Right — Center Grip!)
  kb_tricep_kickback: {
    cycleMs: 1950,
    targetY: 0.74,
    dist: 3.35,
    kbHand: 'right',
    kbGrip: 'center',
    defaultYaw: -0.45,
    frames: [
      makePose({
        pelvis: [-0.20, 0.74, 0], chest: [0.22, 0.94, 0], neck: [0.34, 1.00, 0], head: [0.46, 1.06, 0],
        face: [0.65, -0.75, 0],
        shL: [0.22, 0.96, 0.20], elL: [0.28, 0.72, 0.22], wrL: [0.28, 0.54, 0.16],
        shR: [0.22, 0.96, -0.20], elR: [-0.04, 0.96, -0.24], wrR: [-0.02, 0.68, -0.24],
        hipL: [-0.20, 0.74, 0.14], knL: [0.24, 0.48, 0.15], anL: [0.22, 0.06, 0.15],
        hipR: [-0.20, 0.74, -0.14], knR: [-0.30, 0.42, -0.15], anR: [-0.46, 0.06, -0.15],
        kb: { hand: 'right', offset: [0, -0.02, 0], style: 'center' },
        phase: '오른쪽 팔꿈치 등 높이 고정 · 90° 접기', breath: '들이마시기'
      }),
      makePose({
        pelvis: [-0.20, 0.74, 0], chest: [0.22, 0.94, 0], neck: [0.34, 1.00, 0], head: [0.46, 1.06, 0],
        face: [0.65, -0.75, 0],
        shL: [0.22, 0.96, 0.20], elL: [0.28, 0.72, 0.22], wrL: [0.28, 0.54, 0.16],
        shR: [0.22, 0.96, -0.20], elR: [-0.04, 0.96, -0.24], wrR: [-0.32, 0.96, -0.24],
        hipL: [-0.20, 0.74, 0.14], knL: [0.24, 0.48, 0.15], anL: [0.22, 0.06, 0.15],
        hipR: [-0.20, 0.74, -0.14], knR: [-0.30, 0.42, -0.15], anR: [-0.46, 0.06, -0.15],
        kb: { hand: 'right', offset: [-0.02, 0, 0], style: 'center' },
        phase: '오른팔 뒤로 쭉 펴 삼두 수축!', breath: '내쉬기'
      })
    ]
  },

  // 15. One-Arm Overhead Tricep Extension (Right — Center Grip!)
  kb_tricep_ext: {
    cycleMs: 2200,
    targetY: 0.96,
    dist: 3.65,
    kbHand: 'right',
    kbGrip: 'center',
    defaultYaw: -0.92,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.14, 1.46, 0.14], wrL: [0.06, 1.56, -0.12],
        shR: [0, 1.40, -0.20], elR: [0.02, 1.70, -0.16], wrR: [-0.14, 1.46, -0.14],
        kb: { hand: 'right', offset: [-0.03, -0.02, 0], style: 'center' },
        phase: '오른팔 팔꿈치 고정 · 머리 뒤로 내리기', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.14, 1.46, 0.14], wrL: [0.06, 1.56, -0.12],
        shR: [0, 1.40, -0.20], elR: [0.02, 1.70, -0.16], wrR: [0.02, 1.98, -0.14],
        kb: { hand: 'right', offset: [0, 0.02, 0], style: 'center' },
        phase: '오른손 삼두 힘으로 수직 펴기!', breath: '내쉬기'
      })
    ]
  },

  // 16. One-Arm Floor Chest Fly (Right — Center Grip wide 3D arc!)
  kb_floor_fly: {
    cycleMs: 2400,
    targetY: 0.34,
    dist: 3.1,
    kbHand: 'right',
    kbGrip: 'center',
    defaultYaw: -1.15,
    defaultPitch: 0.58,
    frames: [
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.12, 0.20], elL: [-0.26, 0.08, 0.44], wrL: [-0.14, 0.05, 0.60],
        shR: [-0.38, 0.12, -0.20], elR: [-0.38, 0.14, -0.50], wrR: [-0.38, 0.22, -0.74],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'right', offset: [0, 0.02, -0.02], style: 'center' },
        phase: '오른팔 넓게 벌려 가슴 늘리기', breath: '들이마시기'
      }),
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.12, 0.20], elL: [-0.26, 0.08, 0.44], wrL: [-0.14, 0.05, 0.60],
        shR: [-0.38, 0.13, -0.20], elR: [-0.38, 0.42, -0.18], wrR: [-0.38, 0.68, -0.04],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'right', offset: [0, 0.02, 0], style: 'center' },
        phase: '큰 호 그리며 가슴 중앙으로 모으기!', breath: '내쉬기'
      })
    ]
  },

  // 17. Hybrid Offset Push-up (Right hand elevated on YBell resting on floor!)
  kb_offset_pushup: {
    cycleMs: 2100,
    targetY: 0.34,
    dist: 3.15,
    kbHand: 'right',
    kbGrip: 'floor',
    defaultYaw: -0.95,
    frames: [
      makePose({
        head: [0.80, 0.65, 0], neck: [0.66, 0.60, 0], chest: [0.54, 0.56, 0], pelvis: [0.10, 0.42, 0],
        face: [0.35, -0.93, 0],
        shL: [0.54, 0.54, 0.22], elL: [0.54, 0.28, 0.26], wrL: [0.55, 0.04, 0.28],
        shR: [0.54, 0.59, -0.22], elR: [0.54, 0.38, -0.26], wrR: [0.55, 0.18, -0.28],
        hipL: [0.10, 0.42, 0.13], knL: [-0.32, 0.25, 0.13], anL: [-0.74, 0.08, 0.13], ftL: [-0.70, 0.03, 0.13],
        hipR: [0.10, 0.42, -0.13], knR: [-0.32, 0.25, -0.13], anR: [-0.74, 0.08, -0.13], ftR: [-0.70, 0.03, -0.13],
        kb: { pos: [0.55, 0.18, -0.28], offset: [0, -0.09, 0], style: 'floor' },
        phase: '오른손 기구 위 · 양손 밀어올리기', breath: '내쉬기'
      }),
      makePose({
        head: [0.84, 0.28, 0], neck: [0.70, 0.24, 0], chest: [0.58, 0.21, 0], pelvis: [0.12, 0.16, 0],
        face: [0.2, -0.97, 0],
        shL: [0.58, 0.21, 0.22], elL: [0.38, 0.28, 0.40], wrL: [0.55, 0.04, 0.28],
        shR: [0.58, 0.24, -0.22], elR: [0.38, 0.36, -0.42], wrR: [0.55, 0.18, -0.28],
        hipL: [0.12, 0.16, 0.13], knL: [-0.32, 0.12, 0.13], anL: [-0.74, 0.08, 0.13], ftL: [-0.70, 0.03, 0.13],
        hipR: [0.12, 0.16, -0.13], knR: [-0.32, 0.12, -0.13], anR: [-0.74, 0.08, -0.13], ftR: [-0.70, 0.03, -0.13],
        kb: { pos: [0.55, 0.18, -0.28], offset: [0, -0.09, 0], style: 'floor' },
        phase: '오른쪽 가슴 더 깊게 늘려 하강!', breath: '들이마시기'
      })
    ]
  }
};

// Two-Hand & Alternating 3D Kettlebell Animations
const BILATERAL_ANIMS = {
  // Kettlebell Halo (360° circle around the head in real 3D!)
  kb_halo: {
    cycleMs: 2600,
    targetY: 0.95,
    dist: 3.55,
    kbHand: 'both',
    defaultYaw: -1.15,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.18, 1.18, 0.24], wrL: [0.24, 1.36, 0.08],
        shR: [0, 1.37, -0.20], elR: [0.18, 1.18, -0.24], wrR: [0.24, 1.36, -0.08],
        kb: { hand: 'both', offset: [0.04, 0.02, 0] },
        phase: '가슴 앞 준비', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.10, 1.48, 0.34], wrL: [0.06, 1.62, 0.26],
        shR: [0, 1.37, -0.20], elR: [0.16, 1.48, 0.04], wrR: [0.06, 1.56, 0.14],
        kb: { hand: 'both', offset: [0, 0.04, 0.04] },
        phase: '왼쪽 귀 옆으로 크게 돌리기', breath: '어깨 열기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [-0.04, 1.64, 0.24], wrL: [-0.18, 1.50, 0.08],
        shR: [0, 1.37, -0.20], elR: [-0.04, 1.64, -0.24], wrR: [-0.18, 1.50, -0.08],
        kb: { hand: 'both', offset: [-0.06, -0.02, 0] },
        phase: '머리 뒤쪽 목선 통과', breath: '천천히 내쉬기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.16, 1.48, -0.04], wrL: [0.06, 1.56, -0.14],
        shR: [0, 1.37, -0.20], elR: [0.10, 1.48, -0.34], wrR: [0.06, 1.62, -0.26],
        kb: { hand: 'both', offset: [0, 0.04, -0.04] },
        phase: '오른쪽 귀 옆으로 복귀', breath: '들이마시기'
      })
    ]
  },

  // Kettlebell Slingshot / Around the World (transfers smoothly around waist!)
  kb_slingshot: {
    cycleMs: 2200,
    targetY: 0.86,
    dist: 3.45,
    kbHand: 'alt',
    defaultYaw: -1.15,
    frames: [
      makePose({
        elL: [0.12, 1.10, 0.24], wrL: [0.22, 0.86, 0.06],
        elR: [0.12, 1.10, -0.24], wrR: [0.22, 0.86, -0.06],
        kb: { hand: 'both', offset: [0.05, -0.13, 0] },
        phase: '몸 앞에서 오른손 → 왼손 패스', breath: '복부 고정'
      }),
      makePose({
        elL: [0.02, 1.08, 0.28], wrL: [0.0, 0.84, 0.34],
        elR: [-0.04, 1.10, -0.24], wrR: [-0.06, 0.88, -0.22],
        kb: { hand: 'left', offset: [0, -0.14, 0.06] },
        phase: '왼손으로 옆구리 통과', breath: '고르게 호흡'
      }),
      makePose({
        elL: [-0.10, 1.10, 0.22], wrL: [-0.22, 0.86, 0.06],
        elR: [-0.10, 1.10, -0.22], wrR: [-0.22, 0.86, -0.06],
        kb: { hand: 'both', offset: [-0.06, -0.13, 0] },
        phase: '등 뒤에서 왼손 → 오른손 패스', breath: '고르게 호흡'
      }),
      makePose({
        elL: [-0.04, 1.10, 0.24], wrL: [-0.06, 0.88, 0.22],
        elR: [0.02, 1.08, -0.28], wrR: [0.0, 0.84, -0.34],
        kb: { hand: 'right', offset: [0, -0.14, -0.06] },
        phase: '오른손으로 옆구리 통과', breath: '복부 고정'
      })
    ]
  },

  // Two-Hand KB Deadlift
  kb_deadlift: {
    cycleMs: 2200,
    targetY: 0.76,
    dist: 3.4,
    kbHand: 'both',
    frames: [
      makePose({
        pelvis: [-0.26, 0.68, 0], chest: [0.16, 0.90, 0], neck: [0.28, 0.96, 0], head: [0.40, 1.02, 0],
        face: [0.6, -0.8, 0],
        shL: [0.16, 0.92, 0.20], elL: [0.14, 0.62, 0.14], wrL: [0.10, 0.34, 0.06],
        shR: [0.16, 0.92, -0.20], elR: [0.14, 0.62, -0.14], wrR: [0.10, 0.34, -0.06],
        hipL: [-0.26, 0.68, 0.17], knL: [0.04, 0.45, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [-0.26, 0.68, -0.17], knR: [0.04, 0.45, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'both', offset: [0, -0.15, 0] },
        phase: '등 펴고 엉덩이 뒤로 힙 힌지', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.04, 1.08, 0.16], wrL: [0.08, 0.80, 0.06],
        shR: [0, 1.37, -0.20], elR: [0.04, 1.08, -0.16], wrR: [0.08, 0.80, -0.06],
        hipL: [0, 0.90, 0.17], knL: [0.02, 0.48, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [0, 0.90, -0.17], knR: [0.02, 0.48, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'both', offset: [0.03, -0.15, 0] },
        phase: '지면 밀며 엉덩이 강하게 조이기!', breath: '내쉬기'
      })
    ]
  },

  // Two-Hand KB Swing
  kb_swing_2h: {
    cycleMs: 1450,
    targetY: 0.78,
    dist: 3.45,
    kbHand: 'both',
    frames: [
      makePose({
        pelvis: [-0.26, 0.72, 0], chest: [0.16, 0.92, 0], neck: [0.28, 0.98, 0], head: [0.40, 1.03, 0],
        face: [0.65, -0.75, 0],
        shL: [0.16, 0.94, 0.20], elL: [-0.02, 0.74, 0.12], wrL: [-0.18, 0.56, 0.05],
        shR: [0.16, 0.94, -0.20], elR: [-0.02, 0.74, -0.12], wrR: [-0.18, 0.56, -0.05],
        hipL: [-0.26, 0.72, 0.17], knL: [0.02, 0.46, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [-0.26, 0.72, -0.17], knR: [0.02, 0.46, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'both', offset: [-0.10, -0.12, 0] },
        phase: '양손 백스윙 · 엉덩이 뒤로 접기', breath: '들이마시기'
      }),
      makePose({
        pelvis: [0.04, 0.92, 0], chest: [0.02, 1.34, 0], neck: [0.02, 1.46, 0], head: [0.02, 1.60, 0],
        shL: [0.02, 1.38, 0.20], elL: [0.32, 1.32, 0.12], wrL: [0.60, 1.28, 0.05],
        shR: [0.02, 1.38, -0.20], elR: [0.32, 1.32, -0.12], wrR: [0.60, 1.28, -0.05],
        hipL: [0.04, 0.92, 0.17], knL: [0.03, 0.48, 0.20], anL: [0.0, 0.06, 0.20],
        hipR: [0.04, 0.92, -0.17], knR: [0.03, 0.48, -0.20], anR: [0.0, 0.06, -0.20],
        kb: { hand: 'both', offset: [0.15, -0.02, 0] },
        phase: '골반 폭발적 스냅 · 가슴 높이!', breath: '강하게 "후!"'
      })
    ]
  },

  // Goblet Squat (Two-hand)
  kb_goblet_squat: {
    cycleMs: 2400,
    targetY: 0.78,
    dist: 3.35,
    kbHand: 'both',
    defaultYaw: -0.92,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.14, 1.12, 0.18], wrL: [0.22, 1.32, 0.08],
        shR: [0, 1.37, -0.20], elR: [0.14, 1.12, -0.18], wrR: [0.22, 1.32, -0.08],
        hipL: [0, 0.90, 0.17], knL: [0.02, 0.48, 0.20], anL: [0, 0.06, 0.20],
        hipR: [0, 0.90, -0.17], knR: [0.02, 0.48, -0.20], anR: [0, 0.06, -0.20],
        kb: { hand: 'both', offset: [0.03, -0.04, 0] },
        phase: '케틀벨 가슴 앞 밀착 · 기립', breath: '내쉬기'
      }),
      makePose({
        pelvis: [-0.26, 0.48, 0], chest: [-0.04, 0.86, 0], neck: [0.01, 0.98, 0], head: [0.06, 1.11, 0],
        shL: [-0.02, 0.90, 0.20], elL: [0.14, 0.64, 0.15], wrL: [0.22, 0.84, 0.08],
        shR: [-0.02, 0.90, -0.20], elR: [0.14, 0.64, -0.15], wrR: [0.22, 0.84, -0.08],
        hipL: [-0.26, 0.48, 0.17], knL: [0.16, 0.47, 0.24], anL: [0, 0.06, 0.20],
        hipR: [-0.26, 0.48, -0.17], knR: [0.16, 0.47, -0.24], anR: [0, 0.06, -0.20],
        kb: { hand: 'both', offset: [0.03, -0.04, 0] },
        phase: '팔꿈치 무릎 안쪽으로 깊게 앉기', breath: '들이마시기'
      })
    ]
  },

  // Kettlebell Russian Twist (Two-hand)
  kb_twist: {
    cycleMs: 1650,
    targetY: 0.42,
    dist: 2.95,
    kbHand: 'both',
    defaultYaw: -1.1,
    frames: [
      makePose({
        head: [-0.36, 0.72, 0.04], neck: [-0.28, 0.59, 0.03], chest: [-0.20, 0.48, 0.02], pelvis: [0.04, 0.14, 0],
        face: [0.65, 0.1, 0.75],
        shL: [-0.28, 0.49, 0.18], elL: [-0.08, 0.34, 0.34], wrL: [0.12, 0.26, 0.38],
        shR: [-0.12, 0.49, -0.16], elR: [0.06, 0.34, 0.08], wrR: [0.14, 0.26, 0.30],
        hipL: [0.04, 0.14, 0.12], knL: [0.36, 0.44, 0.13], anL: [0.68, 0.26, 0.12], ftL: [0.74, 0.36, 0.12],
        hipR: [0.04, 0.14, -0.12], knR: [0.36, 0.44, -0.13], anR: [0.68, 0.26, -0.12], ftR: [0.74, 0.36, -0.12],
        kb: { hand: 'both', offset: [0.04, -0.06, 0.04] },
        phase: '왼쪽으로 케틀벨 회전', breath: '후!'
      }),
      makePose({
        head: [-0.36, 0.72, -0.04], neck: [-0.28, 0.59, -0.03], chest: [-0.20, 0.48, -0.02], pelvis: [0.04, 0.14, 0],
        face: [0.65, 0.1, -0.75],
        shL: [-0.12, 0.49, 0.16], elL: [0.06, 0.34, -0.08], wrL: [0.14, 0.26, -0.30],
        shR: [-0.28, 0.49, -0.18], elR: [-0.08, 0.34, -0.34], wrR: [0.12, 0.26, -0.38],
        hipL: [0.04, 0.14, 0.12], knL: [0.36, 0.44, 0.13], anL: [0.68, 0.26, 0.12], ftL: [0.74, 0.36, 0.12],
        hipR: [0.04, 0.14, -0.12], knR: [0.36, 0.44, -0.13], anR: [0.68, 0.26, -0.12], ftR: [0.74, 0.36, -0.12],
        kb: { hand: 'both', offset: [0.04, -0.06, -0.04] },
        phase: '오른쪽으로 케틀벨 회전', breath: '후!'
      })
    ]
  },

  // Plank Kettlebell Pull-Through (Alternating Right <-> Left across floor!)
  kb_plank_pull: {
    cycleMs: 2800,
    targetY: 0.34,
    dist: 3.15,
    kbHand: 'alt',
    defaultYaw: -0.95,
    defaultPitch: 0.55,
    frames: [
      makePose({
        head: [0.80, 0.62, 0], neck: [0.66, 0.57, 0], chest: [0.54, 0.53, 0], pelvis: [0.10, 0.40, 0],
        face: [0.3, -0.95, 0],
        shL: [0.54, 0.53, 0.21], elL: [0.54, 0.28, 0.21], wrL: [0.55, 0.04, 0.20],
        shR: [0.54, 0.53, -0.21], elR: [0.44, 0.30, 0.06], wrR: [0.38, 0.12, 0.32],
        hipL: [0.10, 0.40, 0.16], knL: [-0.32, 0.24, 0.20], anL: [-0.74, 0.08, 0.25], ftL: [-0.70, 0.03, 0.25],
        hipR: [0.10, 0.40, -0.16], knR: [-0.32, 0.24, -0.20], anR: [-0.74, 0.08, -0.25], ftR: [-0.70, 0.03, -0.25],
        kb: { hand: 'right', offset: [0, -0.04, 0.06] },
        phase: '오른손으로 왼쪽의 벨 잡기', breath: '들이마시기'
      }),
      makePose({
        head: [0.80, 0.62, 0], neck: [0.66, 0.57, 0], chest: [0.54, 0.53, 0], pelvis: [0.10, 0.40, 0],
        face: [0.3, -0.95, 0],
        shL: [0.54, 0.53, 0.21], elL: [0.54, 0.28, 0.21], wrL: [0.55, 0.04, 0.20],
        shR: [0.54, 0.53, -0.21], elR: [0.46, 0.30, -0.34], wrR: [0.38, 0.12, -0.44],
        hipL: [0.10, 0.40, 0.16], knL: [-0.32, 0.24, 0.20], anL: [-0.74, 0.08, 0.25], ftL: [-0.70, 0.03, 0.25],
        hipR: [0.10, 0.40, -0.16], knR: [-0.32, 0.24, -0.20], anR: [-0.74, 0.08, -0.25], ftR: [-0.70, 0.03, -0.25],
        kb: { hand: 'right', offset: [0, -0.04, -0.06] },
        phase: '오른쪽 바깥으로 끌어당기기!', breath: '내쉬기'
      }),
      makePose({
        head: [0.80, 0.62, 0], neck: [0.66, 0.57, 0], chest: [0.54, 0.53, 0], pelvis: [0.10, 0.40, 0],
        face: [0.3, -0.95, 0],
        shL: [0.54, 0.53, 0.21], elL: [0.44, 0.30, -0.06], wrL: [0.38, 0.12, -0.32],
        shR: [0.54, 0.53, -0.21], elR: [0.54, 0.28, -0.21], wrR: [0.55, 0.04, -0.20],
        hipL: [0.10, 0.40, 0.16], knL: [-0.32, 0.24, 0.20], anL: [-0.74, 0.08, 0.25], ftL: [-0.70, 0.03, 0.25],
        hipR: [0.10, 0.40, -0.16], knR: [-0.32, 0.24, -0.20], anR: [-0.74, 0.08, -0.25], ftR: [-0.70, 0.03, -0.25],
        kb: { hand: 'left', offset: [0, -0.04, -0.06] },
        phase: '왼손으로 오른쪽의 벨 잡기', breath: '들이마시기'
      }),
      makePose({
        head: [0.80, 0.62, 0], neck: [0.66, 0.57, 0], chest: [0.54, 0.53, 0], pelvis: [0.10, 0.40, 0],
        face: [0.3, -0.95, 0],
        shL: [0.54, 0.53, 0.21], elL: [0.46, 0.30, 0.34], wrL: [0.38, 0.12, 0.44],
        shR: [0.54, 0.53, -0.21], elR: [0.54, 0.28, -0.21], wrR: [0.55, 0.04, -0.20],
        hipL: [0.10, 0.40, 0.16], knL: [-0.32, 0.24, 0.20], anL: [-0.74, 0.08, 0.25], ftL: [-0.70, 0.03, 0.25],
        hipR: [0.10, 0.40, -0.16], knR: [-0.32, 0.24, -0.20], anR: [-0.74, 0.08, -0.25], ftR: [-0.70, 0.03, -0.25],
        kb: { hand: 'left', offset: [0, -0.04, 0.06] },
        phase: '왼쪽 바깥으로 끌어당기기!', breath: '내쉬기'
      })
    ]
  },

  // Double-Grip Squeeze Chest Press (Supine — Both hands pressing inward!)
  kb_chest_squeeze: {
    cycleMs: 2100,
    targetY: 0.34,
    dist: 3.0,
    kbHand: 'both',
    kbGrip: 'double',
    defaultYaw: -0.92,
    defaultPitch: 0.45,
    frames: [
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.12, 0.20], elL: [-0.34, 0.12, 0.34], wrL: [-0.34, 0.30, 0.12],
        shR: [-0.38, 0.12, -0.20], elR: [-0.34, 0.12, -0.34], wrR: [-0.34, 0.30, -0.12],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'both', offset: [0, 0.01, 0], style: 'double' },
        phase: '양손 안쪽으로 조이며 가슴 위 하강', breath: '들이마시기'
      }),
      makePose({
        head: [-0.66, 0.13, 0], neck: [-0.52, 0.10, 0], chest: [-0.38, 0.11, 0], pelvis: [0.06, 0.11, 0],
        face: [0, 1, 0],
        shL: [-0.38, 0.13, 0.20], elL: [-0.36, 0.42, 0.18], wrL: [-0.36, 0.68, 0.10],
        shR: [-0.38, 0.13, -0.20], elR: [-0.36, 0.42, -0.18], wrR: [-0.36, 0.68, -0.10],
        hipL: [0.06, 0.11, 0.13], knL: [0.36, 0.44, 0.15], anL: [0.54, 0.06, 0.15], ftL: [0.68, 0.03, 0.15],
        hipR: [0.06, 0.11, -0.13], knR: [0.36, 0.44, -0.15], anR: [0.54, 0.06, -0.15], ftR: [0.68, 0.03, -0.15],
        kb: { hand: 'both', offset: [0, 0.01, 0], style: 'double' },
        phase: '가슴 중앙 짜면서 천장으로 밀기!', breath: '강하게 내쉬기'
      })
    ]
  },

  // Double-Grip Hammer Curl (Two-hand)
  kb_hammer_curl_2h: {
    cycleMs: 2100,
    targetY: 0.90,
    dist: 3.45,
    kbHand: 'both',
    kbGrip: 'double',
    defaultYaw: -1.12,
    frames: [
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.04, 1.08, 0.20], wrL: [0.14, 0.84, 0.11],
        shR: [0, 1.37, -0.20], elR: [0.04, 1.08, -0.20], wrR: [0.14, 0.84, -0.11],
        kb: { hand: 'both', offset: [0.02, -0.02, 0], style: 'double' },
        phase: '양팔꿈치 옆구리 고정 · 천천히 내리기', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.37, 0.20], elL: [0.08, 1.08, 0.20], wrL: [0.22, 1.34, 0.11],
        shR: [0, 1.37, -0.20], elR: [0.08, 1.08, -0.20], wrR: [0.22, 1.34, -0.11],
        kb: { hand: 'both', offset: [0.02, 0.0, 0], style: 'double' },
        phase: '더블 그립으로 이두·전완 수축!', breath: '내쉬기'
      })
    ]
  },

  // Double-Grip Overhead Tricep Extension (Two-hand)
  kb_tricep_ext_2h: {
    cycleMs: 2200,
    targetY: 0.96,
    dist: 3.65,
    kbHand: 'both',
    kbGrip: 'double',
    defaultYaw: -0.78,
    frames: [
      makePose({
        shL: [0, 1.40, 0.20], elL: [0.04, 1.68, 0.14], wrL: [-0.16, 1.44, 0.10],
        shR: [0, 1.40, -0.20], elR: [0.04, 1.68, -0.14], wrR: [-0.16, 1.44, -0.10],
        kb: { hand: 'both', offset: [-0.04, -0.02, 0], style: 'double' },
        phase: '팔꿈치 모으고 머리 뒤로 깊게 내리기', breath: '들이마시기'
      }),
      makePose({
        shL: [0, 1.40, 0.20], elL: [0.02, 1.70, 0.14], wrL: [0.02, 1.98, 0.10],
        shR: [0, 1.40, -0.20], elR: [0.02, 1.70, -0.14], wrR: [0.02, 1.98, -0.10],
        kb: { hand: 'both', offset: [0, 0.02, 0], style: 'double' },
        phase: '삼두 힘으로 천장까지 쭉 펴기!', breath: '강하게 내쉬기'
      })
    ]
  }
};

// Export complete merged map including exact Right (_r) AND Mirrored Left (_l) pairs!
export const KB_ANIMATIONS = { ...BILATERAL_ANIMS };
for (const [base, animR] of Object.entries(RIGHT_ANIMS)) {
  KB_ANIMATIONS[`${base}_r`] = animR;
  KB_ANIMATIONS[`${base}_l`] = mirrorAnim(animR);
}
