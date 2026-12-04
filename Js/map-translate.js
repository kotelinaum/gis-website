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
        "layout": { mk: "Распоред", sq: "Faqosja" },
        "map only": { mk: "Само мапа", sq: "Vetëm harta" },
        "exports": { mk: "Експортирани датотеки", sq: "Eksportet" },
        "title": { mk: "Наслов", sq: "Titulli" },
        "title of file": { mk: "Наслов на датотеката", sq: "Titulli i skedarit" },
        "template": { mk: "Шаблон", sq: "Shablloni" },
        "show print area": { mk: "Прикажи површина за печатење", sq: "Shfaq zonën e printimit" },
        "file format": { mk: "Формат на датотека", sq: "Formati i skedarit" },
        "advanced options": { mk: "Напредни опции", sq: "Opsione të avancuara" },
        "author": { mk: "Автор", sq: "Autori" },
        "copyright": { mk: "Авторски права", sq: "E drejta e autorit" },
        "include legend": { mk: "Вклучи легенда", sq: "Përfshi legjendën" },
        "include attribution": { mk: "Вклучи извори", sq: "Përfshi atribuimin" },
        "width": { mk: "Ширина", sq: "Gjerësia" },
        "height": { mk: "Висина", sq: "Lartësia" },
        "scale": { mk: "Размер", sq: "Shkalla" },
        "set scale": { mk: "Постави размер", sq: "Cakto shkallën" },
        "map scale": { mk: "Размер на мапата", sq: "Shkalla e hartës" },
        "current map scale": { mk: "Тековен размер на мапата", sq: "Shkalla aktuale e hartës" },
        "your exports will appear here.": { mk: "Вашите експорти ќе се појават овде.", sq: "Eksportet tuaja do të shfaqen këtu." },
        "no exports yet": { mk: "Сè уште нема експорти", sq: "Ende nuk ka eksporte" },
        "exporting": { mk: "Се експортира…", sq: "Po eksportohet…" },
        "file name": { mk: "Име на датотека", sq: "Emri i skedarit" },
        "no exported files": { mk: "Нема експортирани датотеки", sq: "Nuk ka skedarë të eksportuar" },
        "when you export a file, it will be shown here. exports are only stored for a short period of time. download your export to ensure continued access.": { mk: "Кога ќе експортирате датотека, таа ќе се прикаже овде. Експортите се чуваат само краток период. Преземете го вашиот експорт за да го задржите пристапот.", sq: "Kur të eksportoni një skedar, ai do të shfaqet këtu. Eksportet ruhen vetëm për një periudhë të shkurtër kohe. Shkarkoni eksportin tuaj për të ruajtur aksesin." },
        "when you export a file, it will be shown here.": { mk: "Кога ќе експортирате датотека, таа ќе се прикаже овде.", sq: "Kur të eksportoni një skedar, ai do të shfaqet këtu." },
        "exports are only stored for a short period of time.": { mk: "Експортите се чуваат само краток период.", sq: "Eksportet ruhen vetëm për një periudhë të shkurtër kohe." },
        "download your export to ensure continued access.": { mk: "Преземете го вашиот експорт за да го задржите пристапот.", sq: "Shkarkoni eksportin tuaj për të ruajtur aksesin." },
        "download": { mk: "Преземи", sq: "Shkarko" },
        "enable tooltips": { mk: "Вклучи совети", sq: "Aktivizo këshillat" },
        "enable snapping": { mk: "Вклучи привлекување (snapping)", sq: "Aktivizo kapjen (snapping)" },
        "geometry guides": { mk: "Геометриски водичи", sq: "Udhëzuesit gjeometrikë" },
        "feature to feature": { mk: "Објект до објект", sq: "Objekt me objekt" },
        "snapping layers": { mk: "Слоеви за привлекување", sq: "Shtresat për kapje" },
        "select features": { mk: "Избери објекти", sq: "Zgjidh objektet" },
        "draw a point": { mk: "Нацртај точка", sq: "Vizato një pikë" },
        "draw a polyline": { mk: "Нацртај линија", sq: "Vizato një vijë" },
        "draw a polygon": { mk: "Нацртај полигон", sq: "Vizato një shumëkëndësh" },
        "draw a rectangle": { mk: "Нацртај правоаголник", sq: "Vizato një drejtkëndësh" },
        "draw a circle": { mk: "Нацртај круг", sq: "Vizato një rreth" },
        "create point": { mk: "Создај точка", sq: "Krijo pikë" },
        "create polyline": { mk: "Создај линија", sq: "Krijo vijë" },
        "create polygon": { mk: "Создај полигон", sq: "Krijo shumëkëndësh" },
        "create rectangle": { mk: "Создај правоаголник", sq: "Krijo drejtkëndësh" },
        "create circle": { mk: "Создај круг", sq: "Krijo rreth" },
        "line": { mk: "Линија", sq: "Vija" },
        "format settings": { mk: "Поставки на форматот", sq: "Cilësimet e formatit" },
        "change coordinate display": { mk: "Променете го приказот на координатите", sq: "Ndryshoni shfaqjen e koordinatave" },
        "preview": { mk: "Преглед", sq: "Pamja paraprake" },
        "add conversion": { mk: "Додај конверзија", sq: "Shto konvertim" },
        "edit conversions": { mk: "Уреди конверзии", sq: "Redakto konvertimet" },
        "edit conversion list": { mk: "Уреди ја листата на конверзии", sq: "Redakto listën e konvertimeve" },
        "capture mode": { mk: "Режим на земање координати", sq: "Modaliteti i kapjes së koordinatave" },
        "capture coordinates": { mk: "Земи координати од мапата", sq: "Kap koordinatat nga harta" },
        "back": { mk: "Назад", sq: "Prapa" },
        "go back": { mk: "Назад", sq: "Prapa" },
        "reverse coordinate order": { mk: "Обратен редослед на координати", sq: "Ktheje rendin e koordinatave" },
        "copy": { mk: "Копирај", sq: "Kopjo" },
        "copy to clipboard": { mk: "Копирај во клипборд", sq: "Kopjo në clipboard" },
        "remove conversion": { mk: "Отстрани конверзија", sq: "Hiq konvertimin" },
        "go to location": { mk: "Оди до локација", sq: "Shko te vendndodhja" },
        "coordinate conversion": { mk: "Конверзија на координати", sq: "Konvertimi i koordinatave" },
        "custom": { mk: "Прилагодено", sq: "E personalizuar" },
        "input coordinate": { mk: "Внеси координата", sq: "Vendos koordinatën" },
        "input coordinates": { mk: "Внеси координати", sq: "Vendos koordinatat" },
        "convert": { mk: "Конвертирај", sq: "Konverto" },
        "enter coordinate": { mk: "Внеси координата", sq: "Vendos koordinatën" },
        "invalid coordinate": { mk: "Невалидна координата", sq: "Koordinatë e pavlefshme" },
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
        var l = localStorage.getItem("lang") || "mk";      // saved by layout.js when a flag is clicked
        return l === "en" || l === "sq" ? l : "mk";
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
        document.addEventListener("langchange", translateAll);           // flag click (layout.js)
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