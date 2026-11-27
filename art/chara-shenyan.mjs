import { boy } from './_portrait.mjs';
export const size = [200, 200];
export const title = '沈砚 立绘';
export default function draw(s) {
  boy(s, {
    hair: '#9B8BC4', hairS: '#6E5F9A', hairL: '#D6CBEC',
    eye: '#A98BE0', eyeL: '#EFE2FF',
    coat: '#4A4266', coatS: '#332D4B', shirt: '#F2EEF8', accent: '#8FD4D0',
    style: 'moon', expression: 'soft',
  });
  return s;
}
