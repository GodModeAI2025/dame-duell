// Run the actual inline game rules with node --test tests/rules.cjs.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const test=require('node:test');
const html=fs.readFileSync(path.resolve(__dirname,'..','index.html'),'utf8');
const lib=html.match(/<script id="chess-lib">([\s\S]*?)<\/script>/)?.[1]||'';
const core=html.match(/<script id="rules">([\s\S]*?)<\/script>/)[1];
const R=Function(lib+'\n'+core+'\nreturn Rules;')();

function forbidden(s,i,action){
  const copy=structuredClone(s);
  assert.equal(R.act(s,i,action),false);
  assert.deepEqual(s,copy);
}
test('Unbekannte Anforderung lässt den Spielstand unverändert',()=>{
  forbidden(R.init(2),0,{type:'unknown'});
});

function position(pieces){
  const s=R.init();s.cells.fill(0);s.repetitions={};
  Object.assign(s.cells,pieces);
  return s;
}
const move=(s,from,to)=>R.act(s,s.turn,{type:'move',from,to});
test('Startaufstellung und Zugrecht',()=>{
  const s=R.init();
  assert.equal(s.cells.filter(v=>v===1).length,12);
  assert.equal(s.cells.filter(v=>v===-1).length,12);
  assert.equal(R.all(s).length,7);
  forbidden(s,1,{type:'move',from:17,to:26});
  assert(move(s,42,35));assert(move(s,17,26));
  assert.ok(R.all(s).every(m=>m.take));
  forbidden(s,0,{type:'move',from:40,to:33});
  assert(move(s,35,17));assert.equal(s.cells[26],0);
});
test('Schlagpflicht und Serie mit demselben Stein',()=>{
  const s=position({49:1,40:-1,42:-1,28:-1,55:1});
  assert(move(s,49,35));assert.equal(s.chain,35);assert.equal(s.turn,0);
  forbidden(s,0,{type:'move',from:55,to:46});
  assert(move(s,35,21));
  assert.deepEqual(s.moves,['b2 × d4 × f6']);
  assert.equal(s.chain,-1);assert.equal(s.turn,1);
});
test('Krönung beendet einen Sprung. Die Dame kann danach rückwärts schlagen.',()=>{
  const s=position({17:1,10:-1,12:-1,3:0});
  assert(move(s,17,3));
  assert.equal(s.cells[3],2);
  assert.equal(s.turn,1);
  const queen=position({3:2,21:-1});
  assert(R.all(queen).some(q=>q.to===39&&q.capture===21));
  assert(move(queen,3,39));assert.equal(queen.end.winner,0);
});
test('Geschlagene Felder bleiben während derselben Serie gesperrt',()=>{
  const s=position({35:2,26:-1,44:-1});
  assert(move(s,35,17));
  assert.equal(s.turn,1);
});
test('Gegenseite blockiert und Remis ohne Fortschritt',()=>{
  const s=position({26:1,56:-1});
  assert(move(s,26,17));assert.equal(s.end.reason,'Kein Zug mehr möglich');
  const p=position({42:2,7:-2});
  p.quiet=49;
  assert(move(p,42,33));assert.equal(p.end?.winner,-1);
});
