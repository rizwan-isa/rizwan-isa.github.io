/* Rizwan Isa | Engineering Services — portfolio interactions
 * Renders project cards from projects.js and runs the multi-image gallery lightbox.
 * Preview mode: open index.html?preview=1 to see planned project slots and
 * gallery views that are not rendered yet. The public page never shows them.
 */
(function () {
  "use strict";

  var PREVIEW = new URLSearchParams(location.search).get("preview") === "1";
  var SLOTS = window.GALLERY_SLOTS || [];
  var PROJECTS = window.PROJECTS || [];

  function slotInfo(slot) {
    for (var i = 0; i < SLOTS.length; i++) if (SLOTS[i].slot === slot) return SLOTS[i];
    return { slot: slot, label: slot };
  }

  /* Full gallery for a project, ordered by GALLERY_SLOTS. Pending views are
     included only in preview mode. */
  function galleryFor(p) {
    var byslot = {};
    (p.gallery || []).forEach(function (g) { byslot[g.slot] = g; });
    var order = SLOTS.map(function (s) { return s.slot; });
    (p.gallery || []).forEach(function (g) { if (order.indexOf(g.slot) === -1) order.push(g.slot); });
    var out = [];
    order.forEach(function (slot) {
      var g = byslot[slot];
      var info = slotInfo(slot);
      if (g && g.src) {
        out.push({ slot: slot, src: g.src, alt: g.alt || p.title, caption: g.caption || info.label, label: info.label, pending: false });
      } else if (PREVIEW && p.status === "ready") {
        out.push({ slot: slot, src: "", alt: "", caption: info.label, label: info.label, pending: true, file: "assets/projects/" + p.slug + "/" + (info.file || slot) });
      }
    });
    return out;
  }

  function readyImages(p) {
    return (p.gallery || []).filter(function (g) { return !!g.src; });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Preview banner ---------- */
  if (PREVIEW) {
    document.body.classList.add("is-preview");
    var b = el("div", "preview-banner", "LOCAL PREVIEW · planned project slots and pending gallery views are visible here · hidden on the public page");
    b.setAttribute("role", "status");
    document.body.insertBefore(b, document.body.firstChild);
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Project grid ---------- */
  var grid = document.getElementById("project-grid");
  var emptyNote = document.getElementById("empty-note");
  var currentFilter = "all";

  function cardFor(p) {
    var planned = p.status !== "ready";
    var card = el(planned ? "article" : "button", "project-card" + (planned ? " is-planned" : ""));
    if (!planned) {
      card.type = "button";
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", "Open gallery: " + p.title);
    }
    card.dataset.slug = p.slug;

    if (planned) {
      var pm = el("div", "planned-media", "Cover in preparation");
      var badge0 = el("span", "project-badge", "#" + p.id + " · planned");
      pm.appendChild(badge0);
      card.appendChild(pm);
    } else {
      var media = el("div", "project-media");
      var hero = readyImages(p)[0];
      var img = el("img");
      img.src = hero ? hero.src : "";
      img.alt = hero ? (hero.alt || p.title) : p.title;
      img.loading = "eager";
      img.decoding = "async";
      img.width = 1600;
      img.height = 1200;
      media.appendChild(img);
      media.appendChild(el("span", "project-badge", p.kicker || ""));
      var views = galleryFor(p);
      var have = views.filter(function (v) { return !v.pending; }).length;
      var label = PREVIEW ? have + " / " + views.length + " gallery views" : (have > 1 ? have + " gallery views" : "View gallery");
      media.appendChild(el("span", "gallery-count", label));
      card.appendChild(media);
    }

    var body = el("div", "project-body");
    body.appendChild(el("h3", "", p.title));
    body.appendChild(el("p", "", p.summary || ""));
    var tags = el("ul", "tags");
    (p.tags || []).forEach(function (t) { tags.appendChild(el("li", "", t)); });
    body.appendChild(tags);
    if (!planned) body.appendChild(el("span", "project-open", "Open gallery →"));
    card.appendChild(body);

    if (!planned) card.addEventListener("click", function () { openGallery(p, 0, card); });
    return card;
  }

  function renderGrid() {
    if (!grid) return;
    grid.innerHTML = "";
    var list = PROJECTS.filter(function (p) { return p.status === "ready" || PREVIEW; })
      .filter(function (p) { return currentFilter === "all" || (p.category || []).indexOf(currentFilter) !== -1; })
      .sort(function (a, b) {
        var ar = a.status === "ready" ? 0 : 1, br = b.status === "ready" ? 0 : 1;
        if (ar !== br) return ar - br;
        if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
        return a.id - b.id;
      });
    list.forEach(function (p) { grid.appendChild(cardFor(p)); });
    if (emptyNote) emptyNote.hidden = list.length > 0;
  }

  document.querySelectorAll(".chip[data-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      currentFilter = chip.dataset.filter;
      document.querySelectorAll(".chip[data-filter]").forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderGrid();
    });
  });

  renderGrid();

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImage = document.getElementById("lb-image");
  var lbPending = document.getElementById("lb-pending");
  var lbPendingLabel = document.getElementById("lb-pending-label");
  var state = { project: null, views: [], index: 0, opener: null };
  var supportsDialog = lb && typeof lb.showModal === "function";

  function showView(i) {
    var views = state.views;
    if (!views.length) return;
    state.index = (i + views.length) % views.length;
    var v = views[state.index];
    if (v.pending) {
      lbImage.hidden = true;
      lbImage.removeAttribute("src");
      lbPending.hidden = false;
      lbPendingLabel.textContent = v.file;
    } else {
      lbPending.hidden = true;
      lbImage.hidden = false;
      lbImage.src = v.src;
      lbImage.alt = v.alt;
    }
    document.getElementById("lb-caption").textContent = v.caption || v.label;
    document.getElementById("lb-count").textContent = (state.index + 1) + " / " + views.length + " · " + v.label;
    document.querySelectorAll("#lb-thumbs .lb-thumb").forEach(function (t, idx) {
      t.classList.toggle("is-active", idx === state.index);
      t.setAttribute("aria-selected", idx === state.index ? "true" : "false");
    });
    var multi = views.length > 1;
    document.getElementById("lb-prev").hidden = !multi;
    document.getElementById("lb-next").hidden = !multi;
  }

  function buildThumbs() {
    var box = document.getElementById("lb-thumbs");
    box.innerHTML = "";
    state.views.forEach(function (v, idx) {
      var t = el("button", "lb-thumb" + (v.pending ? " is-pending" : ""));
      t.type = "button";
      t.setAttribute("role", "tab");
      t.setAttribute("aria-label", v.label + (v.pending ? " (in preparation)" : ""));
      if (v.pending) {
        t.textContent = v.label;
      } else {
        var im = el("img");
        im.src = v.src;
        im.alt = "";
        im.loading = "lazy";
        t.appendChild(im);
        t.appendChild(el("span", "n", String(idx + 1)));
      }
      t.addEventListener("click", function () { showView(idx); });
      box.appendChild(t);
    });
    box.hidden = state.views.length < 2;
  }

  function openGallery(p, index, opener) {
    if (!lb) return;
    state.project = p;
    state.views = galleryFor(p);
    state.opener = opener || null;
    if (!state.views.length) return;
    document.getElementById("lb-kicker").textContent = p.kicker || "";
    document.getElementById("lb-title").textContent = p.title;
    document.getElementById("lb-summary").textContent = p.summary || "";
    var specs = document.getElementById("lb-specs");
    specs.innerHTML = "";
    (p.specs || []).forEach(function (s) {
      var d = el("div");
      d.appendChild(el("dt", "", s[0]));
      d.appendChild(el("dd", "", s[1]));
      specs.appendChild(d);
    });
    var tags = document.getElementById("lb-tags");
    tags.innerHTML = "";
    (p.tags || []).forEach(function (t) { tags.appendChild(el("li", "", t)); });
    buildThumbs();
    showView(index || 0);
    if (supportsDialog) { if (!lb.open) lb.showModal(); }
    else { lb.setAttribute("open", ""); lb.classList.add("fallback-open"); }
    document.body.style.overflow = "hidden";
    if (history.replaceState) history.replaceState(null, "", "#project/" + p.slug + (PREVIEW ? "" : ""));
    document.getElementById("lb-close").focus();
  }

  function closeGallery() {
    if (!lb) return;
    if (supportsDialog && lb.open) lb.close();
    else lb.removeAttribute("open");
    document.body.style.overflow = "";
    if (history.replaceState && location.hash.indexOf("#project/") === 0) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    if (state.opener && state.opener.focus) state.opener.focus();
  }

  if (lb) {
    document.getElementById("lb-close").addEventListener("click", closeGallery);
    document.getElementById("lb-prev").addEventListener("click", function () { showView(state.index - 1); });
    document.getElementById("lb-next").addEventListener("click", function () { showView(state.index + 1); });
    lb.addEventListener("cancel", function (e) { e.preventDefault(); closeGallery(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeGallery(); });
    lb.addEventListener("close", function () { document.body.style.overflow = ""; });

    document.addEventListener("keydown", function (e) {
      var open = supportsDialog ? lb.open : lb.hasAttribute("open");
      if (!open) return;
      if (e.key === "ArrowRight") { e.preventDefault(); showView(state.index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); showView(state.index - 1); }
      if (e.key === "Escape" && !supportsDialog) closeGallery();
    });

    /* Touch swipe */
    var startX = null;
    var stage = lb.querySelector(".lb-stage");
    stage.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) showView(state.index + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  }

  /* Deep link: #project/<slug> */
  function openFromHash() {
    var m = /^#project\/([\w-]+)$/.exec(location.hash);
    if (!m) return;
    var p = PROJECTS.filter(function (x) { return x.slug === m[1] && x.status === "ready"; })[0];
    if (p) openGallery(p, 0, null);
  }
  openFromHash();
})();
