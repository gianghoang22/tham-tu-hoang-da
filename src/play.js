const key='thamtuhoangda.v2';
const fresh=()=>({ch:0,phase:0,decisions:[],strips:[],rides:[],tape:[],pieces:[2,0,3,1],pick:-1,witness:-1,flips:[],seq:[],route:[],dials:[0,0,0],turn:1,mirror:true,solved:false,hints:0,choice:null});
const integer=(x,lim)=>Number.isInteger(x)&&x>=0&&x<lim;
const indexes=(v,l)=>Array.isArray(v)&&v.every(x=>integer(x,l))&&new Set(v).size===v.length;
function valid(s){
 return s&&integer(s.ch,10)&&integer(s.phase,5)&&Array.isArray(s.decisions)&&s.decisions.every(x=>integer(x,2))&&s.decisions.length>=s.ch+Number(s.ch<9&&s.phase>=3)&&s.decisions.length<=Math.min(9,s.ch+1)&&indexes(s.strips,7)&&indexes(s.rides,6)&&s.rides.length<=2&&indexes(s.tape,4)&&indexes(s.pieces,4)&&s.pieces.length===4&&integer(s.pick+1,5)&&integer(s.witness+1,4)&&indexes(s.flips,3)&&indexes(s.seq,3)&&s.seq.every(i=>s.flips.includes(i))&&indexes(s.route,9)&&s.route.length<=4&&Array.isArray(s.dials)&&s.dials.length===3&&s.dials.every(x=>integer(x,10))&&integer(s.turn,4)&&typeof s.mirror==='boolean'&&typeof s.solved==='boolean'&&integer(s.hints,3)&&(s.choice===null||integer(s.choice,3)&&s.ch===9);
}
let feedback='',returnBtn=null,dialogPage='',warning='';
function readSave(){
 try{
  const data=localStorage.getItem(key);
  if(data){const v=JSON.parse(data);if(indexes(v.unlocked,3))unlocked=v.unlocked;
  if(valid(v.state))state=v.state;else if(v.state)warning='Không đọc được lần lưu cũ. Hãy bắt đầu chuyến đi mới.';}
  localStorage.setItem(key+'.check','1');localStorage.removeItem(key+'.check');
 }catch(e){if(e instanceof SyntaxError)warning='Không đọc được lần lưu cũ. Hãy bắt đầu chuyến đi mới.';else canSave=false}
 if(!canSave)warning='Trình duyệt đang chặn lưu. Tiến độ chỉ còn khi thẻ này mở.';
 if(warning)toast(warning);
}
function save(){
 if(!canSave)return;
 try{localStorage.setItem(key,JSON.stringify({state,unlocked}))}catch(e){canSave=false;toast('Không lưu được trên máy. Hãy giữ thẻ này mở để tiếp tục chơi.')}
}
function poemPage(name=''){
 if(state.choice!==null){
   const windowSketch='<svg class="windowSketch" aria-label="Nét bút chì vẽ ô cửa mở ra sa mạc" role="img" viewBox="0 0 220 160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M42 139 45 17l138 3-2 118-145-1m10-2-1-113 134-1v117M110 20v117M50 70h131M44 18 14 40l-2 110 30-14M181 22l26 21v105l-26-12M18 73l23-7m146 3 15 10M26 35l-2 107m173-109-1 108"/><path d="M42 110l24-18 15 11 8-5 29 18 36-27 8 4 18-17M45 116h134m-60 0-17 21m22-21 19 18M65 46q13-1 18 6 2-8 15-10m-3-9 6 3 5-6M65 119v-14m0 8q-7 0-7-6m8 3q6 1 6-8"/><circle cx="137" cy="59" r="18"/><path stroke-width="1" d="M33 130l15-7m-14-8 6-4m135 11 11 6m-8 0 5 5M50 78l21-6m-23 13 9-4m-11 9 24-12m-32 60-9 4m44-24 18-1m-33 7 15-2m68-2 20-1m-4 6h16m-43-12 33-19M50 107l14-11M127 84l31-8"/></svg>';
   const printing=state.choice===2?'<div class="unprinted">'+windowSketch+'<p>Con đường bắt đầu ở bậu cửa.</p></div>':'<div class="poetry"><p>'+poem+'</p><div class="nameLine">'+(state.choice===1?name:'')+'</div></div>';
   return '<section class="paper newspaper"><div class="masthead inked">El Viajero</div><div class="edition micro"><span>México, D.F.</span><span>Số cuối</span><span>01.01.1997</span></div>'+printing+'<div class="folio">◆ &nbsp; 17 &nbsp; ◆</div></section>';
 }
 return '<section class="paper poem">'+topPaper('Bản in thử','217')+'<div class="poetry"><div class="artMark">'+mark+'</div><p>'+poem+'</p><div class="nameLine">'+name+'</div></div></section>';
}
function finale(){
 if(state.choice===null)return '<section class="story choices"><p class="kicker">'+mark+'Mexico · 23:50</p><h2 class="display inked" tabindex="-1">Dòng để trống</h2><p>Thợ sắp chữ đợi ở đầu dây. Không có bằng chứng nào cho thấy bài thơ là của Cesárea. Bên lề trang giấy, bốn chữ vẫn còn đó. <i>Xin để trống tên.</i></p><div class="options">'+endings.map((e,i)=>btn('choose:'+i,e.choice+icon('next',19))).join('')+'</div></section>'+poemPage();
 const e=endings[state.choice];
 return '<section class="story finish"><p class="kicker">'+mark+'Kết cục '+roman[state.choice]+' / III</p><h2 class="display inked" tabindex="-1">'+e.name+'</h2><p>'+e.text+'</p><blockquote>'+e.last+'</blockquote><div class="endActions">'+mainBtn('letters','Đọc thư')+btn('rewind','Chọn lại','ghost')+'</div></section>'+poemPage(e.tag);
}
function updateBoard(act,arg){
 const id=arg===undefined?act:act+':'+arg;
 const b=$('#board');
 const el=document.activeElement;
 const old=el?.closest('.photo');const index=old?.dataset.act;
 const selected=old?.classList.contains('turned');
 b.innerHTML=board();
 let target=b.querySelector('[data-act="'+id+'"]');
 if(target?.disabled){
   target=b.querySelector('button:not(:disabled)');
 }
 if(act==='photo'&&target&&!selected&&index===id&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   target.querySelector('.flip').animate([{transform:'rotateY(0deg)'},{transform:'rotateY(180deg)'}],{duration:320,easing:'ease-out'});
 }
 target?.focus({preventScroll:true});
}
function popup(which,title,body,footer=''){
 dialogPage=which;
 if(!modal.open)returnBtn=document.activeElement;
 modal.innerHTML=btn('close',icon('close',24),'close','aria-label="Đóng"')+'<h2 id="mod-title" class="display" tabindex="-1">'+title+'</h2><div class="modalBody">'+body+'</div><div class="modalFoot">'+(footer||btn('close','Đã hiểu'+icon('check',19),'darkbtn'))+'</div>';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('#mod-title').focus({preventScroll:true});
}
function closePopup(){
 if(modal.open)modal.close();
 if(returnBtn?.isConnected)returnBtn.focus({preventScroll:true});
 returnBtn=null;dialogPage='';
}
modal.addEventListener('cancel',e=>{e.preventDefault();closePopup()});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const b=modal.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePopup();
});
document.addEventListener('keydown',e=>{
 if(!modal.open&&page==='game'&&state.ch<9&&!state.solved&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  if(e.key==='ArrowLeft'){e.preventDefault();action('prev');return}
  if(e.key==='ArrowRight'&&state.phase!==2&&state.phase!==4){e.preventDefault();action('turnPage');return}
 }
 if(e.key==='Escape'&&!modal.open&&page==='game'&&!document.fullscreenElement){action('menu')}
});
function showHint(){
 const c=chapters[state.ch];
 popup('hint','Gợi ý '+state.hints+' / 2','<p>'+c.hint[state.hints-1]+'</p>',(state.hints===1?btn('hint2','Thêm gợi ý','reset'):'')+btn('close','Thử lại'+icon('next',19),'darkbtn'));
}
function collection(){
 popup('collection','Ba kết cục',endings.map((e,i)=>'<div class="entry"><b>'+roman[i]+'. '+(unlocked.includes(i)?e.name:'Chưa mở')+'</b>'+(unlocked.includes(i)?'<p>'+e.text+'</p><p><i>'+e.last+'</i></p>':'')+'</div>').join(''),btn('close','Đóng','darkbtn'));
}
function action(act,arg){
 const c=state&&chapters[state.ch];
 switch(act){
 case 'turnPage':if(state.phase<4&&state.phase!==2){state.phase++;save();sound.fx('page');render()}break;
 case 'prev':if(state.phase>0&&!state.solved){state.phase--;save();sound.fx('page');render()}break;
 case 'respond':state.decisions[state.ch]=Number(arg);state.phase=3;save();sound.fx('pencil');render();break;
 case 'letters':letter();break;
 case 'review':review(Number(arg));break;
 case 'begin':case 'new':
    closePopup();state=fresh();save();sound.fx('page');render();if(!canSave)toast('Tiến độ chỉ được giữ trong thẻ này.');break;
 case 'continue':sound.fx('page');render();break;
 case 'restart':
   popup('restart','Chơi lại từ đầu?','<p>Lượt chơi hiện tại sẽ được thay bằng một chuyến đi mới. Các kết cục đã mở vẫn được giữ lại.</p>',btn('close','Hủy','reset')+btn('new','Chơi lại','darkbtn'));break;
 case 'menuLetter':closePopup();case 'menu':sound.fx('page');menu();$('.actions button').focus({preventScroll:true});break;
 case 'about':sound.fx('page');popup('about','Về trò chơi',introInfo);break;
 case 'guide':sound.fx('page');popup('guide','Cách chơi',guide+'<p class="saveNote">'+(canSave?'Tiến độ tự lưu trên trình duyệt này. Mở lại cùng tệp và chọn “Tiếp tục” để chơi tiếp.':'Trình duyệt đang chặn lưu. Hãy giữ thẻ này mở để tiếp tục chơi.')+'</p>');break;
 case 'notes':sound.fx('page');notebook();break;
 case 'collection':sound.fx('page');collection();break;
 case 'hint':case 'hint2':
   state.hints=act==='hint'?1:2;save();sound.fx('page');showHint();break;
 case 'close':closePopup();sound.fx('tap');break;
 case 'advance':
   if(!state.solved)return;
   state.ch++;state.phase=0;state.solved=false;state.hints=0;save();sound.fx('page');render();break;
 case 'choose':
   state.choice=Number(arg);if(!unlocked.includes(state.choice))unlocked.push(state.choice);save();render();sound.fx('ok');break;
 case 'rewind':
   state.choice=null;save();sound.fx('page');render();break;
 default:if(c&&!state.solved)interact(act,arg);
 }
}
readSave();
