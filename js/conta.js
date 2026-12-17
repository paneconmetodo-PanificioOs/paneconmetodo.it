/* Statistiche anonime di paneconmetodo.it: niente cookie, niente IP, niente dati personali.
   Per non contare le proprie visite: aprire una volta il sito con ?noconto=1 (per riattivare: ?noconto=0). */
(function () {
  try {
    var q = location.search;
    if (/[?&]noconto=1/.test(q)) localStorage.setItem("pcm_noconto", "1");
    if (/[?&]noconto=0/.test(q)) localStorage.removeItem("pcm_noconto");
    if (localStorage.getItem("pcm_noconto") === "1") return;
  } catch (e) {}
  if (navigator.webdriver) return;
  var EP = "https://ttpqvheymzmnlxapmnbc.supabase.co/rest/v1/site_visits";
  var KEY = "sb_publishable_HHnbWEUpwJEgZkKBN9U2dA_jY93iDyv";
  var device = window.matchMedia && matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop";
  function invia(d) {
    try {
      fetch(EP, { method: "POST", keepalive: true,
        headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(d) }).catch(function () {});
    } catch (e) {}
  }
  var ref = null;
  try {
    if (document.referrer) { var r = new URL(document.referrer); if (r.hostname !== location.hostname) ref = r.hostname.slice(0, 120); }
  } catch (e) {}
  var utm = (q.match(/[?&]utm_source=([^&#]+)/) || [])[1];
  if (utm) ref = ("utm:" + decodeURIComponent(utm)).slice(0, 120);
  invia({ event: "view", path: location.pathname.slice(0, 200), referrer: ref, device: device });
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    if (!/^https?:|^mailto:/.test(h)) return;
    try { if (h.indexOf("http") === 0 && new URL(h).hostname === location.hostname) return; } catch (e) {}
    invia({ event: "click", path: location.pathname.slice(0, 200), target: h.replace(/^https?:\/\//, "").slice(0, 200), device: device });
  }, true);
})();
