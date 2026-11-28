(function(){
  var root=document.documentElement;
  var KEY='meruhen-fs';

  function applyFs(v){
    if(v==='large') root.setAttribute('data-fs','large');
    else root.removeAttribute('data-fs');
    try{ localStorage.setItem(KEY, v==='large'?'large':'normal'); }catch(e){}
    document.querySelectorAll('[data-fs-set]').forEach(function(b){
      b.setAttribute('aria-pressed', String(b.getAttribute('data-fs-set')===v));
    });
  }
  try{
    var saved=localStorage.getItem(KEY);
    applyFs(saved==='large'?'large':'normal');
  }catch(e){ applyFs('normal'); }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-fs-set]');
    if(b) applyFs(b.getAttribute('data-fs-set'));
  });

  var btn=document.querySelector('.menu-btn'), dr=document.getElementById('drawer');
  if(btn&&dr){
    function set(open){
      btn.setAttribute('aria-expanded', open?'true':'false');
      dr.hidden=!open;
      document.body.classList.toggle('drawer-open', open);
      btn.querySelector('.menu-txt').textContent = open?'閉じる':'メニュー';
    }
    btn.addEventListener('click',function(){ set(btn.getAttribute('aria-expanded')!=='true'); });
    dr.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  }

  if(location.hash && document.querySelector(location.hash+' details')){
    document.querySelector(location.hash+' details').open=true;
  }
})();
