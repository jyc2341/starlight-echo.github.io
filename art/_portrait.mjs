/* 精细像素立绘 v2 — 200×200 逻辑画布，×5 输出 1000×1000
 * 重点：柔和脸型、精致五官、层次化发型、合身制服
 */

export function poly(s, pts, color) {
  const ys = pts.map((p) => p[1]);
  const y0 = Math.max(0, Math.floor(Math.min(...ys)));
  const y1 = Math.min(s.height - 1, Math.ceil(Math.max(...ys)));
  for (let y = y0; y <= y1; y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= y && by > y) || (by <= y && ay > y)) {
        xs.push(ax + ((y - ay) * (bx - ax)) / (by - ay));
      }
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      s.line(Math.round(xs[i]), y, Math.round(xs[i + 1]), y, color);
    }
  }
  return s;
}

export const INK = '#2A2238';
export const SKIN = '#F8DABC';
export const SKIN_L = '#FFEED9';
export const SKIN_S = '#DFAC8B';
export const WHITE = '#FFFBF6';
export const PUPIL = '#1C2236';

/* 通用男性立绘 */
export function boy(s, cfg) {
  const {
    hair = '#2E4A72', hairS = '#1B2D4F', hairL = '#7896C8',
    eye = '#5FC8F2', eyeL = '#B8E8FF',
    coat = '#3A527E', coatS = '#253A5F', shirt = '#F5F2EC', accent = '#F2C55E',
    style = 'star', expression = 'smile',
  } = cfg;

  // ===== 后发 =====
  s.ellipse(52, 14, 148, 128, hairS, { fill: true });
  s.ellipse(44, 44, 62, 112, hairS, { fill: true });
  s.ellipse(138, 44, 156, 112, hairS, { fill: true });

  // ===== 身体（肩） =====
  poly(s, [[12, 200], [18, 164], [38, 146], [62, 138], [138, 138], [162, 146], [182, 164], [188, 200]], coat);
  poly(s, [[12, 200], [18, 164], [38, 146], [50, 150], [34, 200]], coatS);
  poly(s, [[188, 200], [182, 164], [162, 146], [150, 150], [166, 200]], coatS);
  // 衬衫 V 领
  poly(s, [[78, 138], [100, 156], [122, 138], [116, 200], [84, 200]], shirt);
  // 领子
  poly(s, [[78, 138], [100, 164], [70, 174], [58, 148]], coatS);
  poly(s, [[122, 138], [100, 164], [130, 174], [142, 148]], coatS);
  // 领带 / 领结
  if (style === 'moon') {
    poly(s, [[88, 156], [100, 162], [112, 156], [116, 164], [100, 172], [84, 164]], accent);
    s.px(100, 172, accent);
  } else {
    poly(s, [[94, 158], [106, 158], [110, 168], [104, 190], [100, 194], [96, 190], [90, 168]], accent);
    s.line(94, 168, 106, 168, coatS);
  }
  s.circle(100, 186, 2, hairS, { fill: true });

  // ===== 脖子 =====
  s.rect(88, 108, 112, 144, SKIN, { fill: true });
  s.rect(88, 108, 112, 120, SKIN_S, { fill: true });

  // ===== 脸 =====
  s.ellipse(62, 34, 138, 116, SKIN, { fill: true });
  poly(s, [[64, 88], [68, 102], [78, 114], [90, 120], [110, 120], [122, 114], [132, 102], [136, 88]], SKIN);
  s.ellipse(62, 34, 70, 116, SKIN_S, { fill: true });
  s.ellipse(130, 34, 138, 116, SKIN_S, { fill: true });
  s.ellipse(72, 44, 128, 98, SKIN_L, { fill: true });

  // 耳朵
  s.ellipse(54, 70, 64, 92, SKIN, { fill: true });
  s.ellipse(136, 70, 146, 92, SKIN, { fill: true });
  s.px(58, 80, SKIN_S); s.px(142, 80, SKIN_S);

  // 眉毛
  s.line(70, 66, 92, 64, hairS, { size: 2 });
  s.line(108, 64, 130, 66, hairS, { size: 2 });

  // 眼睛
  for (const ex of [82, 118]) {
    s.ellipse(ex - 12, 70, ex + 12, 90, WHITE, { fill: true });
    s.circle(ex, 80, 8, eye, { fill: true });
    s.circle(ex, 82, 5, eyeL, { fill: true });
    s.circle(ex, 82, 3, PUPIL, { fill: true });
    s.px(ex - 4, 76, WHITE);
    s.px(ex + 4, 85, WHITE);
    s.line(ex - 12, 72, ex + 12, 70, INK, { size: 2 });
    s.px(ex + 13, 72, INK);
    s.px(ex - 13, 74, INK);
    s.line(ex - 9, 90, ex + 9, 89, hairS);
  }
  if (style === 'moon') {
    s.rect(70, 70, 94, 78, SKIN, { fill: true });
    s.line(70, 72, 94, 72, INK, { size: 2 });
    s.px(82, 82, eye);
  }

  // 鼻、嘴
  s.px(100, 98, SKIN_S); s.px(99, 99, SKIN_S);
  if (expression === 'smile') {
    s.line(94, 106, 99, 109, INK);
    s.line(99, 109, 101, 109, INK);
    s.line(101, 109, 106, 106, INK);
  } else if (expression === 'soft') {
    s.line(96, 108, 104, 108, INK);
  } else {
    s.line(96, 110, 104, 108, INK);
  }
  // 腮红
  for (const bx of [68, 132]) {
    s.px(bx, 100, '#EBA79E');
    s.px(bx + 2, 101, '#F5C2B9');
    s.px(bx - 2, 101, '#F5C2B9');
  }

  // ===== 刘海 =====
  if (style === 'star') {
    // 偏分块面
    s.ellipse(50, 24, 100, 64, hair, { fill: true });
    s.ellipse(74, 18, 124, 58, hair, { fill: true });
    s.ellipse(102, 24, 150, 66, hair, { fill: true });
    s.ellipse(46, 40, 62, 94, hair, { fill: true });
    s.ellipse(138, 40, 154, 94, hair, { fill: true });
    // 高光
    s.ellipse(58, 28, 86, 44, hairL, { fill: true });
    s.ellipse(92, 24, 114, 38, hairL, { fill: true });
    // 发绺阴影
    s.line(92, 52, 94, 70, hairS, { size: 2 });
    s.line(116, 56, 118, 74, hairS, { size: 2 });
    // 呆毛
    s.line(104, 18, 110, 8, hair, { size: 2 });
    s.line(110, 8, 118, 14, hair, { size: 2 });
    // 星发夹
    s.px(132, 62, accent); s.px(131, 61, accent); s.px(133, 61, accent);
    s.px(131, 63, accent); s.px(133, 63, accent);
  } else if (style === 'sun') {
    s.ellipse(52, 24, 104, 64, hair, { fill: true });
    s.ellipse(96, 24, 148, 64, hair, { fill: true });
    s.ellipse(46, 40, 62, 94, hair, { fill: true });
    s.ellipse(138, 40, 154, 94, hair, { fill: true });
    s.ellipse(58, 28, 90, 46, hairL, { fill: true });
    s.ellipse(110, 28, 142, 46, hairL, { fill: true });
    s.line(100, 26, 100, 58, hairS, { size: 2 });
    // 翘发
    s.line(58, 26, 48, 18, hair, { size: 2 });
    s.line(48, 18, 42, 22, hair, { size: 2 });
    s.px(62, 52, '#7FBF72'); s.px(61, 51, '#A8DA96'); s.px(63, 51, '#A8DA96');
  } else {
    // moon 长发
    s.ellipse(50, 22, 100, 62, hair, { fill: true });
    s.ellipse(100, 22, 150, 62, hair, { fill: true });
    s.ellipse(42, 40, 68, 126, hair, { fill: true });
    s.ellipse(132, 40, 158, 126, hair, { fill: true });
    s.ellipse(58, 26, 88, 42, hairL, { fill: true });
    s.ellipse(112, 26, 142, 42, hairL, { fill: true });
    s.line(68, 50, 72, 76, hairS, { size: 2 });
    // 耳机
    s.ellipse(44, 70, 58, 96, accent, { fill: true });
    s.ellipse(142, 70, 156, 96, accent, { fill: true });
    s.line(50, 22, 50, 70, accent, { size: 2 });
    s.line(150, 22, 150, 70, accent, { size: 2 });
    s.line(50, 20, 150, 20, accent, { size: 2 });
  }

  s.outline(INK);
  return s;
}

/* 女主立绘 */
export function girl(s) {
  s.ellipse(48, 16, 152, 142, '#5A3D3A', { fill: true });
  // 身体
  poly(s, [[10, 200], [18, 164], [40, 146], [64, 138], [136, 138], [160, 146], [182, 164], [190, 200]], '#F2F0F6');
  poly(s, [[10, 200], [18, 164], [40, 146], [52, 150], [36, 200]], '#D6D3E6');
  poly(s, [[190, 200], [182, 164], [160, 146], [148, 150], [164, 200]], '#D6D3E6');
  poly(s, [[78, 138], [100, 156], [122, 138], [116, 200], [84, 200]], '#FFFFFF');
  // 蝴蝶结
  poly(s, [[80, 152], [100, 160], [80, 170], [70, 158]], '#E8566A');
  poly(s, [[120, 152], [100, 160], [120, 170], [130, 158]], '#E8566A');
  s.circle(100, 160, 4, '#C93E57', { fill: true });
  // 脖
  s.rect(88, 110, 112, 144, SKIN, { fill: true });
  s.rect(88, 110, 112, 122, SKIN_S, { fill: true });
  // 脸
  s.ellipse(62, 34, 138, 116, SKIN, { fill: true });
  poly(s, [[64, 88], [68, 102], [78, 114], [90, 120], [110, 120], [122, 114], [132, 102], [136, 88]], SKIN);
  s.ellipse(72, 42, 128, 100, SKIN_L, { fill: true });
  s.ellipse(62, 34, 70, 116, SKIN_S, { fill: true });
  s.ellipse(130, 34, 138, 116, SKIN_S, { fill: true });
  // 耳
  s.ellipse(54, 70, 64, 92, SKIN, { fill: true });
  s.ellipse(136, 70, 146, 92, SKIN, { fill: true });
  // 眉
  s.line(70, 68, 92, 66, '#7A4E48', { size: 2 });
  s.line(108, 66, 130, 68, '#7A4E48', { size: 2 });
  // 眼
  for (const ex of [82, 118]) {
    s.ellipse(ex - 13, 70, ex + 13, 92, WHITE, { fill: true });
    s.circle(ex, 80, 9, '#B4714F', { fill: true });
    s.circle(ex, 82, 6, '#5A3A38', { fill: true });
    s.circle(ex, 82, 4, PUPIL, { fill: true });
    s.px(ex - 4, 75, '#FFF3DC');
    s.px(ex - 2, 75, '#FFF3DC');
    s.px(ex + 5, 86, '#FFE6C8');
    s.line(ex - 13, 72, ex + 13, 70, INK, { size: 2 });
    s.px(ex + 14, 72, INK);
    s.line(ex - 10, 92, ex + 10, 91, '#7A4E48');
  }
  s.px(100, 98, SKIN_S);
  s.line(94, 108, 100, 110, INK);
  s.line(100, 110, 106, 108, INK);
  for (const bx of [68, 132]) {
    s.px(bx, 100, '#F0A2A0'); s.px(bx + 2, 101, '#F6C0BC'); s.px(bx - 2, 101, '#F6C0BC');
  }
  // 刘海
  s.ellipse(50, 24, 104, 64, '#6B4642', { fill: true });
  s.ellipse(96, 24, 150, 64, '#6B4642', { fill: true });
  s.ellipse(44, 38, 62, 92, '#6B4642', { fill: true });
  s.ellipse(138, 38, 156, 92, '#6B4642', { fill: true });
  s.ellipse(58, 28, 90, 46, '#92625A', { fill: true });
  s.ellipse(110, 28, 142, 46, '#92625A', { fill: true });
  // 双马尾
  poly(s, [[48, 56], [30, 84], [28, 150], [46, 168], [58, 130], [60, 72]], '#5A3D3A');
  poly(s, [[152, 56], [170, 84], [172, 150], [154, 168], [142, 130], [140, 72]], '#5A3D3A');
  s.rect(30, 70, 50, 78, '#E8566A', { fill: true });
  s.rect(150, 70, 170, 78, '#E8566A', { fill: true });
  s.outline('#3A2A3E');
  return s;
}
