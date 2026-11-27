import { boy } from './_portrait.mjs';
export const size = [200, 200];
export const title = '陆星野 立绘';
export default function draw(s) {
  boy(s, {
    hair: '#2E4A72', hairS: '#1B2D4F', hairL: '#7896C8',
    eye: '#5FC8F2', eyeL: '#B8E8FF',
    coat: '#30476E', coatS: '#1E3152', shirt: '#F3F6FA', accent: '#F3C969',
    style: 'star', expression: 'cool',
  });
  return s;
}
