import { economy } from './economy.mjs';
export const species = id => economy.corals.find(c => c.id === id);
export function createGame(now = Date.now()) {
  return { version: 1, fish: economy.startingFish, coins: {bronze:0,silver:0,gold:0}, nextId: economy.startingCorals.length+1, corals: economy.startingCorals.map((type,i)=>({id:i+1,type,since:now})), history: [], updatedAt:now };
}
export function production(c, now) {
  const s = species(c.type), cycle = s.seconds*1000;
  const elapsed = Math.max(0, now-c.since);
  const completed = Math.min(s.capacity, Math.floor(elapsed/cycle));
  const full = completed === s.capacity;
  return {completed, ready: completed*s.amount, full, progress:full?1:(elapsed%cycle)/cycle, remaining:full?0:Math.ceil((cycle-elapsed%cycle)/1000), cap:s.amount*s.capacity};
}
function log(state, title, now) { return {...state,updatedAt:now,history:[{title,at:now},...state.history].slice(0,30)}; }
export function buy(state,type,now) {
  const s=species(type);
  if(!s || state.fish<s.price || state.corals.length>=economy.maxCorals) return state;
  return log({...state,fish:state.fish-s.price,nextId:state.nextId+1,corals:[...state.corals,{id:state.nextId,type,since:now}]},'Куплен коралл «'+s.name+'» · −'+s.price+' рыбок',now);
}
export function collect(state,ids,now) {
  let total=0; const coins={...state.coins};
  const corals=state.corals.map(c=>{
    if(!ids.includes(c.id)) return c;
    const p=production(c,now), s=species(c.type);
    if(!p.ready) return c;
    coins[s.currency]+=p.ready; total+=p.ready;
    return {...c,since:p.full?now:c.since+p.completed*s.seconds*1000};
  });
  return total?log({...state,coins,corals},'Собрано монет: '+total,now):state;
}
export function validSave(v) {
  const int=x=>Number.isSafeInteger(x)&&x>=0;
  return !!v&&v.version===1&&int(v.fish)&&['bronze','silver','gold'].every(k=>int(v.coins?.[k]))&&int(v.nextId)&&int(v.updatedAt)&&Array.isArray(v.history)&&v.history.every(h=>typeof h.title==='string'&&int(h.at))&&Array.isArray(v.corals)&&v.corals.length<=economy.maxCorals&&new Set(v.corals.map(c=>c.id)).size===v.corals.length&&v.corals.every(c=>int(c.id)&&c.id<v.nextId&&species(c.type)&&int(c.since));
}
