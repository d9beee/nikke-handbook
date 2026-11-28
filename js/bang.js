(function(){
  /* bọc mọi bảng (trừ bảng trong NIKKE META, vốn đã tự cuộn) vào khung cuộn ngang, kèm gợi ý trên điện thoại */
  document.querySelectorAll('table').forEach(function(t){
    if(t.closest('.mb-p')||t.parentNode.classList.contains('tscroll'))return;
    var w=document.createElement('div');w.className='tscroll';
    /* bảng riêng của 1 acc: khung cuộn và dòng gợi ý cũng ẩn theo */
    var ac=t.classList.contains('acc-m')?' acc-m':t.classList.contains('acc-c')?' acc-c':'';
    w.className+=ac;
    t.parentNode.insertBefore(w,t);w.appendChild(t);
    if(!t.classList.contains('week')&&!t.classList.contains('cards')){var s=document.createElement('p');s.className='swipe'+ac;s.textContent='← Kéo ngang để xem đủ cột →';w.parentNode.insertBefore(s,w)}
  });
})();
