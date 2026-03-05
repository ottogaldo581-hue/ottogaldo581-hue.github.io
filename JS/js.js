let map = L.map('map').setView([0,0], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
 attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let marker;

if (navigator.geolocation) {

 navigator.geolocation.watchPosition(position => {

  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  if(marker){
    map.removeLayer(marker);
  }

  marker = L.marker([lat, lon]).addTo(map)
  .bindPopup("Estás aquí")
  .openPopup();

  map.setView([lat, lon], 16);

 });

} else {
 alert("Geolocalización no soportada");
}

if (navigator.geolocation) {

  navigator.geolocation.watchPosition(function(position) {

    let lat = position.coords.latitude;
    let lng = position.coords.longitude;

    document.getElementById("lat").textContent = lat;
    document.getElementById("lng").textContent = lng;
  });

} else {
  alert("Geolocalización no soportada");
}