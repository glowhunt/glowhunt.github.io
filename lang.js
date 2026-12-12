// Picks the page language: the visitor's choice, else the browser language (de/en), else Ukrainian.
(function () {
  var LANGS = ["uk", "de", "en"];
  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function set(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: fine */ }
  }
  var browser = (navigator.language || "").slice(0, 2);
  var start = LANGS.indexOf(saved()) >= 0 ? saved() : (browser === "de" || browser === "en" ? browser : "uk");
  set(start);
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set-lang]");
    if (button) set(button.getAttribute("data-set-lang"));
  });
})();
