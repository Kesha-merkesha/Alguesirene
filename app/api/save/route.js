import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
import {get,put} from '@vercel/blob';
import {createHash} from 'node:crypto';
import {valid,cookie} from '../../../lib/auth.mjs';
import {validSave} from '../../../lib/pearl.mjs';
async function path(){const login=valid((await cookies()).get(cookie)?.value);return login?'saves/'+createHash('sha256').update(login).digest('hex')+'.json':null}
export async function GET(){const p=await path();if(!p)return NextResponse.json({error:'Unauthorized'},{status:401});try{const b=await get(p,{access:'private',useCache:false});return NextResponse.json(b?await new Response(b.stream).json():null,{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Storage unavailable'},{status:503})}}
export async function PUT(req){const p=await path();if(!p)return NextResponse.json({error:'Unauthorized'},{status:401});try{const raw=await req.text();if(raw.length>250000)return NextResponse.json({error:'Too large'},{status:413});const state=JSON.parse(raw);if(!validSave(state))return NextResponse.json({error:'Invalid save'},{status:400});await put(p,JSON.stringify(state),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'});return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'Save failed'},{status:503})}}
