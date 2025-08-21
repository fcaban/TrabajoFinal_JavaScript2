
(function(){
  var mapDiv = document.getElementById('map');
  if(!mapDiv) return;
  var empresa = [36.7213, -4.4214]; // Málaga centro, aprox.
  var map = L.map('map').setView(empresa, 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);
  var marker = L.marker(empresa).addTo(map).bindPopup('Patitas Refugio Canino').openPopup();

  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(function(pos){
      var user = [pos.coords.latitude, pos.coords.longitude];
      L.marker(user).addTo(map).bindPopup('Tu ubicación');
      if(L.Routing){
        L.Routing.control({
          waypoints: [L.latLng(user[0], user[1]), L.latLng(empresa[0], empresa[1])],
          routeWhileDragging: false,
          showAlternatives: true
        }).addTo(map);
      }
    });
  }
})();
