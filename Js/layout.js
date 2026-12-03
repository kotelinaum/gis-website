/*
 * Shared header + footer for every page.
 * Each page only needs ONE line in <head>.
 *   index.html (main folder):  <script src="JS/layout.js" defer></script>
 *   pages in Pages/:           <script src="../JS/layout.js" defer></script>
 */
(function () {
    // Site root, worked out from where this script lives (…/JS/layout.js -> …/)
    var ROOT = new URL("../", document.currentScript.src).href;
    var SCRIPT_SRC = document.currentScript.src;   // where layout.js lives (used to find translations.js)

    // Makes the page scale properly on phones/tablets (added if the page forgot it)
    if (!document.querySelector('meta[name="viewport"]')) {
        var meta = document.createElement("meta");
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1";
        document.head.appendChild(meta);
    }

    // Styles + fonts + icons, added once so pages don't repeat them
    ["https://fonts.googleapis.com/css2?family=Raleway:wght@500;600;700&display=swap", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css", ROOT + "css/layout.css", ROOT + "css/header.css", ROOT + "css/footer.css"].forEach(function (href) {
        var l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = href;
        document.head.appendChild(l);
    });

    // ---- Content you edit in ONE place ----
    var LOGO_TEXT = "GDi";
    var LOGO_IMG = "";   // e.g. "Images/logo.png" to use a real image

    var NAV = [{key: "nav.home", label: "Почетна", href: "index.html"}, {
        key: "nav.video",
        label: "Видео",
        href: "Pages/Video.html"
    }, {key: "nav.contact", label: "Контакт", href: "Pages/Contact.html"}, {
        key: "nav.gallery",
        label: "Галерија",
        href: "Pages/Images.html"
    }];

    var LANGS = [{code: "mk", name: "Македонски", flag: "mk", url: "#"}, {
        code: "en",
        name: "English",
        flag: "gb",
        url: "#"
    }, {code: "sq", name: "Shqip", flag: "al", url: "#"}];

    var FOOTER_COPY = "2026 Kladilnici, GIS Сите права задржени.";
    var FOOTER_TAGLINE = "Направено со страст за географски мапи";

    var SOCIAL = [{name: "Instagram", icon: "fa-instagram", url: "https://www.instagram.com"}, {
        name: "Facebook",
        icon: "fa-facebook",
        url: "https://www.facebook.com"
    }, {name: "Twitter", icon: "fa-x-twitter", url: "https://x.com"}, {
        name: "LinkedIn",
        icon: "fa-linkedin",
        url: "https://www.linkedin.com/in"
    }, {name: "GitHub", icon: "fa-github", url: "https://github.com"}];

    // ---- The two components ----
    function currentFile() {
        var p = location.pathname.replace(/\/$/, "");
        return p.substring(p.lastIndexOf("/") + 1) || "index.html";
    }

    class SiteHeader extends HTMLElement {
        connectedCallback() {
            var here = currentFile();
            var links = NAV.map(function (n) {
                var active = n.href.split("/").pop() === here ? ' aria-current="page"' : "";
                return '<li><a href="' + ROOT + n.href + '"' + active + ' data-i18n="' + n.key + '">' + n.label + "</a></li>";
            }).join("");

            var logo = LOGO_IMG ? '<img src="' + ROOT + LOGO_IMG + '" alt="' + LOGO_TEXT + '">' : LOGO_TEXT;

            var flags = LANGS.map(function (l) {
                return '<li><a href="#" data-lang="' + l.code + '" aria-label="' + l.name + '" title="' + l.name + '">' + '<img src="https://flagcdn.com/w80/' + l.flag + '.png" alt="" width="36" height="26">' + "</a></li>";
            }).join("");

            this.innerHTML = '<header class="site-header">' + '<div class="site-header__inner">' + '<a class="site-header__logo" href="' + ROOT + 'index.html" aria-label="Почетна">' + logo + "</a>" + '<button class="site-header__toggle" type="button" aria-label="Мени" aria-expanded="false">' + '<i class="fa-solid fa-bars"></i></button>' + '<nav class="site-header__menu" aria-label="Main"><ul class="site-header__nav">' + links + "</ul></nav>" + '<ul class="site-header__langs">' + flags + "</ul>" + "</div>" + "</header>";

            // Hamburger button: opens/closes the menu on small screens
            var header = this.querySelector(".site-header");
            var toggle = this.querySelector(".site-header__toggle");
            toggle.addEventListener("click", function () {
                var open = header.classList.toggle("is-open");
                toggle.setAttribute("aria-expanded", open ? "true" : "false");
            });
        }
    }

    class SiteFooter extends HTMLElement {
        connectedCallback() {
            var icons = SOCIAL.map(function (s) {
                return '<li><a href="' + s.url + '" aria-label="' + s.name + '">' + '<i class="fa-brands ' + s.icon + '"></i></a></li>';
            }).join("");

            this.innerHTML = '<footer class="site-footer">' + '<div class="site-footer__inner">' + '<div class="site-footer__copy" data-i18n="footer.copy">' + FOOTER_COPY + "</div>" + '<div class="site-footer__tagline" data-i18n="footer.tagline">' + FOOTER_TAGLINE + "</div>" + '<ul class="site-footer__social">' + icons + "</ul>" + "</div>" + "</footer>";
        }
    }

    // ---- Language switching ----
    function getLang() {
        return localStorage.getItem("lang") || "mk";
    }

    window.t = function (key, vars) {
        var all = window.TRANSLATIONS || {};
        var text = (all[getLang()] && all[getLang()][key]) || (all.mk && all.mk[key]) || key;
        Object.keys(vars || {}).forEach(function (k) {
            text = text.replace("{" + k + "}", vars[k]);
        });
        return text;
    };

    window.setLanguage = function (lang) {
        var dict = window.TRANSLATIONS && window.TRANSLATIONS[lang];
        if (!dict) return;

        localStorage.setItem("lang", lang);
        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var v = dict[el.getAttribute("data-i18n")];
            if (v) el.textContent = v;
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
            var v = dict[el.getAttribute("data-i18n-placeholder")];
            if (v) el.placeholder = v;
        });
        document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
            var v = dict[el.getAttribute("data-i18n-title")];
            if (v) el.title = v;
        });

        // Browser tab title = name of the current menu item
        var here = currentFile();
        NAV.forEach(function (n) {
            if (n.href.split("/").pop() === here) document.title = dict[n.key] || document.title;
        });

        // Tells map.js / table.js to redraw their texts
        document.dispatchEvent(new CustomEvent("langchange", {detail: {lang: lang}}));
    };

    // A click on any flag
    document.addEventListener("click", function (e) {
        var flag = e.target.closest("[data-lang]");
        if (!flag) return;
        e.preventDefault();
        setLanguage(flag.dataset.lang);
    });


    customElements.define("site-header", SiteHeader);
    customElements.define("site-footer", SiteFooter);

    // Auto-insert: header at the top, footer at the bottom
    // Every page needs translations.js. If a page forgot it, load it here, so the chosen language
    // (saved in the browser) is applied on every page, and the header never falls back to Macedonian.
    function ensureTranslations(done) {
        if (window.TRANSLATIONS) return done();
        var s = document.createElement("script");
        s.src = new URL("translations.js", SCRIPT_SRC).href;
        s.onload = done;
        s.onerror = done;
        document.head.appendChild(s);
    }

    function mount() {
        if (!document.querySelector("site-header")) {
            document.body.insertBefore(document.createElement("site-header"), document.body.firstChild);
        }
        if (!document.querySelector("site-footer")) {
            document.body.appendChild(document.createElement("site-footer"));
        }
        ensureTranslations(function () {
            setLanguage(getLang());
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mount);
    } else {
        mount();
    }
})();