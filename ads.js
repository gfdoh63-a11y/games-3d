/* BLACK games portal — ad slot
   One static, labelled banner in the page flow. No pop-ups, no interstitials,
   no auto-refresh, nothing fixed over the game, no sound. The slot reserves its
   own height so the page never jumps.
   To switch on a network later, set network + zone below and paste the network's
   banner snippet into NETWORK_HTML. Until then the slot shows our own offer. */
(function () {
  var CONFIG = {
    network: "house",          // "house" | "adsterra"
    adsterraKey: "",           // Adsterra banner key (e.g. "abc123def")
    adsterraWidth: 320,
    adsterraHeight: 50,
    whatsapp: "https://wa.me/201557411343?text=" + encodeURIComponent("أهلاً، شفت إعلان الألعاب وعايز أعرف التفاصيل")
  };

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function build() {
    var wrap = el("aside", "adslot");
    wrap.setAttribute("aria-label", "إعلان");
    wrap.innerHTML =
      '<div class="adslot-tag">إعلان</div>' +
      '<div class="adslot-body"></div>';
    return wrap;
  }

  var HOUSE =
    '<a class="adslot-card" href="' + CONFIG.whatsapp + '" target="_blank" rel="noopener">' +
      '<span class="adslot-kicker">BLACK</span>' +
      '<span class="adslot-title">مكان إعلانك هنا</span>' +
      '<span class="adslot-text">براندك أو محلك جوه ألعاب بتتفتح كل يوم من موبايلات حقيقية. مساحة ثابتة، من غير أي حاجة تقطع اللعب.</span>' +
      '<span class="adslot-cta">اعرف التفاصيل على واتساب</span>' +
    '</a>';

  function render(host) {
    var body = host.querySelector(".adslot-body");
    if (CONFIG.network === "adsterra" && CONFIG.adsterraKey) {
      // Network banner: injected only when a key exists, sized to the reserved box.
      var s = document.createElement("script");
      s.type = "text/javascript";
      s.text =
        "atOptions = {key:'" + CONFIG.adsterraKey + "',format:'iframe',height:" +
        CONFIG.adsterraHeight + ",width:" + CONFIG.adsterraWidth + ",params:{}};";
      body.appendChild(s);
      var f = document.createElement("script");
      f.src = "https://www.highperformanceformat.com/" + CONFIG.adsterraKey + "/invoke.js";
      body.appendChild(f);
    } else {
      body.innerHTML = HOUSE;
    }
  }

  function css() {
    var s = document.createElement("style");
    s.textContent = [
      ".adslot{max-width:560px;margin:26px auto 0;padding:10px 12px 12px;border:1px dashed rgba(125,255,177,.28);border-radius:18px;background:rgba(255,255,255,.02);text-align:center}",
      ".adslot-tag{font-size:10.5px;letter-spacing:.8px;color:#7d9689;margin-bottom:8px}",
      ".adslot-body{min-height:64px;display:flex;align-items:center;justify-content:center}",
      ".adslot-card{display:flex;flex-direction:column;gap:4px;align-items:center;text-decoration:none;color:inherit;width:100%;padding:10px 8px;border-radius:14px;background:linear-gradient(180deg,#0c2016,#081711);border:1px solid rgba(125,255,177,.18)}",
      ".adslot-kicker{font-size:10.5px;font-weight:900;letter-spacing:2px;color:#7dffb1}",
      ".adslot-title{font-size:17px;font-weight:900;color:#eaf6ee}",
      ".adslot-text{font-size:12.5px;color:#9db3a8;line-height:1.6;max-width:420px}",
      ".adslot-cta{margin-top:4px;font-size:12.5px;font-weight:800;color:#04170d;background:linear-gradient(180deg,#2ee27f,#1fa95f);padding:7px 14px;border-radius:999px}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function start() {
    if (document.querySelector(".adslot")) return;
    css();
    var slot = build();
    var anchor = document.querySelector("footer") || document.querySelector(".contact");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(slot, anchor);
    else document.body.appendChild(slot);
    render(slot);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
