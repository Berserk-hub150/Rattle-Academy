const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
const {setupLevel,challenges}=require('./docs/levels'), {parse}=require('./docs/engine');
const tasks=require('./docs/course').flatMap(c=>c.items);
const svg=require('./docs/canyon');
assert.equal(new Set(challenges.map(c=>c[0])).size,40);
for(let n=0;n<40;n++){
 const a=setupLevel(n,tasks,parse);
 assert.equal(new Set(a.sample).size,5);assert.equal(new Set(a.cols).size,6);
 assert(a.sample.every(x=>x>=a.task.lo&&x<=a.task.hi));
 assert(a.targets.every(v=>a.cols.includes(v)));
 const scene=svg.board(a.sample,a.targets,a.cols);
 assert.equal(scene.match(/class="mover"/g).length,5);
 assert.equal(scene.match(/class="fruit"/g).length,5);
 assert(!/NaN|undefined/.test(scene));
}
// Simulate event handlers without relying on a browser or external dependencies.
class El{
 constructor(){
  this.value='';this.style={};this.clientWidth=720;this.clientHeight=800;this.scrollHeight=60;
  this.classList={toggle(){}};this.innerHTML='';this.textContent='';this.children=[];
 }
 close(){this.open=false}showModal(){this.open=true}setAttribute(){}focus(){}
 querySelectorAll(){return [new El(),new El()]}append(el){this.children.push(el)}
 replaceChildren(){this.children=[];this.innerHTML=''}
 click(){if(!this.disabled)this.onclick?.({target:this})}
}
const memory={};
function session(){
 const el={},get=k=>el[k]??=new El();
 const ctx=vm.createContext({
  document:{querySelector:get,querySelectorAll:s=>Array.from({length:6},(_,i)=>get(s+i)),createElement:()=>new El()},
  window:{addEventListener(){}},
  localStorage:{getItem:k=>memory[k],setItem:(k,v)=>memory[k]=v}
 });
 const source=fs.readFileSync(fs.existsSync('Rattle-Academy.html')?'Rattle-Academy.html':'docs/index.html','utf8');
 for(const m of source.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))vm.runInContext(m[1]?fs.readFileSync('docs/'+m[1],'utf8'):m[2],ctx);
 return {get,ctx};
}
const {get,ctx}=session();
const input=s=>{get('#code').value=s;get('#code').oninput()};
input('if x < 5 { x + 1 } else { 0 }');
assert.match(get('#status').textContent,/x = 5/);assert(get('#next').disabled);
get('#reset').click();assert.equal(get('#code').value,'');
for(let n=0;n<40;n++){
 assert.equal(get('#title').textContent,challenges[n][1]);
 input('x+');assert(get('#next').disabled);
 input('x / 0');assert(get('#next').disabled);
 const answer=tasks[challenges[n][0]].solution;
 input(answer);input(answer);assert(!get('#next').disabled);
 assert.equal(get('#progress').textContent,(n+1)*10+' XP');
 const reopened=n===19?session():null;
 if(reopened)assert.equal(reopened.get('#code').value,answer);
 get('#next').click();
}
get('#close').click();get('#levels').click();get('#close').click();
get('#guide').click();get('#cases').click();ctx.notebook();get('#compare').click();
ctx.gotoLevel(0);get('#guide').click();get('#quiz').click();
for(let i=0;i<100;i++){
 const a=tasks[i];if(!a.answer)continue;
 assert.equal(get('#prompt').textContent,a.q);
 get('#answer').value=a.answer;get('form').onsubmit({preventDefault(){}});
 get('#more').click();
}
assert.equal(get('#progress').textContent,'1000 XP');
console.log('40 puzzles, 60 questions, board positions, hidden counterexample, XP and save/resume passed in a DOM double.');
const star=new El();
star.href='book';
ctx.setStarLink(new URL('file:///Rattle-Academy.html'),star);
assert.equal(star.href,'book');
ctx.setStarLink(new URL('https://berserk-hub150.github.io/Rattle-Academy/'),star);
assert.equal(star.href,'https://github.com/Berserk-hub150/Rattle-Academy');
console.log('GitHub Pages and offline star destinations passed.');
