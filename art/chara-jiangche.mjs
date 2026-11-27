import { boy } from './_portrait.mjs';
export const size = [200, 200];
export const title = '江澈 立绘';
export default function draw(s) {
  boy(s, {
    hair: '#A96A3E', hairS: '#7A4B2E', hairL: '#DCA36C',
    eye: '#68B58A', eyeL: '#D8F5D8',
    coat: '#B96A4A', coatS: '#8E4C36', shirt: '#FFF6E8', accent: '#F2D27A',
    style: 'sun', expression: 'smile',
  });
  return s;
}
