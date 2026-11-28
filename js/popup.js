(function(){
  /* 7) popup thông tin NIKKE. INFO: khoá là tên đầy đủ, gộp dữ liệu bảng mục 07 (acc chính + acc clone), 5 con chưa có, Cube, Overload. @MAP:JS-POPUP
        NOTE: chữ ghi trên các thẻ NIKKE (dòng lý do, dòng Skill) kèm tên mục. Thẻ bấm được có class "hasg" và data-n là tên đầy đủ */
  var CN={fire:'Fire',water:'Water',wind:'Wind',elec:'Electric',iron:'Iron'},CL={A:'Attacker',D:'Defender',S:'Supporter'},K={Attacker:'att',Defender:'def',Supporter:'sup'};
  var TG={in:'VÀO SYNC',out:'ĐÃ RÚT',core:'CORE SYNC',new:'MỚI'},PR={m:['must','PHẢI CÓ'],s:['should','NÊN CÓ'],k:['skip','KHÔNG CẦN']};
  var AN={'rs-on':['m','Đã Sync · LV 257'],'rs-off':['m','Chưa Sync · LV 01'],'rs-c':['c','Synchro · LV 120']};
  var ST={b1:'★ Trụ cột',b2:'◆ Chuyên boss',b3:'○ Theo dõi'};
  var AL={'Siren':'Siren (Little Mermaid)','Little Mermaid':'Siren (Little Mermaid)','Emma: TU':'Emma: Tactical Upgrade','Eunhwa: TU':'Eunhwa: Tactical Upgrade','Eunhwa: TA':'Eunhwa: Tactical Upgrade','Vesti: TU':'Vesti: Tactical Upgrade','Asuka':'Asuka Shikinami Langley','Scarlet: BS':'Scarlet: Black Shadow','Snow White: HA':'Snow White: Heavy Arms','Snow White: ID':'Snow White: Innocent Days','Laplace: UH':'Laplace: Ultimate Hero','Drake: GV':'Drake: Great Villain','Rapi: RH':'Rapi: Red Hood','Mast: RM':'Mast: Romantic Maid','Neon: VE':'Neon: Vision Eye','Quency: EQ':'Quency: Escape Queen','Ade: AB':'Ade: Agent Bunny','Arcana: FM':'Arcana: Fortune Mate'};
  function full(n){n=(n||'').split(' / ')[0].replace(/\s+/g,' ').trim();return AL[n]||n}
  function nm(td){var n=td.firstChild;while(n&&n.nodeType!==3)n=n.nextSibling;return n?n.nodeValue.trim():td.textContent.trim()}
  var INFO=window.INFO={},NOTE={};
  function get(n){return INFO[n]||(INFO[n]={acc:[]})}
  (window.NKROWS||[]).forEach(function(p){
    var r=p[1],o=get(r[1]),a=AN[p[0]];
    if(!o.t){o.t=r[3];o.tn=r[4];o.c=r[5];o.b=r[6];o.w=r[7];o.k=CL[r[8]];o.col=r[9];o.coln=r[10]||''}
    o.acc.push({a:a[0],s:a[1],tg:TG[r[2]]||'',n:p[0]==='rs-c'?r[4]:'',st:r[0]});
  });
  var X=window.NKX||{},CB=window.NKCUBE||{},GR=window.NKGEAR||{};
  for(var n in X){var v=X[n],o=get(n);if(!o.t){o.t=v[0];o.c=v[1];o.b=v[2];o.w=v[3];o.k=v[4]}}
  Object.keys(CB).concat(Object.keys(GR)).forEach(function(n){var o=get(n);o.cb=CB[n];o.gr=GR[n]});
  /* gắn "hasg" + data-n cho thẻ NIKKE ở mọi mục, ô tên bảng mục 07, NIKKE META, đội Solo Raid */
  function mark(el,n){if(n){el.classList.add('hasg');el.dataset.n=n}}
  function sec(el){var s=el.closest('section');if(!s)return '';var no=s.querySelector('.sec-no'),h=s.querySelector('h2');return (no?'Mục '+no.textContent+' · ':'')+(h?h.textContent:'')}
  document.querySelectorAll('.nk').forEach(function(k){
    var e=k.querySelector('.nm');if(!e)return;
    var n=full(e.textContent);mark(k,n);
    var t=[].map.call(k.querySelectorAll('.why,.sk'),function(x){return x.textContent.replace(/\s+/g,' ').trim()}).filter(Boolean).join(' · ');
    if(!t)return;
    var L=NOTE[n]||(NOTE[n]=[]),s=sec(k)+(k.closest('.acc-c')?' (acc clone)':k.closest('.acc-m')?' (acc chính)':'');
    if(!L.some(function(x){return x[1]===t}))L.push([s,t]);
  });
  document.querySelectorAll('#roster td.nmc').forEach(function(td){mark(td,full(nm(td)))});
  document.querySelectorAll('#mp-nk tbody tr, #mp-tr tbody tr').forEach(function(tr){if(tr.cells[2])mark(tr.cells[2],full(nm(tr.cells[2])))});
  document.querySelectorAll('.sr-team li').forEach(function(li){var e=li.querySelector('.nm');if(e)mark(li,full(e.textContent))});
  /* dựng nội dung popup; mục nào thiếu thì ghi "Chưa có dữ liệu" */
  var ND='<span class="gnd">Chưa có dữ liệu</span>';
  function row(l,v){return '<div class="gr"><b>'+l+'</b><div>'+(v||ND)+'</div></div>'}
  /* tóm tắt kỹ năng 1 dòng mỗi kỹ năng [S1, S2, Burst], viết lại gọn từ trang nhân vật nikke.gg [39], 11/2026; khoá là tên đầy đủ như INFO */
  var SK=window.NKSKILL={/* @MAP:DATA-SKILL */
'Yulha':['Bị đánh đủ 30 lần: vào trạng thái Bình tĩnh, tự +24,5% chí mạng 20s.','Hồi chiêu 30s: cả đội +90,75% ATK trong 5s và chia đều sát thương nhận vào 10s.','Đánh mọi kẻ địch; nếu đang Bình tĩnh thì đánh thêm một lần nữa cùng sức mạnh.'],
'Crown':['Đầu Full Burst: con vừa Burst +ATK (theo ATK Crown) và +tốc nạp đạn 15s; con còn lại +DEF và +tốc nạp đạn.','Bắn đủ số phát thì tích Relax; đầy cộng dồn thì bất tử 5s, khiêu khích mọi kẻ địch, tự hồi máu. Mỗi lần được hồi máu: cả đội +sát thương 7s.','Cả đội +sát thương 15s và nhận khiên.'],
'Marian: Queen':['Cứ 4s phóng giáo vào kẻ địch ngẫu nhiên; trúng thì gắn Vết thương hở (nhận thêm sát thương, vĩnh viễn). Khi Burst: gắn cho mọi kẻ địch.','Sau Burst 10s: cứ 2 phát bắn thì đánh vào lõi mọi kẻ địch có Vết thương hở, giáo phóng nhanh hơn. Vào Full Burst: +sát thương giáo hoặc +sát thương lõi.','Nạp đầy đạn, MG quay nhanh tối đa, +ATK và +sát thương lớn 10s, đánh mọi kẻ địch.'],
'Rapi: Red Hood':['Không có Burst I khác: tự chuyển thành Burst I, Full Burst giảm hồi chiêu cả đội 7,48s. Có Burst I khác: Full Burst tự +ATK rất lớn, +sát thương vào bộ phận chặn đòn.','Đánh kẻ địch Electric luôn tính khắc hệ. Mỗi 120 phát bắn 1 đạn dính, đạn nổ khi vào Full Burst.','Ở bậc I: tự giảm 20s hồi chiêu, cả đội +ATK. Ở bậc III: sát thương cực lớn vào 1 mục tiêu, đạn dính mạnh và ra nhanh hơn 10s.'],
'Anis: Star':['Cả đội nạp Burst nhanh hơn. Là Burst I duy nhất: tự +ATK, Full Burst giảm hồi chiêu cả đội 7,48s. Có Burst I khác: chuyển sang Burst lại ở bậc I. Bắn tích lực đầy gây thêm sát thương.','Vào Full Burst: cả đội +sát thương, +sát thương nổ; nếu là Burst I duy nhất thì cả đội +ATK. Ở chế độ kia: bắn tích lực đầy hồi máu cả đội.','Gọi sao tự bắn kẻ địch ngẫu nhiên 10s, tích lực chỉ 0,7s, +DEF. Burst I duy nhất: tự +sát thương; chế độ kia: cả đội +máu tối đa.'],
'Snow White: Heavy Arms':['Khi tích lực: khóa tối đa 5 kẻ địch (nhận thêm sát thương) và nạp đạn tự động. Bắn tích lực đầy: tự bắn thêm vào mọi mục tiêu đã khóa.','Tích lực cố định 1,2s. Tích lực đầy: xuyên giáp, +ATK, +sát thương bộ phận. Vào bậc III: +ATK lớn 10s.','+sát thương 10s. 2 phát kế tiếp tích lâu hơn nhưng khóa tới 15 mục tiêu, sát thương rất lớn. Bắn hạ đạn bay của địch.'],
'Scarlet: Goddeath':['Đòn thường xuyên giáp, diện rộng, +chí mạng; mỗi phát chém thêm 1 đòn vào mục tiêu gần tâm. Full Burst: +sát thương chí mạng.','Cứ 2 phát chí mạng thì nạp lại 1 viên. Khi Burst: +chí mạng, +sát thương rất lớn, đòn chém thêm mạnh gấp đôi 10s.','Đổi vũ khí 10s: tầm đánh gấp đôi, +ATK lớn; gây sát thương cực lớn vào 1 mục tiêu gần tâm.'],
'Scarlet: Black Shadow':['Đếm số phát tích lực đầy: lần 3 đánh 1 mục tiêu DEF thấp nhất, lần 6 chia sát thương trong tầm, lần 9 chia sát thương mọi kẻ địch.','Vào Full Burst: +60% băng đạn và nạp đầy.','10s: số phát cần cho S1 giảm còn 1/2/3, +ATK và +sát thương tích lực rất lớn.'],
'Mast: Romantic Maid':['Mỗi lần vào bậc I: +1 Say (giảm chính xác, tối đa 3). Khi đang Say: cả đội +chí mạng và +ATK.','Vào bậc III khi đang Say: cả đội +sát thương chia và +tốc nạp đạn theo số Say. Đủ 3 Say lúc hết Full Burst thì tự choáng 10s (Anchor gỡ được).','Cả đội +sát thương chí mạng, +sát thương 10s; thêm +ATK theo số Say.'],
'Nayuta':['Bất khuất 9s đầu trận. Mỗi lần S2 cộng dồn: cả đội +ATK, +sát thương lõi, chia đều hồi máu; tự hồi máu. Khi Burst, bắn tích lực đầy đánh mọi kẻ địch, đánh thêm mục tiêu chính.','Cứ 3s +1 cộng dồn chính xác (tối đa 30); đủ 2/10/30 cộng dồn thì lần lượt +ATK, +sát thương, +sát thương lõi.','Cả đội +sát thương 15s, đánh mọi kẻ địch; tự đổi vũ khí bắn tích lực, vô hạn đạn 10s.'],
'Liberalio':['Vào Full Burst: +ATK rất lớn 3s, tăng tốc tích lực cho 1 Burst III. Tích lực đầy trúng lõi: +sát thương 60s; mỗi phát tích lực đầy đánh thêm 5 đòn.','Tích lực đầy trúng boss chính: +sát thương rất lớn (vĩnh viễn). Trúng quái thường: tích lực cố định 1s. Không bị tăng/giảm tốc tích lực.','+sát thương 10s, đánh lớn mọi kẻ địch.'],
'Siren (Little Mermaid)':['Cả đội bắn liên tục khi đang tập trung. Hết Full Burst: giảm hồi chiêu cả đội 7,48s. Cả đội bắn đủ 400 viên: nạp 37% thanh Burst.','Gắn Bong bóng lên kẻ địch (nhận thêm sát thương); bắn đủ 50 phát thì nổ, choáng 3s. Trong Full Burst và mỗi 500 viên cả đội bắn: bắn bong bóng vào kẻ địch ngẫu nhiên.','Cả đội +sát thương 10s và nạp lại 1/3 băng đạn; tự +ATK.'],
'Vesti: Tactical Upgrade':['Bắn tích lực đầy: 3 phát kế tiếp tích lực nhanh gấp đôi và +sát thương tích lực; mất khi nạp lại đầy đạn.','Mỗi phát tích lực đầy gây thêm sát thương chuẩn (bỏ qua DEF). Đi cùng bộ Absolute: +ATK, +sát thương nổ.','10s: tầm nổ gấp đôi, +sát thương chuẩn; đánh sát thương chuẩn mọi kẻ địch (kể cả bộ phận).'],
'Ein':['Đầu trận gọi 4 lông vũ. Vào bậc III: +ATK lớn 10s.','Mỗi lông vũ gọi ra đánh 1 kẻ địch ngẫu nhiên bằng sát thương chuẩn. Bắn tích lực đầy: +sát thương phát đó.','Gọi 6 lông vũ, +sát thương chuẩn và +sát thương tích lực 10s; đánh sát thương chuẩn 10 kẻ địch DEF cao nhất.'],
'Neon: Vision Eye':['Bị đánh: bất tử 3s và miễn hiệu ứng xấu (5 lần mỗi trận). Bắn tích lực đầy vào boss chính: nổ thêm sát thương lớn.','Tích thanh Hỏa lực bằng đòn thường; vào Full Burst +ATK lớn 10s; hết Full Burst còn thanh thì tự nạp Burst nhanh hơn.','Thanh Hỏa lực chưa đầy: nạp thanh 10s. Đầy: Siêu hỏa lực +sát thương. Luôn được tầm nổ gấp 3 và +sát thương rất lớn 10s.'],
'Ada Wong':['Vào Full Burst: các Burst III vừa Burst +ATK (theo ATK Ada), +sát thương chuẩn, hút máu 10s.','Trong Full Burst: cứ 2s ném lựu đạn choáng gây sát thương chuẩn lớn vào kẻ địch gần tâm; sau khi Burst ném nhanh hơn (1s).','+ATK và +sát thương chuẩn 10s; phát kế tiếp tích lực rất chậm nhưng sát thương tích lực cực lớn.'],
'Red Hood':['Mỗi phát bắn +tốc tích lực (tối đa 10 cộng dồn); tốc tích lực vượt 100% đổi thành sát thương tích lực.','Luôn xuyên giáp. Burst bậc I: cả đội +DEF; bậc II: tự hút máu; bậc III: tự +ATK lớn 10s.','Bậc I: cả đội +ATK lớn, tự giảm 40s hồi chiêu (1 lần/trận). Bậc II: khiêu khích mọi kẻ địch, +nhận hồi máu, giảm 40s hồi chiêu (1 lần/trận). Bậc III: đổi vũ khí 10s, xuyên giáp rộng gấp đôi, tích lực nhanh gấp đôi.'],
'Anchor: Innocent Maid':['Vào Full Burst theo số lần dùng: lần 1 cả đội +hồi máu, lần 2 +sát thương chia, lần 3 giảm 1 cộng dồn hiệu ứng xấu (gỡ choáng Say cho Mast). Có đồng đội cùng squad: hồi máu cả đội 8s.','Hết Full Burst theo số lần dùng: lần 1 cả đội +chính xác, lần 2 +ATK, lần 3 +tốc nạp đạn.','Cả đội hồi máu lớn, máu thừa được trữ lại 25s, +ATK 10s.'],
'Cinderella':['Vào bậc III: +ATK theo máu tối đa 10s. Bắn tích lực đầy: tích lực nhanh gấp đôi tới lần nạp đầy kế tiếp, mỗi phát gây thêm sát thương.','Đầu trận và mỗi lần vào bậc III tạo phân thân làm mồi nhử (gánh đòn). Còn phân thân: cứ 3s +máu tối đa (tối đa 12 cộng dồn).','Bắn 10 đòn sát thương cực lớn vào kẻ địch ngẫu nhiên, thêm sát thương theo số cộng dồn S2.'],
'Milk: Blooming Bunny':['Bắn tích lực đầy: xuyên giáp 6s. Giữ tích lực đầy 0,5s: chia sát thương mọi kẻ địch, xả hết đạn, nạp lại chậm 1 lần, +ATK lớn 40s.','Đang ở trạng thái S1: +sát thương xuyên giáp. Trong Burst: cứ 2s chia sát thương lớn mọi kẻ địch.','10s: không bị trạng thái S1, +sát thương xuyên giáp và +ATK cực lớn.'],
'Anis: Sparkling Summer':['Vào Full Burst: mọi đồng đội Electric +ATK (theo ATK Anis) và +tốc nạp đạn 10s.','Bắn viên cuối băng: phóng tên lửa sát thương lớn vào 2 kẻ địch ATK cao nhất, +sát thương bộ phận chặn đòn.','10s: băng đạn giảm mạnh (bắn viên cuối liên tục), +tốc nạp đạn, +sát thương khắc hệ.'],
'Rouge':['Cứ 8 phát tích lực đầy: giảm hồi chiêu cả đội 7s, cả đội +máu tối đa 5s.','Đứng hàng sau: tự mình và 2 con đứng sát bên +sát thương. Đủ điều kiện thì đổi sang giảm sát thương nhận vào, rồi +máu tối đa cả đội.','Cả đội +ATK 10s và +máu tối đa (nhiều ít tùy trạng thái đồng xu S2).'],
'Ade: Agent Bunny':['Bắn tích lực đầy trúng trong tầm hiệu quả: cả đội +ATK 5s. Mỗi phát tích lực đầy mở rộng tầm hiệu quả (tối đa 10 cộng dồn).','Trúng trong tầm hiệu quả: cả đội +sát thương xuyên giáp 5s. Đủ 10 cộng dồn: tự xuyên giáp và +ATK.','Cả đội +sát thương rất lớn và +sát thương xuyên giáp 10s; tự mở rộng tầm hiệu quả.'],
'Liter':['Mỗi lần vào Full Burst: giảm hồi chiêu cả đội 2,3–3,2s (tăng dần tới lần 3). Mỗi lần Burst: lần lượt mở +băng đạn, +sát thương chí mạng, +ATK cả đội 5s.','Cứ 15s sửa 52,5% giáp che cho 2 đồng đội có giáp che yếu nhất.','Cả đội +66% ATK 5s.'],
'Alice':['Vào Full Burst: 2 đồng đội ATK cao nhất +tốc tích lực và +sát thương tích lực 10s.','Máu từ 80% trở lên: xuyên giáp. Dưới 80%: hút máu theo sát thương gây ra.','Tự +tốc tích lực rất lớn và +ATK 10s.'],
'Naga':['Cứ 12 phát: sửa giáp che cả đội. Có khiên trước mặt Naga (Tia, Crown…): cả đội +sát thương lõi rất lớn 10s.','Cứ 5 phát: 2 con ATK cao nhất +sát thương lõi, 2 con máu thấp nhất được hồi máu.','Tự xuyên giáp 10s; cả đội +ATK, có khiên thì +ATK nhiều gấp ba.'],
'Tia':['Mỗi lần sửa giáp che: tự giảm 13s hồi chiêu (tối đa 2 lần), cả đội +sát thương 10s.','Cứ 5 phát: giáp che trâu hơn và khiêu khích mọi kẻ địch 5s. Khi Burst: sửa giáp che, hút máu 10s.','Tạo khiên cho mình và cả đội, rồi đưa chuỗi Burst về lại bậc I (cần thêm 1 Burst I khác).'],
'Eunhwa: Tactical Upgrade':['Khi Burst hoặc bắn tích lực đầy trong Full Burst: ngụy trang 5s (không bị nhắm đơn mục tiêu); đang ngụy trang thì đòn thường thành sát thương chuẩn, +sát thương chuẩn.','Còn sống: cả đội +sát thương tích lực, cùng squad +chí mạng, tự +ATK. Đi cùng Emma: TU: cả đội thêm +sát thương chuẩn, +sát thương nổ.','Đổi vũ khí: đạn nổ diện rộng, tích lực 0,3s, sát thương chuẩn; kẻ địch trúng đạn nhận thêm sát thương 10s.'],
'Quency: Escape Queen':['Đủ cộng dồn S2 từng bậc: lần lượt +sát thương chia, +sát thương lõi, +chí mạng.','Cứ 2 phát bắn: +chính xác và +ATK, lên 3 bậc ngày càng mạnh khi bắn liên tục.','Tự +sát thương và +tốc nạp đạn 10s; chia sát thương cực lớn lên mọi kẻ địch.'],
'Mint':['Bắn tích lực đầy: đang Hát thì cả đội +ATK 3s; đang Múa thì hồi máu cả đội 3s.','Vào bậc III khi đang Hát: cả đội +chí mạng, +sát thương nổ, +sát thương xuyên giáp 10s. Lượt đó không Burst thì mất cả Hát lẫn Múa.','Mỗi lần Burst đổi qua lại Múa ↔ Hát; cả đội +sát thương, +40% băng đạn, +sát thương chí mạng 10s.'],
'Arcana: Fortune Mate':['Hết Full Burst: mọi đồng đội dùng SG +ATK theo số cộng dồn S2 (15s). Bắn khi đang Tạo kỷ niệm: tự +sát thương đòn thường (tối đa 3).','Sau Burst, đếm số phát: 2 phát nạp 6 viên, 4 phát +1 viên đạn chùm, 6 phát +ATK. Khi Burst: các đồng đội SG khác +sát thương lớn 10s.','Vào trạng thái Tạo kỷ niệm: +chí mạng, +sát thương, nạp 2 viên; đánh mọi kẻ địch.'],
'Rapunzel: Sanctuary':['Bắn tích lực đầy: hồi máu cả đội. Vào Full Burst: tự mình và đồng đội đang lao lên (Into the Fray) +sát thương. Không bị tăng/giảm tốc tích lực.','Giữ tích lực đầy 1s: khiên chung cho cả đội và cả đội +DEF 10s. Vào Full Burst: +ATK cho mình và đồng đội đang lao lên. Phát tích lực đầy đánh thêm kẻ địch gần tâm.','Có từ 3 đồng đội gục: hồi sinh họ với 96% máu, +ATK +DEF lớn (1 lần/trận, sau đó hồi chiêu lâu hơn 40s). Còn lại: cả đội +ATK 10s.'],
'Scarlet':['Cứ 10 phát: +ATK (tối đa 5 cộng dồn, 5s) nhưng tự mất 4% máu.','Bị đánh: 30% phản đòn sát thương. Máu dưới 60%: +sát thương chí mạng.','Đánh lớn mọi kẻ địch; máu dưới 50% thì tự +chí mạng 10s.'],
'Blanc':['Cứ 120 phát: tạo khiên chung cho cả đội 5s.','Hết Full Burst: hồi máu cả đội 5s. Có Noir hoặc Rouge (cùng squad 777): giảm 40s hồi chiêu của bản thân (Burst mỗi 20s).','Hồi máu cả đội 8s; con máu thấp nhất bất khuất và +máu tối đa 10s; mọi kẻ địch nhận thêm sát thương 10s.'],
'Asuka Shikinami Langley':['Gây thêm rất nhiều sát thương lên khiên của địch. Mỗi lần được hồi máu: +ATK rất lớn 25s.','Vào Full Burst khi đang có khiên: +sát thương khắc hệ. Vào Full Burst: mọi đồng đội Fire +sát thương lõi 10s.','Xuyên giáp 25s, +sát thương rất lớn, +chính xác, hút máu 10s (hút máu kích S1 nên buff ATK gần như luôn có).'],
'Modernia':['Mỗi phát trúng gây thêm sát thương. Cứ 200 phát: +sát thương chí mạng nhưng giảm băng đạn (tối đa 5 cộng dồn).','Vào Full Burst: cả đội +chính xác 15s. Đang được tăng chính xác, cứ 200 phát: +ATK 10s.','Kéo dài Full Burst thêm 5s; vô hạn đạn 15s, tự ngắm bắn mọi kẻ địch trong tầm (mạnh ở màn đông quái).'],
'Trina':['Hết Full Burst: hồi máu cả đội 5s. Bắn tích lực đầy: hồi máu 2 đồng đội máu thấp (dưới 50%/30%).','Đồng đội Electric dùng AR: +máu tối đa; con ngoài cùng bên trái bất tử 2s đầu trận. Khi Burst: con đó +sát thương rất lớn và +tốc nạp đạn 10s.','Cả đội +máu tối đa và +sát thương 10s; Burst đánh toàn màn kế tiếp mạnh hơn rất nhiều khi chỉ còn 1 kẻ địch. AR Electric: +chính xác, +20 viên.'],
'Volume':['Hạ 1 kẻ địch: tự +ATK 5s.','Mỗi lần vào Full Burst: giảm hồi chiêu cả đội 2,3–3,2s (tăng dần tới lần 3). Mỗi lần Burst: cả đội +sát thương chí mạng 5s.','Cả đội +chí mạng 5s.'],
'Helm':['Viên cuối băng trúng địch: cả đội +chí mạng đòn thường 5s.','Cả đội +sát thương bộ phận chặn đòn (vĩnh viễn). Vào Full Burst: cả đội +sát thương 10s.','Đánh lớn kẻ địch ATK cao nhất; cả đội hút máu 10s. (Bản Treasure mạnh hơn nhiều: nạp Burst nhanh, hồi máu mỗi phát tích lực đầy.)'],
'Privaty':['Vào Full Burst: cả đội +ATK và +tốc nạp đạn 10s, nhưng băng đạn giảm một nửa.','Viên cuối băng trúng địch: gây thêm sát thương; nếu kẻ địch đang choáng thì sát thương rất lớn.','Đánh mọi kẻ địch và làm choáng 3s. (Bản Treasure thêm +sát thương cả đội và làm địch nhận thêm sát thương.)'],
'Phantom':['Bắn trúng: kẻ địch chưa bị đánh dấu thì gắn Danh thiếp (giảm DEF 5s) và tự +chính xác; đã bị đánh dấu thì phát kế tiếp +sát thương.','Đủ 3 cộng dồn chính xác: nổ Danh thiếp gây thêm sát thương, +sát thương chia (mất khi Burst). Cứ 10 phát: +ATK 5s, +sát thương chia 10s.','Chia sát thương cực lớn lên mọi kẻ địch.'],
'Emma: Tactical Upgrade':['Cứ 30s: mọi kẻ địch nhận thêm sát thương và cả đội hồi máu 10s. Luôn khiêu khích mọi kẻ địch (tắt khi có Eunhwa: TU).','Còn sống: cùng squad +sát thương chí mạng, cả đội +sát thương nổ. Đi cùng Eunhwa: TU: cả đội +sát thương chuẩn lớn, S1 lặp lại nhanh hơn (10s).','Cả đội +ATK 10s; đang có S1 thì địch nhận thêm sát thương gấp đôi và cả đội +nhận hồi máu.'],
'D: Killer Wife':['Cứ 3 phát tích lực đầy: phát kế xuyên giáp. Vào Full Burst: đồng đội dùng SR +sát thương xuyên giáp 10s.','Cứ 8 phát tích lực đầy: giảm hồi chiêu cả đội 7s. Cứ 5 phát: cả đội +sát thương 10s.','Bắn thêm vào kẻ địch gần tâm và đánh dấu 10s; đồng đội bắn trúng bộ phận được +sát thương lõi, trúng thân được +ATK.'],
'Tove':['Mỗi phát có 5% nạp lại đạn; khi đó cả đội +2 viên đạn (tối đa 3 cộng dồn) và +sát thương chí mạng 5s.','Đủ 3 cộng dồn: cả đội +chí mạng; đồng đội dùng SG bắn nhanh hơn rất nhiều.','Cả đội +ATK theo số cộng dồn S1; đồng đội SG được +ATK nhiều hơn hẳn (10s).'],
'Drake':['Đầu Full Burst: cả đội +chính xác và +ATK 10s.','Cứ 10 phát: bắn thêm vào 3 kẻ địch còn ít máu nhất.','Đánh lớn kẻ địch trong tầm; tự +72% băng đạn 10s. (Bản Treasure: đồng đội SG +ATK và +đạn rất nhiều.)'],
'Label':['Luôn có khiên Ảo tưởng. Khiên vỡ: không bị nhắm đơn mục tiêu một lúc nhưng tự bị choáng. Bắn hoặc Burst lại tạo khiên mới.','Đầu trận cả đội giảm sát thương từ địch Electric 5s. Còn khiên: tự +ATK rất lớn, nạp Burst nhanh hơn, giảm sát thương từ địch Electric. Sau Burst: cả đội +ATK.','Tự +máu tối đa; khiên bất tử 10s và cả đội +ATK theo ATK Label.'],
'Isabel':['Mỗi lần Burst (tối đa 3): lần lượt +chí mạng, +sát thương chí mạng, +ATK, giữ 45s.','Cứ 15s: đánh 5 kẻ địch DEF cao nhất.','Đánh mọi kẻ địch, đủ mốc S1 thì địch nhận thêm sát thương và đánh thêm 2 lần; nhưng rút ngắn Full Burst 5s. Chỉ đáng dùng cùng Arcana.'],
'Arcana':['Hết Full Burst (khi đã Burst): các Burst III Electric vừa Burst +sát thương rất lớn và S2 hồi nhanh hơn 15s. Cả đội +ATK 10s.','Hết Full Burst (khi đã Burst): các Burst III Electric +ATK rất lớn 15s; giảm hồi chiêu cả đội 6s, cả đội +ATK 5s. Cả đội +sát thương 10s.','Đồng đội Electric +sát thương 10s; đánh mọi kẻ địch, địch nhận thêm sát thương 10s. Chỉ mạnh khi đi cùng Isabel.'],
'Snow White':['Cứ 30 phát: gây thêm sát thương và tự +ATK 5s.','Cứ 15s: đánh mọi kẻ địch trong tầm; nếu dùng trong Full Burst thì +chí mạng 10s.','Đổi sang súng 1 viên, tích lực 5s, xuyên giáp, sát thương cực lớn (bắn tay sẽ mạnh nhất).'],
'Soda: Twinkling Bunny':['Đầu trận có 50 Chip vàng. Trong Full Burst, cứ 3 phát: +sát thương chí mạng; mình và 1 đồng đội ATK cao nhất +sát thương 2s.','Vào bậc III: đủ 10/20 Chip thì kéo dài Full Burst thêm 2s/5s; trong Full Burst mỗi phát bắn đánh thêm kẻ địch gần tâm.','Đánh mọi kẻ địch; đủ Chip thì tự +chính xác và +ATK 15s (dùng xong mất 17 Chip).'],
'Privaty: Unkind Maid':['Cứ 30 viên đạn chùm trúng: đánh thêm 2 kẻ địch gần tâm.','Một phát trúng từ 5 viên: +tốc nạp đạn 2s. Trong Full Burst cứ 30 viên trúng: nạp 1 viên, +ATK (tối đa 5).','Tự +sát thương và +sát thương chí mạng lớn 10s; đánh lớn mọi kẻ địch.'],
'Mana':['Đầu trận +ATK lớn; cứ 10 phát hồi máu cả đội. Đồng đội đầu tiên gục: hồi sinh con ATK cao nhất với 96% máu (rồi mất buff).','Tự nạp Burst nhanh hơn; vào Full Burst: tự +ATK, +sát thương 10s. Giảm thời gian tích lực cho 1 đồng đội tích lâu nhất.','Tự +sát thương liên tục; đốt kẻ địch gần tâm mỗi giây trong 10s.'],
'Noir':['Máu trên 70%: cả đội +ATK (theo ATK Noir, vĩnh viễn).','Vào Full Burst: cả đội +5 viên đạn 10s và nạp lại 40% đạn.','Đánh mọi kẻ địch; đồng đội SG +chính xác, +sát thương bộ phận chặn đòn. Có Blanc/Rouge: cả đội được buff đó 30s.'],
'Dorothy':['Bắn viên cuối băng: giảm hồi chiêu cả đội 1,56s; trong lúc Burst thì cả đội +sát thương bộ phận 5s.','Cứ 20s: chia sát thương lên mọi kẻ địch.','10s: xuyên giáp, S2 hồi gần như ngay; gắn Dấu lên 1 kẻ địch, hết giờ dồn toàn bộ sát thương nó đã nhận chia ra mọi kẻ địch.'],
'Snow White: Innocent Days':['Cứ 30 phát: +băng đạn (tối đa 5 cộng dồn) và đánh mọi kẻ địch trong tầm.','Cứ 50 phát: đánh mọi kẻ địch. Khi Burst: +sát thương 10s.','10s: vô hạn đạn, +ATK rất lớn, S2 kích hoạt nhanh hơn (chỉ cần 30 phát).'],
'Flora':['Mình và 2 con đứng sát bên hồi máu mỗi giây, +nhận hồi máu. Cứ 100 phát: buff cộng dồn của đồng đội Electric +1 cộng dồn.','Con đứng sát bên tụt dưới 90% máu: khiên cả đội 10s. Con đứng sát bên đầy máu: cả đội +sát thương chuẩn 5s.','Hồi máu cả đội, cả đội +sát thương chuẩn 10s. (Bản Treasure: +ATK cực lớn cho 2 con đứng sát bên.)'],
'Miranda':['Cứ 30 phát: cả đội +chính xác 5s (đồng đội SMG được thêm).','Đầu Full Burst: cả đội +sát thương chí mạng 10s.','1 đồng đội ATK cao nhất +ATK và +sát thương chí mạng lớn 10s.'],
'Laplace':['Bắn tích lực đầy: tăng tầm nổ (tối đa 5 cộng dồn).','Viên cuối băng trúng: gây thêm sát thương; bắn trúng bộ phận: gây thêm sát thương.','Đổi vũ khí 5s: phát đầu rất mạnh, sau đó bắn tia xuyên giáp (không núp được); S1 đầy thì thêm sát thương chuẩn. (Bản Treasure: tia kéo dài 10s, mạnh hơn nhiều.)'],
'Centi':['Mỗi phát tích lực đầy giảm 9% hồi chiêu S2.','Cứ 9s: khiên chung cho cả đội 5s.','Đánh 5 kẻ địch ít máu nhất và giảm DEF của chúng 10s.'],
'Zwei':['Vào Full Burst: cả đội +sát thương xuyên giáp (phát đầu tiên được thêm nhiều).','Cứ 5 phát: sửa giáp che cả đội. Vào Full Burst: cả đội +chí mạng 5s.','Đổi sang súng 1 viên xuyên giáp, tích lực 1,5s; cả đội +sát thương xuyên giáp 10s.'],
'Rapunzel':['Bắn tích lực đầy: hồi máu 3 đồng đội máu thấp nhất.','Cứ 15s: 2 đồng đội ATK cao nhất +máu tối đa và +nhận hồi máu.','Hồi máu lớn cả đội; hồi sinh 1 đồng đội đã gục (ATK cao nhất). Máu dưới 30%: làm choáng mọi kẻ địch 1s.'],
'Noise':['Bị đánh 20 lần: cả đội giảm sát thương nhận vào 20s.','Bắn tích lực đầy: khiêu khích mục tiêu 2s, tự +máu tối đa trong chốc lát.','Cả đội hồi máu mỗi giây và +máu tối đa 10s.'],
'Biscuit':['Hết Full Burst: các Attacker +chí mạng đòn thường và hồi máu 10s.','Defender tụt dưới 50% máu: bất tử 5s và hồi máu (2 lần/trận).','Dựng lại giáp che đã vỡ cho 2 đồng đội; các Supporter +ATK và hút máu 10s.'],
'Alice: Wonderland Bunny':['Cứ 60 phát: hồi máu cả đội, +sát thương bộ phận chặn đòn. Cứ 90 phát: buff cộng dồn của đồng đội Water +1 cộng dồn.','Vào Full Burst: cả đội +40% băng đạn 15s và nạp lại 40% đạn. Hết Full Burst: nạp Burst nhanh hơn 5s.','Hồi máu lớn cả đội và đưa chuỗi về lại bậc I (không chiếm chỗ Burst I). Đủ cộng dồn S1: cả đội +nhận hồi máu rất lớn.'],
'Mica: Snow Buddy':['Cứ 120 phát: cả đội giảm sát thương nhận vào (tối đa 10 cộng dồn); đủ 10 thì cả đội +40% băng đạn.','Cứ 150 phát: buff cộng dồn của cả đội +1 cộng dồn. Tự nạp Burst nhanh gấp 4.','Gỡ 1 hiệu ứng xấu cho cả đội; cả đội +ATK 5s.'],
'Chime':['Crown luôn +ATK (theo ATK Chime).','Vào Full Burst: Crown +sát thương đòn thường 10s.','Đưa chuỗi Burst về lại bậc II, cả đội +20% băng đạn; Crown +sát thương rất lớn 10s. Chỉ dùng khi có Crown.'],
'Poli':['Cứ 5 phát: cả đội +ATK 10s.','Cứ 20s: mình và 2 đồng đội máu thấp nhất +DEF và chia đều sát thương nhận vào 10s.','Khiên chung cho cả đội và cả đội +ATK 10s.'],
'Noah':['Bị đánh: 10% cả đội giảm sát thương nhận vào 10s.','Bắn tích lực đầy: khiêu khích mục tiêu 2s và giảm ATK của nó 5s.','Khiêu khích mọi kẻ địch 10s; cả đội bất tử 3s và +DEF rất lớn 10s.'],
'Avistar':['Hết Full Burst: Anis: Star +ATK lớn tới lần Full Burst kế; tự hồi máu 10s.','Vào Full Burst khi đã Burst: tự mất 20% máu, Anis: Star +sát thương nổ và +sát thương (vĩnh viễn).','Đưa chuỗi về lại bậc I (không chiếm chỗ Burst I); tự +máu tối đa. Chỉ dùng khi có Anis: Star.'],
'Guillotine':['Cứ 30 phát: +chí mạng 10s nhưng tự mất 2% máu.','Cứ 150 phát: +sát thương chí mạng 5s. Máu dưới 70%: +ATK theo lượng máu đã mất.','Đánh lớn kẻ địch ATK cao nhất; máu dưới 50% thì đánh thêm 1 lần nữa.'],
'Rupee':['Cứ 100 phát: buff cộng dồn của đồng đội Iron +1 cộng dồn và +chí mạng 10s.','Cứ 30 phát: tự +ATK (tối đa 5 cộng dồn, 15s).','Đánh kẻ địch trong tầm; đủ 5 cộng dồn S2 thì cả đội +ATK 5s.'],
'Soline':['Cứ 40 phát: bắn nhanh hơn 3s (nikke.gg ghi kỹ năng này đang lỗi).','Khi đầy máu: +chí mạng và +sát thương chí mạng lớn.','Đánh kẻ địch trong tầm; đầy máu thì đánh thêm rất mạnh. Cần đội hồi máu hoặc khiên để giữ đầy máu.'],
'Moran':['Mất càng nhiều máu càng trâu (+DEF theo % máu mất). Khi đổi vũ khí: cứ 5 phát gây thêm sát thương.','Bắn viên cuối: khiêu khích 3 kẻ địch ATK cao nhất 4s. Máu dưới 20%: +máu tối đa trong chốc lát (3 lần/trận).','Đổi vũ khí 10s: vô hạn đạn, hút máu, khiêu khích mọi kẻ địch (không núp được); cả đội giảm sát thương nhận vào và +DEF. (Bản Treasure thêm giảm hồi chiêu cho cả đội.)'],
'Sugar':['Giáp che bị đánh: 20% tự +sát thương chí mạng và +tốc nạp đạn 10s.','Vào Full Burst: tự +chí mạng; đồng đội dùng SG +84% băng đạn 10s.','Tự bắn nhanh hơn rất nhiều và +chính xác 15s. (Bản Treasure: tính khắc hệ cả Iron lẫn Water, buff thêm cho đội SG.)'],
'Diesel':['Vào Full Burst: tự +DEF 10s; bị đánh trong Full Burst thì tự hồi máu.','Cứ 100 phát: +băng đạn (tối đa 10 cộng dồn); đủ 10 thì nạp lại phần lớn đạn cho cả đội.','Đánh 5 kẻ địch ATK cao nhất và khiêu khích chúng 5s.'],
'Milk':['Cứ 20s: 2 đồng đội ATK cao nhất +ATK 10s.','Máu trên 80%: cả đội +sát thương chí mạng.','Đánh kẻ địch DEF cao nhất; cả đội hút máu 10s.'],
'Admi':['Bị đánh 20 lần: cả đội +sát thương tích lực 20s.','Cứ 20s: 2 đồng đội ATK cao nhất giảm sát thương nhận vào 10s.','Cả đội +tốc nạp đạn và +sát thương chí mạng 10s.'],
'Exia':['Viên cuối băng trúng khi đang có S2: giảm ATK và DEF của mục tiêu 5s.','Viên cuối băng trúng: tự +ATK (tối đa 5 cộng dồn, 15s).','Đánh 10 kẻ địch DEF cao nhất, giảm DEF; đủ 5 cộng dồn S2 thì đánh thêm lần nữa. (Bản Treasure mạnh hơn nhiều: buff ATK đồng đội Electric, địch nhận thêm sát thương.)'],
'Viper':['Boss chính xuất hiện: cả đội +ATK và +chính xác 10s.','Tự +chính xác. Vào Full Burst: không bị nhắm đơn mục tiêu 10s, bất tử 1s.','Đánh lớn 1 kẻ địch được chọn; boss chính bị giảm DEF 10s.'],
'Vesti':['Bắn tích lực đầy: tăng tầm nổ 10s.','Mỗi lần Burst (tối đa 3): lần lượt +ATK, +sát thương chí mạng, +chí mạng, giữ 45s.','Thả 2 thùng tên lửa bắn kẻ địch ít máu nhất 18s; đánh mọi kẻ địch (mạnh dần theo S2); rút ngắn Full Burst 5s.'],
'Rei':['Cứ 60 phát: nạp thêm thanh Burst cho cả đội. Còn phân thân: hồi máu cho phân thân.','Đầu trận tạo phân thân làm mồi nhử (gánh đòn).','Khiêu khích mọi kẻ địch 5s, giảm sát thương nhận vào; hồi máu cho phân thân 10s.'],
'Sin':['Bắn viên cuối: tự +máu tối đa (theo đồng đội máu cao nhất) và khiêu khích mọi kẻ địch 5s.','Hết Full Burst: tự nạp Burst nhanh hơn. Mỗi lần Burst: lần lượt hút máu, +nhận hồi máu, +DEF.','Đánh kẻ địch trong tầm; có trên 4 kẻ địch thì chúng nhận thêm sát thương 5s.'],
'Signal':['Cứ 60 phát: giảm DEF và ATK của mục tiêu 5s.','Vào Full Burst: tự hút máu 10s.','Đánh kẻ địch trong tầm và giảm DEF của chúng 10s.'],
'Laplace: Ultimate Hero':['ATK tăng theo máu tối đa. Mỗi phát tích lực đầy: +tốc tích lực (tối đa 5); đủ 5 thì đổi sang tia laser xuyên giáp 120 viên.','Bắn laser đủ lâu thì lên bậc Quá tải (tối đa 4), mỗi bậc +máu tối đa. Vào bậc III: +sát thương 10s.','+ATK 10s, đánh cực lớn mọi kẻ địch; có bậc Quá tải thì đánh thêm kẻ địch gần tâm theo số bậc.'],
'Drake: Great Villain':['Vào Full Burst: đổi sang súng SG đặc biệt (15 viên đạn chùm, tích lực 1,5s, 6 viên), sát thương rất lớn.','Hết Full Burst: cả đội +máu tối đa (tối đa 4 cộng dồn). ATK tăng theo máu tối đa.','Tự +sát thương 25s; đánh lớn mọi kẻ địch.'],
'Bready':['Vào Full Burst: +ATK 10s. Có buff sát thương liên tục: vào trạng thái Dư vị; có buff sát thương chia (Mast, Anchor): vào trạng thái Đề xuất (cả hai giảm tốc tích lực).','Dư vị: cứ 3 phát tích lực đầy, mục tiêu nhận thêm sát thương và bị đốt 5s. Đề xuất: mỗi phát tích lực đầy tự +sát thương và chia sát thương mọi kẻ địch.','+sát thương 10s; Dư vị thì đốt mạnh hơn rất nhiều, Đề xuất thì +ATK.'],
'Mast':['Cứ 2 phát chí mạng: giảm DEF mục tiêu (cộng dồn). Máu dưới 70%: mình và 2 đồng đội ATK cao nhất +sát thương chí mạng.','Đầu trận: mình và 2 đồng đội ATK cao nhất +chí mạng 30s.','Mình và 2 đồng đội ATK cao nhất +máu tối đa, +sát thương chí mạng 7s; kẻ địch bị giảm DEF nhận sát thương mỗi giây.'],
'Harran':['Mỗi phát có 25% gây độc (sát thương liên tục 5s); kẻ địch nhiễm độc chết thì lây sang 2 kẻ địch gần nhất.','Bắn tích lực đầy: phát đó xuyên giáp, +chí mạng. Hạ 1 kẻ địch: +ATK (tối đa 15 cộng dồn).','Đánh lớn mọi kẻ địch (dọn màn đông quái).'],
'Ade':['Đầu trận cả đội miễn 1 hiệu ứng xấu. Máu dưới 90%: cả đội +ATK 5s.','Cứ 420 phát: cả đội lại miễn 1 hiệu ứng xấu. Cứ 120 phát: cả đội +máu tối đa 5s.','Cả đội +máu tối đa và +ATK 10s.'],
'Dolla':['Cứ 10s: cả đội +ATK 5s.','Mỗi lần vào Full Burst: cả đội giảm hồi chiêu Burst (mạnh dần tới lần 3). Mỗi lần Burst: lần lượt +ATK, +chí mạng, +sát thương chí mạng 5s.','Đánh lớn 1 kẻ địch DEF cao nhất. (Thường dùng làm giảm hồi chiêu khi thiếu lựa chọn.)'],
'Elegg':['Cả đội bắn đạn địch mạnh hơn. Cứ 100 phát trúng kẻ địch bị BOOM: chia sát thương cho mục tiêu và 2 kẻ địch gần.','Mục tiêu chính xuất hiện: nạp đầy thanh Burst (1 lần/trận). Cứ 60 phát trúng kẻ địch bị BOOM: cả đội +ATK 5s.','Cả đội +sát thương chia 10s; đánh kẻ địch gần tâm và giảm DEF nó 10s (BOOM).'],
'Trony':['Tích lực đầy: gắn bom tích sát thương lên kẻ địch gần tâm 5s; đầy thì nổ chia sát thương trong tầm.','Sau 5 phát tích lực đầy: tự +sát thương chia 10s và giảm DEF mục tiêu 10s.','Tự +ATK rất lớn 10s và bom tích sát thương nhanh hơn. (Cần bấm tay nhiều.)'],
'Bay':['Sau khi Burst (còn sống): cả đội chia đều sát thương nhận vào và +DEF.','Sau khi Burst: giáp che cũng gánh chung sát thương. Hết Full Burst: hồi máu giáp che 5s.','Giáp che +máu tối đa 20s; cả đội giảm sát thương nhận vào 10s. (Dùng chủ yếu để chia sát thương với boss đánh đơn mạnh.)'],
'D':['Vào Full Burst: tự +sát thương khắc hệ và hút máu 15s.','Mục tiêu chính xuất hiện: nạp gần đầy thanh Burst (1 lần/trận), cả đội miễn choáng ~37s; tự +sát thương khắc hệ 15s.','Đánh mọi kẻ địch; đồng đội Attacker +sát thương lên bộ phận 15s; còn miễn choáng thì kéo dài Full Burst 5s.'],
'Jackal':['Bị đánh 10 lần: kẻ địch máu cao nhất nhận thêm sát thương và giảm ATK 10s.','Đầu trận: mình và 2 đồng đội ATK cao nhất chia đều sát thương nhận vào, +DEF 120s.','Cả đội +sát thương Burst đơn mục tiêu 15s và +DEF 10s. (Rất mạnh ở PvP nhờ nạp Burst nhanh.)'],
/*SKILL-END: thêm NIKKE mới ngay trên dòng này, dạng 'Tên đầy đủ':['S1','S2','Burst'], */
  };
  var SKL=['S1','S2','Burst'];
  function skills(n){var s=SK[n];if(!s)return '';return '<ul class="gsk">'+s.map(function(t,i){return '<li><b>'+SKL[i]+'</b>'+t+'</li>'}).join('')+'</ul><span class="tr">Tóm tắt từ nikke.gg [39]</span>'}
  function infoHTML(n){
    var o=INFO[n],L=NOTE[n]||[];
    if(!o&&!L.length&&!SK[n])return '<p class="gnd">Chưa có dữ liệu</p>';
    o=o||{acc:[]};
    var h='',ch=[];
    if(o.c)ch.push('<span class="code '+o.c+'">'+CN[o.c]+'</span>');
    if(o.b)ch.push('<span>Burst '+o.b+'</span>');
    if(o.w)ch.push('<span>'+(window.NKWP?NKWP(o.w):'')+' '+o.w+'</span>');
    if(o.k)ch.push('<span>'+(K[o.k]?'<svg class="ci" aria-hidden="true"><use href="#i-'+K[o.k]+'"/></svg>':'')+o.k+'</span>');
    h+=row('Tier',o.t?'<span class="tb t-'+o.t+'">'+o.t.toUpperCase()+'</span>'+(o.tn?' <span class="tr">'+o.tn+'</span>':'')+' <span class="tr">nikke.gg Combined</span>':'');
    h+=row('Loại',ch.length?'<div class="gch">'+ch.join('')+'</div>':'');
    var r=window.NKRO?NKRO(n):'';
    h+=row('Mạnh ở',r?'<div class="gch">'+r+'</div>':(o.t?'<span class="tr">chưa đạt SS ở chế độ nào (nikke.gg)</span>':''));
    h+=row('Kỹ năng',skills(n));
    h+=row('Sở hữu',o.acc.length?'<ul>'+o.acc.map(function(a){var st=ST[a.st];if(a.st==='b2'&&a.a==='c')st='◆ Chuyên dụng';return '<li><strong>'+(a.a==='c'?'Acc clone':'Acc chính')+':</strong> '+[a.s,st,a.tg,a.n].filter(Boolean).join(' · ')+'</li>'}).join('')+'</ul>':'Chưa có ở cả hai acc');
    var m=o.col&&/^([msk])(\d+)$/.exec(o.col);
    h+=row('Collection',o.col?(m?'<span class="pri '+PR[m[1]][0]+'">'+PR[m[1]][1]+' ('+m[2]+')</span>':'<span class="pri na">'+o.col+'</span>')+(o.coln?' <span class="tr">'+o.coln+'</span>':''):'');
    h+=row('Cube',o.cb);
    h+=row('Overload',o.gr);
    if(L.length)h+=row('Trên thẻ','<ul>'+L.map(function(x){return '<li><span class="tr">'+x[0]+'</span><br>'+x[1]+'</li>'}).join('')+'</ul>');
    return h;
  }
  /* 8) tên NIKKE trong đoạn văn (ghi chú đội, giải thích, bảng, Ghi chú…) cũng bấm được: bọc thành <span class="hasg stu" data-n="tên đầy đủ">.
        Chỉ bắt tên có dữ liệu; tên dài xếp trước để "Mast: Romantic Maid" được bắt trước "Mast"; phân biệt hoa thường; trước và sau tên không được dính chữ/số.
        Bỏ tên 1 ký tự (D) vì trùng chữ tier/nhãn. Bỏ qua link, nút, dòng tiêu đề Ghi chú, mục lục, popup và chỗ vốn đã bấm được */
  var NAMES=Object.keys(INFO).concat(Object.keys(SK),Object.keys(NOTE),Object.keys(AL)).filter(function(n,i,a){var f=full(n);return n.length>1&&a.indexOf(n)===i&&(INFO[f]||SK[f]||NOTE[f])}).sort(function(a,b){return b.length-a.length});
  function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
  var src=NAMES.map(esc).join('|'),RX=new RegExp(src,'g'),RX1=new RegExp(src),LT=/[\p{L}\p{N}]/u;
  var SKIP='a,button,summary,script,style,nav,.toc,.topbar,#gm,.hasg,.cite,.code,.tb,.tag,.pil,.ro,.st,h1,h2';
  var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(t){return t.parentElement&&!t.parentElement.closest(SKIP)&&RX1.test(t.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),list=[],tn;
  while(tn=tw.nextNode())list.push(tn);
  list.forEach(function(t){
    var s=t.nodeValue,f=document.createDocumentFragment(),last=0,m;RX.lastIndex=0;
    while(m=RX.exec(s)){
      var a=m.index,b=a+m[0].length;
      if((a&&LT.test(s[a-1]))||(b<s.length&&LT.test(s[b])))continue;
      if(a>last)f.appendChild(document.createTextNode(s.slice(last,a)));
      var e=document.createElement('span');e.className='hasg stu';e.dataset.n=full(m[0]);e.textContent=m[0];f.appendChild(e);last=b;
    }
    if(!last)return;
    if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));
    t.parentNode.replaceChild(f,t);
  });
  window.infoHTML=infoHTML;
  var gm=document.getElementById('gm'),por=document.getElementById('gpor'),mt=document.getElementById('gmt'),mb=document.getElementById('gmb'),gx=document.getElementById('gmx');
  function slug(n){return n.replace(/\(.*?\)/g,'').replace(/:/g,'').replace(/\./g,' ').trim().toLowerCase().replace(/\s+/g,'_')}
  por.onerror=function(){por.hidden=true};
  function openG(n){mt.textContent=n;mb.innerHTML=infoHTML(n);por.hidden=false;por.alt=n;por.src='nikke/'+slug(n)+'.png';gm.hidden=false;document.documentElement.classList.add('gm-on');gm.querySelector('.gbox').scrollTop=0;gx.focus()}
  function closeG(){gm.hidden=true;document.documentElement.classList.remove('gm-on')}
  document.addEventListener('click',function(ev){
    if(!gm.hidden){if(ev.target===gm||ev.target.closest('#gmx'))closeG();return}
    if(ev.target.closest('a,button'))return;
    var c=ev.target.closest('.hasg');if(c)openG(c.dataset.n);
  });
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!gm.hidden)closeG()});
})();
