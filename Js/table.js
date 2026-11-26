(function () {
    const LAYER_URL = "https://gisserver.gdi.mk/arcgis/rest/services/KLADILNICI/KLADILNICI_KAZINA_MK/MapServer/1";

    const searchInput = document.getElementById("tableSearch");
    const pageSizeSelect = document.getElementById("pageSize");
    const tbody = document.querySelector("#dataTable tbody");
    const thead = document.querySelector("#dataTable thead");
    const info = document.getElementById("tableInfo");
    const pagination = document.getElementById("pagination");
    const exportBtn = document.getElementById("exportBtn");

    let allRows = [];
    let filtered = [];
    let page = 1;
    let sortKey = "id";
    let sortDir = "asc";

    // Read a field no matter how the server writes its name (objectid / OBJECTID)
    function get(attrs, name) {
        const key = Object.keys(attrs).find(k => k.toLowerCase() === name);
        return key ? attrs[key] : "";
    }

    function esc(text) {
        const d = document.createElement("div");
        d.textContent = text == null ? "" : text;
        return d.innerHTML;
    }

    // 1. Load the data (one request, no geometry, only the 3 fields we need)
    const url = LAYER_URL + "/query?where=1%3D1&outFields=objectid,ime,adresa&returnGeometry=false&f=json";

    fetch(url)
        .then(r => r.json())
        .then(data => {
            if (data.error) throw new Error(data.error.message);
            allRows = data.features.map(f => ({
                id: get(f.attributes, "objectid"),
                ime: get(f.attributes, "ime"),
                adresa: get(f.attributes, "adresa")
            }));
            applyFilter();
        })
        .catch(err => {
            info.textContent = "Грешка при вчитување на податоците.";
            console.error("TABLE ERROR:", err);
        });

    // 2. Sort the filtered rows by the chosen column and direction
    function sortRows() {
        const dir = sortDir === "asc" ? 1 : -1;
        filtered.sort(function (a, b) {
            if (sortKey === "id") return (Number(a.id) - Number(b.id)) * dir;
            return String(a[sortKey]).localeCompare(String(b[sortKey]), "mk", { numeric: true, sensitivity: "base" }) * dir;
        });
    }

    // 3. Search
    function applyFilter() {
        const q = searchInput.value.trim().toLowerCase();
        filtered = allRows.filter(r =>
            String(r.id).includes(q) ||
            String(r.ime).toLowerCase().includes(q) ||
            String(r.adresa).toLowerCase().includes(q)
        );
        sortRows();
        page = 1;
        render();
    }

    // 4. Draw the current page
    function render() {
        const size = parseInt(pageSizeSelect.value, 10);
        const pages = Math.max(1, Math.ceil(filtered.length / size));
        if (page > pages) page = pages;

        const start = (page - 1) * size;
        const slice = filtered.slice(start, start + size);

        tbody.innerHTML = slice.map(r =>
            "<tr><td>" + esc(r.id) + "</td><td>" + esc(r.ime) + "</td><td>" + esc(r.adresa) + "</td></tr>"
        ).join("");

        const from = filtered.length ? start + 1 : 0;
        const to = start + slice.length;
        info.textContent = "Showing " + from + " to " + to + " of " + filtered.length + " rows";

        drawPagination(pages);
        drawSortArrows();
    }

    // Show ▲ or ▼ on the column that is sorted
    function drawSortArrows() {
        thead.querySelectorAll("th.sortable").forEach(function (th) {
            th.classList.remove("asc", "desc");
            if (th.dataset.key === sortKey) th.classList.add(sortDir);
        });
    }

    function drawPagination(pages) {
        const set = new Set([1, pages, page - 1, page, page + 1]);
        if (page <= 3) for (let i = 1; i <= 5; i++) set.add(i);
        if (page >= pages - 2) for (let i = pages - 4; i <= pages; i++) set.add(i);

        const nums = Array.from(set).filter(n => n >= 1 && n <= pages).sort((a, b) => a - b);

        let html = '<button data-page="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + '>&lsaquo;</button>';
        let prev = 0;
        nums.forEach(n => {
            if (n - prev > 1) html += '<span class="dots">…</span>';
            html += '<button data-page="' + n + '"' + (n === page ? ' class="active"' : "") + ">" + n + "</button>";
            prev = n;
        });
        html += '<button data-page="' + (page + 1) + '"' + (page === pages ? " disabled" : "") + '>&rsaquo;</button>';

        pagination.innerHTML = html;
    }

    // 5. Clicks and inputs
    pagination.addEventListener("click", function (e) {
        const btn = e.target.closest("button[data-page]");
        if (!btn || btn.disabled) return;
        page = parseInt(btn.dataset.page, 10);
        render();
    });

    // Click a column header: first click = ascending, click again = descending
    thead.addEventListener("click", function (e) {
        const th = e.target.closest("th.sortable");
        if (!th) return;
        const key = th.dataset.key;
        if (sortKey === key) {
            sortDir = sortDir === "asc" ? "desc" : "asc";
        } else {
            sortKey = key;
            sortDir = "asc";
        }
        sortRows();
        page = 1;
        render();
    });

    searchInput.addEventListener("input", applyFilter);
    pageSizeSelect.addEventListener("change", function () { page = 1; render(); });

    // 6. Export: downloads all rows that match the search, in the order you see them
    exportBtn.addEventListener("click", function () {
        const q = s => '"' + String(s).replace(/"/g, '""') + '"';
        const lines = ["Object ID,Име,Адреса"].concat(
            filtered.map(r => [r.id, q(r.ime), q(r.adresa)].join(","))
        );
        const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "kladilnici.csv";
        a.click();
        URL.revokeObjectURL(a.href);
    });
})();