(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const menu=$('#menu-toggle'),nav=$('#workshop-nav');
function openMenu(on){nav.classList.toggle('show',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>openMenu(!nav.classList.contains('show'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){openMenu(false);menu.focus()}});

for(const filter of all('[data-cat]'))filter.onclick=()=>{
 all('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===filter));
 const type=filter.dataset.cat;
 for(const card of all('[data-group]'))card.hidden=type!=='全部'&&type!==card.dataset.group;
 $('#count').textContent=all('[data-group]:not([hidden])').length+' 件作品';
};

const panels=all('[data-panel]');
function switchTo(name){
 for(const button of panels){
  const yes=button.dataset.panel===name;
  button.setAttribute('aria-pressed',yes);
  document.getElementById(button.dataset.panel).hidden=!yes;
 }
}
panels.forEach(button=>button.onclick=()=>{
 switchTo(button.dataset.panel);history.replaceState(null,'','#'+button.dataset.panel);
});
function visit(hash){
 const id=hash.slice(1),target=document.getElementById(id);
 if(!target)return;
 if(id==='drive'||id==='treaty')switchTo(id);
 if(target.tagName==='DETAILS')target.open=true;
 if(id==='drive'||id==='treaty'||target.tagName==='DETAILS')
  requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.ctrlKey&&!e.metaKey)visit(a.hash);
});
window.addEventListener('hashchange',()=>visit(location.hash));
visit(location.hash);
const score=$('#score'),west=$('#west'),east=$('#east');
function treaty(){
 const points=Number(score.value),territory=west.checked||east.checked;
 $('#score-val').value=points;
 for(const el of [east,west])$('#'+el.id+'-flag').classList.toggle('off',!el.checked);
 const why=[];
 if(points<100)why.push('还差 '+(100-points)+' 战争分数');
 if(territory)why.push('罗马一方仍有周边领地');
 $('#verdict').textContent=why.length?'暂时不能签。'+why.join('，')+'。':'条件已满足！可以选择「割让君士坦丁堡」条款。';
 $('#verdict').classList.toggle('done',why.length===0);
}
for(const el of [score,west,east])el.addEventListener('input',treaty);
treaty();

const levels=[
 ['S..#...C','.#.#.##.','.#...#..','...#..F#','##..#...'],
 ['C#...#F.','.#.#.##.','...#....','##..###.','S..#....'],
 ['..#...#C','.#..#.#.','.F.#..#.','##.#.#..','S..#...#']
].map(a=>a.join(''));
const symbols={
 '#':'<path fill="#c78955" d="M6 13L25 4l19 9v25l-19 8L6 38Z"/><path fill="#f0c082" d="M6 13l19-9 19 9-19 8Z"/><path d="M25 21v25M15 9l19 8v8" fill="none"/>',
 F:'<rect fill="#e4a52e" x="8" y="14" width="34" height="29" rx="5"/><path d="M9 23h32M13 14V9h24v5" fill="#fff6bf"/><path d="M20 31l5-3 5 3v5l-5 3-5-3Z" fill="#fff6cf"/>',
 C:'<path d="M7 19L8 6l12 7q5-2 10 0L42 6l1 13C59 49-9 49 7 19Z" fill="#efae65"/><ellipse stroke="none" cx="25" cy="31" rx="12" ry="8" fill="#fff6d9"/><path d="M14 23h4m14 0h4m-13 6h4m-8 3q3 3 6-2 3 5 6 2M2 29h8m30 0h8" fill="none"/>',
 R:'<g fill="#294944"><rect x="3" y="16" width="7" height="19" rx="3"/><rect x="40" y="16" width="7" height="19" rx="3"/></g><rect x="10" y="12" width="30" height="27" rx="6" fill="#67b2b2"/><path d="M25 6v6M18 33h14"/><circle cx="25" cy="6" r="3" fill="#d65936"/><circle cx="19" cy="22" r="4" fill="white"/><circle cx="31" cy="22" r="4" fill="white"/>'
};
const svg=(k,c)=>`<svg aria-hidden="true" class="${c}" viewBox="0 0 50 50" stroke="#31281f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${symbols[k]}</svg>`;
let level=0,x,y,taken,done,steps,trail,board,record;
const cells=Array.from({length:40},()=>$('#floor').appendChild(document.createElement('div')));
const key=()=> 'punpun-delivery-'+level;
const pad=v=>String(v).padStart(2,'0');
function draw(msg){
 cells.forEach((c,i)=>{
  const here=i===y*8+x,s=board[i];
  c.className='tile'+(trail.has(i)?' trail':'');
  c.innerHTML=here&&!done?svg('R','rover'):s==='#'?svg('#','box'):s==='C'?svg('C','kit'):s==='F'&&!taken?svg('F','snack'):'';
 });
 $('#steps').textContent=pad(steps);
 $('#position').textContent=done?'送达！':taken?'已取货 · 去找胖胖':'空车 · 去拿冻干';
 $('#best').textContent=record?'最佳 '+record+' 步':'本关暂无记录';
 $('#route').textContent=msg;$('#route').classList.toggle('done',done);
 $('#next').textContent=done?'下一关 →':'换一关 →';
}
function reset(){
 board=levels[level];const start=board.indexOf('S');
 x=start%8;y=Math.floor(start/8);taken=done=false;steps=0;trail=new Set();
 record=null;try{record=Number(localStorage.getItem(key()))||null}catch{}
 $('#level').textContent=pad(level+1)+' / '+pad(levels.length);
 draw('第 '+(level+1)+' 关。橙色小车准备好了，等你发车。');
}
function move(dir){
 if(done)return;
 const tx=x+[0,-1,0,1][dir],ty=y+[-1,0,1,0][dir],n=ty*8+tx;
 const button=$('[data-move="'+dir+'"]');
 button.classList.add('press');setTimeout(()=>button.classList.remove('press'),130);
 if(tx<0||tx>7||ty<0||ty>4||board[n]==='#'){draw('前面过不去，换个方向试试。');return}
 if(board[n]==='C'&&!taken){draw('车里还是空的，先去拿金色的冻干。');return}
 trail.add(y*8+x);x=tx;y=ty;steps++;
 if(board[n]==='C'){
  done=true;
  const best=!record||steps<record;
  if(best){record=steps;try{localStorage.setItem(key(),String(record))}catch{}}
  draw('喵！'+steps+' 步送达。'+(best?'本关新纪录！':'胖胖已经开饭了。'));return;
 }
 if(board[n]==='F'&&!taken){taken=true;draw('拿到冻干了，送到猫咪头像那里。');return}
 draw(taken?'带着冻干去找胖胖。':'沿着空地走，去拿金色的冻干。');
}
all('[data-move]').forEach(b=>b.onclick=()=>move(+b.dataset.move));
$('#next').onclick=()=>{level=(level+1)%levels.length;reset()};
$('#reset').onclick=reset;
reset();
let swipe;
const boardEl=$('#floor');
boardEl.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse')return;
 swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
 boardEl.setPointerCapture(e.pointerId);
});
boardEl.addEventListener('pointercancel',()=>{swipe=null});
boardEl.addEventListener('pointerup',e=>{
 if(!swipe||e.pointerId!==swipe.id)return;
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
 swipe=null;
 if(Math.max(Math.abs(dx),Math.abs(dy))>=16)move(Math.abs(dx)>Math.abs(dy)?dx<0?1:3:dy<0?0:2);
});
const viewer=$('#viewer');
document.addEventListener('keydown',e=>{
 if(viewer.open||$('#drive').hidden||e.metaKey||e.altKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 const r=$('#floor').getBoundingClientRect();
 if(r.top<0||r.bottom>innerHeight)return;
 const dir={arrowup:0,w:0,arrowleft:1,a:1,arrowdown:2,s:2,arrowright:3,d:3}[e.key.toLowerCase()];
 if(dir!==undefined){e.preventDefault();move(dir)}
});
const prints=all('.snap');let photo=0;
function showPhoto(idx){
 photo=(idx+prints.length)%prints.length;
 const b=prints[photo],im=b.querySelector('img'),large=viewer.querySelector('img');
 large.src=im.src;large.alt=im.alt;
 $('#caption').textContent=b.querySelector('span').lastChild.textContent+' · '+(photo+1)+' / '+prints.length;
 if(!viewer.open)viewer.showModal();
}
prints.forEach((b,i)=>b.onclick=()=>showPhoto(i));
$('#previous').onclick=()=>showPhoto(photo-1);$('#forward').onclick=()=>showPhoto(photo+1);
$('#dismiss').onclick=()=>viewer.close();
viewer.onkeydown=e=>{if(e.key==='ArrowRight')showPhoto(photo+1);if(e.key==='ArrowLeft')showPhoto(photo-1)};
viewer.onclick=e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
let startX;
viewer.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
viewer.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>54)showPhoto(photo+(dx<0?1:-1))},{passive:true});
})();