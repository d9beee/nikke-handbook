(function(){
  /* ===== THƯ KÝ SPINE (Live2D) ===== @MAP:JS-SPINE
     Mô hình Spine của Nikke-db (github.com/Nikke-db): danh sách tên → mã nhân vật lấy từ l2d.json của nikke-db-vue,
     file .skel/.atlas/.png lấy từ thư mục l2d của Nikke-db.github.io. Tự đọc phiên bản trong file .skel (4.0 hay 4.1)
     rồi nạp đúng thư viện spine-player chính thức từ jsDelivr. Lỗi hoặc chậm quá 20s thì giữ ảnh tĩnh nikke/{tên}.png.
     Khung xem trước của Dia chặn thư viện bên ngoài nên chỉ thấy ảnh tĩnh; trên GitHub Pages Spine chạy bình thường. */
  var R=document.documentElement;if(!R.classList.contains('v2'))return;
  var fig=document.getElementById('lb-fig');if(!fig)return;
  /* 26/11: ưu tiên file tải sẵn trong repo (script tai_spine.ps1): l2d/map.json, l2d/{mã}/..., lib/spine-player-4.x.min.js.
     Thiếu file nội bộ thì mới thử nguồn ngoài (Nikke-db, jsDelivr) */
  var LOC='l2d/',LIB='lib/';
  var RAW='https://raw.githubusercontent.com/Nikke-db/',ASSET=RAW+'Nikke-db.github.io/main/l2d/',MAPURL=RAW+'nikke-db-vue/main/src/utils/json/l2d.json';
  var RT={'4.0':[LIB+'spine-player-4.0.min.js','https://cdn.jsdelivr.net/npm/@esotericsoftware/spine-player@4.0.31/dist/iife/spine-player.min.js'],'4.1':[LIB+'spine-player-4.1.min.js','https://cdn.jsdelivr.net/npm/@esotericsoftware/spine-player@4.1.56/dist/iife/spine-player.min.js']};
  /* CSS của spine-player nằm sẵn ở @MAP:CSS-SPINE (27/11 bỏ bản chèn trùng bằng JS) */
  var host=document.createElement('div');host.className='l2d';fig.appendChild(host);
  fig.insertAdjacentHTML('beforeend','<div class="lb-pose" role="group" aria-label="Tư thế"><button type="button" data-p="fb" aria-pressed="true">Sảnh</button><button type="button" data-p="aim" aria-pressed="false">Ngắm</button><button type="button" data-p="cover" aria-pressed="false">Cover</button><span class="st" id="l2d-st"></span></div>');
  var pose=fig.querySelector('.lb-pose'),st=document.getElementById('l2d-st');
  /* nạp thư viện spine-player đúng phiên bản (giữ riêng từng bản vì cả hai đều dùng biến toàn cục "spine") */
  var NS={},LD={},chain=Promise.resolve();
  function addJs(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
  function rt(v){
    if(NS[v])return Promise.resolve(NS[v]);if(LD[v])return LD[v];
    LD[v]=chain=chain.catch(function(){}).then(function(){
      var L=RT[v].slice();
      function next(){
        if(!L.length){LD[v]=null;return Promise.reject(new Error('rt'))}
        var prev=window.spine;window.spine=undefined;
        return addJs(L.shift()).then(function(){var x=window.spine;window.spine=prev;if(x&&x.SpinePlayer){NS[v]=x;return x}return next()},function(){window.spine=prev;return next()});
      }
      return next();
    });
    return LD[v];
  }
  /* tên NIKKE → mã (vd "Anis: Star" → c017): trước tiên đọc l2d/map.json trong repo, không có tên thì tra l2d.json của Nikke-db (lưu 7 ngày) */
  var LMAP=null,MAP=null;
  function norm(n){return (n||'').toLowerCase().replace(/\s+/g,' ').trim()}
  function getL(){
    if(LMAP)return Promise.resolve(LMAP);
    return fetch(LOC+'map.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).then(function(m){LMAP=m||{};return LMAP});
  }
  function getMap(){
    if(MAP)return Promise.resolve(MAP);
    try{var c=JSON.parse(localStorage.getItem('nk-l2dmap')||'null');if(c&&c.m&&Object.keys(c.m).length>100&&Date.now()-c.t<6048e5){MAP=c.m;return Promise.resolve(MAP)}}catch(e){}
    return fetch(MAPURL).then(function(r){if(!r.ok)throw new Error('map');return r.json()}).then(function(a){
      var m={};a.forEach(function(x){if(x&&x.name&&x.id&&/^c\d/.test(x.id)){var k=norm(x.name);if(!m[k]||(/_/.test(m[k])&&!/_/.test(x.id)))m[k]=x.id}});
      MAP=m;try{localStorage.setItem('nk-l2dmap',JSON.stringify({t:Date.now(),m:m}))}catch(e){}return m});
  }
  /* 27/11: so khớp lỏng (bỏ dấu câu, khoảng trắng) để "Anis Star", "Anis: Star" hay "Anis：Star" đều ra cùng mã */
  function loose(n){return norm(n).replace(/[^a-z0-9]/g,'')}
  function find(M,n){var c=[n,n.replace(/\s*\(.*?\)\s*/g,' ')],p=/\((.*?)\)/.exec(n);if(p)c.push(p[1]);for(var i=0;i<c.length;i++){var k=norm(c[i]);if(M[k])return M[k]}
    var ks=Object.keys(M);for(i=0;i<c.length;i++){var l=loose(c[i]);if(!l)continue;for(var j=0;j<ks.length;j++)if(loose(ks[j])===l)return M[ks[j]]}return null}
  /* trả về mã và danh sách nơi thử theo thứ tự: repo trước, Nikke-db sau */
  function locate(n){return getL().then(function(L){var id=find(L,n);if(id)return {id:id,b:[LOC,ASSET]};
    return getMap().catch(function(){return {}}).then(function(M){var id=find(M,n);if(!id)throw new Error('nomap');return {id:id,b:[LOC,ASSET]}})})}
  function paths(base,id,p){var b=base+id+'/';if(p==='aim')return [b+'aim/'+id+'_aim_00.skel',b+'aim/'+id+'_aim_00.atlas'];if(p==='cover')return [b+'cover/'+id+'_cover_00.skel',b+'cover/'+id+'_cover_00.atlas'];return [b+id+'_00.skel',b+id+'_00.atlas']}
  function probe(id,p,B){var i=0;function next(){if(i>=B.length)return Promise.reject(new Error('404'));var u=paths(B[i++],id,p);return ver(u[0]).then(function(v){return {u:u,v:v}},next)}return next()}
  /* đọc phiên bản Spine ghi trong file .skel: 8 byte hash, rồi chuỗi phiên bản (độ dài dạng varint + 1) */
  function ver(url){return fetch(url).then(function(r){if(!r.ok)throw new Error('404');return r.arrayBuffer()}).then(function(b){
    var u=new Uint8Array(b),i=8,n=0,s=0,x;do{x=u[i++];n|=(x&127)<<s;s+=7}while((x&128)&&i<u.length);
    var t='';for(var j=0;j<n-1&&j<16;j++)t+=String.fromCharCode(u[i+j]);var m=/^(\d)\.(\d)/.exec(t);return m?m[1]+'.'+m[2]:'4.1'})}
  var player=null,cur={n:'',p:'fb'},tok=0,wT=0;
  function kill(){if(player){try{player.dispose()}catch(e){}player=null}host.innerHTML=''}
  function off(msg){clearTimeout(wT);fig.classList.remove('l2d-on','l2d-wait');kill();st.textContent=msg||''}
  function setPose(p){[].forEach.call(pose.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.dataset.p===p?'true':'false')})}
  /* 27/11: báo mã nhân vật cho dòng mã của khung ngắm (HUD Sảnh) */
  function unit(n,id){try{document.dispatchEvent(new CustomEvent('nk-unit',{detail:{n:n,id:id}}))}catch(e){}}
  function fail(e){var m=e&&e.message;return m==='nomap'?'Chưa có Live2D cho '+cur.n+' · dùng ảnh tĩnh':m==='rt'?'Không nạp được thư viện Spine (thiếu lib/) · dùng ảnh tĩnh':m==='404'?(cur.p==='fb'?'Chưa tải mô hình (chạy tai_spine.ps1) · dùng ảnh tĩnh':'Chưa có tư thế này'):'Không tải được Live2D · dùng ảnh tĩnh'+(m?' · '+String(m).slice(0,60):'')}
  function load(n,p){
    var my=++tok;cur.n=n;cur.p=p||'fb';setPose(cur.p);st.textContent='Live2D: đang tải…';
    /* giấu ảnh tĩnh tối đa 2,5s chờ Spine; quá hạn thì hiện lại ảnh tĩnh, Spine vẫn tải tiếp và thay vào khi xong */
    clearTimeout(wT);fig.classList.remove('l2d-on');fig.classList.add('l2d-wait');
    wT=setTimeout(function(){if(my===tok)fig.classList.remove('l2d-wait')},2500);
    locate(n).then(function(o){
      if(my===tok)unit(n,o.id);
      return probe(o.id,cur.p,o.b);
    }).then(function(q){
      var u=q.u;
      return rt(q.v==='4.0'?'4.0':'4.1').then(function(S){
        if(my!==tok)return;kill();
        var t=setTimeout(function(){if(my===tok&&!fig.classList.contains('l2d-on'))off('Live2D tải quá lâu · dùng ảnh tĩnh')},20000);
        player=new S.SpinePlayer(host,{skelUrl:u[0],atlasUrl:u[1],alpha:true,premultipliedAlpha:true,backgroundColor:'#00000000',showControls:false,showLoading:false,
          success:function(pl){clearTimeout(t);if(my!==tok)return;
            var a=pl.skeleton.data.animations.map(function(x){return x.name}),pick=['idle','aim_idle','cover_idle'].filter(function(x){return a.indexOf(x)>=0})[0]||a[0];
            if(pick)pl.setAnimation(pick,true);pl._nkIdle=pick;try{pl.animationState.data.defaultMix=.25}catch(e){}clearTimeout(wT);fig.classList.add('l2d-on');fig.classList.remove('l2d-wait');st.textContent='';try{formInit(pl)}catch(e){}
            /* spine-player có thể dựng xong ở trạng thái dừng: ra lệnh chạy ngay nếu đang ở Sảnh (trước đây phải đổi tab rồi quay lại mới cử động) */
            function go(){if(my!==tok||player!==pl)return;try{R.classList.contains('lobby-on')?pl.play():pl.pause()}catch(e){}}
            go();requestAnimationFrame(go);setTimeout(go,300)},
          error:function(pl,m){clearTimeout(t);if(my===tok)off(fail(new Error(m||'')))}});
      });
    }).catch(function(e){if(my!==tok)return;if(e&&e.message==='nomap')unit(n,null);off(fail(e));if(e&&(e.message==='nomap'||(e.message==='404'&&cur.p==='fb'))&&window.NKSECSKIP)window.NKSECSKIP(n)});
  }
  /* 26/11: giọng nói tiếng Nhật cho thư ký. @MAP:JS-VOICE Đọc voice/{mã}/ trong repo (script tai_spine.ps1), thiếu thì lấy từ static.dotgg.gg (nguồn giọng của nikke.gg).
     Chạm nhân vật → câu thoại chạm Sảnh; đứng yên ở Sảnh 40 giây → câu thoại chờ (chỉ sau lần chạm đầu, vì trình duyệt chặn tự phát âm thanh) */
  var VLOC='voice/',VREM='https://static.dotgg.gg/nikke/voice/ja/';
  var VT=['Lobby_Touch_1','Lobby_Touch_2','Lobby_Touch_3','Lobby_Touch_Love_1','Lobby_Touch_Love_2','Lobby_Touch_Love_3'];
  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var vOn=lsGet('nk-voice')!=='0',vid='',vLast='',vTouched=false,stayT=0,au=new Audio();au.preload='none';
  pose.insertAdjacentHTML('afterbegin','<button type="button" data-v="1" class="vbtn" aria-pressed="'+vOn+'" title="Bật/tắt giọng nói">'+(vOn?'🔊':'🔇')+'</button>');
  var vbtn=pose.querySelector('.vbtn');
  function say(k){if(!vOn||!vid)return;var f=vid+'_'+k+'.mp3';
    au.onerror=function(){if(au.src.indexOf(VREM)<0){au.src=VREM+f;au.play().catch(function(){})}};
    au.src=VLOC+vid+'/'+f;au.play().catch(function(){})}
  function stay(){clearTimeout(stayT);if(!vTouched)return;stayT=setTimeout(function(){if(R.classList.contains('lobby-on')&&au.paused)say(Math.random()<.5?'Lobby_Stay_1':'Lobby_Stay_Love_1')},40000)}
  function setVid(n){vid='';locate(n).then(function(o){if(cur.n===n)vid=String(o.id).replace(/_\d+$/,'')}).catch(function(){})}
  fig.addEventListener('click',function(e){
    if(e.target.closest('button,select,a,input,.lb-pose,.lb-pick'))return;
    var c=VT.filter(function(x){return x!==vLast}),k=c[Math.floor(Math.random()*c.length)];vLast=k;vTouched=true;say(k);stay()});
  pose.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;
    if(b.dataset.v){vOn=!vOn;lsSet('nk-voice',vOn?'1':'0');b.textContent=vOn?'🔊':'🔇';b.setAttribute('aria-pressed',String(vOn));if(!vOn){au.pause();clearTimeout(stayT)}return}
    if(b.dataset.p&&cur.n&&b.dataset.p!==cur.p)load(cur.n,b.dataset.p)});
  /* 27/11: chạm thư ký → vòng sáng tại chỗ chạm + 1 cử động ngẫu nhiên có trong mô hình (action hay ra hơn), xong tự về idle (chuyển mượt 0,25s). @MAP:JS-TOUCH
     Bỏ: idle, idle_2…, talk_start/talk_end, expression_0, hướng ngắm aim_x/aim_y, và mọi cử động đuôi _alt/_01 (thuộc dạng biến hình).
     Không lặp cử động vừa phát, 2 lần cách nhau ít nhất 0,6s. Bọc phòng lỗi riêng để không ảnh hưởng phần Live2D */
  /* 27/11 04:20: BIẾN HÌNH theo cách bạn xem trên Laplace: Ultimate Hero và Drake. @MAP:JS-FORM
     Mô hình nào có đủ expression_0 + idle_alt + expression_0_alt (hoặc đuôi _01) thì bấm vào nhân vật = đổi dạng, thay cho cử động ngẫu nhiên:
       dạng thường (idle) → bấm → expression_0 (biến hình) → lặp idle_alt
       dạng biến hình (idle_alt) → bấm → expression_0_alt (giải hình) → về idle
     Khoá bấm cho tới khi cảnh biến/giải hình chạy xong. idle_2 không dùng. Trạng thái lưu theo từng mô hình (pl._nkForm), đổi tư thế/thư ký là về dạng thường */
  var lastAct='',lastT=0,busy=0,SKIPA=/^(idle\w*|talk_start|talk_end|expression_0)$|aim_x|aim_y|(^|_)idle$|(_alt|_01)$/;
  function anims(pl){try{return pl.skeleton.data.animations}catch(e){return []}}
  function dur(pl,n){var a=anims(pl);for(var i=0;i<a.length;i++)if(a[i].name===n)return a[i].duration||0;return 0}
  function info(pl){
    if(pl._nkF)return pl._nkF;
    var N=anims(pl).map(function(x){return x.name}),pick=function(re){return N.filter(function(n){return re.test(n)})[0]||''};
    var f={names:N,into:pick(/^expression_0$/),idleAlt:pick(/^idle(_alt|_01)$/),back:pick(/^expression_0(_alt|_01)$/)};
    f.on=!!(f.into&&f.idleAlt&&f.back);
    return (pl._nkF=f);
  }
  function formInit(pl){try{pl._nkForm=0;busy=0;if(info(pl).on)st.textContent='Bấm vào nhân vật để biến hình'}catch(e){}}
  function toggleForm(pl,f,now){
    var s=pl.animationState;
    if(!pl._nkForm){s.setAnimation(0,f.into,false);s.addAnimation(0,f.idleAlt,true,0);pl._nkForm=1;busy=now+Math.max(500,dur(pl,f.into)*1000);st.textContent='Đang biến hình · bấm lần nữa để giải hình'}
    else{s.setAnimation(0,f.back,false);if(pl._nkIdle)s.addAnimation(0,pl._nkIdle,true,0);pl._nkForm=0;busy=now+Math.max(500,dur(pl,f.back)*1000);st.textContent='Bấm vào nhân vật để biến hình'}
    pl.play();
  }
  function react(){
    if(!player||!fig.classList.contains('l2d-on'))return;
    if(window.NKDBG_HOLD)return; /* ?debug: đang xem thử 1 animation thì chạm không đổi */
    var now=Date.now();if(now-lastT<600||now<busy)return;
    var pl=player,f=info(pl);
    if(f.on){lastT=now;try{toggleForm(pl,f,now)}catch(e){}return}
    var a=f.names.filter(function(n){return !SKIPA.test(n)});
    if(!a.length)return;
    var bag=[];a.forEach(function(n){if(n===lastAct&&a.length>1)return;bag.push(n);if(/(^|_)action$/.test(n))bag.push(n,n)});
    var k=bag[Math.floor(Math.random()*bag.length)];lastAct=k;lastT=now;
    try{var s=pl.animationState;s.setAnimation(0,k,false);if(pl._nkIdle)s.addAnimation(0,pl._nkIdle,true,0);busy=now+Math.min(4000,dur(pl,k)*1000);pl.play()}catch(e){}
  }
  function tap(e){var r=fig.getBoundingClientRect(),d=document.createElement('span'),kb=e.detail===0;/* Enter/Space: vòng sáng ở giữa thư ký */d.className='l2d-tap';d.style.left=(kb?r.width/2:e.clientX-r.left)+'px';d.style.top=(kb?r.height*.45:e.clientY-r.top)+'px';fig.appendChild(d);setTimeout(function(){d.remove()},650)}
  fig.addEventListener('click',function(e){if(e.target.closest('button,select,a,input,.lb-pose,.lb-pick'))return;try{tap(e);react()}catch(x){}});
  /* 27/11: mở trang bằng ?debug → dưới thanh tư thế hiện animation đang chạy, dáng chờ thường,
     và mọi animation của mô hình. Bấm tên = phát LẶP MÃI animation đó (không tự về idle) để xem kỹ; bấm "idle" để về như cũ. Bọc phòng lỗi riêng. @MAP:JS-L2D-DEBUG */
  try{if(/[?&]debug\b/.test(location.search)){
    var dbg=document.createElement('div');dbg.className='l2d-dbg';pose.appendChild(dbg);var dbgPl=null;
    var dbgList=function(){var pl=player;if(!pl||!pl.skeleton){if(dbgPl!==0){dbg.innerHTML='<div class="now">chưa có mô hình</div>';dbgPl=0;window.NKDBG_HOLD=''}return}
      if(pl===dbgPl)return;dbgPl=pl;window.NKDBG_HOLD='';var f=info(pl);
      dbg.innerHTML='<div class="now"></div><div class="map">chờ thường: <b>'+(pl._nkIdle||'—')+'</b> · biến hình: <b>'+(f.on?f.into+' → '+f.idleAlt+' · giải: '+f.back:'không có')+'</b> · bấm tên để lặp mãi, bấm <b>'+(pl._nkIdle||'idle')+'</b> để về như cũ</div>'+
        '<div class="all">'+f.names.map(function(n){return '<button type="button" data-a="'+n+'">'+n+'</button>'}).join('')+'</div>';
      try{console.log('[NIKKE debug] '+(cur&&cur.n)+' · animation: '+f.names.join(', '))}catch(e){}};
    var dbgNow=function(){dbgList();var pl=player,n='';try{var c=pl.animationState.getCurrent(0);n=c&&c.animation?c.animation.name:''}catch(e){}
      var el=dbg.querySelector('.now');if(el&&pl&&pl.skeleton)el.textContent='▶ đang chạy: '+(n||'—')+(pl._nkForm?' · dạng BIẾN HÌNH':'')+(window.NKDBG_HOLD?' · đang xem thử (lặp)':'');
      [].forEach.call(dbg.querySelectorAll('.all button'),function(b){b.classList.toggle('on',b.dataset.a===n)})};
    dbg.addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b||!player)return;e.stopPropagation();
      try{var a=b.dataset.a;player.animationState.setAnimation(0,a,true);window.NKDBG_HOLD=a===player._nkIdle?'':a;if(a===player._nkIdle)player._nkForm=0;player.play()}catch(x){}});
    setInterval(dbgNow,250);
  }}catch(e){}
  /* rời Sảnh thì dừng vẽ và dừng tiếng cho đỡ tốn pin, quay lại thì chạy tiếp */
  new MutationObserver(function(){var on=R.classList.contains('lobby-on');if(player)try{on?player.play():player.pause()}catch(e){}try{if(!on){au.pause();clearTimeout(stayT)}else stay()}catch(e){}}).observe(R,{attributes:true,attributeFilter:['class']});
  window.NKL2D=function(n){off('');load(n,'fb');try{au.pause();clearTimeout(stayT);setVid(n)}catch(e){}};
  if(window.NKSEC)window.NKL2D(window.NKSEC);
})();
