import {createGame,validSave as legacyValid,species,collect,production} from './game.mjs';
export const pearlRules={start:300,plots:[6,12,20,30,42,60],expansion:[500,1500,4000,10000,25000],migrationMs:180000,roeMs:360000,roePerFish:2,roePrice:5};
export const capacity=g=>g.corals.reduce((n,c)=>n+({bronze:1,silver:2,gold:3}[c.type]||0),0);
export function migrate(g,t=Date.now()){if(g.version===2)return g;const {fish,...rest}=g;return {...rest,version:2,pearls:fish,fish:0,roe:0,plotLevel:pearlRules.plots.findIndex(n=>n>=g.corals.length),migrationAt:t,roeAt:t,roeReady:0}}
export function newGame(t=Date.now()){return {...migrate(createGame(t),t),pearls:300}}
export function validSave(g){if(legacyValid(g))return true;const int=n=>Number.isSafeInteger(n)&&n>=0;return !!g&&g.version===2&&legacyValid({...g,version:1,fish:0})&&['pearls','fish','roe','plotLevel','migrationAt','roeAt','roeReady'].every(k=>int(g[k]))&&g.plotLevel<6&&g.corals.length<=pearlRules.plots[g.plotLevel]&&g.fish<=capacity(g)}
export function settle(g,t){const r=pearlRules,cap=capacity(g);let {fish,migrationAt,roeAt,roeReady}=g;const m=Math.max(0,Math.floor((t-migrationAt)/r.migrationMs));const cycles=Math.max(0,Math.floor((t-roeAt)/r.roeMs));for(let i=Math.max(1,cycles-5);i<=cycles;i++){const at=roeAt+i*r.roeMs;const population=Math.min(cap,fish+Math.max(0,Math.floor((at-migrationAt)/r.migrationMs)));roeReady=Math.min(cap*12,roeReady+population*2)}return {...g,fish:Math.min(cap,fish+m),migrationAt:migrationAt+m*r.migrationMs,roeAt:roeAt+cycles*r.roeMs,roeReady}}
function log(g,title,t){return {...g,updatedAt:t,history:[{title,at:t},...g.history].slice(0,30)}}
export function buy(g,type,t){const s=species(type);if(!s||g.pearls<s.price||g.corals.length>=pearlRules.plots[g.plotLevel])return g;g=settle(g,t);return log({...g,pearls:g.pearls-s.price,nextId:g.nextId+1,corals:[...g.corals,{id:g.nextId,type,since:t}]},'Посажен '+s.name,t)}
export function gather(g,t){const s=settle(g,t);return s.roeReady?log({...s,roe:s.roe+s.roeReady,roeReady:0},'Собрана икра: '+s.roeReady,t):g}
export function sell(g,t){return g.roe?log({...settle(g,t),pearls:g.pearls+g.roe*5,roe:0},'Продана икра: '+g.roe,t):g}
export function expand(g,t){const p=pearlRules.expansion[g.plotLevel];return p!==undefined&&g.pearls>=p?log({...settle(g,t),pearls:g.pearls-p,plotLevel:g.plotLevel+1},'Пастбище расширено',t):g}
export {collect,production,species};
