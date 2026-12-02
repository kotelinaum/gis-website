// Translates the texts that the ArcGIS widgets write themselves (hover tooltips, buttons,
// placeholders) into the language chosen with the flags.
//
// How it works: it looks at everything inside the map, finds the English texts
// and replaces them with the Macedonian or Albanian text from the DICT list below.
// A text that is not in the list stays English and is written to the Console
// ("[translate] missing: ..."), so it is easy to find what to add.
(function () {

    // English text (in small letters)  ->  Macedonian (mk) and Albanian (sq)
    var DICT = {
        // Zoom, home, compass, locate
        "zoom in": { mk: "Зголеми", sq: "Zmadho" },
        "zoom out": { mk: "Намали", sq: "Zvogëlo" },
        "default map view": { mk: "Почетен приказ на мапата", sq: "Pamja fillestare e hartës" },
        "reset map orientation": { mk: "Врати ја ориентацијата на мапата", sq: "Rivendos orientimin e hartës" },
        "compass": { mk: "Компас", sq: "Busulla" },
        "find my location": { mk: "Најди ја мојата локација", sq: "Gjej vendndodhjen time" },
        "locate": { mk: "Локација", sq: "Vendndodhja" },

        // Search
        "search": { mk: "Пребарај", sq: "Kërko" },
        "find address or place": { mk: "Пребарај адреса или место", sq: "Gjej adresë ose vend" },
        "use current location": { mk: "Користи тековна локација", sq: "Përdor vendndodhjen aktuale" },
        "please enter a search term.": { mk: "Внесете термин за пребарување.", sq: "Shkruani një term kërkimi." },
        "clear search": { mk: "Исчисти го пребарувањето", sq: "Pastro kërkimin" },
        "no results": { mk: "Нема резултати", sq: "Nuk ka rezultate" },

        // Buttons that open panels
        "expand": { mk: "Прошири", sq: "Zgjero" },
        "collapse": { mk: "Собери", sq: "Palos" },
        "close": { mk: "Затвори", sq: "Mbyll" },
        "layers": { mk: "Слоеви", sq: "Shtresat" },
        "layer list": { mk: "Слоеви", sq: "Shtresat" },
        "legend": { mk: "Легенда", sq: "Legjenda" },
        "basemap": { mk: "Основна мапа", sq: "Harta bazë" },
        "basemap gallery": { mk: "Галерија на основни мапи", sq: "Galeria e hartave bazë" },
        "bookmarks": { mk: "Обележувачи", sq: "Faqeshënuesit" },
        "add bookmark": { mk: "Додај обележувач", sq: "Shto faqeshënues" },
        "print": { mk: "Печати", sq: "Printo" },
        "export": { mk: "Експортирај", sq: "Eksporto" },
        "draw": { mk: "Цртај", sq: "Vizato" },
        "elevation profile": { mk: "Профил на висина", sq: "Profili i lartësisë" },

        // Measure
        "measure distance": { mk: "Мерење на растојание", sq: "Matje e distancës" },
        "distance measurement": { mk: "Мерење на растојание", sq: "Matje e distancës" },
        "measure area": { mk: "Мерење на површина", sq: "Matje e sipërfaqes" },
        "area measurement": { mk: "Мерење на површина", sq: "Matje e sipërfaqes" },
        "area": { mk: "Површина", sq: "Sipërfaqja" },
        "perimeter": { mk: "Периметар", sq: "Perimetri" },
        "measurement unit": { mk: "Мерна единица", sq: "Njësia e matjes" },
        "select a unit": { mk: "Избери мерна единица", sq: "Zgjidh njësinë" },
        "kilometers": { mk: "Километри", sq: "Kilometra" },
        "meters": { mk: "Метри", sq: "Metra" },
        "square kilometers": { mk: "Квадратни километри", sq: "Kilometra katrorë" },
        "square meters": { mk: "Квадратни метри", sq: "Metra katrorë" },
        "hectares": { mk: "Хектари", sq: "Hektarë" },
        "acres": { mk: "Ари", sq: "Akra" },
        "ground": { mk: "Терен", sq: "Terreni" },
        "select line": { mk: "Избери линија", sq: "Zgjidh vijën" },
        "new profile": { mk: "Нов профил", sq: "Profil i ri" },
        "draw or select line to generate an elevation profile.": { mk: "Нацртајте или изберете линија за да се создаде профил на висина.", sq: "Vizatoni ose zgjidhni një vijë për të krijuar profilin e lartësisë." },
        "length": { mk: "Должина", sq: "Gjatësia" },
        "gain": { mk: "Искачување", sq: "Ngjitja" },
        "loss": { mk: "Спуштање", sq: "Zbritja" },
        "min": { mk: "Мин.", sq: "Min." },
        "max": { mk: "Макс.", sq: "Maks." },
        "avg": { mk: "Просек", sq: "Mesatarja" },
        "max slope": { mk: "Макс. наклон", sq: "Pjerrësia maks." },
        "avg slope": { mk: "Просечен наклон", sq: "Pjerrësia mesatare" },
        "cancel": { mk: "Откажи", sq: "Anulo" },
        "done": { mk: "Готово", sq: "Përfundo" },
        "create elevation profile by clicking in the map to select a line.": { mk: "Создадете профил на висина со клик на мапата за да изберете линија.", sq: "Krijoni profilin e lartësisë duke klikuar në hartë për të zgjedhur një vijë." },
        "units": { mk: "Единици", sq: "Njësitë" },
        "uniform chart scaling": { mk: "Униформна скала на графикот", sq: "Shkallëzim uniform i grafikut" },
        "metric": { mk: "Метрички", sq: "Metrike" },
        "imperial": { mk: "Империјални", sq: "Imperiale" },
        "new measurement": { mk: "Ново мерење", sq: "Matje e re" },
        "clear": { mk: "Исчисти", sq: "Pastro" },

        // Draw tools
        "select": { mk: "Избери", sq: "Zgjidh" },
        "select by rectangle": { mk: "Избери со правоаголник", sq: "Zgjidh me drejtkëndësh" },
        "rectangle selection": { mk: "Избери со правоаголник", sq: "Zgjidh me drejtkëndësh" },
        "select by lasso": { mk: "Избери со ласо", sq: "Zgjidh me lasso" },
        "lasso selection": { mk: "Избери со ласо", sq: "Zgjidh me lasso" },
        "point": { mk: "Точка", sq: "Pika" },
        "polyline": { mk: "Линија", sq: "Vija" },
        "polygon": { mk: "Полигон", sq: "Shumëkëndëshi" },
        "rectangle": { mk: "Правоаголник", sq: "Drejtkëndëshi" },
        "circle": { mk: "Круг", sq: "Rrethi" },
        "undo": { mk: "Врати", sq: "Zhbëj" },
        "redo": { mk: "Повтори", sq: "Ribëj" },
        "settings": { mk: "Поставки", sq: "Cilësimet" }
    };

    // Where the widgets keep their texts
    var ATTRS = ["title", "aria-label", "placeholder", "label", "text", "alt"];

    var state = new WeakMap();   // remembers the English original of every text we changed
    var reported = {};
    var missing = [];
    var timer = null;
    var observer = null;

    function lang() {
        return window.I18N ? window.I18N.getLang() : "mk";
    }

    function normalize(text) {
        return text.trim().replace(/\s+/g, " ").toLowerCase();
    }

    function report(text) {
        var clean = text.trim();
        if (!clean || reported[clean]) return;
        if (/\d/.test(clean) || clean.length > 80) return;        // numbers, long texts
        if (!/[a-z]/i.test(clean)) return;                         // no letters
        if (/[\u0400-\u04FF]/.test(clean)) return;                 // already Macedonian
        reported[clean] = true;
        missing.push(clean);
        console.info("[translate] missing:", clean);
    }

    // Translate one text. "slot" says which text of the element it is (an attribute or its content).
    function handle(el, slot, current, apply) {
        var st = state.get(el);
        if (!st) { st = {}; state.set(el, st); }

        var rec = st[slot];
        var english;
        if (rec && current === rec.set) {
            english = rec.orig;                       // still our text: use the saved original
        } else {
            english = current;                        // the widget wrote a new text
            rec = st[slot] = { orig: current, set: current };
        }

        var out = english;
        if (lang() !== "en") {
            var entry = DICT[normalize(english)];
            if (entry && entry[lang()]) out = entry[lang()];
            else report(english);
        }

        if (out !== current) apply(out);
        rec.set = out;
    }

    var shadowSeen = new WeakSet();   // shadow roots we already watch

    function walk(node) {
        var kids = node.childNodes;
        for (var n = 0; n < kids.length; n++) {
            var c = kids[n];

            // Any text written directly in the page (labels next to checkboxes, etc.)
            if (c.nodeType === 3) {
                if (c.nodeValue.trim()) {
                    handle(c, "text", c.nodeValue, (function (t) {
                        return function (out) { t.nodeValue = out; };
                    })(c));
                }
                continue;
            }
            if (c.nodeType !== 1) continue;

            var tag = c.tagName;
            if (tag === "SCRIPT" || tag === "STYLE") continue;

            ATTRS.forEach(function (attr) {
                var value = c.getAttribute(attr);
                if (value && value.trim()) {
                    handle(c, "a:" + attr, value, function (out) { c.setAttribute(attr, out); });
                }
            });

            // Calcite components keep some texts inside a shadow root
            if (c.shadowRoot) {
                walk(c.shadowRoot);
                if (!shadowSeen.has(c.shadowRoot)) {
                    shadowSeen.add(c.shadowRoot);
                    shadowRoots.push(c.shadowRoot);
                }
            }

            walk(c);
        }
    }

    var shadowRoots = [];

    function translateAll() {
        var root = document.getElementById("viewDiv");
        if (!root) return;

        if (observer) observer.disconnect();

        walk(root);

        watch();
    }

    function schedule() {
        if (timer) return;
        timer = setTimeout(function () { timer = null; translateAll(); }, 60);
    }

    function watch() {
        var root = document.getElementById("viewDiv");
        if (!root || !observer) return;
        var opts = { subtree: true, childList: true, attributes: true, attributeFilter: ATTRS };
        observer.observe(root, opts);
        shadowRoots.forEach(function (sr) { if (sr.host && sr.host.isConnected) observer.observe(sr, opts); });
    }

    function start() {
        observer = new MutationObserver(schedule);
        translateAll();
        document.addEventListener("sitelanguagechange", translateAll);
    }

    // To see which texts are still missing, type  mapMissing()  in the Console
    window.mapMissing = function () {
        console.log(missing.join("\n"));
        return missing.length + " texts without translation";
    };

    if (document.readyState === "complete") start();
    else document.addEventListener("DOMContentLoaded", start);
})();