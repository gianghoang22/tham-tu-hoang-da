const $=s=>document.querySelector(s), stage=$('#stage'), nav=$('#nav'), tools=$('#tools'), modal=$('#modal');
const shapes={
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
 full:'<path d="M3.5 9V3.5H9M15 3.5h5.5V9M20.5 15v5.5H15M9 20.5H3.5V15"/>',
 small:'<path d="M9 3.5V9H3.5M20.5 9H15V3.5M15 20.5V15h5.5M3.5 15H9v5.5"/>',
 next:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
 back:'<path d="M22 12H3m7-7-7 7 7 7"/>',
 up:'<path d="m5 15 7-7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 book:'<path d="M12 6.3C8 4 5 4 1.8 4.5v14c3.2-.6 6.2-.5 10.2 1.8 4-2.3 7-2.4 10.2-1.8v-14c-3.2-.5-6.2-.5-10.2 1.8ZM12 6.3v14"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-3h.01"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 redo:'<path d="M3 4v6h6M3 10a9 9 0 1 1 .4 5"/>',
 undo:'<path d="M3 9h11a6 6 0 0 1 0 12h-2M9 3 3 9l6 6"/>',
 pen:'<path d="m4 15-1 6 6-1L21 8q1-1 0-2l-3-3q-1-1-2 0L4 15ZM13 6l5 5M4 15l5 5"/>',
 check:'<path d="m4 13 5 5L20 6"/>',
 pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 lamp:'<path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4"/>',
 bag:'<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M8 5V2h8v3M3 11h18M11 10h2v3h-2z"/>',
 note:'<rect x="5" y="3" width="15" height="18" rx="1.5"/><path d="M3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h4"/>',
 rotate:'<path d="M20 4v6h-6m6 0a8.5 8.5 0 1 0 .2 5"/>',
 left:'<path d="M4 4v6h6m-6 0a8.5 8.5 0 1 1-.2 5"/>',
 film:'<rect x="2" y="5" width="20" height="16" rx="2"/><path d="M7 5 9 2h6l2 3"/><circle cx="12" cy="13" r="4"/>'
};
function icon(n,s=21){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round">'+shapes[n]+'</svg>'}
const mark='<svg class="compass" aria-hidden="true" viewBox="0 0 48 48" fill="currentColor"><path d="M24 0l3 17 10-7-6 11 17 3-17 3 6 11-10-7-3 17-3-17-10 7 6-11-17-3 17-3-6-11 10 7z"/><circle cx="24" cy="24" r="3.6" fill="#111c20"/></svg>';
function btn(act,label,cls='',attrs=''){return '<button type="button" data-act="'+act+'" class="'+cls+'" '+attrs+'>'+label+'</button>'}
function round(act,i,label){return btn(act,icon(i,21),'round','aria-label="'+label+'" title="'+label+'"')}
function mainBtn(act,label){return btn(act,label+icon('next',25),'primary')}
function controls(){
 const active=document.activeElement?.dataset.act;
 tools.innerHTML=(document.body.classList.contains('menu')?'':btn('notes',icon('note')+'Sổ tay','notebook ghost'))+
 round('audio',sound.enabled?'sound':'mute',sound.enabled?'Tắt âm thanh':'Bật âm thanh')+(document.fullscreenEnabled?round('fs',document.fullscreenElement?'small':'full',document.fullscreenElement?'Thoát toàn màn hình':'Toàn màn hình'):'');
 if(['audio','fs'].includes(active))tools.querySelector('[data-act="'+active+'"]')?.focus({preventScroll:true});
}
let timer;
function toast(text){clearTimeout(timer);$('#alerts').textContent=text;timer=setTimeout(()=>$('#alerts').textContent='',3400)}
for(let n=0;n<41;n++){
 const a=document.createElement('i'),r=Math.random,s=r()*2.2+.8;
 a.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(r()*58+36)+'%;top:'+(8+88*r())+'%;--t:'+(4+r()*6)+'s;--d:'+(-12*r())+'s';$('#air').append(a);
}
let state=null,unlocked=[],page='menu',canSave=true;
function menu(){
 page='menu';sound.scene('road');document.body.className='menu';nav.innerHTML='';controls();
 const resume=!!state;
 stage.innerHTML='<section id="cover"><div class="kicker">'+mark+'Mexico, 1975</div>'+
 '<h1 class="display inked"><span>Thám tử </span><span>hoang dã</span></h1><div class="slash"></div>'+
 '<p class="credit">Phỏng theo tiểu thuyết của <b>Roberto Bolaño</b></p>'+
 '<div class="actions">'+mainBtn(resume?'continue':'begin',resume?'Tiếp tục':'Bắt đầu')+btn('guide',icon('book',23)+'Cách chơi','ghost')+'</div></section>'+
 '<div class="menufoot">'+btn('about',icon('info',18)+'Về trò chơi','quiet')+(resume?btn('restart',icon('redo',17)+'Chơi lại','quiet'):'')+(unlocked.length?btn('collection',icon('book',18)+'Kết cục '+unlocked.length+'/3','quiet'):'')+'</div>';
 window.scrollTo(0,0);
}
document.addEventListener('fullscreenchange',controls);
document.addEventListener('click',async e=>{
 const button=e.target.closest('button');if(!button||button.disabled)return;
 const [act,arg]=button.dataset.act.split(':');
 if(act==='audio'){
   const was=sound.enabled;
   if(!await sound.toggle()&&!was)toast('Trình duyệt chưa hỗ trợ âm thanh. Bạn vẫn có thể tiếp tục chơi.');
   controls();return;
 }
 if(act==='fs'){
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Trình duyệt chưa cho phép toàn màn hình.')}
   return;
 }
 action(act,arg);
});
