/* 星屑回响 — 像素绘图公共库
 * 逻辑画布 200×200，输出时 ×5 得到 1000×1000 PNG
 */

/** 扫描线填充多边形 */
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

/** 确定性伪随机 */
export function rnd(seed) {
  let v = seed >>> 0;
  return () => {
    v = (v * 1664525 + 1013904223) >>> 0;
    return v / 4294967296;
  };
}

/** 垂直渐变（分段 + 抖动） */
export function vgrad(s, y0, y1, colors, { dither = true } = {}) {
  const n = colors.length;
  for (let y = y0; y <= y1; y++) {
    const t = ((y - y0) / Math.max(1, y1 - y0)) * (n - 1);
    const i = Math.min(n - 2, Math.floor(t));
    const f = t - i;
    for (let x = 0; x < s.width; x++) {
      let c = f > 0.5 ? colors[i + 1] : colors[i];
      if (dither && f > 0.18 && f < 0.82 && ((x * 7 + y * 13) % 11) < 3) {
        c = f > 0.5 ? colors[i] : colors[i + 1];
      }
      s.px(x, y, c);
    }
  }
  return s;
}

/** 星空 */
export function stars(s, seed, count, yMax, colors = ['#FFFFFF', '#CFE6FF', '#FFE9B8']) {
  const r = rnd(seed);
  for (let i = 0; i < count; i++) {
    const x = Math.floor(r() * s.width);
    const y = Math.floor(r() * yMax);
    const c = colors[Math.floor(r() * colors.length)];
    s.px(x, y, c);
    if (r() > 0.86) {
      s.px(x - 1, y, c);
      s.px(x + 1, y, c);
      s.px(x, y - 1, c);
      s.px(x, y + 1, c);
    }
  }
  return s;
}

/** 窗框 */
export function windowFrame(s, x0, y0, x1, y1, frame, glass) {
  s.rect(x0, y0, x1, y1, frame, { fill: true });
  s.rect(x0 + 3, y0 + 3, x1 - 3, y1 - 3, glass, { fill: true });
  s.line((x0 + x1) / 2, y0 + 3, (x0 + x1) / 2, y1 - 3, frame, { size: 2 });
  s.line(x0 + 3, (y0 + y1) / 2, x1 - 3, (y0 + y1) / 2, frame, { size: 2 });
  return s;
}

/** 立绘通用配色与绘制 */
export const INK = '#2B2340';
export const SKIN = '#F7D6B9';
export const SKIN_S = '#E3AC8E';
export const SKIN_L = '#FFE9D4';
export const WHITE = '#FFFAF4';

/**
 * 绘制男性半身立绘（透明背景）
 * cfg: { hair,hairS,hairL, eye,eyeL, coat,coatS, shirt, accent, style, brows, expression }
 */
export function drawBoy(s, cfg) {
  const {
    hair = '#344E78', hairS = '#22355A', hairL = '#6D8BB8',
    eye = '#69C4E8', eyeL = '#C9F4FF',
    coat = '#3B547F', coatS = '#263A5E', shirt = '#F5F1E8',
    accent = '#F2C15C', style = 'star', expression = 'smile',
  } = cfg;

  // 后发（轮廓底）
  s.ellipse(50, 26, 150, 142, hairS, { fill: true });

  // 身体：制服外套
  poly(s, [[14, 200], [22, 165], [50, 148], [76, 140], [124, 140], [150, 148], [178, 165], [186, 200]], coat);
  poly(s, [[14, 200], [22, 165], [50, 148], [66, 154], [52, 200]], coatS);
  poly(s, [[186, 200], [178, 165], [150, 148], [134, 154], [148, 200]], coatS);

  // 衬衫领
  poly(s, [[76, 140], [100, 158], [124, 140], [120, 200], [80, 200]], shirt);
  poly(s, [[76, 140], [100, 162], [86, 176], [62, 150]], coatS);
  poly(s, [[124, 140], [100, 162], [114, 176], [138, 150]], coatS);
  // 领带 / 领结
  if (style === 'moon') {
    poly(s, [[92, 158], [108, 158], [112, 166], [100, 174], [88, 166]], accent);
    s.px(100, 174, accent);
  } else {
    poly(s, [[96, 160], [104, 160], [108, 168], [104, 188], [100, 194], [96, 188], [92, 168]], accent);
    s.line(96, 168, 104, 168, coatS);
  }
  // 纽扣
  s.circle(100, 182, 2, hairS, { fill: true });

  // 脖子
  s.rect(88, 118, 112, 158, SKIN, { fill: true });
  s.rect(88, 118, 112, 130, SKIN_S, { fill: true });

  // 耳朵
  s.ellipse(52, 78, 64, 102, SKIN, { fill: true });
  s.ellipse(136, 78, 148, 102, SKIN, { fill: true });
  s.px(57, 90, SKIN_S);
  s.px(143, 90, SKIN_S);

  // 脸
  s.ellipse(56, 34, 144, 132, SKIN, { fill: true });
  // 面部阴影与高光
  s.ellipse(56, 34, 72, 132, SKIN_S, { fill: true });
  s.ellipse(128, 34, 144, 132, SKIN_S, { fill: true });
  s.ellipse(70, 44, 132, 124, SKIN_L, { fill: true });
  s.ellipse(56, 96, 144, 132, SKIN, { fill: true });

  // 眉毛
  s.line(67, 74, 88, 72, hairS, { size: 2 });
  s.line(112, 72, 133, 74, hairS, { size: 2 });

  // 眼睛
  for (const ex of [78, 122]) {
    s.ellipse(ex - 11, 82, ex + 11, 100, WHITE, { fill: true });
    s.circle(ex, 91, 7, eye, { fill: true });
    s.circle(ex, 92, 4, INK, { fill: true });
    s.circle(ex - 2, 88, 2, eyeL, { fill: true });
    s.px(ex + 4, 95, eyeL);
    s.line(ex - 11, 83, ex + 11, 82, INK, { size: 2 });
    s.px(ex - 12, 84, INK);
    s.px(ex + 12, 83, INK);
    s.line(ex - 10, 100, ex + 9, 99, hairS);
  }
  // 半闭眼（沈砚）
  if (style === 'moon') {
    s.rect(67, 82, 89, 86, SKIN, { fill: true });
    s.line(67, 84, 89, 84, INK, { size: 2 });
    s.px(78, 92, eye);
  }

  // 鼻、嘴
  s.px(100, 106, SKIN_S);
  s.px(99, 107, SKIN_S);
  if (expression === 'smile') {
    s.line(94, 116, 98, 118, INK);
    s.line(98, 118, 102, 118, INK);
    s.line(102, 118, 106, 116, INK);
  } else if (expression === 'soft') {
    s.line(96, 117, 104, 117, INK);
  } else {
    s.line(96, 118, 104, 116, INK);
  }

  // 腮红
  if (expression !== 'cool') {
    for (const bx of [66, 134]) {
      s.px(bx, 108, '#EDA79E');
      s.px(bx + 2, 109, '#F4BAB0');
      s.px(bx - 2, 109, '#F4BAB0');
    }
  }

  // 刘海（按角色风格）
  if (style === 'star') {
    poly(s, [[52, 76], [50, 42], [62, 26], [84, 18], [110, 20], [132, 30], [148, 48], [146, 88], [136, 64], [126, 80], [118, 52], [106, 72], [96, 46], [84, 68], [72, 50], [62, 82]], hair);
    poly(s, [[50, 42], [62, 26], [84, 18], [110, 20], [96, 30], [76, 34], [62, 50]], hairL);
    poly(s, [[118, 52], [126, 80], [136, 64], [146, 88], [140, 40], [128, 32]], hairS);
    // 呆毛
    s.line(104, 20, 110, 8, hair, { size: 2 });
    s.line(110, 8, 118, 12, hair, { size: 2 });
    // 星形发夹
    s.px(130, 44, accent);
    s.px(129, 43, accent); s.px(131, 43, accent);
    s.px(129, 45, accent); s.px(131, 45, accent);
  } else if (style === 'sun') {
    poly(s, [[52, 82], [50, 44], [64, 26], [88, 20], [112, 22], [134, 32], [148, 52], [146, 84], [134, 66], [122, 76], [112, 58], [98, 74], [86, 54], [72, 74], [60, 60]], hair);
    poly(s, [[50, 44], [64, 26], [88, 20], [102, 24], [82, 32], [64, 48], [56, 68]], hairL);
    poly(s, [[134, 32], [148, 52], [146, 84], [136, 66], [128, 46]], hairS);
    // 一缕翘发
    s.line(62, 30, 54, 24, hair, { size: 2 });
    s.line(54, 24, 48, 28, hair, { size: 2 });
    // 叶子发饰
    s.px(60, 46, '#7FBF72');
    s.px(59, 45, '#A8DA96');
    s.px(61, 45, '#A8DA96');
    s.px(60, 44, '#5D9E58');
  } else {
    // moon：长发遮一眼
    poly(s, [[52, 82], [50, 40], [64, 24], [90, 18], [116, 22], [138, 34], [150, 56], [148, 110], [138, 92], [132, 64], [120, 80], [112, 52], [98, 70], [86, 56], [74, 78], [64, 96]], hair);
    poly(s, [[50, 40], [64, 24], [90, 18], [78, 30], [62, 46], [56, 72]], hairL);
    poly(s, [[116, 22], [138, 34], [150, 56], [148, 110], [140, 84], [132, 44]], hairS);
    // 侧长发
    poly(s, [[50, 60], [44, 110], [52, 140], [62, 118], [60, 70]], hairS);
    poly(s, [[150, 56], [156, 110], [148, 140], [138, 118], [140, 70]], hairS);
    // 耳机
    s.ellipse(44, 84, 58, 104, accent, { fill: true });
    s.ellipse(142, 84, 156, 104, accent, { fill: true });
    s.line(50, 40, 50, 84, accent, { size: 2 });
    s.line(150, 40, 150, 84, accent, { size: 2 });
    s.line(50, 38, 150, 38, accent, { size: 2 });
  }

  return s;
}

/** 女主立绘（玩家视角） */
export function drawGirl(s) {
  const LINE = '#3A2A3E';
  // 后发
  s.ellipse(48, 24, 152, 156, '#5A3D3A', { fill: true });
  // 身体
  poly(s, [[12, 200], [24, 162], [52, 146], [76, 138], [124, 138], [148, 146], [176, 162], [188, 200]], '#F2F0F6');
  poly(s, [[12, 200], [24, 162], [52, 146], [64, 154], [50, 200]], '#D6D3E6');
  poly(s, [[188, 200], [176, 162], [148, 146], [136, 154], [150, 200]], '#D6D3E6');
  poly(s, [[76, 138], [100, 158], [124, 138], [120, 200], [80, 200]], '#FFFFFF');
  // 红色蝴蝶结
  poly(s, [[88, 156], [100, 162], [88, 170], [78, 162]], '#E8566A');
  poly(s, [[112, 156], [100, 162], [112, 170], [122, 162]], '#E8566A');
  s.circle(100, 162, 3, '#C93E57', { fill: true });
  // 脖子
  s.rect(88, 118, 112, 158, SKIN, { fill: true });
  s.rect(88, 118, 112, 128, SKIN_S, { fill: true });
  // 耳朵
  s.ellipse(52, 80, 64, 102, SKIN, { fill: true });
  s.ellipse(136, 80, 148, 102, SKIN, { fill: true });
  // 脸
  s.ellipse(56, 34, 144, 132, SKIN, { fill: true });
  s.ellipse(58, 40, 142, 126, SKIN_L, { fill: true });
  s.ellipse(128, 34, 144, 132, SKIN_S, { fill: true });
  // 眉
  s.line(68, 76, 88, 74, '#7A4E48', { size: 2 });
  s.line(112, 74, 132, 76, '#7A4E48', { size: 2 });
  // 大眼睛
  for (const ex of [78, 122]) {
    s.ellipse(ex - 12, 82, ex + 12, 102, WHITE, { fill: true });
    s.circle(ex, 92, 8, '#B4714F', { fill: true });
    s.circle(ex, 93, 5, '#5A3A38', { fill: true });
    s.circle(ex - 3, 88, 3, '#FFF3DC', { fill: true });
    s.px(ex + 5, 97, '#FFE6C8');
    s.line(ex - 12, 83, ex + 12, 81, LINE, { size: 2 });
    s.px(ex - 13, 85, LINE);
    s.px(ex + 13, 83, LINE);
    s.line(ex - 11, 101, ex + 10, 100, '#7A4E48');
  }
  s.px(100, 108, SKIN_S);
  s.line(95, 117, 100, 119, LINE);
  s.line(100, 119, 105, 117, LINE);
  for (const bx of [66, 134]) {
    s.px(bx, 110, '#F0A2A0');
    s.px(bx + 2, 111, '#F6C0BC');
    s.px(bx - 2, 111, '#F6C0BC');
  }
  // 刘海
  poly(s, [[52, 84], [50, 42], [64, 24], [88, 18], [114, 22], [136, 34], [148, 54], [146, 88], [132, 66], [120, 80], [110, 54], [96, 74], [84, 52], [70, 76], [60, 60]], '#6B4642');
  poly(s, [[50, 42], [64, 24], [88, 18], [100, 24], [78, 34], [62, 52], [56, 72]], '#92625A');
  // 双马尾
  poly(s, [[48, 56], [34, 80], [32, 132], [46, 150], [56, 118], [58, 72]], '#5A3D3A');
  poly(s, [[152, 56], [166, 80], [168, 132], [154, 150], [144, 118], [142, 72]], '#5A3D3A');
  // 发带
  s.rect(34, 66, 50, 72, '#E8566A', { fill: true });
  s.rect(150, 66, 166, 72, '#E8566A', { fill: true });
  return s;
}
