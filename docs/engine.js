// A deliberately small expression grammar. No host code execution.
function parse(source) {
  const tokens = source.match(/==|!=|<=|>=|[a-zA-Z_]+|[0-9]+|[^\s]/g) || [];
  if (tokens.length > 100) throw Error('100 tokens max');
  let i = 0;
  function take(t) {
    if (tokens[i++] !== t) throw Error('Expected ' + t);
  }
  const precedence = {'==':1,'!=':1,'<':1,'>':1,'<=':1,'>=':1,'+':2,'-':2,'*':3,'/':3,'%':3};
  function expr(min = 1) {
    const t = tokens[i++];
    let left;
    if (t === 'if') {
      const cond = expr();
      take('{'); const yes = expr(); take('}'); take('else'); take('{');
      const no = expr(); take('}');
      if (cond.type !== 'bool' || yes.type !== no.type) throw Error('if / else type');
      left = {type:yes.type, run:x=>cond.run(x)?yes.run(x):no.run(x)};
    } else if (t === '(') {
      left = expr(); take(')');
    } else if (t === 'x') left = {type:'u8',run:x=>x};
    else if (/^(0|[1-9]\d*)$/.test(t) && +t<=255) left={type:'u8',run:()=>+t};
    else throw Error('Expected x, 0…255, ( ), if');
    while (Object.hasOwn(precedence,tokens[i]) && precedence[tokens[i]]>=min) {
      const op = tokens[i++], a = left, b = expr(precedence[op]+1);
      if (a.type!=='u8'||b.type!=='u8') throw Error('u8 '+op+' u8');
      left = {type:precedence[op]===1?'bool':'u8',run(x) {
        const l=a.run(x), r=b.run(x);
        if (!r && (op==='/'||op==='%')) throw Error(l+op+'0');
        const y={'+':l+r,'-':l-r,'*':l*r,'/':Math.floor(l/r),'%':l%r,
          '==':l===r,'!=':l!==r,'<':l<r,'>':l>r,'<=':l<=r,'>=':l>=r}[op];
        if (y<0||y>255) throw Error(l+' '+op+' '+r+' = '+y+' ∉ u8');
        return y;
      }};
    }
    return left;
  }
  const tree = expr();
  if (i!==tokens.length || tree.type!=='u8') throw Error('Expected u8 · '+(tokens[i]||tree.type));
  return tree.run;
}
function check(code,lab) {
  const run=parse(code), ref=parse(lab.solution), rows=[];
  for(let x=lab.lo;x<=lab.hi;x++) {
    const want=ref(x);
    try {const got=run(x);rows.push({x,want,got,ok:got===want})}
    catch(e){rows.push({x,want,got:e.message,ok:false})}
  }
  return rows;
}
if(typeof module!=='undefined') module.exports={parse,check};
