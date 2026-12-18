const byIndex=['Clara Vela','Alfonso Ríos','Beatriz Lago','Octavio Salas','Rosa Rey','César Luna','Ana Mora'];
const indices=[4,6,0,3,5,1,2];
const radioText=[
 ['A','Bỗng tối sầm. Tiếng bánh sắt dội ngược từ hai vách đá. “Còn cô thợ in cạnh tiệm làm tóc?”'],
 ['B','Trước khi tàu chuyển bánh, một hồi còi dài. “Lupe đưa tôi tấm ảnh.”'],
 ['C','Trời sáng trở lại. Mặt biển chói đến nhức mắt. “Cô ấy vẫn ở đấy.”'],
 ['D','“Soát vé đây.” Tiếng kìm bấm lách cách sau gáy. “Lupe ở lại Caborca à?”']
];
const messages=[
 ['I','“Cái tách màu nước biển có một đường nứt dài. Cái mẻ nằm ở vành đĩa lót. Elena nhét một góc giấy vào giữa hai thứ cho khỏi kêu.”'],
 ['II','“Màu xanh như biển, tôi chắc lắm. Đĩa lót bị nứt làm đôi. Người ta mài cho nhẵn chỗ sứt sát miệng tách.”'],
 ['III','“Tách trắng. Vành nó mẻ một miếng. Trên chiếc đĩa sứt cạnh có con chim én bé bằng đầu ngón tay.”']
];
function strips(){
 const a=state.strips;
 return '<div class="strips">'+indices.map(i=>{
  const k=a.indexOf(i);
  return btn('strip:'+i,'<i>'+(k<0?'·':k+1)+'</i><span>'+byIndex[i]+'</span><b>tr. '+[3,6,10,14,17,20,25][i]+'</b>',k<0?'':'picked','aria-pressed="'+(k>=0)+'"');
 }).join('')+'</div><div class="word">'+byIndex.map((_,i)=>'<span>'+(byIndex[a[i]]?.[0]||'·')+'</span>').join('')+'</div>';
}
const rides=[['22:35','00:30','Hermosillo','Santa Ana'],['00:25','01:55','Santa Ana','Caborca'],['23:55','01:25','Santa Ana','Caborca'],['22:10','00:05','Hermosillo','Santa Ana'],['00:30','02:00','Santa Ana','Caborca'],['22:10','23:40','Hermosillo','Ures']];
function tickets(){
 return '<div class="tickets">'+rides.map(([d,a,f,t],i)=>btn('ride:'+i,'<span class="ticketId">Nº '+(184+i*3)+'</span><span><span>'+f+' <b>'+d+'</b></span><span>'+t+' <b>'+a+'</b></span></span><i>'+(state.rides.includes(i)?state.rides.indexOf(i)+1:'')+'</i>',state.rides.includes(i)?'picked':'','aria-pressed="'+state.rides.includes(i)+'"')).join('')+'</div>';
}
function landscape(x=0,y=0,w=520,h=280){
 return '<svg viewBox="'+[x,y,w,h].join(' ')+'" aria-hidden="true" preserveAspectRatio="none"><rect width="520" height="280" fill="#ecb055"/><circle cx="242" cy="104" r="67" fill="#ffe9ae"/><path d="M0 75l54 23 78-8 48 21 48 5 79 34 59-51 44 4 48-53 62 25v205H0" fill="#bd4d23"/><path d="M0 68l46 20 20 30 40-8 47 20 43 7 30 14 57 6 49-12 17-16 50-14 47-24 53-14 21 4v199H0" fill="#733127"/><path d="M0 112l43 5 31 15 74 9 47 12 74 15 45-5 27-15 32-6 19-13 42-7 86-42v200H0" fill="#19242a"/><path fill="#e7903c" d="M0 176l212-13 105 2 203 21v94H0"/><path fill="#fbd595" d="M305 165c-110 9-163 19-56 26 156 9 184 15 40 43l-90 46H27c31-24 462-64 242-76-231-14-100-30 36-39"/><path fill="#131e20" d="M0 172l96 27 28 29-124 45zm520 7-103 39-170 62h273Z"/><g stroke="#19242a" stroke-linecap="round" fill="none"><path d="M88 219V53m-30 35v19q0 17 23 17m39-17v30q0 13-28 13m330 97V100m-26 31v35q0 7 25 9m26-31v29q0 13-21 13" stroke-width="11"/><path stroke-width="3" d="M145 63q10 0 18 7 8-11 22-13m109-14q8 1 11 6 4-8 16-9m-11 15q6 1 9 4 2-5 10-5m-218 118 55 2m174 13 52 4m-88 40 34-4m-180-24 31 2"/></g><path d="M0 0H520V280H0z" stroke="#32281e" stroke-width="13" fill="none"/></svg>';
}
function fragments(){
 return '<div class="pieces">'+state.pieces.map((v,i)=>btn('piece:'+i,landscape(v%2*260,Math.floor(v/2)*140,260,140),state.pick===i?'target':'','aria-pressed="'+(state.pick===i)+'" aria-label="Mảnh '+(i+1)+'. '+['Vòm trời phía trái và ngọn xương rồng','Vòm trời phía phải và núi','Gốc xương rồng trái và lòng sông','Gốc xương rồng phải và bờ đá'][v]+'"')).join('')+'</div>';
}
function tapeBoard(){
 return '<div class="cutTape">'+[2,0,3,1].map(i=>btn('tape:'+i,'<i>'+radioText[i][0]+'</i><span>'+radioText[i][1]+'</span><b>'+(state.tape.includes(i)?state.tape.indexOf(i)+1:'·')+'</b>',state.tape.includes(i)?'picked':'','aria-pressed="'+state.tape.includes(i)+'"')).join('')+'</div>';
}
function voices(){

 return '<div class="cutTape witnesses">'+[1,0,2].map(i=>btn('witness:'+i,'<i>'+messages[i][0]+'</i><span>'+messages[i][1]+'</span><b>'+(state.witness===i?'✓':'·')+'</b>',state.witness===i?'picked':'','aria-pressed="'+(state.witness===i)+'"')).join('')+'</div>';
}
function kind(){return [0,4,5,1,6,7,2,8,3][state.ch]??9}
const newBoards=[strips,tickets,fragments,tapeBoard,voices];
const group=()=>({0:'seq',1:'route',4:'strips',5:'rides',7:'tape'})[kind()];
function newProgress(){
 if(kind()===4)return 'Mục lục · '+state.strips.length+'/7';
 if(kind()===5)return 'Đã ghép '+state.rides.length+'/2 vé';
 if(kind()===6)return state.pick===-1?'Chọn hai mảnh để đổi chỗ.':'Chọn mảnh thứ hai để đổi chỗ.';
 if(kind()===7)return state.tape.length?'Mặt A · '+state.tape.map(i=>radioText[i][0]).join(' → '):'Bốn đoạn băng rời';
 return state.witness===-1?'Chưa chọn lời nhắn':'Đã chọn lời nhắn '+messages[state.witness][0];
}
function newReady(){return [state.strips.length===7,state.rides.length===2,state.pick===-1,state.tape.length===4,state.witness!==-1][kind()-4]}
function extendPuzzle(act,n){
 if(['strip','ride','tape'].includes(act)){
   const a=state[group()];
   if(a.includes(n))a.splice(a.indexOf(n),1);
   else if(act==='ride'&&a.length===2)feedback='Bỏ một vé đã chọn trước khi đổi chuyến.';
   else a.push(n);
   sound.fx(act==='tape'?'tap':'pencil');
 }else if(act==='piece'){
   if(state.pick===-1)state.pick=n;
   else{const a=state.pieces;[a[n],a[state.pick]]=[a[state.pick],a[n]];state.pick=-1}
   sound.fx('page');
 }else if(act==='witness'){
   state.witness=state.witness===n?-1:n;sound.fx('tap');
 }
}
function moreAnswers(){
 return [state.strips.join('')==='0123456',state.rides.join('')==='34',state.pieces.join('')==='0123',state.tape.join('')==='1302',state.witness===0];
}
const moreWrong=['Trang bị đảo. Hãy xếp lại theo số trang tăng dần.','Hai vé chưa khớp giờ chuyển xe. Kiểm tra cả giờ sau nửa đêm.','Núi hoặc lòng sông vẫn đứt đoạn. Hãy đổi chỗ hai mảnh.','Âm thanh chưa liền mạch. Thử nghe lại lời phóng viên.','Chiếc tách và đĩa lót bị hỏng theo hai cách khác nhau.'];
