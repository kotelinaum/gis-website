// Place where the map starts: [latitude, longitude]
const place = [41.996092043617345, 21.42432935914003];

// Create the map inside the <div id="map">, zoomed to level 16
// (without the default attribution, we place our own below)
const map = L.map('map', { attributionControl: false }).setView(place, 16);

// Sources on the bottom left, without the "Leaflet" prefix
L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);

// Esri street map tiles (the same style as in your screenshot)
L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    { attribution: 'Esri | TomTom | Garmin | GeoTechnologies, Inc | METI/NASA | USGS' }
).addTo(map);

// "Powered by Esri" on the bottom right
const powered = L.control({ position: 'bottomright' });
powered.onAdd = function () {
    const div = L.DomUtil.create('div', 'powered-by');
    div.innerHTML = 'Powered by <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a>';
    return div;
};
powered.addTo(map);

// Orange dot on the location
L.circleMarker(place, {
    radius: 8,
    color: '#e8731a',
    fillColor: '#e8731a',
    fillOpacity: 1
}).addTo(map);