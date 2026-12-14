import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGame,buy,collect,production,validSave} from '../lib/game.mjs';
test('starter and valid save',()=>{let g=createGame(0);assert.equal(g.fish,1000);assert.equal(g.corals.length,1);assert.ok(validSave(g));assert.ok(!validSave({...g,fish:-1}))});
test('purchase and insufficient funds',()=>{let g=buy(createGame(0),'gold',100);assert.equal(g.fish,400);assert.equal(g.corals.length,2);assert.equal(buy(g,'gold',200),g)});
test('real time and fractional remainder',()=>{let g=createGame(0);assert.equal(production(g.corals[0],59999).ready,0);assert.equal(production(g.corals[0],150000).ready,20);g=collect(g,[1],150000);assert.equal(g.coins.bronze,20);assert.equal(g.corals[0].since,120000);assert.equal(collect(g,[1],150000),g);assert.equal(production(g.corals[0],180000).ready,10)});
test('offline cap and no phantom overflow',()=>{let g=createGame(0);let t=86400000;assert.equal(production(g.corals[0],t).ready,60);g=collect(g,[1],t);assert.equal(g.coins.bronze,60);assert.equal(production(g.corals[0],t).ready,0)});
test('collect separate currencies',()=>{let g=buy(buy(createGame(0),'silver',0),'gold',0);g=collect(g,[1,2,3],600000);assert.deepEqual(g.coins,{bronze:60,silver:6,gold:1});assert.equal(g.fish,100);assert.ok(validSave(JSON.parse(JSON.stringify(g))))});
