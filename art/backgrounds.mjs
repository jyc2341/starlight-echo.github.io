/* 背景场景合集：200×200 逻辑画布，×5 输出 1000×1000
 * 用 SCENE 环境变量选择场景
 */
export const size = [200, 200];

function rnd(seed) {
  let v = seed >>> 0;
  return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function vgrad(s, y0, y1, colors) {
  const n = colors.length;
  for (let y = y0; y <= y1; y++) {
    const t = ((y - y0) / Math.max(1, y1 - y0)) * (n - 1);
    const i = Math.min(n - 2, Math.floor(t));
    const f = t - i;
    for (let x = 0; x < s.width; x++) {
      const c = f > 0.5 ? colors[i + 1] : colors[i];
      s.px(x, y, c);
    }
  }
}

function starfield(s, seed, count, yMax, colors = ['#FFFFFF', '#CFE6FF', '#FFE9B8']) {
  const r = rnd(seed);
  for (let i = 0; i < count; i++) {
    const x = Math.floor(r() * 200);
    const y = Math.floor(r() * yMax);
    const c = colors[Math.floor(r() * colors.length)];
    s.px(x, y, c);
    if (r() > 0.9) {
      s.px(x, y - 1, c); s.px(x, y + 1, c);
      s.px(x - 1, y, c); s.px(x + 1, y, c);
    }
  }
}

function poly(s, pts, c) {
  const ys = pts.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(s.height - 1, Math.ceil(Math.max(...ys))); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= y && by > y) || (by <= y && ay > y)) xs.push(ax + ((y - ay) * (bx - ax)) / (by - ay));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) s.line(Math.round(xs[i]), y, Math.round(xs[i + 1]), y, c);
  }
}

function moon(s, cx, cy, r, c) {
  s.circle(cx, cy, r, c, { fill: true });
  s.circle(cx + Math.round(r * 0.45), cy - Math.round(r * 0.2), Math.round(r * 0.9), '#0B1A33', { fill: true });
}

// 天台栏杆与剪影
function rooftop(s, y, color, light) {
  s.rect(0, y, 199, 199, color, { fill: true });
  for (let x = 0; x < 200; x += 24) s.rect(x, y - 22, x + 3, y + 20, color, { fill: true });
  s.rect(0, y - 24, 199, y - 20, light, { fill: true });
  s.rect(0, y - 6, 199, y - 4, light, { fill: true });
}

function titleScene(s) {
  vgrad(s, 0, 199, ['#0A142C', '#14284B', '#254A72', '#4E7CA0', '#93B9C9']);
  starfield(s, 7, 180, 150);
  moon(s, 156, 34, 18, '#FFF2C8');
  // 流星
  s.line(28, 22, 52, 40, '#FFFFFF', { size: 2 });
  s.px(52, 40, '#C9E8FF');
  // 远山
  for (let x = 0; x < 200; x++) {
    const m = 150 - Math.round(14 + 10 * Math.sin(x / 18 + 1));
    s.line(x, m, x, 199, '#1C3550');
  }
  rooftop(s, 168, '#0C1A2E', '#3A5A78');
  // 望远镜剪影
  poly(s, [[40, 168], [46, 132], [58, 128], [64, 140], [58, 168]], '#081321');
  s.line(44, 136, 66, 128, '#081321', { size: 4 });
}

function classroom(s) {
  vgrad(s, 0, 199, ['#F6D9A8', '#F2C88E', '#E8AE78']);
  // 窗户
  s.rect(12, 18, 96, 110, '#8FA8B8', { fill: true });
  s.rect(16, 22, 92, 106, '#BFE0EC', { fill: true });
  s.line(54, 22, 54, 106, '#8FA8B8', { size: 3 });
  s.line(16, 64, 92, 64, '#8FA8B8', { size: 3 });
  // 窗外天空
  s.rect(16, 22, 92, 60, '#9FD2EA', { fill: true });
  s.circle(74, 40, 10, '#FFF0B8', { fill: true });
  // 课桌
  for (let row = 0; row < 3; row++) {
    const y = 120 + row * 28;
    s.rect(8 + row * 6, y, 192 - row * 6, y + 6, '#C79A6A', { fill: true });
    s.rect(16 + row * 6, y + 6, 20 + row * 6, y + 22, '#A87E56', { fill: true });
    s.rect(172 - row * 6, y + 6, 176 - row * 6, y + 22, '#A87E56', { fill: true });
  }
  // 光线
  for (let i = 0; i < 6; i++) s.line(24 + i * 12, 110, 60 + i * 18, 199, '#FFE3A8', { size: 2 });
}

function rooftopScene(s) {
  vgrad(s, 0, 199, ['#2B3E68', '#6A6C98', '#C88B8E', '#F2B48A']);
  starfield(s, 11, 70, 90, ['#FFF6D8', '#FFD9B0']);
  s.circle(150, 60, 16, '#FFF0C0', { fill: true });
  for (let x = 0; x < 200; x++) {
    const b = 150 - Math.round(8 + 14 * Math.sin(x / 22));
    s.line(x, b, x, 199, '#4A4266');
  }
  rooftop(s, 170, '#2A2440', '#5E5478');
  // 樱花枝
  s.line(0, 26, 46, 54, '#4A3040', { size: 3 });
  s.line(20, 40, 36, 28, '#4A3040', { size: 2 });
  const r = rnd(3);
  for (let i = 0; i < 50; i++) {
    const x = Math.floor(r() * 60), y = 20 + Math.floor(r() * 46);
    s.px(x, y, r() > 0.5 ? '#F8C0D0' : '#FFD8E2');
  }
}

function library(s) {
  s.bg('#4A3428');
  // 书架
  for (let k = 0; k < 3; k++) {
    const x0 = 6 + k * 66;
    s.rect(x0, 20, x0 + 60, 170, '#6B4A34', { fill: true });
    for (let sh = 0; sh < 4; sh++) {
      const y = 28 + sh * 36;
      s.rect(x0 + 2, y, x0 + 58, y + 3, '#4A3428', { fill: true });
      const r = rnd(sh + k * 10);
      for (let b = 0; b < 22; b++) {
        const bx = x0 + 4 + b * 2.5;
        const colors = ['#B85C5C', '#D89A5C', '#6C9A7C', '#7C7CB0', '#C0A080'];
        s.rect(bx, y - 16 - Math.floor(r() * 8), bx + 1, y - 1, colors[Math.floor(r() * colors.length)], { fill: true });
      }
    }
  }
  // 桌灯
  s.rect(78, 170, 122, 178, '#8A6244', { fill: true });
  poly(s, [[90, 170], [96, 146], [112, 146], [118, 170]], '#F2D49A');
  s.ellipse(96, 146, 112, 150, '#FFE7A8', { fill: true });
}

function cafe(s) {
  vgrad(s, 0, 199, ['#E8D8C0', '#DCC4A4', '#C8A884']);
  // 窗
  s.rect(8, 16, 82, 96, '#9AAEAA', { fill: true });
  s.rect(12, 20, 78, 92, '#BFE0DC', { fill: true });
  s.line(45, 20, 45, 92, '#9AAEAA', { size: 3 });
  s.line(12, 56, 78, 56, '#9AAEAA', { size: 3 });
  // 窗帘
  s.rect(6, 14, 20, 98, '#D98C86', { fill: true });
  s.rect(70, 14, 84, 98, '#D98C86', { fill: true });
  // 吧台
  s.rect(0, 148, 199, 199, '#8A6244', { fill: true });
  s.rect(0, 144, 199, 150, '#B08A62', { fill: true });
  // 咖啡杯
  s.ellipse(140, 132, 166, 148, '#FFF8EC', { fill: true });
  s.rect(144, 146, 162, 152, '#FFF8EC', { fill: true });
  s.ellipse(140, 130, 166, 136, '#6B4A38', { fill: true });
  // 植物
  s.rect(24, 120, 40, 148, '#B07050', { fill: true });
  for (let i = 0; i < 8; i++) s.ellipse(18 + i * 3, 96 + (i % 3) * 8, 30 + i * 3, 116 + (i % 3) * 8, '#5E9E72', { fill: true });
}

function festival(s) {
  vgrad(s, 0, 199, ['#070E24', '#101E3C', '#203A5C', '#3E6480']);
  starfield(s, 21, 220, 170, ['#FFFFFF', '#BFE0FF', '#FFE8B8']);
  // 流星雨
  for (let i = 0; i < 5; i++) {
    const x = 20 + i * 38, y = 16 + i * 12;
    s.line(x, y, x + 18, y + 14, '#FFFFFF', { size: 2 });
    s.px(x + 18, y + 14, '#A8D8FF');
  }
  // 天文台圆顶
  s.ellipse(120, 118, 196, 178, '#1C2C48', { fill: true });
  s.rect(120, 148, 196, 190, '#16243C', { fill: true });
  s.line(158, 118, 158, 88, '#1C2C48', { size: 3 });
  // 地面
  s.rect(0, 178, 199, 199, '#101B2E', { fill: true });
  // 两人剪影
  poly(s, [[56, 178], [58, 152], [64, 146], [70, 152], [72, 178]], '#081221');
  s.circle(64, 140, 6, '#081221', { fill: true });
  poly(s, [[82, 178], [84, 154], [90, 148], [96, 154], [98, 178]], '#0C1A2A');
  s.circle(90, 142, 6, '#0C1A2A', { fill: true });
}

const scenes = { title: titleScene, classroom, rooftop: rooftopScene, library, cafe, festival };
const scene = process.env.SCENE || 'title';
export const title = `背景 ${scene}`;
export default function draw(s) {
  (scenes[scene] || titleScene)(s);
  return s;
}
