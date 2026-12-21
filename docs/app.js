const $=s=>document.querySelector(s),root=$('#page'),all=course.flatMap(c=>c.items);
const done=new Set(),drafts={};
let level=0,active,rows=[],guideUnit=0,question=0;
const dialog=$('#dialog'),code=$('#code');
try{
 const progress=JSON.parse(localStorage.getItem('rattle-academy.v1')||'[]');
 for(const i of progress)if(Number.isInteger(i)&&all[i])done.add(i);
 const resume=JSON.parse(localStorage.getItem('apple-canyon')||'{}');
 if(Number.isInteger(resume.level)&&challenges[resume.level])level=resume.level;
 for(const [key,value] of Object.entries(resume.drafts||{}))if(/^\d+$/.test(key)&&typeof value==='string')drafts[key]=value.slice(0,500);
}catch{}
function save(){
 $('#progress').textContent=done.size*10+' XP';
 try{
  localStorage.setItem('rattle-academy.v1',JSON.stringify([...done]));
  localStorage.setItem('apple-canyon',JSON.stringify({level,drafts}));
 }catch{}
}
function fit(){
 const el=$('#canyon'),aspect=el.clientWidth/Math.max(el.clientHeight,1)||1;
 const h=Math.max(250,280/aspect),w=h*aspect;
 el.setAttribute('viewBox',[(280-w)/2,145-h/2,w,h].join(' '));
 code.style.height='auto';code.style.height=(code.scrollHeight+3)+'px';
}
function gotoLevel(n){
 if(!challenges[n])return;
 if(dialog.open)dialog.close();
 level=n;active=setupLevel(n,all,parse);
 const {id,title,mission,task:t,sample,cols,targets}=active;
 guideUnit=Math.floor(id/10);question=0;
 $('#levels').textContent=`Level ${n+1} of 40 ▾`;
 $('#prev').disabled=n===0;$('#forward').disabled=n===39;
 $('#title').textContent=title;
 $('#mission').textContent=n===0?'Feed all five rattlesnakes. Each snake has a number x. Your expression tells it which numbered column to visit.':mission;
 $('#rule').innerHTML=n===0?'Use <code>+</code> to add <code>1</code> to <code>x</code>. Write one expression for all five snakes.':`Write an expression for every <code>x</code> from <code>${t.lo}</code> to <code>${t.hi}</code>, inclusive.`;
 $('#bounds').textContent=`// ${t.lo} ≤ x ≤ ${t.hi}${n===0?'   ·   add one':''}`;
 $('#desc').textContent=sample.map((x,i)=>`x = ${x}, apple at ${targets[i]}`).join('. ');
 document.title=title+' · Rattle Academy';
 $('#pieces').innerHTML=board(sample,targets,cols);
 document.querySelectorAll('.rowArt').forEach((el,i)=>el.onclick=()=>{
  if(rows.length){$('#slider').value=sample[i];inspect()}
  else $('#status').textContent='For x = '+sample[i]+', the apple is in column '+targets[i]+'.';
 });
 $('#tip').hidden=true;$('#hint').setAttribute('aria-expanded','false');
 $('#hint').textContent='Need a hint?';
 $('#next').textContent=n===39?'Finish →':'Next →';
 code.value=drafts[level]||'';run();
}
function move(){
 active.sample.forEach((v,i)=>{
  const row=rows[v-active.task.lo], j=row?active.cols.indexOf(row.got):-1;
  $('#s'+i).style.transform=`translateX(${j===-1?0:42+j*30}px)`;
  $('#fruit'+i).classList.toggle('eaten',!!row?.ok);
  const y=91+30*i;
  $('#flag'+i).innerHTML=!row?'':row.ok?
    `<path d="M${96+j*30} ${y-10}l2 2 4-5" fill="none" stroke="#246345" stroke-width="2"/>`:
    j<0?glyph(48,y-12,Number.isInteger(row.got)?'→'+row.got:'!',5,'#952b21'):'';
 });
}
function inspect(){
 const row=rows[+$('#slider').value-active.task.lo];
 if(row)$('#sample').textContent=`${row.x} → ${row.got} · target ${row.want}`;
}
function run(){
 const t=active.task,s=code.value.trim(),out=$('#status');
 drafts[level]=code.value;
 rows=[];fit();$('#inspect').hidden=true;
 $('#next').disabled=true;out.className='';
 if(!s)out.textContent=level===0?'Try typing x first. Then add one.':'Your snakes move as you type.';
 else{
  try{rows=check(s,t)}catch(e){out.textContent='Check your expression. '+e.message+'.'}
  if(rows.length){
   const fail=rows.find(r=>!r.ok),visible=active.sample.filter(x=>rows[x-t.lo].ok).length;
   if(fail){
    out.textContent=`${visible}/5 apples. At x = ${fail.x}, got ${fail.got}. Expected ${fail.want}.`;
    if(visible===5)out.textContent=`All five fed, but x = ${fail.x} gives ${fail.got}. Expected ${fail.want}.`;
    if(active.sample.some(x=>Number.isInteger(rows[x-t.lo].got)&&!active.cols.includes(rows[x-t.lo].got)))out.textContent+=' An arrow marks an off-board result.';
   }else{
    const earned=!done.has(active.id);done.add(active.id);out.className='pass';$('#next').disabled=false;
    out.textContent=`All five fed! All ${rows.length} inputs match.${earned?'  +10 XP':''}`;
   }
   const slider=$('#slider');slider.min=t.lo;slider.max=t.hi;slider.value=fail?.x??t.lo;
   $('#inspect').hidden=false;inspect();
  }
 }
 move();save();
}
function openPage(caption){
 $('#caption').textContent=caption;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;root.replaceChildren();
}
function levels(){
 openPage('Choose a level');
 const count=challenges.filter(([id])=>done.has(id)).length;
 root.innerHTML=`<p>${count} of 40 crossings complete. Choose any number to play.</p><div class="progress"></div><p id="hover"></p><button class="solid" id="resume">${count===40?'Replay the first level':'First unfinished level'} →</button>`;
 challenges.forEach(([id,title],i)=>{
  const a=document.createElement('button');a.textContent=i+1;a.title=title;
  a.className=(done.has(id)?'done ':'')+(i===level?'active':'');
  a.setAttribute('aria-label',(i+1)+' '+title+(done.has(id)?' completed':''));
  a.onclick=()=>gotoLevel(i);a.onmouseenter=a.onfocus=()=>$('#hover').textContent=(i+1)+'. '+title;
  $('.progress').append(a);
 });
 $('#hover').textContent=active.title;
 $('#resume').onclick=()=>gotoLevel(Math.max(0,challenges.findIndex(([id])=>!done.has(id))));
}
function help(){
 openPage('Expression syntax');
 root.innerHTML=`<p>Type the return expression inside the function. Leave out the semicolon. Every intermediate result must fit in a byte, from 0 to 255.</p>
 <pre>x + 3
x * 2
x / 4
x % 2
if x == 0 { 0 } else { x - 1 }</pre>
 <p>Use parentheses to group operations. Division rounds down. The remainder operator is <code>%</code>. Division by zero and overflow fail the check.</p>
 <p>Compare bytes with <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> or <code>&gt;=</code>. Only the selected branch runs.</p><p>Each expression can contain up to 100 tokens. Press Ctrl + Enter or ⌘ + Enter to advance after a correct result.</p>`;
}
function notebook(mode='read'){
 openPage('Field guide');
 const c=course[guideUnit];
 root.innerHTML=`<nav><button id="read">Lessons</button><button id="quiz">Quick questions</button><button id="cases">Proof explorer</button><button id="compare">Rust vs Rattle</button></nav>
 <select aria-label="Unit" id="unit">${course.map((a,i)=>`<option value="${i}">${i+1}. ${a.title}</option>`).join('')}</select><div id="body"></div>`;
 $('#unit').value=guideUnit;
 $('#unit').onchange=e=>{guideUnit=+e.target.value;question=0;notebook(mode)};
 $('#read').onclick=()=>notebook();$('#quiz').onclick=()=>notebook('quiz');
 $('#cases').onclick=()=>{openPage('Proof explorer');proof();back()};
 $('#compare').onclick=()=>{openPage('Rust vs Rattle');rust();back()};
 $('#'+mode).className='chosen';
 if(mode==='read'){
  $('#body').innerHTML=`<h2>${c.title}</h2>${lessons[guideUnit]}<h3>Play this chapter</h3><div class="tabs"></div>`;
  challenges.forEach(([id,title],n)=>{
   if(Math.floor(id/10)!==guideUnit)return;
   const a=document.createElement('button');a.textContent=(n+1)+'. '+title;
   a.onclick=()=>gotoLevel(n);$('.tabs').append(a);
  });return;
 }
 const idx=guideUnit*10+question,t=all[idx];
 $('#body').innerHTML=`<h3>Question ${question+1} of 6</h3><div class="tabs">${c.items.slice(0,6).map((_,i)=>`<button class="${i===question?'chosen':''}">${i+1}${done.has(guideUnit*10+i)?' ✓':''}</button>`).join('')}</div>
 <form><label for="answer" id="prompt"></label><p><input id="answer" type="text" autocomplete="off" autocapitalize="off"> <button class="solid">Check</button></p></form>
 <p id="verdict" role="status"></p><details><summary>Symbols and answer</summary><p>≡ &nbsp; ℕ &nbsp; × &nbsp; ⊎</p><pre id="key"></pre></details><button class="quick" id="more">Next question →</button>`;
 $('#prompt').textContent=t.q;$('#key').textContent=t.answer;
 document.querySelectorAll('.tabs button').forEach((a,i)=>a.onclick=()=>{question=i;notebook('quiz')});
 $('form').onsubmit=e=>{
  e.preventDefault();const ok=$('#answer').value.trim()===t.answer;
  $('#verdict').textContent=ok?(done.has(idx)?'Correct.':'Correct! +10 XP'):'Try again. Check spelling and capitalization.';
  if(ok){done.add(idx);save();document.querySelectorAll('.tabs button')[question].textContent=(question+1)+' ✓'}
 };
 $('#more').onclick=()=>{question=(question+1)%6;if(!question)guideUnit=(guideUnit+1)%10;notebook('quiz')};
}
function back(){
 const a=document.createElement('button');a.className='quick';a.textContent='← Field guide';a.onclick=()=>notebook();root.append(a);
}
function report(){
 const n=challenges.filter(([i])=>done.has(i)).length;
 openPage(n===40?'Canyon complete!':'Your progress');
 root.innerHTML=`<h2>${done.size*10} XP · Rank ${Math.min(10,Math.floor(done.size/10)+1)}</h2><p>${n} of 40 canyon puzzles complete. You have answered ${done.size-n} of 60 field questions.</p><p>Each new solution earns 10 XP. Your answers and position are saved in this browser when local storage is available.</p><div class="tabs"><button id="choose">Choose a puzzle</button><button id="ask">Quick questions</button></div>`;
 $('#choose').onclick=levels;$('#ask').onclick=()=>notebook('quiz');
}
$('#hint').onclick=()=>{
 const tip=$('#tip');tip.hidden=!tip.hidden;
 $('#hint').textContent=tip.hidden?'Need a hint?':'Hide hint';
 $('#hint').setAttribute('aria-expanded',String(!tip.hidden));
 tip.innerHTML=`${active.hint} <button id="reveal">Show solution</button>`;
 $('#reveal').onclick=()=>{tip.textContent=active.task.solution};
};
$('#about').onclick=()=>{
 openPage('How to play');
 root.innerHTML=`<p>Read the x on the left of each row. Find its apple and read the number on the wooden sign above that column. Write one expression that turns each x into its destination.</p><p>Five samples appear on the board. The checker compares your expression against the reference on every input in the stated interval. When the result falls outside the six visible columns, an arrow shows its value.</p><p>This independent game models small Rattle byte expressions. It does not compile full Rattle programs or verify AnTT proofs. The field guide contains ten lessons, 60 extra questions, four Rust comparisons and a proof walkthrough.</p><a href="https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md" target="_blank" rel="noopener">Upstream language guide ↗</a>`;
};
$('#guide').onclick=()=>notebook();$('#syntax').onclick=help;$('#progress').onclick=report;
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()};
$('#levels').onclick=levels;$('#prev').onclick=()=>gotoLevel(level-1);$('#forward').onclick=()=>gotoLevel(level+1);
$('#next').onclick=()=>level===39?report():gotoLevel(level+1);
$('#reset').onclick=()=>{code.value='';run();code.focus()};
code.oninput=run;code.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('#next').click()}};
$('#slider').oninput=inspect;
$('#land').innerHTML=scenery();gotoLevel(level);window.addEventListener('resize',fit);
if(document.fonts)document.fonts.ready.then(fit);


// On project Pages the first path segment is the repository name.
// Local copies link to Rattle Academy.
function setStarLink(site,anchor){
 if(site?.hostname!=='berserk-hub150.github.io')return;
 const project=site.pathname.split('/')[1];
 if(!/^[a-z0-9][a-z0-9_.-]*$/i.test(project)||/\.html?$/i.test(project))return;
 anchor.href='https://github.com/Berserk-hub150/'+project;
 anchor.title='Star '+project+' on GitHub (opens in a new tab)';
 anchor.setAttribute('aria-label',anchor.title);
}
setStarLink(window.location,$('#star'));
