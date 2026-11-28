(function(){
  /* ===== 27/11 · ĐỢT 2: THẺ ĐỘI HÌNH GỌN ===== @MAP:JS-TEAM
     Chỉ chạy ở giao diện mới. Không đổi nội dung gốc: thêm đầu thẻ (.tm-h) cho mỗi .team, ảnh nikke/{slug}.png vào thẻ NIKKE,
     đánh dấu con chưa có. Acc của đội: nằm trong .acc-c → acc clone, .acc-m → acc chính, phần chung → acc đang chọn (đổi acc thì tính lại).
     Sở hữu lấy từ NKROWS: acc clone = rs-c; acc chính = rs-on + rs-off. So tên lỏng: bỏ dấu câu, bỏ ngoặc, hiểu viết tắt kiểu "Laplace: UH" */
  var R=document.documentElement;if(!R.classList.contains('v2'))return;
  function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
  function L(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'')}
  function vars(n){n=String(n||'');var o=[L(n)],np=n.replace(/\s*\(.*?\)\s*/g,' ').trim(),p=/\((.*?)\)/.exec(n);o.push(L(np));if(p)o.push(L(p[1]));
    var c=np.indexOf(':');if(c>0){var s=np.slice(c+1).trim();o.push(L(np.slice(0,c))+s.split(/\s+/).map(function(w){return w.charAt(0)}).join('').toLowerCase())}return o}
  var SETS={};
  function own(a){if(SETS[a])return SETS[a];var S={};
    (window.NKROWS||[]).forEach(function(p){var r=p&&p[1];if(!r||r[0]==='G')return;var ok=a==='c'?p[0]==='rs-c':(p[0]==='rs-on'||p[0]==='rs-off');if(ok)vars(r[1]).forEach(function(k){if(k)S[k]=1})});
    return (SETS[a]=S)}
  /* thẻ ghi "A / B" (hai lựa chọn): có một trong hai là tính sở hữu */
  function has(S,n){return String(n||'').split(' / ').some(function(m){var v=vars(m.trim());for(var i=0;i<v.length;i++)if(v[i]&&S[v[i]])return true;return false})}
  function accOf(t){return t.closest('.acc-c')?'c':t.closest('.acc-m')?'m':(R.dataset.acc==='c'?'c':'m')}
  function slug(n){n=n.split(' / ')[0].trim();return n.replace(/\(.*?\)/g,'').replace(/:/g,'').replace(/\./g,' ').trim().toLowerCase().replace(/\s+/g,'_')}
  var TEAMS=$$('.team').filter(function(t){return t.querySelector(':scope>.nk')});
  TEAMS.forEach(function(t){
    t.classList.add('tm');
    var lab=t.querySelector(':scope>.lab'),h=document.createElement('div');h.className='tm-h';
    h.innerHTML='<span class="tm-own"></span><span class="tm-pips" aria-hidden="true"></span>';
    if(lab)h.insertBefore(lab,h.firstChild);
    t.insertBefore(h,t.firstChild);
    $$(':scope>.nk',t).forEach(function(k){var nm=k.querySelector('.nm');var n=k.getAttribute('data-n')||(nm?nm.textContent.trim():'');k._tmn=n;
      if(n&&!k.querySelector('.tm-pt')){var im=document.createElement('img');im.className='tm-pt';im.alt='';im.loading='lazy';im.onerror=function(){im.remove()};im.src='nikke/'+slug(n)+'.png';k.insertBefore(im,k.firstChild)}});
    /* đoạn phân tích: các p.note nằm liền ngay sau đội */
    var notes=[],s=t.nextElementSibling;
    while(s&&!s.classList.contains('team')&&s.classList.contains('note')){s.classList.add('tm-note');notes.push(s);s=s.nextElementSibling}
    if(notes.length||t.querySelector('.nk .why,.nk .sk,.nk .cb')){
      var b=document.createElement('button');b.type='button';b.className='tm-more';b.setAttribute('aria-expanded','false');b.innerHTML='PHÂN TÍCH <i aria-hidden="true">▾</i>';h.appendChild(b);
      h.addEventListener('click',function(){var o=!t.classList.contains('open');t.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.firstChild.nodeValue=o?'THU GỌN ':'PHÂN TÍCH ';notes.forEach(function(x){x.classList.toggle('show',o)})});
    }
  });
  function upd(){TEAMS.forEach(function(t){
    var S=own(accOf(t)),ks=$$(':scope>.nk',t),x=0;
    ks.forEach(function(k){var ok=has(S,k._tmn);if(ok)x++;k.classList.toggle('tm-miss',!ok);
      var nb=k.querySelector(':scope>.tm-no');if(!ok&&!nb){nb=document.createElement('span');nb.className='tm-no';nb.textContent='CHƯA CÓ';k.appendChild(nb)}else if(ok&&nb)nb.remove()});
    var n=ks.length;t.classList.toggle('full',x===n);
    t.querySelector('.tm-own').innerHTML=x+'/'+n+'<small>sở hữu</small>';
    t.querySelector('.tm-pips').innerHTML=ks.map(function(k,i){return '<i'+(i<x?' class="on"':'')+'></i>'}).join('')})}
  upd();
  var old=window.NKACC;window.NKACC=function(a){if(old)old(a);try{upd()}catch(e){}};
})();
