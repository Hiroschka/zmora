// Sprache: Englisch zuerst, Deutsch per Knopf oder ?lang=de. Es wird nichts gespeichert; die Wahl reist in den Links mit.
function setLang(l) {
  document.documentElement.lang = l;
  document.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === l); });
  document.querySelectorAll("a[href]").forEach(function (a) {
    var m = a.getAttribute("href").match(/^([\w-]+\.html)(\?lang=de)?(#.*)?$/);
    if (m) a.setAttribute("href", m[1] + (l === "de" ? "?lang=de" : "") + (m[3] || ""));
  });
}
setLang(/[?&]lang=de\b/.test(location.search) ? "de" : "en");
document.querySelectorAll(".langs button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
