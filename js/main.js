import { renderPortfolio } from './render.js';
import { initInteractions } from './interactions.js';
import { initGlobeScene } from './globe-scene.js';

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
  initInteractions();
  initGlobeScene();
});