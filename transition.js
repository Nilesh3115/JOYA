/* runs before the page paints: did we arrive from another JOYA page, or was it refreshed? */
(function () {
  var nav = performance.getEntriesByType("navigation")[0];
  var reload = nav && nav.type === "reload";
  try {
    if (sessionStorage.getItem("joyaNav") && !reload) document.documentElement.classList.add("arrive");
    sessionStorage.removeItem("joyaNav");
  } catch (e) {}
  /* a refresh on the homepage always starts at the hero */
  if (reload && !/shop\.html$/.test(location.pathname)) {
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    addEventListener("load", function () { scrollTo(0, 0); });
    scrollTo(0, 0);
  }
})();
