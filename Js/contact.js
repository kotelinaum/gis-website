// ===================== MAP =====================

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

const map = L.map('map', {
    attributionControl: false,
    zoomSnap: 0,
    zoomDelta: 0.5
}).setView(place, zoomFor(window.innerWidth));

L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);

L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    { attribution: 'Esri | TomTom | Garmin | GeoTechnologies, Inc | METI/NASA | USGS' }
).addTo(map);

const powered = L.control({ position: 'bottomright' });
powered.onAdd = function () {
    const div = L.DomUtil.create('div', 'powered-by');
    div.innerHTML = 'Powered by <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a>';
    return div;
};
powered.addTo(map);

const dot = L.circleMarker(place, {
    radius: dotRadius(window.innerWidth),
    color: '#e8731a',
    fillColor: '#e8731a',
    fillOpacity: 1
}).addTo(map);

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


// ===================== CONTACT FORM VALIDATION =====================

const form = document.querySelector('.contact-form');

const rules = {
    name: v => {
        if (!v.trim()) return 'Внесете име.';
        if (v.trim().length < 2) return 'Името е премногу кратко.';
        if (!/^[\p{L}\s'-]+$/u.test(v.trim())) return 'Името смее да содржи само букви.';
        return '';
    },
    email: v => {
        if (!v.trim()) return 'Внесете е-пошта.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'Внесете валидна е-пошта.';
        return '';
    },
    subject: v => {
        if (!v.trim()) return 'Внесете тема.';
        if (v.trim().length < 3) return 'Темата е премногу кратка.';
        return '';
    },
    message: v => {
        if (!v.trim()) return 'Внесете порака.';
        if (v.trim().length < 10) return 'Пораката мора да има барем 10 знаци.';
        return '';
    }
};

function validateField(id) {
    const input = document.getElementById(id);
    const msg = rules[id](input.value);
    document.getElementById(id + '-error').textContent = msg;
    input.classList.toggle('invalid', !!msg);
    input.classList.toggle('valid', !msg);
    return !msg;
}

Object.keys(rules).forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('blur', () => validateField(id));
    el.addEventListener('input', () => {
        if (el.classList.contains('invalid')) validateField(id);
    });
});

form.addEventListener('submit', e => {
    e.preventDefault();
    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) {
        form.querySelector('.invalid')?.focus();
        return;
    }
    console.log('Формата е валидна', Object.fromEntries(new FormData(form)));
    form.reset();
    form.querySelectorAll('.valid').forEach(el => el.classList.remove('valid'));
});