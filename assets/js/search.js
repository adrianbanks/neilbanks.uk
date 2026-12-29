(function () {
  const input = document.getElementById("site-search");
  const resultsBox = document.getElementById("search-results");
  if (!input || !resultsBox) return;

  let idx = null;
  let docsByUrl = {};
  let loaded = false;

  const baseurl = (window.SITE_BASEURL || "").replace(/\/$/, "");

  function loadIndex() {
    if (loaded) return Promise.resolve();
    loaded = true;
    return fetch(baseurl + "/search.json")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        data.forEach(function (doc) {
          docsByUrl[doc.url] = doc;
        });
        idx = lunr(function () {
          this.ref("url");
          this.field("title", { boost: 10 });
          this.field("tags", { boost: 5 });
          this.field("lyrics");

          data.forEach(function (doc) {
            this.add(doc);
          }, this);
        });
      })
      .catch(function (err) {
        console.error("Failed to load search index:", err);
      });
  }

  function renderResults(query) {
    if (!query || !idx) {
      resultsBox.hidden = true;
      resultsBox.innerHTML = "";
      return;
    }

    let matches = [];
    try {
      matches = idx.search(query + "*");
      if (matches.length === 0) {
        matches = idx.search(query);
      }
    } catch (e) {
      matches = [];
    }

    if (matches.length === 0) {
      resultsBox.innerHTML = '<div class="search-no-results">No matching songs found.</div>';
      resultsBox.hidden = false;
      return;
    }

    const html = matches.slice(0, 10).map(function (m) {
      const doc = docsByUrl[m.ref];
      if (!doc) return "";
      const metaParts = [];
      if (doc.date) metaParts.push(doc.date);
      if (doc.tags) metaParts.push(doc.tags);
      const meta = metaParts.join(" • ");
      return (
        '<a class="search-result-item" href="' + doc.url + '">' +
          '<span class="search-result-title">' + escapeHtml(doc.title) + "</span>" +
          (meta ? '<span class="search-result-meta">' + escapeHtml(meta) + "</span>" : "") +
        "</a>"
      );
    }).join("");

    resultsBox.innerHTML = html;
    resultsBox.hidden = false;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  input.addEventListener("focus", function () {
    loadIndex();
  });

  input.addEventListener("input", function () {
    const q = input.value.trim();
    if (!q) {
      resultsBox.hidden = true;
      return;
    }
    loadIndex().then(function () {
      renderResults(q);
    });
  });

  document.addEventListener("click", function (e) {
    if (!resultsBox.contains(e.target) && e.target !== input) {
      resultsBox.hidden = true;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      resultsBox.hidden = true;
    }
  });
})();
