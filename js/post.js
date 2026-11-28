(function(){
  /* Thứ tự cột chung: # · Tier · NIKKE · Class · Code · Burst · Vũ khí · (cột riêng của bảng) */ /* @MAP:JS-POST */
  var K={Attacker:'att',Defender:'def',Supporter:'sup'};
  function ic(c){return '<svg class="ci" aria-hidden="true"><use href="#i-'+K[c]+'"/></svg>'}
  function nm(td){var n=td.firstChild;while(n&&n.nodeType!==3)n=n.nextSibling;return n?n.nodeValue.trim():td.textContent.trim()}
  var CN={fire:'Fire',water:'Water',wind:'Wind',elec:'Electric',iron:'Iron'};
  function tb(t){return '<span class="tb t-'+t+'">'+t.toUpperCase()+'</span>'}
  function cd(c){return '<span class="code '+c+'">'+CN[c]+'</span>'}
  /* 1) đọc dữ liệu từ mục 06 (thứ tự gốc: # NIKKE Tier Code Burst Vũ khí Class Collection) */
  var R={};
  document.querySelectorAll('#roster tbody tr').forEach(function(tr){
    if(tr.classList.contains('grp')||tr.cells.length<8)return;
    var c=tr.cells,b=c[2].querySelector('.tb'),q=c[5].querySelector('.wp');
    R[nm(c[1])]={t:b?b.outerHTML:'',c:c[3].innerHTML,b:c[4].textContent.trim(),w:q?q.dataset.w:c[5].textContent.trim(),k:c[6].textContent.trim()};
  });
  R['Siren']=R['Siren (Little Mermaid)'];
  /* 5 con bạn chưa có: tier nikke.gg 11/2026 */
  var X=window.NKX={'Crown':['sss','iron','II','MG','Defender'],'Cinderella: Crystal Wave':['sss','iron','III','MG','Attacker'],'Marian: Queen':['sss','fire','III','MG','Attacker'],'Dorothy: Serendipity':['s','water','III','SG','Attacker'],'Mihara: Bonding Chain':['a','fire','III','MG','Attacker']};
  for(var n in X){var v=X[n];R[n]={t:tb(v[0]),c:cd(v[1]),b:v[2],w:v[3],k:v[4]}}
  /* 2) mục 06: đổi chỗ cột */
  var ORD=[0,2,1,6,3,4,5,7,8,9];
  document.querySelectorAll('#roster table tr').forEach(function(tr){
    if(tr.classList.contains('grp')||tr.cells.length<8)return;
    var c=[].slice.call(tr.cells);
    if(tr.parentNode.tagName==='TBODY'){var v=c[6].textContent.trim();if(K[v])c[6].innerHTML=ic(v)+v;c[6].classList.add('cl')}
    ORD.forEach(function(i){tr.appendChild(c[i])});
  });
  /* 3) khung NIKKE META: tab NIKKE và Treasure dựng lại theo cùng thứ tự */
  ['#mp-nk','#mp-tr'].forEach(function(id){
    var t=document.querySelector(id+' table');if(!t)return;
    var h=t.tHead.rows[0],hc=[].slice.call(h.cells);
    h.innerHTML='';
    [hc[0].outerHTML,'<th>Tier</th>',hc[1].outerHTML,'<th>Class</th>','<th>Code</th>','<th>Burst</th>','<th>Vũ khí</th>'].concat(hc.slice(2).map(function(x){return x.outerHTML})).forEach(function(s){h.insertAdjacentHTML('beforeend',s)});
    [].slice.call(t.tBodies[0].rows).forEach(function(tr){
      var c=[].slice.call(tr.cells),d=R[nm(c[1])]||{t:'',c:'',b:'',w:'',k:''};
      tr.innerHTML='';tr.appendChild(c[0]);
      tr.insertAdjacentHTML('beforeend','<td>'+d.t+'</td>');tr.appendChild(c[1]);
      ['<td class="cl">'+(K[d.k]?ic(d.k)+d.k:'')+'</td>','<td>'+d.c+'</td>','<td>'+d.b+'</td>','<td>'+(window.NKWP?NKWP(d.w):d.w)+'</td>'].forEach(function(s){tr.insertAdjacentHTML('beforeend',s)});
      c.slice(2).forEach(function(x){tr.appendChild(x)});
    });
  });
  /* 4) gắn nhãn cột cho từng ô để điện thoại hiện dạng thẻ (xem CSS table.cards) */
  document.querySelectorAll('#roster table, #mp-nk table, #mp-tr table').forEach(function(t){
    t.classList.add('cards');
    var hs=[].map.call(t.tHead.rows[0].cells,function(h){return h.textContent.trim()});
    [].forEach.call(t.tBodies[0].rows,function(tr){if(tr.classList.contains('grp'))return;[].forEach.call(tr.cells,function(td,i){td.dataset.l=hs[i]})});
  });
  /* 5) thẻ NIKKE ở mục 01, 09, 10, 11, 12: thêm dòng Cube và Overload lấy từ bảng của mục 07 (bỏ qua thẻ đã ghi sẵn trong dòng Skill) */
  var CB=window.NKCUBE||{},GR=window.NKGEAR||{},AL={'Siren':'Siren (Little Mermaid)','Emma: TU':'Emma: Tactical Upgrade','Eunhwa: TU':'Eunhwa: Tactical Upgrade','Vesti: TU':'Vesti: Tactical Upgrade','Asuka':'Asuka Shikinami Langley','Scarlet: BS':'Scarlet: Black Shadow','Snow White: HA':'Snow White: Heavy Arms','Laplace: UH':'Laplace: Ultimate Hero','Drake: GV':'Drake: Great Villain'};
  document.querySelectorAll('#build .nk, #ai .nk, #pvp .nk, #story .nk, #tower .nk').forEach(function(k){
    var e=k.querySelector('.nm');if(!e)return;
    var sk=k.querySelector('.sk'),st=sk?sk.textContent:'';
    var names=e.textContent.trim().split(' / ');
    [['Cube',CB],['Overload',GR]].forEach(function(p){
      if(st.indexOf(p[0])>=0)return;
      function g(n){return p[1][AL[n]||n]}
      if(!names.some(g))return;
      var txt=names.length>1?names.map(function(n){return n+': '+(g(n)||'?')}).join(' · '):g(names[0]);
      k.insertAdjacentHTML('beforeend','<span class="cb"><b>'+p[0]+':</b> '+txt+'</span>');
    });
  });
  /* 5b) thẻ NIKKE ở mọi mục: chữ vũ khí trong dòng loại (vd "Attacker · MG") đổi thành icon */
  if(window.NKWP)document.querySelectorAll('.nk .meta').forEach(function(m){
    [].slice.call(m.childNodes).forEach(function(n){
      if(n.nodeType!==3||!/\b(AR|SMG|SG|SR|RL|MG)\b/.test(n.nodeValue))return;
      var s=document.createElement('span');
      s.innerHTML=n.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\b(AR|SMG|SG|SR|RL|MG)\b/g,function(x){return NKWP(x)});
      m.replaceChild(s,n);
    });
  });
  /* 6) ảnh NIKKE nikke/{tên}.png (tải bằng tai_anh_nikke.ps1). Cùng quy tắc tên file với script: bỏ phần trong ngoặc, bỏ ":", "." thành cách, chữ thường, cách thành "_"
        (vd "Mast: Romantic Maid" → mast_romantic_maid.png). Tên viết tắt trên thẻ đổi về tên đầy đủ trước; thẻ ghi "A / B" lấy ảnh của con đầu. */
  var AV={'Rapi: RH':'Rapi: Red Hood','Mast: RM':'Mast: Romantic Maid','Neon: VE':'Neon: Vision Eye','Quency: EQ':'Quency: Escape Queen','Ade: AB':'Ade: Agent Bunny','Arcana: FM':'Arcana: Fortune Mate','Snow White: ID':'Snow White: Innocent Days','Little Mermaid':'Siren'};
  function slug(n){n=n.split(' / ')[0].trim();n=AV[n]||AL[n]||n;return n.replace(/\(.*?\)/g,'').replace(/:/g,'').replace(/\./g,' ').trim().toLowerCase().replace(/\s+/g,'_')}
  /* 6a) thẻ NIKKE ở mọi mục (đáng build, Wishlist, đội hình, PvP, tháp, Solo Raid): ảnh làm nền góc phải như thẻ mục 01; thiếu ảnh thì giữ thẻ như cũ */
  document.querySelectorAll('.nk').forEach(function(k){
    var e=k.querySelector(':scope>.nm');if(!e)return;
    var s=slug(e.textContent);if(!s)return;
    var src='nikke/'+s+'.png',im=new Image();
    im.onload=function(){
      var t=document.createElement('div');t.className='top';
      ['.nm','.meta','.why'].forEach(function(s){var x=k.querySelector(':scope>'+s);if(x)t.appendChild(x)});
      k.insertBefore(t,k.querySelector(':scope>.sk')||k.querySelector(':scope>.cb')||null);
      k.insertAdjacentHTML('afterbegin','<span class="bg" style="--img:url('+src+')"></span>');
      k.classList.add('hasbg');
    };
    im.src=src;
  });
  /* 6b) bảng mục 07 (cả hai acc): ảnh làm nền ô tên (trên điện thoại phủ nửa phải cả thẻ), cùng một tỉ lệ phóng cho mọi dòng vì dòng nào cũng cao bằng nhau; bấm vào dòng để mở/thu chữ bị rút gọn */
  document.querySelectorAll('#roster td.nmc').forEach(function(td){var s=slug(nm(td));if(s)td.insertAdjacentHTML('afterbegin','<span class="rbg" style="--img:url(nikke/'+s+'.png)"></span>')});
  document.querySelectorAll('#roster tbody').forEach(function(tb){tb.addEventListener('click',function(ev){var tr=ev.target.closest('tr');if(tr&&!tr.classList.contains('grp')&&!ev.target.closest('a')&&!ev.target.closest('.hasg'))tr.classList.toggle('open')})});
  /* 6c) đội Solo Raid trang đầu: ảnh thẻ dọc nhỏ, đủ cả hình (không cắt), đứng trước tên; thiếu file thì ảnh tự gỡ */
  function pt(n){var s=slug(n);return s?'<img class="pt" src="nikke/'+s+'.png" alt="" loading="lazy" onerror="this.remove()">':''}
  document.querySelectorAll('.sr-team .nm').forEach(function(e){e.insertAdjacentHTML('beforebegin',pt(e.textContent))});
})();
