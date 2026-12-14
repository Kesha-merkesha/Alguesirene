import {createHmac,timingSafeEqual} from 'node:crypto';
export function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&timingSafeEqual(x,y)}
export function issue(){const exp=String(Date.now()+86400000*7);return exp+'.'+createHmac('sha256',process.env.AUTH_SECRET).update(exp).digest('hex')}
export function valid(token){if(!process.env.AUTH_SECRET||!token)return false;const [exp,sig,...rest]=token.split('.');return !rest.length&&Number(exp)>Date.now()&&equal(sig,createHmac('sha256',process.env.AUTH_SECRET).update(exp).digest('hex'))}
export const cookie='alguesirene_session';
