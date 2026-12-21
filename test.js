const assert=require('node:assert/strict');
const course=require('./docs/course'), {parse,check}=require('./docs/engine');
const tasks=course.flatMap(c=>c.items), labs=tasks.filter(t=>t.solution);
assert.equal(tasks.length,100);
assert.equal(new Set(tasks.map(t=>t.q)).size,100);
assert.equal(labs.length,40);
const f=Math.floor, ceil=Math.ceil, min=Math.min, max=Math.max;
const expected=[
 x=>x,x=>255,x=>x+1,x=>f(x/2),
 x=>x+7,x=>x-9,x=>255-x,x=>3*x+1,
 x=>x**2,x=>f(x*1.5),x=>ceil(x/4),x=>f(x/10)%10,
 x=>min(x,80),x=>max(30,x),x=>Math.abs(x-100),x=>x%2,
 x=>0,x=>2*x,x=>ceil(x/2),x=>x%5,
 x=>x+1,x=>max(x-1,0),x=>64-x,x=>max(x-8,0),
 x=>2*f(x/2),x=>2*ceil(x/2),x=>min(90,max(10,x)),x=>x-x%6,
 x=>120-x,x=>x-1,x=>min(x+3,99),x=>x?f(Math.log2(x))+1:0,
 x=>+(x+8>255),x=>x?f(200/x):255,x=>(x+1)%256,x=>+(x<17),
 x=>min(x+12,60),x=>max(0,x+12-60),x=>f(x*100/60),x=>min(x+12,60)-5
];
let n=0;
labs.forEach((t,i)=>{
 for(const r of check(t.solution,t)){
  assert.equal(r.got,expected[i](r.x),t.q+' at '+r.x);n++;
 }
 assert(check('x / 0',t).every(r=>!r.ok));
});
for(const s of ['x + 256','x)(','x ** x','x < 0','if 1 { x } else { 0 }','constructor','x; x','x < 1 < 2','x '.repeat(101)])assert.throws(()=>parse(s));
for(const s of ['(x + 1) - 1','0 - x','x % 0'])assert.throws(()=>parse(s)(255));
assert.equal(parse('if x == 0 { 1 } else { 4 / x }')(0),1);
console.log('100 prompts, 40 reference expressions, '+n+' input/output pairs passed.');
