// Place where the map starts: [latitude, longitude]
const place = [41.996092043617345, 21.42432935914003];

// The map keeps showing the same area at any browser zoom or window width,
// like everything else on the page (which is sized in vw).
const BASE_ZOOM = 16;      // map zoom at 100% browser zoom on a 1920px wide window
const BASE_WIDTH = 1920;
const PHONE_WIDTH = 440;   // same breakpoint as in contact.css
const PHONE_ZOOM = 15.5;

function zoomFor(width) {
    if (width <= PHONE_WIDTH) return PHONE_ZOOM;
    return BASE_ZOOM + Math.log2(width / BASE_WIDTH);
}

function dotRadius(width) {
    return width <= PHONE_WIDTH ? 8 : width * 0.0042;   // 0.42vw
}

// Create the map inside the <div id="map">
// (without the default attribution, we place our own below)
// zoomSnap: 0 allows in-between zoom levels
const map = L.map('map', {
    attributionControl: false,
    zoomSnap: 0,
    zoomDelta: 0.5
}).setView(place, zoomFor(window.innerWidth));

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
const dot = L.circleMarker(place, {
    radius: dotRadius(window.innerWidth),
    color: '#e8731a',
    fillColor: '#e8731a',
    fillOpacity: 1
}).addTo(map);

// When the browser zoom or the window size changes, adjust the map zoom
// so the same area stays visible and the dot keeps its size
let lastWidth = window.innerWidth;
window.addEventListener('resize', function () {
    const width = window.innerWidth;
    if (width === lastWidth) return;

    map.invalidateSize({ animate: false });
    map.setView(
        map.getCenter(),
        map.getZoom() + zoomFor(width) - zoomFor(lastWidth),
        { animate: false }
    );
    dot.setRadius(dotRadius(width));

    lastWidth = width;
});