const map = L.map('map').setView(
  [-2.5307, -44.3068],
  12
);

// MAPA BASE

L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    attribution:'© OpenStreetMap'
  }
).addTo(map);

// CAMADA OFICIAL SGB

L.esri.tiledMapLayer({

  url:
  'https://geoportal.sgb.gov.br/server/rest/services/gestaoterritorial/inundacao/MapServer',

  opacity:0.8

}).addTo(map);

map.locate();

map.on('locationfound', function(e){

  L.circleMarker(e.latlng,{

    radius:8,
    color:'#2563eb',
    fillColor:'#3b82f6',
    fillOpacity:1

  })

  .addTo(map)

  .bindPopup("📍 Você está aqui");

});

map.on('locationerror', function(){

  console.log("Usuário não permitiu localização.");

});

const elements = document.querySelectorAll(
  "section, footer, .card, .map-container"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }

  });
}, {
  threshold: 0.15
});

elements.forEach(el => {
  el.classList.add("scroll-anim");
  observer.observe(el);
});
