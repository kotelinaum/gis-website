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
    "esri/widgets/Bookmarks",
    "esri/widgets/BasemapGallery",
    "esri/webmap/Bookmark",
    "esri/widgets/Sketch",
    "esri/widgets/Locate",
    "esri/widgets/ElevationProfile",
    "esri/widgets/Print",
    "esri/widgets/Compass"
], function (Map, MapView, FeatureLayer, GraphicsLayer, Home, Search, LayerList, Legend, ScaleBar, Expand, CoordinateConversion, DistanceMeasurement2D, Bookmarks, BasemapGallery, Bookmark, Sketch, Locate, ElevationProfile, Print, Compass) {

    const layer = new FeatureLayer({
        url: "https://gisserver.gdi.mk/arcgis/rest/services/KLADILNICI/KLADILNICI_KAZINA_MK/MapServer/1",
        title: "Обложувалници",
        outFields: ["ime", "adresa", "grad", "opstina", "fotografija"],
        popupTemplate: {
            title: "{ime}",
            content: "<b>Адреса:</b> {adresa}<br>" +
                "<b>Град:</b> {grad}<br>" +
                "<b>Општина:</b> {opstina}"
        }
    });

    const sketchLayer = new GraphicsLayer({ title: "Цртежи", listMode: "hide" })

    const map = new Map({ basemap: "topo-vector", layers: [layer, sketchLayer] });

    const view = new MapView({
        container: "viewDiv",
        map: map,
        center: [21.7, 41.6],
        zoom: 8
    });

    // Home and Search
    view.ui.add(new Home({ view: view }), "top-left");

    view.ui.add(new Expand({
        view: view,
        content: new Search({ view: view }),
        expandIconClass: "esri-icon-search",
        group: "panels"
    }), "top-left");

    // Layer List (hidden inside a button)
    view.ui.add(new Expand({
        view: view,
        content: new LayerList({ view: view }),
        expandIconClass: "esri-icon-layers",
        group: "panels"
    }), "top-left");

    // Legend (always visible, bottom-left)
    view.ui.add(new Legend({
        view: view,
        layerInfos: [{
            layer: layer,
            title: "Кладилници во радиус од 400м"
        }]
    }), "bottom-left");

    // Measure distance (hidden inside a button)
    view.ui.add(new Expand({
        view: view,
        content: new DistanceMeasurement2D({ view: view, unit: "kilometers" }),
        expandIconClass: "esri-icon-measure-line",
        group: "panels"
    }), "top-left");

    // Sketch / draw tools (hidden inside a button)
    const sketch = new Sketch({
        view: view,
        layer: sketchLayer,
        creationMode: "update",
        layout: "horizontal"
    });
    view.ui.add(sketch, "top-right");

    // Coordinates under the mouse
    view.ui.add(new CoordinateConversion({ view: view }), "top-right");

    view.ui.add(new Expand({
        view: view,
        content: sketch,
        expandIconClass: "esri-icon-edit",
        expandTooltip: "Цртај",
        group: "panels"
    }), "top-left");

    // Basemap gallery
    view.ui.add(new Expand({
        view: view,
        content: new BasemapGallery({ view: view }),
        expandIconClass: "esri-icon-basemap",
        group: "panels"
    }), "top-left");

    // Bookmarks: saved views of the map
    view.ui.add(new Expand({
        view: view,
        content: new Bookmarks({
            view: view,
            editingEnabled: true,
            bookmarks: [
                new Bookmark({
                    name: "Македонија",
                    viewpoint: {
                        targetGeometry: {
                            type: "extent",
                            xmin: 2284813, ymin: 5011822,
                            xmax: 2547990, ymax: 5192018,
                            spatialReference: { wkid: 3857 }
                        }
                    }
                })
            ]
        }),
        expandIconClass: "esri-icon-bookmark",
        group: "panels"
    }), "top-left");

    // Print: export the map as PDF or image
    view.ui.add(new Expand({
        view: view,
        content: new Print({ view: view }),
        expandIconClass: "esri-icon-printer",
        group: "panels"
    }), "bottom-right");

    // Elevation profile: draw a line on the map to see how the height changes
    view.ui.add(new Expand({
        view: view,
        content: new ElevationProfile({ view: view }),
        expandIconClass: "esri-icon-elevation-profile",
        group: "panels"
    }), "bottom-right");

    // Locate: finds where you are
    view.ui.add(new Locate({ view: view }), "bottom-right");

    // Scale bar
    view.ui.add(new ScaleBar({ view: view, unit: "metric" }), "bottom-right");

    // Compass: shows where north is, click it to turn the map back to north
    view.ui.add(new Compass({ view: view }), "top-right");

});