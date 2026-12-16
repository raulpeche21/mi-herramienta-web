// Aviso de cookies: no se piden anuncios hasta que el usuario acepta.
(function(){
  function get(){try{return localStorage.getItem('ck')}catch(e){return null}}
  function ads(){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=0}
  var box=document.createElement('div');
  box.setAttribute('role','dialog');box.setAttribute('aria-label','Aviso de cookies');
  box.className='fixed bottom-0 inset-x-0 z-50 p-4';
  box.innerHTML='<div class="max-w-3xl mx-auto bg-white border border-slate-800 rounded-lg shadow-lg p-4 flex flex-col sm:flex-row gap-3 sm:items-center"><p class="text-sm flex-1">Usamos almacenamiento técnico propio y, solo si aceptas, cookies de Google AdSense para mostrar anuncios. <a class="underline" href="/cookies.html">Más información</a></p><div class="flex gap-2"><button data-ck="no" class="px-4 py-2 border rounded text-sm font-semibold">Rechazar</button><button data-ck="yes" class="px-4 py-2 rounded text-sm font-semibold text-white bg-slate-800">Aceptar</button></div></div>';
  function pad(){document.body.style.paddingBottom=box.isConnected?box.offsetHeight+'px':''}
  box.addEventListener('click',function(e){var v=e.target.getAttribute('data-ck');if(!v)return;try{localStorage.setItem('ck',v)}catch(x){}box.remove();pad();if(v==='yes')ads()});
  window.resetCookies=function(){try{localStorage.removeItem('ck')}catch(e){}document.body.appendChild(box);pad()};
  var c=get();if(c==='yes')ads();else if(!c){document.body.appendChild(box);pad()}
})();
