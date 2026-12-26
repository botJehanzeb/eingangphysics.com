// Worked-solution section toggles: open the target and every ancestor <details> for hash links.
(function () {
  var sections = function () { return document.querySelectorAll("details.section-toggle"); };
  function reveal(id, scroll) {
    var el = id && document.getElementById(id);
    if (!el) return;
    for (var d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    if (el.tagName === "DETAILS") el.open = true;
    if (scroll) requestAnimationFrame(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); });
  }
  function hashId() { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      var u = new URL(a.href, location.href);
      if (u.origin === location.origin && u.pathname === location.pathname && u.hash.length > 1) {
        e.preventDefault();
        if (location.hash !== u.hash) history.pushState(null, "", u.hash);
        reveal(decodeURIComponent(u.hash.slice(1)), true);
      }
    }
    var b = e.target.closest && e.target.closest("[data-toggle-all]");
    if (b) sections().forEach(function (d) { d.open = b.dataset.toggleAll === "expand"; });
  });
  window.addEventListener("hashchange", function () { reveal(hashId(), true); });
  window.addEventListener("popstate", function () { reveal(hashId(), true); });
  window.addEventListener("beforeprint", function () { document.querySelectorAll("details").forEach(function (d) { d.open = true; }); });
  if (location.hash.length > 1) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(function () { reveal(hashId(), true); }, 0); });
    else setTimeout(function () { reveal(hashId(), true); }, 0);
  }
})();
