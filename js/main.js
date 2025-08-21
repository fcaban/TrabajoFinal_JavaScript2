
(function(){
  // Resalta enlace activo por URL si no tiene aria-current
  var links = document.querySelectorAll('nav a[href]');
  var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  links.forEach(function(a){
    var href = a.getAttribute('href');
    if(href && href.toLowerCase().endswith(path)){
      a.setAttribute('aria-current', 'page');
    }
  });

  // Carga de noticias (solo si existe #news-list)
  var newsList = document.getElementById('news-list');
  if(newsList){
    fetch('./data/noticias.json')
      .then(function(r){ return r.json(); })
      .then(function(items){
        newsList.innerHTML = items.map(function(n){
          return '<article class="news-item"><h3>'+n.titulo+'</h3><p>'+n.contenido+'</p></article>';
        }).join('');
      })
      .catch(function(){
        newsList.textContent = 'No se pudieron cargar las noticias.';
      });
  }
})();
