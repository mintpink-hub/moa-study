/* Layout controls and pointer-based library ordering. */
function moaBindBookGrip(grip,card,book,drop,swap,fail){
 let pointer=null,target=null,frame=0,y=0,x=0;
 function clear(){cancelAnimationFrame(frame);frame=0;card.classList.remove('moaDragging');document.querySelectorAll('.moaDropTarget').forEach(el=>el.classList.remove('moaDropTarget'));}
 function update(){if(pointer===null)return;const edge=70;if(y<edge)window.scrollBy(0,-12);else if(y>innerHeight-edge)window.scrollBy(0,12);const hit=document.elementFromPoint(x,y)?.closest(card.classList.contains('libraryFolder')?'.libraryFolder':'.libraryBook');if(hit!==card&&hit?.dataset.bookId){target=hit;document.querySelectorAll('.moaDropTarget').forEach(el=>el.classList.remove('moaDropTarget'));hit.classList.add('moaDropTarget')}else if(hit===card){target=null;document.querySelectorAll('.moaDropTarget').forEach(el=>el.classList.remove('moaDropTarget'))}frame=requestAnimationFrame(update)}
 grip.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return;e.preventDefault();e.stopPropagation();pointer=e.pointerId;x=e.clientX;y=e.clientY;target=null;grip.setPointerCapture(pointer);card.classList.add('moaDragging');update()});
 grip.addEventListener('pointermove',e=>{if(e.pointerId===pointer){x=e.clientX;y=e.clientY}});
 function finish(e,commit){if(e.pointerId!==pointer)return;const dest=target?.dataset.bookId;pointer=null;target=null;clear();if(commit&&dest)drop(book.id,dest).catch(fail)}
 grip.addEventListener('pointerup',e=>finish(e,true));grip.addEventListener('pointercancel',e=>finish(e,false));grip.addEventListener('lostpointercapture',e=>finish(e,false));grip.addEventListener('dragstart',e=>e.preventDefault());
 grip.addEventListener('keydown',e=>{if(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();swap(book,['ArrowUp','ArrowLeft'].includes(e.key)?-1:1).catch(fail)}});
}
(()=>{const toggle=document.getElementById('moaSideToggle'),main=document.getElementById('main');let closed=false;try{closed=localStorage.getItem('moa-sidebar-closed')==='1'}catch{}function apply(){document.body.classList.toggle('moaSideClosed',closed);toggle.textContent=closed?'❯':'❮';toggle.setAttribute('aria-expanded',String(!closed));toggle.setAttribute('aria-label',closed?'메뉴 펼치기':'메뉴 접기')}apply();toggle.onclick=()=>{closed=!closed;apply();try{localStorage.setItem('moa-sidebar-closed',closed?'1':'0')}catch{}};
 for(const side of ['right']){
  const rail=document.createElement('div');rail.className='moaScrollRail '+side;rail.setAttribute('aria-label','학습 노트 이동');
  for(const [symbol,label,dir] of [['↑','위로 이동 (길게: 맨 위)',-1],['⌂','홈 화면',0],['↓','아래로 이동 (길게: 맨 아래)',1]]){
   const b=document.createElement('button');b.type='button';b.textContent=symbol;b.setAttribute('aria-label',label);b.title=label;rail.append(b);
   if(!dir){b.onclick=()=>{go('홈');window.scrollTo(0,0)};continue}
   b.onclick=()=>window.scrollTo({top:dir<0?0:document.scrollingElement.scrollHeight,behavior:'smooth'});

  }document.body.append(rail)
 }
 const dock=()=>{const e=document.getElementById("moaExtras"),a=document.querySelector("aside");if(e&&a&&e.parentNode!==a)a.prepend(e)};document.addEventListener("DOMContentLoaded",dock);dock(); const refresh=()=>{dock();const note=!!main.querySelector('.mdDoc');document.body.classList.toggle('moaNoteOpen',note);const max=document.scrollingElement.scrollHeight-innerHeight;document.body.classList.toggle('moaRailVisible',note&&max>0&&scrollY>=max/2);const down=document.querySelector(".moaScrollRail button:last-child");if(down)down.disabled=max-scrollY<=2};window.addEventListener('scroll',refresh,{passive:true});window.addEventListener('resize',refresh);new MutationObserver(refresh).observe(main,{childList:true,subtree:true});refresh();})();
