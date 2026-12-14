'use client';
import Coral from './Coral.jsx';
export default function Pasture({fish=0,corals=[]}){return <section className="pasture"><div className="pasture-water"><div className="pasture-light"/>{corals.map((c,i)=><div key={c.id} className="pasture-coral" style={{left:(8+(i%12)*7.5)+'%',bottom:(i%3)*9+'%',width:Math.max(5,15-Math.floor(i/12)*2)+'%'}}><Coral type={c.type} uid={'pasture-'+c.id}/></div>)}{Array.from({length:Math.min(fish,60)},(_,i)=><div key={i} className="pasture-swimmer" style={{top:(12+(i*19)%58)+'%',animationDuration:(9+i%8*2)+'s',animationDelay:-(i*3.71)+'s',zIndex:2+i%3}}><svg className="pasture-fish" viewBox="0 0 64 36" style={{animationDuration:(9+i%8*2)+'s',animationDelay:-(i*3.71)+'s',color:['#f5bc65','#85e0d5','#e99baf','#a9bafa'][i%4]}}><path d="M19 18 2 5v26z" fill="currentColor"/><ellipse cx="35" cy="18" rx="23" ry="13" fill="currentColor"/><path d="m27 8 9-7 9 8M28 25l9 9 7-10" fill="currentColor" opacity=".8"/><circle cx="49" cy="14" r="2.5" fill="#163a49"/></svg></div>)}</div><div className="pasture-caption">Коралловое пастбище · 🐠 {fish}</div><style jsx>{`
.pasture{overflow:hidden;border:5px solid #659e9e;border-radius:26px;background:#103e50;margin:18px 0;box-shadow:inset 0 0 22px #082a39}
.pasture-water{height:clamp(220px,42vw,390px);position:relative;overflow:hidden;background:radial-gradient(ellipse at 40% 0%,#8cddd9 0%,#398d9c 35%,#164e67 72%,#143d4d 100%)}
.pasture-light{position:absolute;inset:0;background:repeating-conic-gradient(from 155deg at 40% -30%,transparent 0deg 8deg,#d9ffff20 9deg 13deg,transparent 15deg 23deg);pointer-events:none}
.pasture-coral{position:absolute;transform:translateX(-50%);max-height:65%;opacity:.9}
.pasture-swimmer{position:absolute;left:0;width:100%;height:34px;animation:swim linear infinite;pointer-events:none}
.pasture-fish{width:54px;height:32px;animation:turn linear infinite;filter:drop-shadow(0 3px 4px #123b5360)}
.pasture-caption{padding:10px 16px;color:#d9f4ed;font-size:13px}
@keyframes swim{0%,100%{transform:translate(3%,0)}25%{transform:translate(47%,-13px)}49%,51%{transform:translate(87%,4px)}75%{transform:translate(43%,17px)}}
@keyframes turn{0%,48%{transform:scaleX(1)}50%,98%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){.pasture-swimmer,.pasture-fish{animation-play-state:paused}}
`}</style></section>}
