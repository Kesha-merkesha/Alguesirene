import {validSave} from './pearl.mjs';
export function playerKey(login){if(typeof login!=='string'||!login)throw Error('Missing player');return 'alguesirene.save.v1.player.'+encodeURIComponent(login)}
export function playerStore(login){const key=playerKey(login);return {key,load(){const raw=window.localStorage.getItem(key);if(!raw)return null;const state=JSON.parse(raw);if(!validSave(state))throw Error('Invalid save');return state},save(state){window.localStorage.setItem(key,JSON.stringify(state))}}}
