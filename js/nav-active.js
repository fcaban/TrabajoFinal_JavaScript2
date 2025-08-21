(function(){
  // Añade 'active' a la opción del menú según la URL
  try{
    var path = location.pathname.toLowerCase();
    var filename = path.substring(path.lastIndexOf('/')+1) || 'index.html';
    if (filename === '') filename = 'index.html';
    document.querySelectorAll('nav a.enlace').forEach(function(a){
      var href = a.getAttribute('href') || '';
      // Normalizamos comparando solo el nombre del archivo destino
      var target = href.toLowerCase().split('/').pop();
      if (filename === '' && (target === '' || target === 'index.html')) {
        a.classList.add('active');
      } else if ((filename === 'index.html' && (target === 'index.html' || target === '')) ||
                 (filename !== 'index.html' && target === filename)) {
        a.classList.add('active');
      }
    });
  }catch(e){/* noop */}
})();