function telephoneArt() {
  const dial = Array.from({length:10}, (_,i) => {
    const a = (.23 + i*.17)*Math.PI;
    return '<circle cx="'+(262 + 55*Math.cos(a))+'" cy="'+(151 + 55*Math.sin(a))+'" r="10" fill="#111b1f" stroke="#ffedba" stroke-width="1.7"/>';
  }).join('');
  const cord = Array.from({length: 16}, (_,i) => '<ellipse cx="'+(61+i*7)+'" cy="'+(210+Math.sin(i*.19)*27)+'" rx="8" ry="14" transform="rotate('+(i*5-42)+' '+(61+i*7)+' '+(210+Math.sin(i*.19)*27)+')" stroke="#10191d" stroke-width="6" fill="none"/><ellipse cx="'+(61+i*7)+'" cy="'+(210+Math.sin(i*.19)*27)+'" rx="8" ry="14" transform="rotate('+(i*5-42)+' '+(61+i*7)+' '+(210+Math.sin(i*.19)*27)+')" stroke="#d98245" stroke-width="2.4" fill="none"/>').join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 280" width="100%" aria-hidden="true">
    <g fill="#090f12" stroke-linejoin="round">
      <path d="M34 235L201 207 445 205 477 215 427 220 483 222 253 254 135 248 168 245Z"/>
      <path d="M87 87C20 118 9 184 65 214" fill="none" stroke="#14191b" stroke-width="13"/>
      <path d="M87 87C20 118 9 184 65 214" fill="none" stroke="#e09553" stroke-width="4"/>
      ${cord}
      <g transform="rotate(-5 260 135)" fill="#121c1e" stroke="#10191d" stroke-width="5">
        <path fill="#ab4b28" d="M124 224L127 191 176 62 351 63 393 114 423 206 417 220 372 241 136 239Z"/>
        <path fill="#dd7034" d="M123 225L125 193 173 77 333 77 381 191 383 227Q382 236 364 238L137 236Z"/>
        <g stroke="none">
          <path fill="#793921" d="M329 85L379 110 422 202 384 223 376 179Z"/>
          <path d="M335 81L391 127 368 116 382 145 357 123 351 131ZM383 219L420 200 417 219 376 238Z"/>
          <path fill="#f09a4c" d="M131 195L174 86 327 83 371 188 359 203 141 202Z"/>
          <path fill="#ffda8a" d="M173 89L234 90 180 99 156 150 135 188 152 137ZM132 189L135 202 240 209 133 208ZM323 95L366 182 361 178Z"/>
          <path d="M145 217L370 218 361 224 169 223ZM131 228L373 231 352 237 138 234Z"/>
          <path fill="#ffcf81" d="M136 227L242 228 172 230ZM384 197L390 190 413 180 385 187Z"/>
          <path d="M155 94L176 76 328 78 351 105 313 101 329 107 172 109 183 102 153 108Z"/>
        </g>
        <path fill="#e07838" d="M151 82L159 51 183 57 194 83 305 81 320 51 346 52 349 93 331 99 161 96Z"/>
        <path fill="#ffe6ac" d="M82 71Q83 46 116 35L163 22 206 25 297 25 350 20 405 34 439 54 442 84Q438 96 415 101L374 104Q357 99 355 81L351 63 324 54 183 54 149 64 154 81Q155 98 134 104L93 102 76 89Z"/>
        <g stroke="none">
          <path fill="#bb6834" d="M78 77L99 55 139 49 157 38 217 38 185 45 318 44 354 39 391 49 405 73 427 69 435 57 441 82 424 96 365 100 349 65 322 53 182 54 150 68 151 94 90 103Z"/>
          <path d="M80 76L106 68 125 57 145 55 154 77 149 91 145 69 124 76 99 78 79 86ZM83 93L137 92 153 83 148 99 109 107 86 101ZM146 56L165 48 337 46 367 54 385 78 358 81 346 66 316 56 184 56 151 67ZM365 93L414 86 440 73 444 84 427 98 379 105Z"/>
          <path fill="#fff2c7" d="M87 65L101 48 161 26 220 30 157 32 139 39 172 36 113 50ZM284 30L349 24 397 36 365 31 376 36 340 30ZM367 66L393 67 394 71 374 71ZM96 87L143 81 123 86Z"/>
          <path fill="#f0a061" d="M375 83L431 72 423 78 378 86ZM114 57L129 50 143 49 136 54Z"/>
        </g>
        <g transform="translate(-12 29) scale(1 .76)">
          <circle cx="262" cy="156" r="81"/>
          <circle cx="262" cy="151" r="76" fill="#fff0bc"/>
          <circle cx="262" cy="151" r="70" fill="#c27a41" stroke-width="2"/>
          ${dial}
          <circle cx="262" cy="151" r="37" fill="#ffe2a0"/>
          <circle cx="262" cy="151" r="30" fill="none" stroke-width="1.5"/>
          <path d="M241 143L282 143M240 155H277M249 160H283" stroke-width="2"/>
          <path fill="#edb967" d="M311 185L326 167 346 181 342 190Z"/>
        </g>
        <path fill="none" stroke-width="1.7" d="M144 197L154 186M151 197L158 189M158 197L164 191M164 197L169 192M337 192L347 178M343 192L352 181M350 192L356 185M357 192L360 187M402 62L410 51M408 62L415 54M414 62L419 55"/>
      </g>
    </g>
  </svg>`;
}

function cassetteArt() {
  const reel = x => `<g transform="translate(${x} 122)">
    <circle r="37" fill="#121b1e"/>
    <circle r="30" fill="#9b592e"/>
    <circle r="24" fill="#ffe3a3"/>
    <circle r="18" fill="#101b1f"/>
    ${Array.from({length:6},(_,i) => '<path transform="rotate('+60*i+')" fill="#ffe3a3" d="M-3-18H3V-12H-3Z"/>').join('')}
  </g>`;
  const screw = (x,y) => `<g transform="translate(${x} ${y})"><circle r="6" fill="#12191b"/><path stroke="#ecb16a" stroke-width="1.6" d="M-3 2L3-2M-2-3L2 3"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 280" width="100%" aria-hidden="true">
    <path fill="#090e10" d="M24 232L193 222 426 197 487 210 437 212 498 216 159 264 75 252 141 247Z"/>
    <g transform="rotate(-7 260 140)" fill="#101b1f" stroke-linejoin="round">
      <rect x="94" y="40" width="334" height="207" rx="14" stroke="#080f11" stroke-width="7"/>
      <rect x="89" y="37" width="334" height="201" rx="11" fill="#a55930" stroke="#11191c" stroke-width="5"/>
      <path fill="#ea944c" d="M93 53L102 40H413L419 50 394 210 93 225Z"/>
      <path fill="#ffe0a0" d="M95 73L97 45 109 41 411 42 109 48ZM95 227L102 230 150 230 116 234Z"/>
      <rect x="108" y="54" width="298" height="127" rx="12" fill="#ffe6af" stroke="#101b1f" stroke-width="4"/>
      <path d="M115 89H399V93H115ZM147 63V84H119V63ZM155 72H286V74H155ZM155 79H266V81H155ZM112 100H401V146H112ZM112 157H401V172H112Z"/>
      <path fill="#c4512d" d="M111 96H401V110H111ZM111 118H401V124H111ZM111 132H401V154H111ZM114 168H398V175H114Z"/>
      <path fill="#ffe6af" d="M124 81L130 65H136L142 81H137L135 77H130L129 81ZM125 161H151V163H125ZM166 161H320V163H166Z"/>
      <path d="M132 74L133 69 135 74Z"/>
      <rect x="150" y="89" width="215" height="66" rx="33"/>
      <rect x="214" y="99" width="86" height="46" rx="3" fill="#ecb46f"/>
      <path fill="#844328" d="M211 99H248Q258 119 248 145H218ZM301 99H286Q275 122 284 145H302Z"/>
      ${reel(183)}${reel(332)}
      <path d="M227 105H291V110H227ZM258 110H260V135H258ZM267 110H269V123H267ZM249 110H251V123H249ZM239 110H241V119H239ZM278 110H280V119H278Z"/>
      <path d="M318 58Q303 57 299 79Q297 95 311 88Q324 83 324 65Q323 57 317 61M358 57Q342 60 337 78Q333 97 351 87Q367 71 343 74" fill="none" stroke="#101b1f" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M147 238L158 191H356L368 238Z" fill="#b36a3a" stroke="#101b1f" stroke-width="4"/>
      <path fill="#ffe6af" d="M152 234L161 193H349L164 197ZM363 235H155L215 231 309 232Z"/>
      <path d="M172 207H344V210H172ZM208 218H228V230H208ZM286 218H306V230H286Z"/>
      <circle cx="183" cy="222" r="8"/><circle cx="332" cy="222" r="8"/>
      ${screw(101,50)}${screw(411,50)}${screw(102,223)}${screw(410,223)}${screw(258,201)}
      <path stroke="#101b1f" stroke-width="2" d="M113 198H149M113 203H148M113 208H147M113 213H146M366 198H400M367 203H400M368 208H400M369 213H400"/>
    </g>
  </svg>`;
}

function ticketsArt() {
  const ticket = (x,y,a,c) => `<g transform="translate(${x} ${y}) rotate(${a} 140 59)">
    <path fill="${c}" stroke="#121a1d" stroke-width="4" d="M0 0H300V49Q282 59 300 69V118H0V69Q18 58 0 49Z"/>
    <path fill="none" stroke="#66321f" stroke-width="2" d="M14 8H285V110H14ZM16 35H213M17 84H214M19 89H150M19 101H88M101 101H179M151 38V83"/>
    <path stroke="#66321f" stroke-width="3" stroke-dasharray="5 4" d="M219 0V118"/>
    <path fill="#77371e" d="M24 49H83V69H24ZM19 73H91V76H19ZM104 44H109V73H104ZM115 44H117V73H115ZM122 44H127V73H122ZM131 44H134V73H131ZM138 44H140V73H138ZM235 38H274V48H235ZM235 53H274V56H235ZM235 60H274V63H235ZM235 67H267V70H235Z"/>
    <path fill="${c}" d="M28 52H40V60H28ZM42 52H54V60H42ZM56 52H68V60H56ZM70 52H80V64H70Z"/>
    <circle cx="35" cy="69" r="5" fill="#77371e"/><circle cx="70" cy="69" r="5" fill="#77371e"/>
    <text x="22" y="29" font-family="Georgia,serif" font-weight="bold" font-size="17" letter-spacing="1.2" fill="#461f18">AUTOBUSES</text>
    <text x="160" y="27" font-family="monospace" font-weight="bold" font-size="13" fill="#461f18">SONORA</text>
    <text x="234" y="96" font-family="monospace" font-weight="bold" font-size="14" fill="#77371e">1975</text>
    <g transform="rotate(-17 182 62)" fill="none" stroke="#b43f27"><circle cx="182" cy="62" r="23" stroke-width="3"/><circle cx="182" cy="62" r="19"/><path d="M156 54H208M156 69H208M149 59H196M167 64H212" stroke-width="2"/></g>
  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 280" width="100%" aria-hidden="true">
    <path fill="#080e10" d="M25 215L364 160 484 215 462 220 516 225 262 248 84 237 115 225Z"/>
    ${ticket(56,101,7,'#a15d36')}${ticket(53,82,-5,'#dc904b')}${ticket(48,72,-17,'#ffe0a0')}
    <g stroke-linejoin="round" fill="#121b1e">
      <path d="M289 216L254 183 343 149 405 200 357 225Z" opacity=".6"/>
      <path fill="#e76027" stroke="#121b1e" stroke-width="6" d="M371 70C414 61 466 98 467 151Q468 232 388 235C338 241 295 210 295 155Q298 76 371 70Z"/>
      <path fill="#ffa73d" d="M307 156Q310 81 373 75L411 82 387 83Q414 90 427 116L409 104 423 124 392 112 401 123 386 120 404 145 377 135 390 152 353 146 370 157 333 154 345 161 308 165Z"/>
      <path fill="#ffdf88" d="M311 128Q329 87 364 86L342 100 361 96 335 117 349 114 327 132 328 119ZM311 150L316 132 321 143Z"/>
      <path fill="#992f1b" d="M309 178L334 203 321 186 344 201 333 186 369 206 361 193 388 205 381 194 404 201 398 191 429 187 417 179 442 171 435 150 447 157 440 135 451 148 449 121 461 151Q468 211 404 230Q329 242 309 178Z"/>
      <path d="M318 207L345 220 340 214 363 223 387 220 379 216 407 218 427 203 425 210 449 184 443 199 459 178Q446 229 392 234Q344 236 318 207ZM357 79L367 72 375 76 395 74 384 80 398 89 378 85 366 91 367 83 351 82Z"/>
      <path d="M373 81L368 54 383 28 390 33 377 56 379 80Z" stroke="#111b1f" stroke-width="2"/>
      <path fill="#e0a356" d="M371 57L384 32 374 56 375 75Z"/>
      <path fill="#425641" stroke="#141b1d" stroke-width="4" d="M375 70Q412 13 496 45Q464 53 442 71Q413 97 375 70Z"/>
      <path fill="#a99a56" d="M382 67Q421 26 479 43L449 43 420 51 441 41 415 50 411 58Z"/>
      <path d="M375 71L394 64 407 51 401 62 422 54 438 45 433 51 485 43 451 51 436 65 443 52 417 61 410 78 410 64Z"/>
      ${Array.from({length:85},(_,i)=>{const x=380+Math.sin(i*2.4)*Math.sqrt(i)*8.35,y=153+Math.cos(i*2.4)*Math.sqrt(i)*8.3;return '<path d="M'+x+' '+y+'l3 -1 -1 2Z" fill="'+(i%4===0?'#ffe291':'#712e1a')+'" opacity=".72"/>'}).join('')}
    </g>
  </svg>`;
}
