const roman=['I','II','III','IV','V','VI','VII','VIII','IX'];
const bookParts=['Những người đi tìm','Căn nhà không số','Những người ở lại'];
const chapterData=[
 original[0],
 {item:'Hộp khuy áo của Inés',label:'Bảy dải giấy',goal:'Chọn từng dải từ trang đầu đến trang cuối. Đọc chữ cái đầu của bảy cái tên để tìm tên tạp chí.',verify:'Ghép mục lục',hint:['Số sau chữ “tr.” là số trang trong tập san. Hãy bắt đầu với trang 3.','Clara, Alfonso, Beatriz, Octavio, Rosa, César, Ana. Bảy chữ đầu ghép thành tên một thị trấn ở Sonora.'],found:'Tạp chí Caborca',note:'Mục lục cho tên tạp chí của Cesárea. Trong bìa hồ sơ có bài thơ vô danh về một chiếc cốc nứt.',sound:'archive'},
 {item:'Cuống vé · Tháng 11 năm 1975',label:'Chuyến đổi xe',goal:'Chọn hai vé theo thứ tự đi. Mỗi vé ghi nơi đi ở dòng trên, nơi đến ở dòng dưới. Chú ý chặng qua nửa đêm.',verify:'Đối chiếu vé',hint:['Đi từ Hermosillo lúc 22:10 và xuống Santa Ana lúc 00:05. Phải mất ít nhất 25 phút mới sang được bến kia.','Hai vé cần chọn là số 193 và 196. Xe thứ hai khởi hành lúc 00:30.'],found:'Một chuyến xe qua đêm',note:'Elena là người đã đem giấy in thử tới Caborca để gói cam. Cô học việc ở nhà in.',sound:'road'},
 original[1],
 {item:'Ảnh từ ví của Elena',label:'Khung cảnh bị xé',goal:'Chọn hai mảnh để đổi chỗ. Ghép lại vầng mặt trời, hai cây xương rồng và dòng sông đã cạn.',verify:'Tìm khung cửa',hint:['Những mảnh có bầu trời nằm ở trên. Nối hai phần của mặt trời trước rồi ghép lòng sông.','Từ vị trí ban đầu, đổi hai mảnh ở hàng trên, rồi hai mảnh ở hàng dưới. Cuối cùng đổi mảnh trên bên phải với mảnh dưới bên trái.'],found:'Nhà bên dòng sông cạn',note:'Trong nhật ký, Juan đứng bên cửa sổ. Một bà lão nhắc cậu nói khẽ để đứa bé ngủ.',sound:'desert'},
 {item:'Bản chép băng · Mặt A',label:'Lời kể bị xáo trộn',goal:'Chọn bốn đoạn theo thứ tự chuyến tàu. Sổ ghi giờ cho biết nhân viên soát vé trước khi vào hầm, rồi tàu ra tới biển.',verify:'Ghép lời khai',hint:['Tàu rời ga, có người kiểm vé, rồi tối sầm. Sau đó mới có ánh sáng trên biển.','Chọn B, D, A, C. Câu trả lời nói về người ở cạnh tiệm làm tóc.'],found:'Lá thư từ tiệm uốn tóc',note:'Belano quả quyết Juan ngủ trong xe. Anh cũng nói Elena còn ở Caborca, bên tiệm làm tóc.',sound:'city'},
 original[2],
 {item:'Tổng đài · Ba cuộc gọi',label:'Một cuộc gọi đường dài',goal:'Chọn lời nhắn trùng khớp với cả ba chi tiết trên cuộn băng của Elena rồi gọi lại cho người đó.',verify:'Gọi lại',hint:['Xem màu tách, thứ có đường nứt và thứ bị mẻ. Đừng lẫn vết nứt với miếng mẻ.','Lời nhắn I nhắc đúng tách xanh nứt và đĩa mẻ.'],found:'Giọng của Lupe',note:'Lupe biết miếng bìa khoét bốn ô và nhận ra cả vệt cà phê. Cô xin bản sao hai mặt.',sound:'city'},
 original[3]
];
const chapters=[...arc1,...arc2,...arc3].map((a,i)=>({...chapterData[i],...a,name:a.title}));
const echoes=[
 [],
 ['Có hai lỗ ghim ở góc tờ giấy. Tôi đặt phong bì của anh bồi lên trên. Hai cặp lỗ vừa khít. Tôi đã định vứt cái phong bì ấy đi.','Bốn thìa đường. Tôi nhẩm đi nhẩm lại để lát nữa nhớ hỏi bà Inés có quen người đàn bà thuận tay trái không. Rồi tôi quên béng.'],
 ['Ở mép hai cuống vé cũng có dấu nòng nọc của Belano. Có lẽ một người thợ đã ngồi xếp lại thứ tự chuyến đi này trước cả chúng tôi.','Lima dặn nếu gặp người thợ thì đòi giúp bốn mươi xu. Tôi ghi số tiền vào cột chi phí của chuyến đi, bên có.'],
 ['Juan xin mượn điện thoại để gọi về tổng đài. Thằng bé thuộc làu số máy. Tôi nghe nó nói vỏn vẹn một chữ “Caborca”. Tôi đã đến nơi. Có người biết tôi ở đâu.','Tôi mở cái khăn Juan đã gói tiền vé về. Chịu, tôi không tiêu được. Phải còn một đường về thì mới có thể đi tiếp.'],
 ['Tôi nhận ra con thỏ bé xíu Elena vẫn đóng lên đồ của cô. Lần này nó nằm ở góc bức ảnh. Bên dưới, một đứa trẻ đã lấy bút vẽ thêm cỏ.','Lupe chỉ một chữ e sứt chân đằng sau bức ảnh. Tôi nhớ câu chuyện về tấm thiệp cưới. Có lẽ cả thị trấn này có thể nhận ra nhau bằng một chữ cái.'],
 ['Hai chữ “từ trong” trên bản sao đậm hơn hẳn phần còn lại. Tôi bỗng nhận ra trong cuốn nhật ký của Juan còn có ít nhất một người khác cầm bút.','Ở lề tờ giấy có vẽ một chiếc chìa khóa mang số phòng. Belano đọc được cả tên khách sạn. Còn về Lupe, anh bảo nên để cô tự kể.'],
 ['Cậu phóng viên đo bằng hai đốt ngón tay cái chân đứa bé Belano trông thấy. Tôi bảo chân bé thế thì đấy là con búp bê mất rồi. Cậu ta cất thước.','Cậu ta vẽ cho tôi hai nét cong Belano giữ trong ví. Tôi biết thứ giấy ấy. Mỏng đến nỗi nếu viết cả hai mặt, chữ bên này sẽ chui sang bên kia.'],
 ['Tôi đã học được cách làm gáy sách của Elena. Sáu năm nay, cuốn sổ ghi địa chỉ nằm mở trên bàn, cứ giở đến chữ L là phẳng phiu như được là.','Tôi nhớ đến đứa bé đi phát thiếp cưới của bố mẹ mình. Biết đâu Lupe cũng đọc được tin tìm người trên một mẩu giấy gói thứ gì đó.'],
 ['Josefina tặng tôi hộp xi trắng. “Hôm nào tìm được người biết chuyện đôi giày thì đem cái này đến khoe.” Tôi cất vào ngăn bàn cuối cùng chưa dọn.','Tôi nhờ Josefina đem danh sách những người ở tòa báo về cho mẹ cô. Trong đó có hai ông Rafael. Cả hai đều vừa mất việc.']
];
const answerLabels=['Địa danh trên ảnh','Tên tờ tạp chí','Người mang bản in','Lối qua cây cầu','Dưới cửa sổ','Đoạn băng phục hồi','Bản in chưa ký','Đầu dây bên kia','Lời dặn bên lề'];
function paras(text){return text.split('\n\n').map(p=>'<p>'+p.replaceAll('\n','<br>')+'</p>').join('')}
function chapterNav(){
 return btn('menu',icon('back',20)+'Trang đầu','ghost')+'<div class="progress micro">'+(state.ch<9?'Chương '+roman[state.ch]+' / IX':'Hồi kết')+'<div class="ticks" aria-hidden="true">'+roman.map((_,i)=>'<i class="'+(i<state.ch||i===state.ch&&state.solved?'done':i===state.ch?'playing':'')+'"></i>').join('')+'</div></div>';
}
function topPaper(name,number){
 return '<div class="caption micro"><span>'+name+'</span><span>№ '+number+'</span></div>';
}
function chapterTitle(c){
 return '<p class="kicker">'+mark+c.place+'</p><h2 class="display inked" tabindex="-1">'+c.name+'</h2><div class="voice">'+c.voice+'</div>';
}
function investigation(c){
 const parts=c.bridge.split('\n\n');
 const seg=parts.map((p,i)=>((p.startsWith('“')||parts.length===3&&i===1)&&i<2?'<blockquote>'+p+'</blockquote>':'<p>'+p+'</p>')).join('');
 return '<section class="story investigation">'+chapterTitle(c)+'<div class="lead">'+seg+'</div><div class="toolsRow">'+btn('prev',icon('back',17)+'Đọc lại','quiet')+btn('hint',icon('lamp',20)+'Gợi ý','tip')+'</div></section>'+
 '<section class="paper dossier">'+topPaper(c.item,'0'+(state.ch+1))+'<h3>'+c.label+'</h3><p class="goal">'+c.goal+'</p><div id="board">'+board()+'</div></section>';
}
function reading(c){
 const ch=state.ch,d=state.decisions[ch],f=state.solved?5:state.phase;
 const note=ch>0?echoes[ch][state.decisions[ch-1]]:'';
 const title=f===5?icon('check',20)+'Đã giải · '+answerLabels[ch]:f===2?'Lựa chọn':f===3?'Lời kể':['Nhật ký','Nhật ký','Nhật ký','Lời của Lupe','Nhật ký','Sổ công tác','Bản chép băng','Tòa soạn','Số báo cuối'][ch];
 const text=f<2?c.intro[f]:f===2?c.choice.prompt:f===3?c.choice.options[d].reply:c.aftermath;
 const body=(f===2&&note?'<blockquote class="asideLine">'+note+'</blockquote>':'')+paras(text);
 const go=f===2?'<div class="answers">'+c.choice.options.map((o,i)=>btn('respond:'+i,o.label+icon('next',19),d===i?'picked':'')).join('')+'</div>':'';
 const prev=f>0&&!state.solved?btn('prev',icon('back',18)+'Trang trước','reset'):'';
 const next=f===2?'':btn(f===5?'advance':'turnPage',(f===5?(ch===8?'Quyết định in':'Chương '+roman[ch+1]):['Đọc tiếp','Đọc tiếp','','Xem vật chứng'][f])+icon('next',21),'darkbtn');
 const newNote=f===3?'<div class="remember">'+icon('pen',17)+c.choice.options[d].keepsake+'</div>':'';
 const start=ch*6+f+1;
 return '<section class="story splash">'+chapterTitle(c)+'<figure class="print">'+still(ch)+'</figure><div class="part micro">Phần '+roman[Math.floor(ch/3)]+' &nbsp; / &nbsp; '+bookParts[Math.floor(ch/3)]+'</div></section>'+
 '<article class="paper novelPage phase'+f+'"><div class="caption micro"><span>'+title+'</span><span>Trang '+String(start).padStart(2,'0')+'</span></div><div class="prose">'+body+go+'</div>'+newNote+'<div class="pageActions">'+prev+next+'</div></article>';
}
function fitReading(){
 const paper=$('.novelPage');if(!paper)return;
 paper.style.removeProperty('--read');
 let size=parseFloat(getComputedStyle(paper).fontSize);
 for(let i=0;i<17&&paper.offsetHeight>window.innerHeight-$('header').offsetHeight-64&&size>16.25;i++){
  size-=.35;paper.style.setProperty('--read',size+'px');
 }
}
window.addEventListener('resize',fitReading);
document.fonts.ready.then(fitReading);
function render(){
 feedback='';page='game';const c=chapters[state.ch],k=kind();
 const book=!!c&&(state.phase<4||state.solved);
 const look=[0,2,1,1,1,2,2,3,3,4][state.ch];
 document.body.className='inside scene'+look+' case'+k+(book?' reading':'')+(state.solved?' resolve':'');
 let set=$('#set');
 if(!set){set=document.createElement('div');set.id='set';$('#scene').append(set)}
 set.innerHTML=look===0?cafePhoto(0):look===2?'<div class="printTexture">MÉXICO<br>EL NORTE<br>ARCHIVO<br>SONORA</div>':'';
 nav.innerHTML=chapterNav();controls();sound.scene(c?c.sound:'end');
 stage.innerHTML='<div class="spread">'+(c?(book?reading(c):investigation(c)):finale())+'</div>';
 fitReading();window.scrollTo({top:0,behavior:'instant'});stage.querySelector('h2')?.focus({preventScroll:true});
}
function chapCount(){return Math.min(9,state.ch+(state.solved?1:0))}
function notebook(){
 const n=chapCount();
 const found=chapters.slice(0,n).map((c,i)=>'<section class="entry"><b>'+roman[i]+'. '+c.found+'</b><p>'+c.note+'</p><div class="remember">'+icon('pen',17)+c.choice.options[state.decisions[i]].keepsake+'</div><details><summary>'+c.extra+'</summary><i>'+c.memory+'</i></details>'+btn('review:'+i,icon('book',16)+'Đọc lại chương '+roman[i],'reset lookup')+'</section>').join('');
 const current=n<9&&state.decisions.length>n?'<section class="entry"><b>Ghi chép đang viết</b><p>'+chapters[n].choice.options[state.decisions[n]].keepsake+'</p></section>':'';
 popup('notes','Sổ tay điều tra','<p class="micro record">Dấu vết của Cesárea · '+n+'/9</p>'+current+(found||'<p>Chưa có vật chứng nào được giải mã. Đọc nhật ký của Juan và tìm ba bức ảnh trong phong bì tại quán Quito.</p>')+'<p class="saveNote">'+(canSave?'Tiến độ tự lưu trong trình duyệt này.':'Trình duyệt đang chặn lưu. Đừng đóng thẻ trước khi chơi xong.')+'</p>',btn('guide','Cách chơi','reset')+btn('close','Đọc tiếp'+icon('next',20),'darkbtn'));
}
function review(i){
 const c=chapters[i],choice=c.choice.options[state.decisions[i]];
 popup('review',roman[i]+'. '+c.name,'<p class="micro record">'+c.voice+'</p>'+paras(c.intro.join('\n\n'))+'<p><i>'+c.choice.prompt+' '+choice.label+'</i></p>'+paras([choice.reply,c.bridge,c.aftermath].join('\n\n')),btn('notes',icon('back',16)+'Sổ tay','reset')+btn('close','Đóng','darkbtn'));
}
function letter(){
 const d=state.decisions;
 const ending=[
 'Sáng qua tôi nhấc máy định gọi anh. Người thứ mười tám vừa nhận mình là tác giả. Người ấy không có điện thoại nên nhờ tôi nói hộ.',
 'Tôi đặt tờ báo có tên bà ấy trên ghế đối diện. Người bán cà phê trông thấy, đi lấy thêm một cái tách, hỏi bạn cô đến muộn à?',
 'Tôi đã đọc câu thơ về bậu cửa. Sáng nay tôi thử ngồi lên bậu cửa nhà mình. Từ đó có thể trông thấy trọn vẹn con đường dẫn tới bến xe.'
 ][state.choice];
 const lines=[
 ['Hai lỗ ghim ở góc phong bì hóa ra vừa đúng hai cái đinh Juan đóng để treo ảnh.','Tôi đã hỏi anh bồi. Bà khách thuận tay trái uống cà phê với bốn thìa đường tên là Mercedes. Hỏi họ gì thì anh chịu.'],
 ['Belano vẫn chưa đọc hai dị bản đã hứa với Juan.','Lima để lại bốn mươi xu tiền công trong hộp khuy áo của Inés.'],
 ['Bà trực tổng đài hồi ấy cứ tưởng tên tôi là Caborca.','Cái khăn tay đựng tiền vé về còn đây. Tôi đã mua một vé đi.'],
 ['Elena gửi cho tôi con dấu hình thỏ. Tôi đóng nó lên tất cả những lá thư không tiện ký tên.','Elena nhặt được một chữ e còn nguyên chân. Cô ấy định in lại cái thiệp cưới.'],
 ['Nếu anh viết về chiếc xe, nhớ chừa hai chữ Juan đã sửa theo lời tôi. “Từ trong.” Cái cửa chỉ chịu mở từ bên trong.','Tôi đã hết giật mình mỗi khi có ai gọi tên mình ngoài phố. Mất hơn hai mươi năm, chứ chẳng phải vài tháng.'],
 ['Nếu lấy ngày hôm đó làm mốc, đứa bé trong nhà giờ đã lớn tuổi hơn Juan lúc ấy. Nghĩ tới đó tôi lại buồn cười.','Cái hình hai nét cong trong ví Arturo là hình vẽ mặt dưới một chiếc cầu. Bọn tôi đã đỗ ở đó tránh mưa.'],
 ['Tôi hỏi được giá một phòng có cửa sổ ở thủ đô rồi. Chỉ sợ Elena ở Caborca quen mất.','Tôi nhận được thiếp cưới của con gái nhà kia. Lần này thiếp tới trước ngày cưới.'],
 ['Tôi không phải người nhớ đôi giày trắng. Anh còn hai số điện thoại kia chứ?','Nhắn Josefina giữ lại cái tủ áo. Để còn chỗ mà cất tên người.'],
 ['Phòng trọ trong bài thơ của tôi có lối ra rồi. Tôi bớt đi một chữ.','Lần tới nhớ đem ô. Tôi đã treo cái ô người phỏng vấn bỏ quên lên mắc áo, chờ ông ta đến đổi.']
 ];
 const text=ending+'\n\nTôi lật lại mấy trang anh gửi. Tôi ghi thêm vài chuyện ở lề. Anh đọc xong, nếu có cắt bớt, cho tôi xin lại mấy mẩu giấy.\n\n'+[0,2,4,6].map(i=>lines[i][d[i]]+' '+lines[i+1][d[i+1]]).join('\n\n')+'\n\n'+lines[8][d[8]];
 popup('letters','Thư của Lupe','<p class="micro record">Tháng Giêng · 1997</p>'+paras(text)+'<p><i>Lupe</i></p>',btn('menuLetter','Trang đầu','reset')+btn('close','Gấp thư lại','darkbtn'));
}
