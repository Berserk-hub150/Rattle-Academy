function proof(){
 root.innerHTML=`<span class="kicker">Proof explorer / case analysis</span><h1>Why does the cap hold?</h1>
 <p>Show that the return value is the smaller of x and c for every pair of bytes. Move the threshold to change the partition. Move x to trace one execution.</p>
 <div class="panel"><pre>if x &lt; c { x } else { c }</pre><div class="pair"><label>Threshold c = <b id="cv"></b><input type="range" min="0" max="255" value="80" id="c"></label><label>Sample x = <b id="xv"></b><input type="range" min="0" max="255" value="34" id="x"></label></div><div id="branches"><div></div><div></div></div><div id="split" class="pair"></div><div id="trace" class="note" aria-live="polite"></div>
 <h3>Discharge the goal</h3><p>Integer order makes the cases exhaustive and disjoint. In each branch the selected operand is at most the other operand, so it equals the minimum. Both operands already fit in a byte. When c is zero the first branch is unreachable.</p><small>Mathematical walkthrough · no machine proof</small></div>`;
 function update(){
  const c=+$('#c').value,x=+$('#x').value;$('#cv').textContent=c;$('#xv').textContent=x;
  $('#branches div').style.flex=c;$('#branches div+div').style.flex=256-c;
  $('#split').innerHTML=`<div class="panel ${x<c?'focus':''}"><small>${c} inputs</small><h3>Assume x &lt; c</h3>Return x. Since x ≤ c, min(x, c) = x.</div><div class="panel ${x>=c?'focus right':''}"><small>${256-c} inputs</small><h3>Assume x ≥ c</h3>Return c. Since c ≤ x, min(x, c) = c.</div>`;
  $('#trace').textContent=`${x} < ${c} is ${x<c} → take ${x<c?'first':'second'} branch → result = ${Math.min(x,c)}`;
 }
 $('#c').oninput=$('#x').oninput=update;update();
}
function rust(){
 root.innerHTML='<span class="kicker">Reading room / annotated fragments</span><h1>Rust vs Rattle</h1><p>Compare the code with its intended contract. These fragments omit crate setup and proof files.</p>';
 for(const [name,head,body,contract,why] of [
 ['A bounded increment','fn bump(x: u8) -> u8','x + 1','requires { x < 255 }\n    ensures { result ≡ x + 1 }','A Rust caller can pass 255. In plain Rattle, a verified caller must establish the bound. The clause itself runs no check.'],
 ['A guarded subtraction','fn prev(x: u8) -> u8','if x == 0 { 0 } else { x - 1 }','ensures { result < 255 }','The else branch has x ≥ 1. This bound alone would also allow an implementation returning zero for every input.'],
 ['A mutable borrow','fn reset(x: &mut u8)','*x = 0','ensures { x.new ≡ 0 }','Both versions need exclusive access. The clause describes the final value at the end of the borrow.'],
 ['A small product','fn square(x: u8) -> u8','x * x','requires { x < 16 }\n    ensures { result ≡ x * x }','The largest allowed square is 225. Increasing the upper bound by one would admit 256 as an output.']
 ]){
 const section=document.createElement('section');section.className='panel spaced';
 section.innerHTML=`<h2>${name}</h2><div class="pair"><div><small>Rust</small><pre></pre></div><div><small>Plain Rattle</small><pre></pre></div></div><p>${why}</p>`;
 const [a,b]=section.querySelectorAll('pre');a.textContent=head+' {\n    '+body+'\n}';b.textContent=head+'\n    '+contract+'\n{\n    '+body+'\n}';root.append(section);
 }
}
