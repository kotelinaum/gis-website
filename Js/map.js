// The map is built when the page is ready.
function startMap() {

    // The chosen language is saved by layout.js (the flags) in the browser, under the name "lang"
    function getLang() {
        var l = localStorage.getItem("lang") || "mk";
        return MAP_TEXT[l] ? l : "mk";
    }

    // Texts of the map in the 3 languages (so the map does not depend on translations.js having them)
    var MAP_TEXT = {
        mk: {
            "map.layer": "Обложувалници",
            "map.legend": "Кладилници во радиус од 400м",
            "map.address": "Адреса",
            "map.city": "Град",
            "map.municipality": "Општина",
            "map.search": "Пребарај адреса или место",
            "map.bookmark.macedonia": "Македонија"
        },
        en: {
            "map.layer": "Betting shops",
            "map.legend": "Betting shops within 400 m",
            "map.address": "Address",
            "map.city": "City",
            "map.municipality": "Municipality",
            "map.search": "Find address or place",
            "map.bookmark.macedonia": "North Macedonia"
        },
        sq: {
            "map.layer": "Bastoret",
            "map.legend": "Bastoret brenda rrezes 400 m",
            "map.address": "Adresa",
            "map.city": "Qyteti",
            "map.municipality": "Komuna",
            "map.search": "Gjej adresë ose vend",
            "map.bookmark.macedonia": "Maqedonia e Veriut"
        }
    };

    // Text in the current language
    function tr(key) {
        return MAP_TEXT[getLang()][key] || MAP_TEXT.mk[key] || key;
    }

    require([
        "esri/Map",
        "esri/views/MapView",
        "esri/layers/FeatureLayer",
        "esri/layers/GraphicsLayer",
        "esri/widgets/Home",
        "esri/widgets/Search",
        "esri/widgets/LayerList",
        "esri/widgets/Legend",
        "esri/widgets/ScaleBar",
        "esri/widgets/Expand",
        "esri/widgets/CoordinateConversion",
        "esri/widgets/DistanceMeasurement2D",
        "esri/widgets/AreaMeasurement2D",
        "esri/widgets/Bookmarks",
        "esri/widgets/BasemapGallery",
        "esri/webmap/Bookmark",
        "esri/widgets/Sketch",
        "esri/widgets/Locate",
        "esri/widgets/ElevationProfile",
        "esri/widgets/Print",
        "esri/widgets/Compass"
    ], function (Map, MapView, FeatureLayer, GraphicsLayer, Home, Search, LayerList, Legend, ScaleBar, Expand, CoordinateConversion, DistanceMeasurement2D, AreaMeasurement2D, Bookmarks, BasemapGallery, Bookmark, Sketch, Locate, ElevationProfile, Print, Compass) {

        const layer = new FeatureLayer({
            url: "https://gisserver.gdi.mk/arcgis/rest/services/KLADILNICI/KLADILNICI_KAZINA_MK/MapServer/1",
            title: tr("map.layer"),
            outFields: ["ime", "adresa", "grad", "opstina", "fotografija"]
        });

        const sketchLayer = new GraphicsLayer({ title: "Цртежи", listMode: "hide" });

        const map = new Map({ basemap: "topo-vector", ground: "world-elevation", layers: [layer, sketchLayer] });

        const view = new MapView({
            container: "viewDiv",
            map: map,
            center: [21.7, 41.6],
            zoom: 8
        });

        // A button that opens a panel. The tooltips are written in English here,
        // and map-translate.js turns them into the chosen language.
        function makeExpand(content, icon, tooltip) {
            return new Expand({
                view: view,
                content: content,
                expandIconClass: icon,
                expandTooltip: tooltip,
                collapseTooltip: "Close",
                group: "panels"
            });
        }

        // Home
        view.ui.add(new Home({ view: view }), "top-left");

        // Search (hidden inside a button)
        const search = new Search({ view: view });
        view.ui.add(makeExpand(search, "esri-icon-search", "Search"), "top-left");

        // Layer List (hidden inside a button)
        view.ui.add(makeExpand(new LayerList({ view: view }), "esri-icon-layers", "Layers"), "top-left");

        // Legend (always visible, bottom-left)
        // It is built again every time the language changes
        let legend = null;
        function buildLegend() {
            if (legend) {
                view.ui.remove(legend);
                legend.destroy();
            }
            legend = new Legend({
                view: view,
                layerInfos: [{ layer: layer, title: tr("map.legend") }]
            });
            view.ui.add(legend, "bottom-left");
        }
        buildLegend();

        // Measure distance (hidden inside a button)
        view.ui.add(makeExpand(
            new DistanceMeasurement2D({ view: view, unit: "kilometers" }),
            "esri-icon-measure-line", "Measure distance"
        ), "top-left");

        // Measure area
        view.ui.add(makeExpand(
            new AreaMeasurement2D({ view: view, unit: "square-kilometers" }),
            "esri-icon-measure-area", "Measure area"
        ), "top-left");

        // Sketch / draw tools
        const sketch = new Sketch({
            view: view,
            layer: sketchLayer,
            creationMode: "update",
            layout: "horizontal"
        });
        view.ui.add(sketch, "top-right");

        // Coordinates under the mouse
        view.ui.add(new CoordinateConversion({ view: view }), "top-right");


        // Basemap gallery
        view.ui.add(makeExpand(new BasemapGallery({ view: view }), "esri-icon-basemap", "Basemap"), "top-left");

        // Bookmarks: saved views of the map
        const macedoniaBookmark = new Bookmark({
            name: tr("map.bookmark.macedonia"),
            viewpoint: {
                targetGeometry: {
                    type: "extent",
                    xmin: 2284813, ymin: 5011822,
                    xmax: 2547990, ymax: 5192018,
                    spatialReference: { wkid: 3857 }
                }
            }
        });
        view.ui.add(makeExpand(
            new Bookmarks({ view: view, editingEnabled: true, bookmarks: [macedoniaBookmark] }),
            "esri-icon-bookmark", "Bookmarks"
        ), "top-left");

        // Print: export the map as PDF or image
        view.ui.add(makeExpand(new Print({ view: view }), "esri-icon-printer", "Print"), "bottom-right");

        // Elevation profile: draw a line on the map to see how the height changes
        view.ui.add(makeExpand(new ElevationProfile({ view: view, unit: "meters", profiles: [{ type: "ground", color: "#61d4a4", title: "Ground" }] }), "esri-icon-elevation-profile", "Elevation profile"), "bottom-right");

        // Locate: finds where you are
        view.ui.add(new Locate({ view: view }), "bottom-right");

        // Scale bar
        view.ui.add(new ScaleBar({ view: view, unit: "metric" }), "bottom-right");

        // Compass: shows where north is, click it to turn the map back to north
        view.ui.add(new Compass({ view: view }), "top-right");

        // ---------- Language ----------
        // Puts the texts we control in the current language.
        // Runs once at the start and again every time a flag is clicked.
        function applyLanguage() {
            layer.title = tr("map.layer");

            layer.popupTemplate = {
                title: "{ime}",
                content: "<b>" + tr("map.address") + ":</b> {adresa}<br>" +
                    "<b>" + tr("map.city") + ":</b> {grad}<br>" +
                    "<b>" + tr("map.municipality") + ":</b> {opstina}"
            };

            buildLegend();

            macedoniaBookmark.name = tr("map.bookmark.macedonia");

            search.allPlaceholder = tr("map.search");
        }

        applyLanguage();
        document.addEventListener("langchange", applyLanguage);          // flag click (layout.js)
        document.addEventListener("sitelanguagechange", applyLanguage);
    });
}

// Start when the page is ready (after the deferred language scripts have run)
if (document.readyState === "complete") {
    startMap();
} else {
    document.addEventListener("DOMContentLoaded", startMap);
}