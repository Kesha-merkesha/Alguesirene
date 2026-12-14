import { validSave } from './game.mjs';
export const KEY='alguesirene.save.v1';
// Adapter boundary: replace local storage with an authenticated API later.
export const localStore = {
  load(){ const raw=window.localStorage.getItem(KEY); if(!raw)return null; const state=JSON.parse(raw); if(!validSave(state))throw new Error('Invalid save'); return state; },
  save(state){ window.localStorage.setItem(KEY,JSON.stringify(state)); }
};
