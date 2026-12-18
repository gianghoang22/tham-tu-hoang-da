function art(body){return '<svg aria-hidden="true" viewBox="0 0 520 280">'+body+'</svg>'}
function books(){
 let s='';
 for(let n=0;n<4;n++){
  s+='<g transform="translate('+(68+[0,9,44,30][n])+' '+(224-n*42)+') rotate('+[0,-1.8,1,-2][n]+')"><path d="M5 0 92-45H345V0L300 38H5Q-14 20 5 0" fill="'+['#b33c24','#c69252','#67201c','#ed5827'][n]+'" stroke="#131d20" stroke-width="4"/><path fill="#ffda8f" d="M114 5H294V33H114zM300 5l42-39v30l-42 36"/><path d="M117 14h131m-131 5h172m-183 9h162m35-11 40-36m-39 40 24-19" stroke="#aa6b3c" stroke-width="2"/><path d="M13 4v30m5-31v30m80-29v30m6-30v29" stroke="#f5bd72" stroke-width="3"/><path d="M34 19h41" stroke="#441c10" stroke-width="6"/></g>';
 }
 return art(s+'<g transform="translate(219 22) rotate(9)"><rect x="5" y="3" width="195" height="149" fill="#1a201d"/><path fill="#ffe1aa" d="M0 0h193v148h-193z"/><text x="13" y="36" fill="#381d18" font-family="Vollkorn" font-size="29">ÍNDICE</text><path d="M14 46H178M15 54H178M16 67H96M17 78H129M18 90H132M18 101H138M20 114H123M20 125H96" stroke="#945736" stroke-width="3"/><ellipse cx="157" cy="95" rx="27" ry="22" stroke="#c23a25" stroke-width="5" fill="none"/></g>');
}
function coffee(){
 return art('<path d="M42 235l381-52 62 21-129 48-258 4" fill="#070f12"/><ellipse cx="237" cy="210" rx="188" ry="41" fill="#e8aa56"/><ellipse cx="235" cy="204" rx="184" ry="39" fill="#ffde9f"/><ellipse cx="227" cy="207" rx="139" ry="23" fill="#a6532a"/><path d="M360 126C500 42 456 205 336 198" fill="none" stroke="#273738" stroke-width="33"/><path d="M361 118C482 54 459 187 341 190" fill="none" stroke="#92b9ad" stroke-width="17"/><path d="M106 92Q121 214 197 223L271 221Q350 212 368 93" fill="#285363" stroke="#152127" stroke-width="5"/><path d="M111 105q9 72 71 111l47 1q-54-31-64-102zm80 20q21 57 48 74l18 2q-37-34-42-78" fill="#7fa9a2"/><path d="M305 116q-16 87-48 100 87-5 106-113" fill="#182d35"/><ellipse cx="237" cy="96" rx="133" ry="31" fill="#e5eece"/><ellipse cx="236" cy="93" rx="120" ry="24" fill="#803522"/><ellipse cx="238" cy="99" rx="110" ry="18" fill="#2c1917"/><path d="M134 93q77-20 141-12l-59 1-66 11" fill="#ffb756"/><path d="M281 123l-15 20 8 23-13 11 6 13-6 21m5-68-16 2-11 10m35 11 13-7" fill="none" stroke="#ffd99a" stroke-width="2.5"/><path d="M203 70q45-13 5-34-21-13 19-26-6 9-9 17 49 25-15 43M244 68q11-9 2-22l22-24q-8 15-5 24 2 14-19 22" fill="#f3db9c" opacity=".7"/><path fill="#101a1e" d="M340 234l19-9 18 6-16 16-28 3Z"/>');
}
function still(ch){
 if(ch===0)return '<div class="printPic">'+cafePhoto(0)+'</div>';
 if(ch===1)return books();
 if(ch===2)return ticketsArt();
 if(ch===3)return '<div class="printRoad"></div>';
 if(ch===4&&!state.solved)return '<div class="printLand torn">'+art('<g transform="translate(35 50) rotate(-7)"><path d="M0 8h101M-3 82h406m-411 17h397M0 130h303m-299 15h345" stroke="#b18f63" stroke-width="3"/><text x="2" y="65" font-family="Vollkorn" font-style="italic" font-size="36" fill="#533626">Enero, 1976</text></g><g transform="translate(380 175) rotate(9)"><circle r="55" fill="none" stroke="#c75230" stroke-width="5"/><circle r="47" fill="none" stroke="#c75230" stroke-width="2"/><text x="-38" y="0" font-family="IBM Plex Mono" font-size="17" fill="#a23621">CABORCA</text><text x="-30" y="21" font-family="IBM Plex Mono" font-size="16" fill="#a23621">1976</text></g><path d="M317 52q-46-23-12-26 23 0 46 18 19-20 36-11 32 26-23 36 29-1 34 17l-57 2-42-18q-12-13 18-18" fill="#b6341e" opacity=".65"/>')+'</div>';
 if(ch===4)return '<div class="printLand">'+landscape()+'</div>';
 if(ch===5)return cassetteArt();
 if(ch===6)return coffee();
 if(ch===7)return telephoneArt();
 return '<div class="printNews"><span>El Viajero</span><div class="micro">México&nbsp; · &nbsp;31 XII 1996</div><div class="newsBody"><div>'+landscape()+'</div><aside></aside></div></div>';
}
