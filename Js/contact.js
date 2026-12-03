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


// ===================== CONTACT FORM (checks the fields and sends the mail with EmailJS) =====================
// Paste your 3 EmailJS codes at the top of this part (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY).
(function () {
    "use strict";

    var SERVICE_ID = "service_hzutm3o";     // looks like  service_xxxxxxx
    var TEMPLATE_ID = "template_gb1op18";   // looks like  template_xxxxxxx
    var PUBLIC_KEY = "X6MqYTvZRWhU8EPet";     // a short code from Account > General
    var ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

    var TEXT = {
        mk: {
            required: "Ова поле е задолжително.",
            name: "Името мора да има најмалку 2 знаци.",
            nameLetters: "Името смее да содржи само букви.",
            email: "Внесете валидна е-пошта.",
            subject: "Темата мора да има најмалку 3 знаци.",
            message: "Пораката мора да има најмалку 10 знаци.",
            sending: "Се праќа…",
            ok: "Пораката е успешно испратена. Ви благодариме!",
            fail: "Грешка при испраќање. Обидете се повторно."
        },
        en: {
            required: "This field is required.",
            name: "The name must have at least 2 characters.",
            nameLetters: "The name may only contain letters.",
            email: "Enter a valid e-mail address.",
            subject: "The subject must have at least 3 characters.",
            message: "The message must have at least 10 characters.",
            sending: "Sending…",
            ok: "Your message was sent successfully. Thank you!",
            fail: "Something went wrong. Please try again."
        },
        sq: {
            required: "Kjo fushë është e detyrueshme.",
            name: "Emri duhet të ketë të paktën 2 shkronja.",
            nameLetters: "Emri mund të përmbajë vetëm shkronja.",
            email: "Shkruani një e-mail të vlefshëm.",
            subject: "Subjekti duhet të ketë të paktën 3 shkronja.",
            message: "Mesazhi duhet të ketë të paktën 10 shkronja.",
            sending: "Po dërgohet…",
            ok: "Mesazhi u dërgua me sukses. Faleminderit!",
            fail: "Ndodhi një gabim. Provoni përsëri."
        }
    };

    function lang() {
        var l = window.I18N && window.I18N.getLang ? window.I18N.getLang() : document.documentElement.lang;
        return TEXT[l] ? l : "mk";
    }
    function t(key) { return TEXT[lang()][key]; }

    var form, button, status, buttonLabel;
    var fields = ["name", "email", "subject", "message"];

    function check(id) {
        var el = document.getElementById(id);
        var v = el.value.trim();
        if (!v) return t("required");
        if (id === "name" && v.length < 2) return t("name");
        if (id === "name" && !/^[\p{L}\s'-]+$/u.test(v)) return t("nameLetters");
        if (id === "subject" && v.length < 3) return t("subject");
        if (id === "message" && v.length < 10) return t("message");
        if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return t("email");
        return "";
    }

    function show(id) {
        var el = document.getElementById(id);
        var err = document.getElementById(id + "-error");
        var msg = check(id);
        err.textContent = msg;
        el.classList.toggle("invalid", !!msg);
        el.classList.toggle("valid", !msg);
        return !msg;
    }

    function setStatus(kind, text) {
        status.className = "form-status" + (kind ? " " + kind : "");
        status.textContent = text || "";
    }

    function init() {
        form = document.querySelector(".contact-form");
        if (!form) return;
        button = form.querySelector("button[type=submit]");

        status = document.createElement("p");
        status.className = "form-status";
        status.setAttribute("role", "status");
        button.insertAdjacentElement("afterend", status);

        // Hidden trap for spam bots (real people never see or tick it)
        var trap = document.createElement("input");
        trap.type = "checkbox";
        trap.name = "botcheck";
        trap.tabIndex = -1;
        trap.setAttribute("aria-hidden", "true");
        trap.style.display = "none";
        form.appendChild(trap);

        fields.forEach(function (id) {
            var el = document.getElementById(id);
            el.addEventListener("blur", function () { show(id); });
            el.addEventListener("input", function () {
                if (el.classList.contains("invalid") || el.classList.contains("valid")) show(id);
            });
        });

        document.addEventListener("sitelanguagechange", function () {
            fields.forEach(function (id) {
                var el = document.getElementById(id);
                if (el.classList.contains("invalid")) show(id);
            });
            setStatus("", "");
        });

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            var ok = true;
            fields.forEach(function (id) { if (!show(id)) ok = false; });
            if (!ok) { form.querySelector(".invalid").focus(); return; }

            if (SERVICE_ID.indexOf("PUT_") === 0 || TEMPLATE_ID.indexOf("PUT_") === 0 || PUBLIC_KEY.indexOf("PUT_") === 0) {
                console.error("contact-form.js: paste your EmailJS Service ID, Template ID and Public Key at the top of the file.");
                setStatus("error", t("fail"));
                return;
            }

            buttonLabel = button.textContent;
            button.disabled = true;
            button.textContent = t("sending");
            setStatus("", "");

            // A bot ticked the hidden box: act as if it was sent, but send nothing
            if (trap.checked) {
                form.reset();
                setStatus("success", t("ok"));
                button.disabled = false;
                button.textContent = buttonLabel;
                return;
            }

            var data = {
                service_id: SERVICE_ID,
                template_id: TEMPLATE_ID,
                user_id: PUBLIC_KEY,
                template_params: {
                    name: document.getElementById("name").value.trim(),
                    email: document.getElementById("email").value.trim(),
                    subject: document.getElementById("subject").value.trim(),
                    message: document.getElementById("message").value.trim()
                }
            };

            fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
                .then(function (r) {
                    if (!r.ok) return r.text().then(function (txt) { throw new Error(r.status + " " + txt); });
                    form.reset();
                    fields.forEach(function (id) {
                        var el = document.getElementById(id);
                        el.classList.remove("valid", "invalid");
                        document.getElementById(id + "-error").textContent = "";
                    });
                    setStatus("success", t("ok"));
                })
                .catch(function (err) {
                    console.error("contact-form.js:", err);
                    setStatus("error", t("fail"));
                })
                .then(function () {
                    button.disabled = false;
                    button.textContent = buttonLabel;
                });
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();