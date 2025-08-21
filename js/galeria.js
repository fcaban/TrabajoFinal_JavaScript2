
(function(){
  var container = document.querySelector('.galeria') || document.querySelector('.gallery');
  if(!container) return;

  var items = Array.from(container.querySelectorAll('img'));
  if(!items.length) return;

  // Crear lightbox
  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;padding:20px;z-index:9999';
  var inner = document.createElement('div');
  inner.style.cssText = 'max-width:90vw;max-height:85vh;position:relative;display:flex;flex-direction:column;gap:12px;background:transparent';
  var img = document.createElement('img');
  img.alt='';
  img.style.cssText = 'max-width:90vw;max-height:70vh;border-radius:12px;display:block;margin:0 auto';
  var info = document.createElement('div');
  info.className = 'lightbox-info';
  info.style.cssText = 'color:#fff;line-height:1.4;max-width:90vw';
  var close = document.createElement('button');
  close.textContent = '×';
  close.setAttribute('aria-label','Cerrar');
  close.style.cssText = 'position:absolute;top:-10px;right:-10px;border:none;background:#fff;border-radius:999px;width:36px;height:36px;font-size:24px;cursor:pointer';
  var prev = document.createElement('button');
  prev.textContent = '‹';
  prev.setAttribute('aria-label','Anterior');
  prev.style.cssText = 'position:absolute;left:-48px;top:40%;transform:translateY(-50%);border:none;background:#fff;border-radius:999px;width:36px;height:36px;font-size:24px;cursor:pointer';
  var next = document.createElement('button');
  next.textContent = '›';
  next.setAttribute('aria-label','Siguiente');
  next.style.cssText = 'position:absolute;right:-48px;top:40%;transform:translateY(-50%);border:none;background:#fff;border-radius:999px;width:36px;height:36px;font-size:24px;cursor:pointer';

  inner.appendChild(close);
  inner.appendChild(img);
  inner.appendChild(prev);
  inner.appendChild(next);
  inner.appendChild(info);
  overlay.appendChild(inner);
  document.body.appendChild(overlay);

  var current = 0;
  function openAt(index){
    current = (index+items.length)%items.length;
    var el = items[current];
    img.src = el.src;
    img.alt = el.alt || '';
    // Busca info: primer .info hermano dentro del mismo contenedor
    var inf = el.closest('.imagen-container, .item, div')?.querySelector('.info');
    info.innerHTML = inf ? inf.innerHTML : (el.alt || '');
    overlay.style.display = 'flex';
    close.focus();
  }
  function closeLb(){ overlay.style.display = 'none'; }
  function nextImg(){ openAt(current+1); }
  function prevImg(){ openAt(current-1); }

  items.forEach(function(el, i){
    el.style.cursor = 'zoom-in';
    el.addEventListener('click', function(){ openAt(i); });
    el.addEventListener('keydown', function(e){
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); openAt(i); }
    });
    el.setAttribute('tabindex','0');
  });
  close.addEventListener('click', closeLb);
  overlay.addEventListener('click', function(e){ if(e.target===overlay) closeLb(); });
  next.addEventListener('click', nextImg);
  prev.addEventListener('click', prevImg);
  document.addEventListener('keydown', function(e){
    if(overlay.style.display!=='flex') return;
    if(e.key==='Escape') closeLb();
    if(e.key==='ArrowRight') nextImg();
    if(e.key==='ArrowLeft') prevImg();
  });
})();
