(function(){
  /* khung NIKKE META: cột "Bạn" đổi theo acc đang xem (acc chính giữ nguyên số liệu gốc) @MAP:JS-NKACC-META · mảng OWN = NIKKE acc clone */
  var OWN=['Marian: Queen','Scarlet: Goddeath','Crown','Nayuta','Anis: Star','Biscuit','Bay','Laplace: Ultimate Hero','Snow White: Heavy Arms','Ade: Agent Bunny','Rapunzel: Sanctuary','Mast: Romantic Maid','Harran','Trony','Ade','Label','Jackal','Siren (Little Mermaid)','Drake: Great Villain','Quency: Escape Queen','Ein','Bready','Mast','Elegg','Noir','Dolla','Vesti: Tactical Upgrade','D','Drake','Privaty','Helm','Liberalio','Naga'];
  var AB={'Rapi: RH':'Rapi: Red Hood','Snow White: HA':'Snow White: Heavy Arms','Neon: VE':'Neon: Vision Eye','Mast: RM':'Mast: Romantic Maid','Scarlet: BS':'Scarlet: Black Shadow','Eunhwa: TU':'Eunhwa: Tactical Upgrade','Eunhwa: TA':'Eunhwa: Tactical Upgrade','Siren':'Siren (Little Mermaid)','Little Mermaid':'Siren (Little Mermaid)','Laplace: UH':'Laplace: Ultimate Hero','Drake: GV':'Drake: Great Villain','Quency: EQ':'Quency: Escape Queen','Ade: AB':'Ade: Agent Bunny'};
  function has(n){return OWN.indexOf(AB[n]||n)>=0}
  function txt(td){var n=td.firstChild;while(n&&n.nodeType!==3)n=n.nextSibling;return (n?n.nodeValue:td.textContent).trim()}
  var rows=[];
  document.querySelectorAll('#meta .mb-p tbody tr').forEach(function(tr){
    var p=tr.closest('.mb-p').id,last=tr.cells[tr.cells.length-1],h,c;
    if(p==='mp-sq'){
      var miss=txt(tr.cells[1]).split(/\s[+·]\s/).map(function(s){return s.trim()}).filter(function(s){return !has(s)});
      h=miss.length?(miss.length===1?'Thiếu '+miss[0]:'Thiếu '+miss.length):'✔ Đủ';c=!miss.length;
    }else{
      c=has(txt(tr.cells[2]));h=c?'✔':(p==='mp-tr'?'Chưa có':'Thiếu');
    }
    rows.push({tr:tr,td:last,m:[last.innerHTML,last.className,tr.className],c:[h,c?'ok':'no',c?'':'miss']});
  });
  window.NKACC=function(a){rows.forEach(function(r){var v=a==='c'?r.c:r.m;r.td.innerHTML=v[0];r.td.className=v[1];r.tr.className=v[2]})};
  window.NKACC(document.documentElement.dataset.acc);
})();
