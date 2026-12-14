import {createHmac,timingSafeEqual} from 'node:crypto';
export function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&timingSafeEqual(x,y)}
export function users(){try{const u=JSON.parse(process.env.APP_USERS||'{}');return u&&typeof u==='object'&&!Array.isArray(u)?u:{}}catch{return {}}}
export function issue(login){const payload=Buffer.from(JSON.stringify({login,exp:Date.now()+604800000})).toString('base64url');return payload+'.'+createHmac('sha256',process.env.AUTH_SECRET).update(payload).digest('hex')}
export function valid(token){try{if(!process.env.AUTH_SECRET||!token)return null;const [p,s,...rest]=token.split('.');if(rest.length||!equal(s,createHmac('sha256',process.env.AUTH_SECRET).update(p).digest('hex')))return null;const {login,exp}=JSON.parse(Buffer.from(p,'base64url').toString());return typeof login==='string'&&exp>Date.now()&&Object.hasOwn(users(),login)?login:null}catch{return null}}
export const cookie='alguesirene_session';
