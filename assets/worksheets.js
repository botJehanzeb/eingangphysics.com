// Client-side filters and print for worksheet pages.
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".ws-card"));
  if (!cards.length) return;

  var difficulty = "all";
  var concepts = [];
  var total = cards.length;

  function conceptList(card) {
    return (card.getAttribute("data-concepts") || "").split("|").filter(Boolean);
  }

  function apply() {
    var visible = 0;
    var marks = 0;
    cards.forEach(function (card) {
      var d = card.getAttribute("data-difficulty") || "";
      var c = conceptList(card);
      var okD = difficulty === "all" || d === difficulty;
      var okC = !concepts.length || concepts.some(function (key) { return c.indexOf(key) !== -1; });
      var show = okD && okC;
      card.hidden = !show;
      if (show) {
        visible += 1;
        marks += parseInt(card.getAttribute("data-marks") || "0", 10) || 0;
      }
    });
    var count = document.getElementById("ws-count");
    if (count) count.textContent = "Showing " + visible + " of " + total + " questions · " + marks + " marks";
    var empty = document.getElementById("ws-empty");
    if (empty) empty.hidden = visible !== 0;
  }

  document.querySelectorAll("[data-filter-difficulty]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      difficulty = btn.getAttribute("data-filter-difficulty");
      document.querySelectorAll("[data-filter-difficulty]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
      apply();
    });
  });

  document.querySelectorAll("[data-filter-concept]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter-concept");
      var i = concepts.indexOf(key);
      if (i === -1) concepts.push(key);
      else concepts.splice(i, 1);
      btn.setAttribute("aria-pressed", concepts.indexOf(key) !== -1 ? "true" : "false");
      apply();
    });
  });

  var printBtn = document.getElementById("ws-print");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  apply();
})();
