(function(){
  /* ===== 27/11 · HUD SẢNH ===== @MAP:JS-HUD
     Đổi thư ký → khung ngắm thu lại rồi mở ra (khoá mục tiêu mới), dòng mã "UNIT c472 · FIRE · BURST III · LOCKED".
     Mã nhân vật lấy từ sự kiện nk-unit của phần Spine; chưa có Live2D thì ghi N/A. Lớp HUD không bắt chuột */
  var R=document.documentElement;if(!R.classList.contains('v2'))return;
  var sc=document.getElementById('lb-scope'),tag=document.getElementById('lb-tag'),clk=document.getElementById('lb-clk');if(!sc||!tag)return;
  var EL={fire:'FIRE',water:'WATER',wind:'WIND',elec:'ELECTRIC',iron:'IRON'},row=null,uid='',lT=0;
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  function draw(){if(!row)return;var acq=sc.classList.contains('acq');
    var p=['UNIT '+(uid||'····'),EL[row[5]]||'',row[6]?'BURST '+row[6]:''].filter(Boolean);
    tag.innerHTML=esc(p.join(' · '))+' · <b>'+(acq?'ACQUIRING':'LOCKED')+'</b>'}
  function lock(r){row=r;uid='';sc.classList.remove('lock');void sc.offsetWidth;sc.classList.add('lock','acq');draw();
    clearTimeout(lT);lT=setTimeout(function(){sc.classList.remove('acq');draw()},700)}
  document.addEventListener('nk-sec',function(e){if(e.detail)lock(e.detail)});
  document.addEventListener('nk-unit',function(e){var d=e.detail||{};if(!row||d.n!==row[1])return;uid=d.id?String(d.id):'N/A';draw()});
  if(window.NKSECROW)lock(window.NKSECROW);
  /* đồng hồ góc phải HUD */
  function two(n){return (n<10?'0':'')+n}
  function tick(){if(!clk)return;var d=new Date();clk.textContent='SYS ONLINE · '+two(d.getHours())+':'+two(d.getMinutes())+':'+two(d.getSeconds())}
  tick();setInterval(tick,1000);
})();
