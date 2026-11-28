(function(){
  /* ===== GIAO DIỆN MỚI: Sảnh + tab theo chế độ chơi ===== @MAP:JS-V2 */
  var R=document.documentElement,V2=R.classList.contains('v2'),$=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  if(!V2)return;
  var wrap=$('.wrap'),top=$('.topbar');
  /* 1) thanh tab */
  var TABS=[['sanh','◈','Sảnh'],['pvp','⚔','PvP'],['raid','◎','Solo Raid'],['ai','☢','Anomaly'],['thap','▲','Tháp'],['story','▤','Story'],['nikke','✦','NIKKE'],['ghichu','✎','Ghi chú']];
  var nav=document.createElement('nav');nav.id='tabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label','Chế độ');
  nav.innerHTML=TABS.map(function(t){return '<button type="button" role="tab" data-t="'+t[0]+'" aria-selected="false"><i aria-hidden="true">'+t[1]+'</i><span>'+t[2]+'</span></button>'}).join('');
  top.insertAdjacentElement('afterend',nav);
  /* 2) Sảnh @MAP:JS-LOBBY-HTML (HUD, khung ngắm, thẻ bên phải) */
  var lob=document.createElement('div');lob.id='lobby';lob.className='v2-pane';lob.dataset.tab='sanh';
  lob.innerHTML=
   '<div class="lb-hud" aria-hidden="true">'+
     '<i class="dot" style="left:62%;top:14%;animation-delay:0s"></i><i class="dot o m" style="left:88%;top:47%;animation-delay:1.1s"></i>'+
     '<i class="dot m" style="left:47%;top:80%;animation-delay:2s"></i><i class="dot o" style="left:23%;top:9%;animation-delay:.6s"></i>'+
     '<span class="hd hd-l">ARK COMMAND TERMINAL // SẢNH</span><span class="hd hd-r" id="lb-clk">SYS ONLINE</span>'+
   '</div>'+
   '<div class="lb-stage">'+
     '<div class="lb-fig" id="lb-fig" tabindex="0" role="button" aria-label="Thư ký: chạm hoặc Enter để đổi câu thoại" title="Chạm để đổi câu thoại">'+
       '<div class="lb-scope" id="lb-scope" aria-hidden="true"><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i><i class="rl l"></i><i class="rl r"></i><span class="tag" id="lb-tag">SCANNING…</span></div>'+
       '<span class="ph">ĐANG GỌI THƯ KÝ…</span></div>'+
   '</div>'+
   /* 29/11: câu thoại tách khỏi khung NIKKE (nằm lớp trên); điện thoại: ẩn, chạm NIKKE mới hiện 5 giây */
   '<div class="lb-talk" id="lb-talk"><div class="who"><span id="lb-name">—</span><span id="lb-code"></span></div><p id="lb-line"></p>'+
     '<div class="lb-pick"><label for="lb-sel">Thư ký</label><select id="lb-sel"></select><button type="button" id="lb-rnd" title="Chọn ngẫu nhiên">↻</button></div></div>'+
   /* 29/11 Sảnh v5 theo ảnh Sảnh game: thanh số liệu trên giữa, cột icon nhỏ 2 mép, 2 cụm nút lớn dưới 2 bên NIKKE, mũi tên ‹ › đổi thư ký, nút mắt ẩn giao diện */
   '<div class="lb-res" aria-label="Số liệu nhanh">'+
     '<a href="#raid" tabindex="-1" title="Solo Raid còn"><i aria-hidden="true">◎</i><b id="lb-res-sr">…</b></a>'+
     '<a href="#nikke" tabindex="-1" title="Số NIKKE"><i aria-hidden="true">✦</i><b id="lb-res-nk">–</b></a>'+
     '<a href="#thap" tabindex="-1" title="Tháp mở hôm nay"><i aria-hidden="true">▲</i><b id="lb-res-tw">–</b></a>'+
   '</div>'+
   '<button type="button" class="lb-arr l" id="lb-prev" aria-label="Thư ký trước" title="Thư ký trước (←)">‹</button>'+
   '<button type="button" class="lb-arr r" id="lb-next" aria-label="Thư ký sau" title="Thư ký sau (→)">›</button>'+
   /* số liệu điền ở fill(); phím tắt = số thứ tự tab */
   '<nav class="lb-grid" id="lb-grid" aria-label="Lối tắt chế độ">'+
     '<div class="lb-side l">'+
       '<a class="gc ic" href="#ai" data-t="ai" style="--d:.05s"><span class="ico" aria-hidden="true">☢</span><span class="k">Anomaly</span><span class="v" id="lb-ai-v">5</span><span class="s">Kraken · Ultra · Harvester · Indivilia · Mirror</span></a>'+
       '<a class="gc ic" href="#ghichu" data-t="ghichu" style="--d:.1s"><span class="ico" aria-hidden="true">✎</span><span class="k">Ghi chú</span><span class="v" id="lb-log-v">–</span><span class="s" id="lb-log-s"></span></a>'+
     '</div>'+
     '<div class="lb-cl l">'+
       '<a class="gc tag" href="#thap" data-t="thap" style="--d:.15s"><i class="stripe" aria-hidden="true"></i><span class="k"><i>▲</i>Tháp hôm nay<kbd>5</kbd></span><span class="v" id="lb-tw-v">–</span><span class="s" id="lb-tw-s"></span></a>'+
       '<a class="gc big" href="#raid" data-t="raid" style="--d:.2s"><span class="k"><i>◎</i>Solo Raid<kbd>3</kbd></span><span class="v" id="lb-sr-v">…</span><span class="s" id="lb-sr-s"></span><i class="live" aria-hidden="true"></i></a>'+
     '</div>'+
     '<div class="lb-cl r">'+
       '<a class="gc ark" href="#nikke" data-t="nikke" style="--d:.15s"><span class="brk" aria-hidden="true">✦</span><span class="k">NIKKE<kbd>7</kbd></span><span class="v" id="lb-nk-v">–</span><span class="s" id="lb-nk-s"></span></a>'+
       '<a class="gc camp" href="#story" data-t="story" style="--d:.2s"><span class="k"><i>▤</i>Story · Campaign<kbd>6</kbd></span><span class="v" id="lb-st-v">–</span><span class="s">Đội Campaign theo Code</span></a>'+
     '</div>'+
     '<div class="lb-side r">'+
       '<a class="gc ic" href="#pvp" data-t="pvp" style="--d:.05s"><span class="ico" aria-hidden="true">⚔</span><span class="k">PvP</span><span class="v" id="lb-pvp-v">–</span><span class="s" id="lb-pvp-s"></span></a>'+
       '<button type="button" class="lb-eye" id="lb-eye" aria-pressed="false" title="Ẩn giao diện, chỉ xem NIKKE (H)"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="sl" d="M4 4l16 16"/></svg><span class="sr">Ẩn giao diện</span></button>'+
     '</div>'+
   '</nav>';
  nav.insertAdjacentElement('afterend',lob);
  /* nút về Sảnh, hiện ở mọi tab khác */
  var back=document.createElement('button');back.type='button';back.id='v2-back';back.innerHTML='◈ Sảnh <kbd>Esc</kbd>';back.title='Về Sảnh (Esc)';
  document.body.appendChild(back);
  /* 3) chia nội dung cũ vào các tab (giữ nguyên id để mọi link "#..." cũ vẫn chạy) @MAP:JS-V2-PANES */
  var PANES={},last=lob;
  TABS.slice(1).forEach(function(t){var p=document.createElement('div');p.className='v2-pane';p.id='tab-'+t[0];p.dataset.tab=t[0];last.insertAdjacentElement('afterend',p);last=p;PANES[t[0]]=p});
  PANES.sanh=lob;
  function put(tab,sel){$$(sel).forEach(function(e){PANES[tab].appendChild(e)})}
  put('pvp','#pvp');
  PANES.pvp.insertAdjacentHTML('afterbegin','<div class="v2-empty acc-m"><b>PvP chưa có cho acc chính</b>Đội Special Arena hiện mới làm cho acc clone. Bấm "Acc clone" trên thanh đầu trang để xem, hoặc nhắn Dia nếu muốn xếp đội PvP cho acc chính.</div>');
  put('raid','#sr-front');put('raid','#soloraid');
  put('ai','#ai');
  put('thap','.today-box');put('thap','#tower');
  put('story','#story');
  put('nikke','header.hero');put('nikke','.metrics');
  var sub=document.createElement('div');sub.className='v2-sub';
  sub.innerHTML=[['build','Đáng build'],['roster','Đã sở hữu'],['wish','Wishlist'],['meta','NIKKE Meta'],['stats','Thống kê'],['coll','Collection'],['burst','Vị trí & Burst'],['card','Đọc thẻ'],['power','Sức mạnh']].map(function(x){return '<a href="#'+x[0]+'">'+x[1]+'</a>'}).join('');
  PANES.nikke.appendChild(sub);
  put('nikke','#build');put('nikke','#wish');put('nikke','#roster');put('nikke','#meta');put('nikke','#stats');put('nikke','#coll');put('nikke','#burst');put('nikke','#card');put('nikke','#power');
  put('ghichu','#notes');put('ghichu','footer');
  /* section nào chưa được xếp (nếu sau này thêm mục mới) thì cho vào tab NIKKE để không bị mất */
  $$('.wrap > section.sec').forEach(function(s){PANES.nikke.appendChild(s)});
  /* 4) chuyển tab theo #hash: tên tab, hoặc id của bất kỳ phần nào bên trong
     27/11 Sảnh v3: mở mục thì phóng ra (opening), về Sảnh thì mục cũ thu lại 0,2s (closing) rồi mới hiện Sảnh; focus theo bàn phím */
  var cur='',closeT=0,fromTile={},RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  function swapPane(tab,el){
    $$('.v2-pane').forEach(function(p){p.classList.remove('closing');p.classList.toggle('on',p.dataset.tab===tab);p.classList.toggle('opening',p.dataset.tab===tab&&tab!=='sanh')});
    $$('#tabs button').forEach(function(b){var on=b.dataset.t===tab;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
    R.classList.toggle('lobby-on',tab==='sanh');cur=tab;
    var ab=$('#tabs button[data-t="'+tab+'"]');if(ab&&ab.scrollIntoView)ab.scrollIntoView({block:'nearest',inline:'nearest'});
    if(el&&el!==PANES[tab]&&!el.classList.contains('v2-pane')){requestAnimationFrame(function(){el.scrollIntoView({behavior:'smooth',block:'start'})})}
    else window.scrollTo(0,0);
    /* focus: vào mục thì đặt vào đầu mục (Tab đi tiếp bên trong); về Sảnh thì trả về ô đã mở mục đó */
    if(focusNext){focusNext=false;
      if(tab==='sanh'){var t=fromTile.last&&$('.gc[data-t="'+fromTile.last+'"]');if(t)t.focus({preventScroll:true})}
      else{var p=PANES[tab];p.tabIndex=-1;p.focus({preventScroll:true})}}
  }
  var focusNext=false;
  function show(tab,el){
    if(!PANES[tab])tab='sanh';
    clearTimeout(closeT);
    if(tab===cur){swapPane(tab,el);return}
    var old=cur&&PANES[cur];
    if(old&&cur!=='sanh'&&tab==='sanh'&&!RM.matches){
      fromTile.last=cur;old.classList.remove('opening','on');old.classList.add('closing');
      $$('#tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t==='sanh'?'true':'false')});
      closeT=setTimeout(function(){swapPane('sanh',null)},190);return}
    if(cur&&cur!=='sanh')fromTile.last=cur;
    swapPane(tab,el);
  }
  function go(t){if(location.hash==='#'+t)route();else location.hash=t}
  function route(){
    var h=decodeURIComponent(location.hash.slice(1));
    if(!h||h==='sanh')return show('sanh');
    if(PANES[h]&&!document.getElementById(h))return show(h);
    var el=document.getElementById(h);
    if(el){var p=el.closest('.v2-pane');if(p)return show(p.dataset.tab,p.dataset.tab===h?null:el)}
    if(PANES[h])return show(h);
    show('sanh');
  }
  nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;go(b.dataset.t)});
  window.addEventListener('hashchange',route);
  /* 4b) 27/11 bàn phím + hiệu ứng bấm ô: @MAP:JS-KEYS
     Esc: đóng popup trước (popup tự lo), rồi về Sảnh · 1–8: nhảy tab · ←/→/Home/End trên thanh tab · mũi tên giữa các ô Sảnh · Tab/Enter tự nhiên */
  back.addEventListener('click',function(){focusNext=true;go('sanh')});
  $('#lb-grid').addEventListener('click',function(e){var a=e.target.closest('.gc');if(!a)return;
    if(e.detail===0)focusNext=true;/* Enter từ bàn phím */
    fromTile.last=a.dataset.t;a.classList.remove('hit');void a.offsetWidth;a.classList.add('hit')});
  function typing(t){return t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))}
  document.addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
    var gm=document.getElementById('gm');if(gm&&!gm.hidden)return;/* popup đang mở: để popup xử lý Esc */
    if(e.key==='Escape'){if(cur!=='sanh'){e.preventDefault();focusNext=true;go('sanh')}return}
    if(typing(e.target))return;
    if(/^[1-8]$/.test(e.key)){var t=TABS[+e.key-1];if(t){e.preventDefault();focusNext=true;go(t[0])}return}
    var tb=e.target.closest&&e.target.closest('#tabs button');
    if(tb&&/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)){
      var B=$$('#tabs button'),i=B.indexOf(tb);
      i=e.key==='Home'?0:e.key==='End'?B.length-1:(i+(e.key==='ArrowRight'?1:-1)+B.length)%B.length;
      e.preventDefault();B[i].focus();go(B[i].dataset.t);return}
    var g=e.target.closest&&e.target.closest('#lb-grid .gc');
    if(g&&/^Arrow/.test(e.key)){
      /* 29/11 Sảnh v5: mũi tên đi lần lượt cột trái → cụm trái → cụm phải → cột phải (↓/→ tới, ↑/← lùi) */
      var O=$$('#lb-grid .gc'),i=O.indexOf(g),nx=O[(i+(/Down|Right/.test(e.key)?1:-1)+O.length)%O.length];
      if(nx){e.preventDefault();nx.focus()}return}
    /* đang ở Sảnh, không đứng trên ô nào: ←/→ đổi thư ký, H ẩn/hiện giao diện */
    if(cur==='sanh'&&!tb){
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowRight'?1:-1);return}
      if(e.key==='h'||e.key==='H'){e.preventDefault();uiOff();return}
    }
  },true);/* chạy ở pha capture, trước trình Esc của popup: popup đang mở thì nhường hẳn cho popup */
  /* 29/11: ‹ › đổi thư ký theo danh sách chọn (A→Z), nút mắt ẩn mọi thứ trừ NIKKE */
  function step(d){try{var o=[].slice.call(sel.options);if(!o.length)return;var i=-1;o.forEach(function(x,k){if(x.value===sel.value)i=k});
    i=(i+d+o.length)%o.length;sel.value=o[i].value;sel.dispatchEvent(new Event('change'))}catch(x){}}
  function uiOff(){try{var on=!lob.classList.contains('ui-off');lob.classList.toggle('ui-off',on);var b=$('#lb-eye');b.setAttribute('aria-pressed',on?'true':'false');b.title=on?'Hiện lại giao diện (H)':'Ẩn giao diện, chỉ xem NIKKE (H)'}catch(x){}}
  $('#lb-prev').addEventListener('click',function(){step(-1)});
  $('#lb-next').addEventListener('click',function(){step(1)});
  $('#lb-eye').addEventListener('click',uiOff);
  /* chạm/Enter/Space vào thư ký = đổi câu thoại */
  $('#lb-fig').addEventListener('keydown',function(e){if(e.target===this&&(e.key==='Enter'||e.key===' ')){e.preventDefault();this.click()}});
  /* 5) chiều cao thanh đầu trang (Sảnh vừa đúng 1 màn hình) */
  function hh(){R.style.setProperty('--hh',top.offsetHeight+'px');if(innerWidth>=768)R.style.setProperty('--nav',nav.offsetHeight+'px');else R.style.removeProperty('--nav')}
  addEventListener('resize',hh);hh();
  /* 6) thư ký: ngẫu nhiên mỗi lần mở, chọn lại được trong roster của acc đang xem @MAP:JS-SECRETARY */
  var ROWS=window.NKROWS||[],CN={fire:'Fire',water:'Water',wind:'Wind',elec:'Electric',iron:'Iron'};
  /* Asuka, Ada Wong (hợp tác) không có Live2D: không chọn làm thư ký */
  var NOSEC=/^(Asuka|Ada Wong)/;
  function roster(a){return ROWS.filter(function(p){return (a==='c'?p[0]==='rs-c':p[0]==='rs-on')&&!NOSEC.test(p[1][1])}).map(function(p){return p[1]})}
  function slug(n){return n.replace(/\(.*?\)/g,'').replace(/:/g,'').replace(/\./g,' ').trim().toLowerCase().replace(/\s+/g,'_')}
  var fig=$('#lb-fig'),sel=$('#lb-sel'),tries=0,secName='';
  /* 27/11: NIKKE không tìm được Live2D thì ghi vào NOL2D; nếu thư ký đó do bốc ngẫu nhiên thì bốc con khác (tối đa 8 lần), chọn tay thì giữ nguyên */
  var NOL2D={},lastManual=false,l2dSkip=0;
  window.NKSECSKIP=function(n){NOL2D[n]=1;if(!lastManual&&secName===n&&l2dSkip++<8)pickRandom()};
  function setSec(r,manual){
    lastManual=!!manual;secName=r[1];var n=r[1].replace(/\s*\(.*?\)/,'');
    /* 27/11: báo HUD Sảnh để khung ngắm khoá mục tiêu mới */
    window.NKSECROW=r;try{document.dispatchEvent(new CustomEvent('nk-sec',{detail:r}))}catch(e){}
    window.NKSEC=r[1];if(window.NKL2D)window.NKL2D(r[1]);
    $('#lb-name').textContent=n;$('#lb-code').innerHTML='<span class="code '+r[5]+'">'+(CN[r[5]]||'')+'</span>';
    sel.value=r[1];
    function swap(el){$$('img.st,.ph',fig).forEach(function(x){x.remove()});fig.insertBefore(el,fig.firstChild)}
    var im=new Image();im.alt=n;im.className='st';
    im.onload=function(){tries=0;swap(im)};
    im.onerror=function(){if(!manual&&tries++<6)return pickRandom();var s=document.createElement('span');s.className='ph';s.textContent='CHƯA CÓ ẢNH · '+n.toUpperCase();swap(s)};
    im.src='nikke/'+slug(r[1])+'.png';
    lineIdx=0;say();
  }
  function pickRandom(){var A=roster(R.dataset.acc==='c'?'c':'m'),L=A.filter(function(r){return !NOL2D[r[1]]});if(!L.length)L=A;if(!L.length)return;setSec(L[Math.floor(Math.random()*L.length)])}
  function fillSel(){var L=roster(R.dataset.acc==='c'?'c':'m').slice().sort(function(a,b){return a[1].localeCompare(b[1])});sel.innerHTML=L.map(function(r){return '<option>'+r[1]+'</option>'}).join('')}
  sel.addEventListener('change',function(){var r=roster(R.dataset.acc==='c'?'c':'m').filter(function(x){return x[1]===sel.value})[0];if(r)setSec(r,true)});
  $('#lb-rnd').addEventListener('click',function(){tries=0;l2dSkip=0;pickRandom()});
  /* 7) câu thoại = thông tin trực chiến lấy từ chính Report @MAP:JS-LINES */
  var lineIdx=0;
  function towers(){return $$('#tb-tw img').map(function(i){return i.alt}).join(', ')||$('#tb-tw')&&$('#tb-tw').textContent||''}
  function srText(){var e=$('#sr-cd');return e?e.textContent.trim():''}
  function accLbl(){return R.dataset.acc==='c'?'acc clone':'acc chính'}
  function lines(){
    var d=$('#tb-day')?$('#tb-day').textContent:'',tw=towers(),sr=srText(),L=roster(R.dataset.acc==='c'?'c':'m'),k=L.filter(function(r){return r[0]==='b1'}).length;
    return [
      'Chỉ huy, hôm nay '+d+' mở tháp '+tw+'. Mỗi tháp hãng leo được 3 tầng.',
      'Solo Raid: '+sr+'. Đội gợi ý và cơ chế boss ở tab Solo Raid.',
      'Ở '+accLbl()+' có '+k+' trụ cột nên dồn tài nguyên trước. Xem tab NIKKE, phần Đáng build.',
      'Chạm vào tên hoặc thẻ NIKKE bất kỳ để xem kỹ năng, Cube và Overload.',
      'Báo Dia mỗi khi quay được NIKKE mới, đội hình và Ghi chú sẽ được cập nhật.'
    ];
  }
  /* 27/11: câu thoại hiện kiểu gõ chữ (2 ký tự mỗi 28ms); máy bật "giảm chuyển động" thì hiện ngay */
  var tyT=0,RMQ=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  function say(){var L=lines(),s=L[lineIdx%L.length],el=$('#lb-line');clearInterval(tyT);el.classList.remove('typing');
    if(RMQ.matches){el.textContent=s;return}
    var i=0;el.textContent='';el.classList.add('typing');
    tyT=setInterval(function(){i+=2;el.textContent=s.slice(0,i);if(i>=s.length){clearInterval(tyT);el.classList.remove('typing')}},28)}
  fig.addEventListener('click',function(){lineIdx++;say()});
  /* 29/11: điện thoại ẩn câu thoại (như Sảnh game); mỗi lần nói thì hiện 5 giây, đang chọn thư ký trong ô thì giữ */
  var talk=$('#lb-talk'),tkT=0;
  function talkHide(){clearTimeout(tkT);tkT=setTimeout(function(){if(talk.contains(document.activeElement)||talk.matches(':hover'))return talkHide();lob.classList.remove('talk-on')},5000)}
  function talkShow(){try{lob.classList.add('talk-on');talkHide()}catch(x){}}
  var say0=say;say=function(){say0();talkShow()};
  talk.addEventListener('focusin',function(){lob.classList.add('talk-on');clearTimeout(tkT)});
  talk.addEventListener('focusout',talkHide);
  /* 8) số liệu trên Sảnh, đổi theo acc: mỗi ô 1 số lớn + 1 dòng phụ để liếc là thấy */
  function txt(s){var e=$(s);return e?e.textContent.replace(/\s+/g,' ').trim():''}
  function set(id,h){var e=document.getElementById(id);if(e)e.innerHTML=h}
  function srFill(){
    var cd=srText(),lb=$('#sr-front .sr-h .lb'),boss=lb&&lb.querySelector('small')?lb.querySelector('small').textContent.split('·')[0].trim():'';
    var ss=lb?lb.firstChild&&lb.firstChild.nodeValue?lb.firstChild.nodeValue.trim():'':'';
    set('lb-sr-v',cd||'–');
    var ch=$$('#sr-front .sr-chips .code').map(function(c){return c.outerHTML}).join('');
    set('lb-sr-s',(boss?'<b>'+boss+'</b> · ':'')+(ss?ss.replace(/^SOLO RAID\s*·\s*/i,'')+' ':'')+ch);
  }
  function fill(){
    var a=R.dataset.acc==='c'?'c':'m',tw=$$('#tb-tw img').map(function(i){return i.alt}).filter(Boolean),day=txt('#tb-day');
    set('lb-tw-v',tw.length?tw.length+'<small>THÁP</small>':(txt('#tb-tw')?'Mở':'–'));
    set('lb-tw-s',(day?day+': ':'')+(tw.join(' · ')||txt('#tb-tw')));
    if(a==='c'){set('lb-pvp-v','3<small>ĐỘI</small>');set('lb-pvp-s','Special Arena · acc clone')}
    else{set('lb-pvp-v','—');set('lb-pvp-s','Chưa có đội cho acc chính')}
    var st=$$('#story .team').filter(function(t){return !t.closest('.acc-'+(a==='c'?'m':'c'))}).length;
    set('lb-st-v',st?st+'<small>ĐỘI</small>':'–');
    /* tổng số NIKKE lấy từ nút đổi acc trên thanh đầu trang (acc chính có cả con Chưa Sync nên không đếm theo roster thư ký) */
    var L=roster(a),k=L.filter(function(r){return r[0]==='b1'}).length,tot=txt('.accsw button[data-a="'+a+'"] small')||L.length;
    set('lb-nk-v',tot+'<small>NIKKE</small>');
    set('lb-nk-s',k+' trụ cột · '+(a==='c'?'acc clone':'acc chính'));
    var lg=$$('#notes details.log:not(.todo) summary')[0];
    set('lb-log-v',lg&&$('.d',lg)?$('.d',lg).textContent.split('·')[0].trim().replace(/\/\d{4}$/,''):'–');
    set('lb-log-s',lg&&$('.c',lg)?$('.c',lg).textContent+' hôm đó':'Nhật ký thay đổi');
    srFill();
    /* 29/11 Sảnh v5: thanh số liệu trên giữa + chú thích khi rê chuột lên icon 2 mép */
    try{set('lb-res-sr',srText()||'–');set('lb-res-nk',tot+' NIKKE');set('lb-res-tw',tw.length?tw.length+' THÁP':'–');
      $$('#lb-grid .gc.ic').forEach(function(x){var s=$('.s',x);x.title=$('.k',x).textContent+(s&&s.textContent?' · '+s.textContent:'')})}catch(x){}
  }
  setInterval(function(){var s=srText()||'–';set('lb-sr-v',s);set('lb-res-sr',s)},1000);/* đếm ngược Solo Raid mỗi giây, phần còn lại đổi theo acc */
  /* 9) đổi acc: làm mới Sảnh và chọn thư ký mới */
  var oldAcc=window.NKACC;
  window.NKACC=function(a){if(oldAcc)oldAcc(a);fillSel();fill();tries=0;l2dSkip=0;pickRandom()};
  fillSel();fill();pickRandom();
  route();
})();
