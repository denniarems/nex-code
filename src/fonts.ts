import { loadFont as loadSora } from '@remotion/google-fonts/Sora';
import { loadFont as loadPlexMono } from '@remotion/google-fonts/IBMPlexMono';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

export const loadBrandFonts = () => {
  loadSora();
  loadPlexMono();
  loadInter();
};
