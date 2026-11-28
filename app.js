/* APP.JS — the engine. Nothing to edit here. Change links in links.js only. */
(function () {
  var $ = function (s) { return document.querySelector(s); };

  if (typeof SITE === "undefined" || typeof SECTIONS === "undefined" ||
      typeof SIDEBAR === "undefined" || typeof MARKETS === "undefined") {
    document.body.innerHTML =
      '<div style="font-family:sans-serif;color:#fff;background:#07080f;padding:40px;line-height:1.6">' +
      '<h2>links.js has a small typo</h2>' +
      '<p>Open <b>links.js</b> on GitHub and check for a missing <b>comma ,</b> or a missing <b>quote "</b>. ' +
      'Every line except the last one in a group must end with a comma.</p></div>';
    return;
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------- text ---------- */
  $("#heading").textContent = SITE.heading;
  $("#foot").textContent = SITE.footer;
  document.title = SITE.heading;

  /* ---------- main cards ---------- */
  var secWrap = $("#sections");
  SECTIONS.forEach(function (s) {
    var sec = el("section");
    sec.setAttribute("data-sec", "");
    sec.appendChild(el("h2", null, s.title));
    var grid = el("div", "grid");
    s.cards.forEach(function (c) {
      var a = el("a", "card");
      a.href = c.url; a.target = "_blank"; a.rel = "noopener";
      a.style.setProperty("--c", c.color || "#7c5cff");
      a.setAttribute("data-k", (c.name + " " + (c.sub || "") + " " + (c.keywords || "")).toLowerCase());
      a.appendChild(el("span", "go", "↗"));
      a.appendChild(el("div", "ico", c.letter || c.name.charAt(0).toUpperCase()));
      a.appendChild(el("div", "name", c.name));
      if (c.sub) a.appendChild(el("div", "sub", c.sub));
      grid.appendChild(a);
    });
    sec.appendChild(grid);
    secWrap.appendChild(sec);
  });

  /* ---------- sidebar ---------- */
  var side = $("#sideLinks");
  SIDEBAR.forEach(function (g) {
    side.appendChild(el("h3", null, g.title));
    g.links.forEach(function (l) {
      var a = el("a", "lnk");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      a.appendChild(el("i", null, l.icon || "🔗"));
      a.appendChild(document.createTextNode(l.name));
      side.appendChild(a);
    });
  });

  /* ---------- live markets ---------- */
  var mk = $("#markets");
  MARKETS.forEach(function (sym) {
    var box = el("div", "mk");
    var wrap = el("div", "tradingview-widget-container");
    wrap.appendChild(el("div", "tradingview-widget-container__widget"));
    var sc = document.createElement("script");
    sc.src = "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    sc.async = true;
    sc.innerHTML = JSON.stringify({ symbol: sym, width: "100%", colorTheme: "dark", isTransparent: true, locale: "en" });
    wrap.appendChild(sc);
    box.appendChild(wrap);
    mk.appendChild(box);
  });

  /* ---------- favicons (letter stays if icon fails) ---------- */
  var cards = [].slice.call(document.querySelectorAll(".card"));
  var secs = [].slice.call(document.querySelectorAll("[data-sec]"));
  cards.forEach(function (c) {
    var host; try { host = new URL(c.href).hostname; } catch (e) { return; }
    var img = new Image();
    img.alt = ""; img.loading = "lazy";
    img.onload = function () { if (img.naturalWidth > 16) c.querySelector(".ico").appendChild(img); };
    img.src = "https://www.google.com/s2/favicons?sz=64&domain=" + host;
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- search ---------- */
  var q = $("#q");
  function filter() {
    var v = q.value.trim().toLowerCase(), any = false;
    cards.forEach(function (c) {
      var m = !v || c.getAttribute("data-k").indexOf(v) > -1;
      c.classList.toggle("hidden", !m);
      if (m) any = true;
    });
    secs.forEach(function (s) { s.classList.toggle("hidden", !s.querySelector(".card:not(.hidden)")); });
    $("#empty").style.display = any ? "none" : "block";
  }
  q.addEventListener("input", filter);
  q.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var f = cards.filter(function (c) { return !c.classList.contains("hidden"); })[0];
      if (f) window.open(f.href, "_blank", "noopener");
    }
    if (e.key === "Escape") { q.value = ""; filter(); q.blur(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); }
  });

  /* ---------- mobile sidebar ---------- */
  var aside = $("#side");
  $("#burger").addEventListener("click", function () { aside.classList.toggle("open"); });
  document.addEventListener("click", function (e) {
    if (aside.classList.contains("open") && !aside.contains(e.target) && e.target.id !== "burger") aside.classList.remove("open");
  });

  /* ---------- clock + greeting ---------- */
  function tick() {
    var n = new Date(), h = n.getHours();
    $("#t").textContent = n.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    $("#d").textContent = n.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("#greet").textContent = h < 5 ? "Burning the midnight oil" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  }
  tick(); setInterval(tick, 30000);
})();
