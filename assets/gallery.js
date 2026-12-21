/* Gallery for every a.shot link on the page, one sequence.
   Close: X, Esc, backdrop, swipe down, Back. Move: arrows, keys, swipe. Call initGallery() after the links exist. */
function initGallery() {
  var box = document.getElementById("gal"), im = box.querySelector("img"), cnt = box.querySelector(".cnt"), cap = box.querySelector(".cap");
  var links = [].slice.call(document.querySelectorAll("a.shot"));
  var items = links.map(function (a) { return { src: a.getAttribute("href"), cap: a.querySelector("img").alt || "" }; });
  var cur = -1, pushed = false, lastFocus = null;
  var behind = [].slice.call(document.querySelectorAll("header, nav, main, footer"));
  function show(n) {
    cur = (n + items.length) % items.length;
    var it = items[cur];
    im.style.opacity = 0;
    im.onload = function () { im.style.opacity = 1; };
    im.src = it.src; im.alt = it.cap; cap.textContent = it.cap;
    cnt.textContent = (cur + 1) + " / " + items.length;
    [cur - 1, cur + 1].forEach(function (k) { var p = new Image(); p.src = items[(k + items.length) % items.length].src; });
  }
  function open(n) {
    lastFocus = document.activeElement;
    box.classList.add("on");
    behind.forEach(function (el) { el.inert = true; });
    document.documentElement.style.overflow = "hidden";
    show(n);
    try { history.pushState({ gal: 1 }, ""); pushed = true; } catch (e) { pushed = false; }
    box.querySelector(".x").focus();
  }
  function close(fromPop) {
    if (cur < 0) return;
    box.classList.remove("on");
    behind.forEach(function (el) { el.inert = false; });
    document.documentElement.style.overflow = "";
    cur = -1;
    if (pushed && !fromPop) { pushed = false; try { history.back(); } catch (e) {} }
    pushed = false;
    if (lastFocus) lastFocus.focus();
  }
  links.forEach(function (a, i) { a.addEventListener("click", function (e) { e.preventDefault(); open(i); }); });
  box.querySelector(".x").onclick = function () { close(); };
  box.querySelector(".prev").onclick = function (e) { e.stopPropagation(); show(cur - 1); };
  box.querySelector(".next").onclick = function (e) { e.stopPropagation(); show(cur + 1); };
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  window.addEventListener("popstate", function () { if (cur >= 0) { pushed = false; close(true); } });
  document.addEventListener("keydown", function (e) {
    if (cur < 0) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(cur - 1); else if (e.key === "ArrowRight") show(cur + 1);
  });
  var sx = 0, sy = 0, multi = false;
  box.addEventListener("touchstart", function (e) { multi = e.touches.length > 1; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (multi || cur < 0) return;
    if (window.visualViewport && window.visualViewport.scale > 1.01) return;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  }, { passive: true });
}
