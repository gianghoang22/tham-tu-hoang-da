const photoOrder=[2,0,1], hours=['20:10','21:35','23:50'],letters=['SO','NO','RA'];
function photos(){
 const all=state.flips.length===3,selected=state.seq;
 return '<div class="photos">'+photoOrder.map((i,pos)=>{
   const back=state.flips.includes(i),n=selected.indexOf(i)+1;
   const desc=!back?['Hai người ngồi bên cửa sổ','Một người ngồi một mình','Hai chiếc ghế trống'][i]+'. Lật ảnh':hours[i]+', '+letters[i]+(all?(n?', thứ '+n+'. Bỏ chọn':'. Chọn ảnh'):'');
   return btn('photo:'+i,'<span class="flip"><span class="front">'+cafePhoto(i)+'<span>Quito &nbsp;•&nbsp; 75</span></span><span class="back"><span class="stamp">'+hours[i]+'</span><span class="letters">'+letters[i]+'</span></span></span>'+(n?'<span class="number">'+n+'</span>':''),'photo pic'+pos+(back?' turned':'')+(n?' chosen':''),'aria-label="'+desc+'"'+(all?' aria-pressed="'+!!n+'"':''));
 }).join('')+'</div><div class="photoRow">'+[0,1,2].map(i=>'<span>'+(letters[selected[i]]||'··')+'</span>').join('')+'</div>';
}
const towns=['Đồi đá','Nhà thờ','Giếng cạn','Nhà ga','Cây cầu','Nhà in','Cối xay','Quán trọ','Trạm xăng'];
const figures=[
 'M2 24 12 8l5 7L23 4l12 20H2L12 8m5 7-5 9M8 15l4 1 2-3m6-3 3 2 3-2',
 'M3 24h30M8 24V14l10-7 10 7v10M5 16l13-9 13 9M15 24v-6a3 3 0 0 1 6 0v6M18 7V1m-3 2h6',
 'M7 24h22v-8H7zM10 16V9m16 7V9M5 9l13-7 13 7zM16 9v5h4v-2h-4',
 'M9 19V6q0-4 9-4t9 4v13H9zm0-7h18M18 6v6M9 6h18M13 19l-5 6m15-6 5 6M12 23h12M13 15h1m8 0h1',
 'M2 14h32M5 14V9m26 5V9M1 9h34M10 9v5m6-5v5m6-5v5m5-5v5M6 23v-9m24 9v-9M6 22c4-10 20-10 24 0M1 24q2-2 5 0t5 0 5 0 5 0 5 0 5 0 4 0',
 'M4 24V11l9-5v6l9-5v6h3l1-11h4l1 11v11zM9 17h2v2H9zm7 0h2v2h-2zm8 7v-7h3v7',
 'M11 24l4-14h6l4 14H11M16 24v-5h4v5M18 10l-8-8-2 4 10 4 8-8 2 4-10 4 9 8 2-4-11-4-9 8-2-4 11-4z',
 'M5 24V10h26v14zM3 10l4-7h22l4 7zM15 24V14h6v10m-12-9h2v3H9zm16 0h2v3h-2z',
 'M7 24V4q0-2 2-2h10q2 0 2 2v20M5 24h18M10 6h8v6h-8zM21 14c7 0 0 8 6 8q2 0 2-3V9l-5-4m5 8-3-2V7'
];
const connected=(a,b)=>Math.abs(a-b)===3||Math.abs(a-b)===1&&Math.floor(a/3)===Math.floor(b/3);
function mapBoard(){
 const seq=[7,...state.route];
 const places=towns.map((name,i)=>[18+(i%3)*32,15+Math.floor(i/3)*33]);
 const point=i=>places[i].map(v=>v*6).join(',');
 let routes='',decor='';
 for(let i=0;i<9;i++){
   for(let j=i+1;j<9;j++)if(connected(i,j))routes+='<path d="M'+point(i)+'L'+point(j)+'"/>';
 }
 for(let i=0;i<34;i++){
   let x=i*99%581+4,y=i*53%481+27;
   decor+='<path d="M'+x+' '+y+'l6-12 3 6 5-8 10 14m-15-6-4 6m7-10 5 8"/>';
 }
 return '<div class="chart"><svg aria-hidden="true" viewBox="0 0 600 600" preserveAspectRatio="none"><defs><pattern id="grid" width="32" height="40" patternUnits="userSpaceOnUse"><path d="M32 0H0V40" fill="none" stroke="#714823" opacity=".19"/></pattern></defs><rect width="600" height="600" fill="url(#grid)"/><g fill="none" stroke-width="1.5"><g stroke="#975836" opacity=".36">'+decor+'</g><path d="M260 -12C444 53 164 110 275 185S396 364 235 421 363 552 312 611" stroke="#367271" stroke-width="13" opacity=".32"/><g stroke="#593b26" stroke-width="3.5" stroke-dasharray="8 5" opacity=".85">'+routes+'</g><polyline points="'+seq.map(point).join(' ')+'" stroke="#bc331c" stroke-width="7"/></g></svg><div class="north">B<span>↑</span></div>'+
 towns.map((name,i)=>{let no=seq.indexOf(i);return btn('map:'+i,'<svg viewBox="0 0 36 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+figures[i]+'"/></svg><span>'+name+'</span>'+(no>0?'<i>'+no+'</i>':''),'stop'+(no>=0?' visited':'')+(seq.at(-1)===i?' current':''),'style="left:'+places[i][0]+'%;top:'+places[i][1]+'%" aria-label="'+name+', hàng '+(Math.floor(i/3)+1)+', cột '+(i%3+1)+(i===7?', điểm đầu':no>0?', chặng '+no:'')+'"');}).join('')+'</div>';
}
const symbols=[
 [6,'M4 21l8-9h10l8 9h10l8-9h11l8 9h11','đường gấp bậc'],
 [1,'M4 17q9-21 18 0t18 0 18 0 18 0','sóng tròn'],
 [9,'M5 24Q22-6 40 24 57-6 76 24','hai vòng cung'],
 [7,'M4 26 16 6l12 20L40 6l12 20 12-20 12 20','răng cưa'],
 [2,'M4 16H76','đường thẳng']
];
function lockBoard(){
 return '<div class="samples">'+symbols.map(([n,path,name])=>'<span aria-label="'+name+' là '+n+'"><svg viewBox="0 0 80 32" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'+n+'</span>').join('')+'</div>'+
 '<div class="lock">'+state.dials.map((v,i)=>'<div class="roller">'+btn('inc:'+i,icon('up',25),'','aria-label="Tăng số thứ '+(i+1)+'"')+'<b>'+v+'</b>'+btn('dec:'+i,icon('down',25),'','aria-label="Giảm số thứ '+(i+1)+'"')+'</div>').join('')+'</div>';
}
const grilleWords=['GIÓ','HÃY','XIN','MƯA','ĐỂ','ĐỪNG','CỨ','BỎ','QUÊN','LẠI','TRỐNG','GHI','THƠ','TÊN','TÔI','AI'];
function transformPos(i){
 let x=i%4,y=Math.floor(i/4);
 if(state.mirror)x=3-x;
 for(let r=0;r<state.turn;r++)[x,y]=[3-y,x];
 return x+y*4;
}
function holes(){return [2,4,10,13].map(transformPos).sort((a,b)=>a-b)}
function gridBoard(){
 const t=state.turn;const hue=state.mirror?-1:1;const pos=transformPos(0);
 const expose=holes();
 return '<div class="grille" aria-label="Mũi tên hướng '+['lên','sang phải','xuống','sang trái'][t]+', vết cà phê ở góc '+['trên trái','trên phải','dưới trái','dưới phải'][Number(pos>4)*2+Number(!!(pos%4))]+'"><span class="plate" style="transform:rotate('+t*90+'deg) scaleX('+hue+')"><span class="stain"></span><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 18 16 2l14 16-14-6zM14 9l4 0-1 22h-2z" fill="currentColor"/></svg></span>'+
 grilleWords.map((w,i)=>'<span class="tile'+(expose.includes(i)?' open':'')+'">'+(expose.includes(i)?w:'')+'</span>').join('')+'</div>'+
 '<div class="spin">'+btn('turn',icon('rotate')+'Xoay 90°','')+btn('mirror','<svg width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path d="M9 4 2 19h7zM15 4l7 15h-7zM12 2v20" stroke-dasharray="50 1"/></svg>Lật mặt','')+'</div>';
}
const boards=[photos,mapBoard,lockBoard,gridBoard,...newBoards];
function progress(){
 if(kind()>3)return newProgress();
 if(kind()===0){let n=state.flips.length;return n<3?'Đã lật '+n+'/3 ảnh':'Đã chọn '+state.seq.length+'/3 ảnh'}
 if(kind()===1)return 'Đã đi '+state.route.length+'/4 chặng';
 if(kind()===2)return 'Mã số · '+state.dials.join(' ');
 return 'Đọc từ trên xuống';
}
function ready(){return kind()>3?newReady():kind()===0?state.seq.length===3:kind()===1?state.route.length===4:true}
function board(){
 const c=chapters[state.ch];
 return '<div class="boardBody">'+boards[kind()]()+'</div><p id="feedback" role="status" aria-live="polite">'+(feedback||progress())+'</p><div class="boardActions">'+
 (group()?btn('undo',icon('undo',18)+'Bỏ bước cuối','reset',!state[group()].length?'disabled':''):btn('zero',icon('redo',19)+'Đặt lại','reset'))+
 btn('solve',c.verify+icon('next',21),'darkbtn',ready()?'':'disabled')+'</div>';
}
function interact(act,arg){
 const n=Number(arg),ch=kind();feedback='';
 switch(act){
  case 'photo':
   if(!state.flips.includes(n)){
      state.flips.push(n);sound.fx('page');
      feedback=state.flips.length===3?'Đã lật cả 3 ảnh. Chọn ảnh sớm nhất trước.':'Đã lật '+state.flips.length+'/3 ảnh. Lật tiếp các ảnh còn lại.';
   }else if(state.flips.length===3){
      if(state.seq.includes(n))state.seq=state.seq.filter(i=>i!==n);else state.seq.push(n);
      sound.fx('tap');
   }else feedback='Hãy lật hết cả ba bức ảnh trước khi xếp.';
   break;
  case 'map':{
    const a=state.route;
    if(n===7){state.route=[];sound.fx('tap')}
    else if(a.includes(n)){state.route=a.slice(0,a.indexOf(n));sound.fx('tap')}
    else if(a.length>=4)feedback='Đã đủ bốn chặng. Hãy đối chiếu hoặc bỏ bước cuối.';
    else if(!connected(a.at(-1)??7,n)){feedback='Không có đường nối thẳng. Hãy chọn điểm kề bên.';sound.fx('wrong')}
    else{a.push(n);sound.fx('pencil')}
    break;
  }
  case 'undo':state[group()].pop();sound.fx('tap');break;
  case 'inc':case 'dec':state.dials[n]=(state.dials[n]+(act==='inc'?1:9))%10;sound.fx('tap');break;
  case 'turn':state.turn=(state.turn+1)%4;sound.fx('page');break;
  case 'mirror':state.mirror=!state.mirror;state.turn=(4-state.turn)%4;sound.fx('page');break;
  case 'strip':case 'ride':case 'piece':case 'tape':case 'witness':extendPuzzle(act,n);break;
  case 'zero':state.pieces=[2,0,3,1];state.pick=-1;state.witness=-1;state.turn=1;state.mirror=true;state.dials=[0,0,0];sound.fx('tap');break;
  case 'solve':{
   if(!ready())return;
   const ans=[state.seq.join('')==='012',state.route.join('')==='6345',state.dials.join('')==='217',state.turn===0&&!state.mirror,...moreAnswers()];
   if(ans[ch]){
     state.solved=true;state.hints=0;sound.fx('clue');save();render();return;
   }
   const wrong=['Giờ chụp chưa tăng dần. Hãy thử xếp lại.','Lộ trình chưa khớp lời kể. Thử đi lại từ quán trọ.','Ổ khóa vẫn kẹt. Xem lại dáng từng nét vẽ.',state.turn===0?'Mũi tên đã đúng. Kiểm tra vết cà phê.':'Mũi tên chưa hướng về sao Bắc Đẩu.',...moreWrong];
   feedback=wrong[ch];sound.fx('wrong');
   if(group())state[group()]=[];
   break;
  }
  default:return;
 }
 save();updateBoard(act,arg);
}
