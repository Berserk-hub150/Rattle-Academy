// Pixel art drawn on a 280 × 300 logical canvas.
const rect=(x,y,w,h,c)=>`<path fill="${c}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`;
const group=(x,y,inside,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${inside}</g>`;
function sprite(lines,palette){
 let svg='';
 lines.split('/').forEach((row,y)=>{
  for(let x=0;x<row.length;){
   const key=row[x];let end=x+1;
   while(row[end]===key)end++;
   if(palette[key])svg+=rect(x,y,end-x,1,palette[key]);
   x=end;
  }
 });
 return svg;
}
const leaf={k:'#203f33',s:'#246648',g:'#449652',l:'#8bc858',y:'#cde56e',w:'#fff8d5',b:'#223231',p:'#fd8659',r:'#bd3e34'};
const snakeArt=sprite([
'..........kkkkkk....',
'........kkllllllkk..',
'.......klyyyyyylllk.',
'.......klylllwbbllk.',
'.......klllllwbbllkk',
'.......kgllllbbblglk',
'.......kgglppggggggk',
'........ksggggkkkgk.',
'.........kgwwwwwwk..',
'.....kkkkkgwwkkkk...',
'....kllggkgwwk......',
'kk.klylggggwwk......',
'klkkllgssggwwk......',
'kglggskkkgggwwkk....',
'.kssskllggssggggk...',
'..kkklyyllggsssssk..',
'....kggggggggggggk..',
'.....kkkkkkkkkkkk...'
].join('/'),leaf);
const tongue=rect(18,8,4,1,'#c33a2a')+rect(22,7,1,1,'#c33a2a')+rect(22,9,1,1,'#c33a2a');
const appleArt=sprite('...........kkk./......kk..kllk./......kakkggkk./.......kakkk.../...kkkkakkkk.../..krrrkkrrrrk../.krwwoorroorok./.krwoorrrrorrk./.kororrrrrrrrk./.korrrrrrrrrdk./.krrrrrrrrrddk./..krrrrrrrddk../..kddrrrrdddk../...kdddddddk.../....kkk.kkk....',{k:'#702f24',a:'#9b542b',r:'#f84137',o:'#ff8660',d:'#bf2932',w:'#fff2a1',l:'#9ec94b',g:'#3c8947'});
const cactus=sprite('......kkk...../.....kllgk..../.....kyggk..../.....kllsk..../.....klgsk..../.kk..klgsk..../klgk.klgsk.kk./kygk.klgskklgk/klgk.klgskklgk/klgk.klgskklsk/klgkkklgskklsk/klggglggskglsk/.ksssllgsggsk./..kkkklgsssk../.....klgskk.../.....klgsk..../.....klgsk..../.....klgsk..../.....kgssk..../.....ksssk....',leaf);
const grass=sprite('....l...../g...l..g../.l.sl.g..l/.g.gsg..g./..sgsggs../...sss....',leaf);
const rock=sprite('...rrrrr.../..rtttttr../.rtwwttttr./.rtttaaaaar/raaaaaadddr/.rdddddddr./..rrrrrrr..',{r:'#ab593a',t:'#f19a56',a:'#db7040',d:'#bd5433',w:'#ffc775'});
const flower=sprite('..rr../.rppr./rpyypr/.rppr./..rr../l.g..l/.gggl./..sg..',leaf);
const sun='#fff4a6';
const glyph=(x,y,t,size=6,fill='#733720')=>`<text x="${x}" y="${y}" font-family="DejaVu Sans Mono,monospace" font-weight="bold" font-size="${size}" text-anchor="middle" fill="${fill}">${t}</text>`;
function scenery(){
 let seed=127;
 const random=n=>{seed=seed*16807%2147483647;return seed%n};
 let b='';
 function box(...p){b+=rect(...p)}
 box(-1200,-1500,2800,1850,'#ffb465');
 box(-300,10,880,19,'#ffbd73');box(-300,25,880,18,'#ffcd81');
 for(let i=-16;i<=16;i++){const w=Math.round(Math.sqrt(270-i*i));box(178-w,24+i,2*w,1,sun)}
 for(const [x,y,k] of [[11,10,1],[98,22,.75],[209,7,1.1],[142,28,.64],[185,20,.62]]){
  b+=group(x,y,rect(0,6,47,2,'#ffedb4')+rect(7,4,33,2,'#ffedb4')+rect(13,2,12,2,'#ffedb4')+rect(15,0,7,2,'#ffedb4')+rect(30,2,5,2,'#ffedb4')+rect(49,6,6,2,'#ffedb4'),k)
 }
 for(let x=-250;x<550;){
  const w=4+random(15),y=32+random(10);box(x,y,w,17,'#ec8854');x+=w;
 }
 function mesa(x,y,w){
  const height=53-y;
  for(let j=0;j<height;j++){
   const off=j<2?2:j<7?0:j<height*.6?3:2-Math.floor((j-height*.6)/2)*3;
   box(x+off,y+j,w-2*off,1,j<2?'#ffb75c':j<5?'#e56e3b':'#c05238');
   if(j>2)box(x+off,y+j,Math.round((w-2*off)*.53),1,j<7?'#d96034':'#e87540');
  }
  for(let i=4;i<w-3;i+=4)box(x+i,y+7,2,random(Math.max(1,height-7)),i<w/2?'#f99847':'#a94636');
 }
 for(const v of [[-5,23,23],[21,31,20],[56,15,28],[85,30,10],[115,37,17],[205,29,19],[235,15,15],[253,25,38]])mesa(...v);
 box(-300,47,880,500,'#ed974d');
 box(-300,49,880,4,'#ffc565');box(-300,53,880,4,'#f9b359');
 box(-300,57,880,180,'#f7b65f');box(-300,237,880,7,'#ef9f50');
 for(let i=0;i<620;i++)box(random(370)-45,54+random(244),1+random(5),1,random(2)?'#ffd17a':'#d68444');
 for(let i=0;i<80;i++)box(random(300)-10,44+random(9),random(8)+2,1,'#ffca73');
 function plant(x,y,s,art=cactus){
  box(x-3,y+Math.round((art===cactus?19:art===rock?6:5)*s),Math.ceil(15*s),2,'#ce703d');
  b+=group(x,y,art,s)
 }
 for(const v of [[4,30,1.55],[30,45,.8],[262,36,1.15],[233,47,.53],[147,45,.6]])plant(...v);
 for(const x of [1,10,21,34,41,49,53,149,240,255,262,271,275])plant(x,53+random(6),.5+random(5)/10,grass);
 for(let i=0;i<24;i++)plant(i*12+random(5),236+random(26),.65+random(7)/10,i%3===0?rock:grass);
 for(const v of [[3,218,2.1],[26,229,1.1],[253,208,2],[235,236,1.2],[269,244,2.8],[-15,245,2.8]])plant(...v);
 for(const v of [[13,249,2],[20,261,1.4],[222,257,2.4],[238,251,1.7],[60,242,1],[179,252,1],[111,239,1]])plant(...v,rock);
 for(const x of [23,29,68,71,100,124,186,211,219,251,259])plant(x,243+random(17),1,flower);
 for(let x=-40;x<320;x+=4){
  const y=276+Math.round(9*Math.sin(x/22))+random(4);
  box(x,y,4,150,'#d77540');box(x,y,4,2,'#ffb452');
  box(x,y+3,4,5+random(9),'#bc5634');
  if(random(3)===0)b+=group(x,y-5,grass);
 }
 box(-1200,298,2800,1500,'#d77540');
 // Board edges and planks
 box(68,76,192,156,'#bc6334');box(68,74,192,155,'#e28a40');box(68,73,192,3,'#ffde8a');
 for(let i=0;i<5;i++){
  for(let j=0;j<6;j++){
   const x=74+j*30,y=76+i*30;
   box(x,y,30,30,(i+j)%2?'#ffd880':'#ffe59c');
   for(let k=0;k<8;k++)box(x+2+random(24),y+3+random(24),1+random(2),1,(i+j)%2?'#f4bb63':'#ffce78');
  }
  const y=76+i*30;
  box(32,y+23,31,2,'#dd8743');box(35,y+21,25,2,'#ba6b34');
 }
 return b;
}
function markers(samples,cols){
 let b='';
 cols.forEach((v,j)=>{
  let x=89+j*30;
  b+=rect(x-2,66,4,9,'#98472d')+rect(x-11,58,22,13,'#904326')+rect(x-10,57,20,12,'#fcbe68')+rect(x-10,57,20,1,'#ffeb99')+glyph(x,66,v,7);
 });
 samples.forEach((v,i)=>{const y=91+i*30;b+=glyph(17,y+2,'x='+v,6.8)});
 return b;
}
function board(samples,targets,cols){
 const rows=samples.map((v,i)=>{
  const y=91+30*i,x=89+cols.indexOf(targets[i])*30;
  return `<g class="rowArt" data-i="${i}"><rect x="0" y="${y-15}" width="260" height="30" fill="transparent"/><title>Input ${v}, target ${targets[i]}</title>
   <g id="fruit${i}" class="fruit">${rect(x-7,y+8,15,2,'#e2a04b')+group(x-8,y-9,appleArt,1.12)}</g>
   <g class="mover" id="s${i}"><g class="breathing" style="animation-delay:-${i*.43}s">${group(34,y-12,snakeArt,1.24)}<g class="tongue">${group(34,y-12,tongue,1.24)}</g></g></g>
   <g id="flag${i}"></g></g>`;
 }).join('');
 return markers(samples,cols)+rows;
}
if(typeof module!=='undefined')module.exports={scenery,board,snakeArt,appleArt};
