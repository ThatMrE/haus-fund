/* Haus house pages: header dropdowns, the "Menu" text button, and the
   one-time 160ms section fade (brand system v3.1, Physical: Motion). */
(function(){
  var drops=document.querySelectorAll('.drop');
  function closeDrops(except){
    drops.forEach(function(d){ if(d===except) return; d.classList.remove('open'); d.querySelector('.drop-t').setAttribute('aria-expanded','false'); });
  }
  drops.forEach(function(d){
    var t=d.querySelector('.drop-t');
    t.addEventListener('click',function(e){
      e.stopPropagation();
      var open=!d.classList.contains('open');
      closeDrops(d);
      d.classList.toggle('open',open);
      t.setAttribute('aria-expanded',open?'true':'false');
    });
  });
  document.addEventListener('click',function(){closeDrops();});

  var mt=document.querySelector('.menu-t'), mn=document.getElementById('mnav');
  if(mt&&mn){
    var setMenu=function(open){ mn.classList.toggle('open',open); mt.setAttribute('aria-expanded',open?'true':'false'); mt.textContent=open?'Close':'Menu'; };
    mt.addEventListener('click',function(){ setMenu(!mn.classList.contains('open')); });
    mn.addEventListener('click',function(e){ if(e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeDrops(); setMenu(false); } });
    window.addEventListener('resize',function(){ if(window.innerWidth>=900) setMenu(false); });
  }

  var rv=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ rv.forEach(function(s){s.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{rootMargin:'0px 0px -10% 0px'});
  rv.forEach(function(s){ io.observe(s); });
})();
