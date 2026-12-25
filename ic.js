/* Troca emoji por ícone de linha (um traço, um tamanho). Roda ao abrir a página e quando o texto muda. */
(function () {
  var P = {
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    stop: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-9 9"/>',
    send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    repeat: '<path d="M17 3l4 4-4 4M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 0 1-2 2H3"/>',
    clip2: '<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    up: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.5 3.5 5.2"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3M8 21v-7h8v7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
    print: '<path d="M7 9V3h10v6M7 17H4V9h16v8h-3"/><rect x="7" y="14" width="10" height="7"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    factory: '<path d="M3 21V10l6 4v-4l6 4V6h3v15z"/><path d="M3 21h18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    box: '<path d="M12 3l8 4v10l-8 4-8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h5l3 3v4h-8z"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
    bell0: '<path d="M6 8a6 6 0 0 1 10-4.4M18 8c0 5 1.6 6.8 2.4 7.6M3 16s3-1 3-8M10.3 20a2 2 0 0 0 3.4 0M3 3l18 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    like: '<path d="M7 11v9H3v-9zM7 11l4-8c2 0 3 1.5 2.5 3.5L13 9h6a2 2 0 0 1 2 2.4l-1.2 6A2 2 0 0 1 17.8 19H7"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8"/>',
    mega: '<path d="M3 10v4h4l9 5V5L7 10zM19 9a4 4 0 0 1 0 6"/>',
    nowifi: '<path d="M2 9a15 15 0 0 1 4-2.5M22 9a15 15 0 0 0-8-3.8M5 13a10 10 0 0 1 3-2M19 13a10 10 0 0 0-3-2M9 17a5 5 0 0 1 6 0M12 20h.01M3 3l18 18"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    bulb: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.500 14.500C14.700 15.300 14 16 14 17H10c0-1-.7-1.700-1.500-2.500z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    wrench: '<path d="M14.500 6.500a4 4 0 0 0 4.500 5L11 19.500a2.100 2.100 0 0 1-3-3L16 8.500"/>',
    drop: '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
    barrel: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.700 3 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3 3 7 3s7-1.300 7-3"/>',
    glass: '<path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8"/>',
    swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.500 1.500-2 3-2s2.500.5 3 2M14 10h4M14 14h3"/>',
    folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    note: '<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h4"/>',
    cart: '<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M3 4h3l2.500 11h10L21 7H7"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  var M = {
    "📋":"clip","🗂":"folder","📝":"note","📄":"doc","📃":"doc","🧮":"calc","➗":"calc","🚨":"alert","⚠":"alert","⛔":"stop","🚫":"stop",
    "📷":"cam","📸":"cam","🖼":"img","📨":"send","📤":"send","📧":"mail","✉":"mail","🔁":"repeat","🔄":"repeat","🔀":"swap","📎":"clip2",
    "✅":"check","✓":"check","✔":"check","☑":"check","❌":"x","✕":"x","☒":"x","🎬":"play","➕":"plus","⬇":"down","📥":"down","⬆":"up","📲":"phone","📱":"phone",
    "🤝":"users","👥":"users","👤":"user","🔎":"search","🔍":"search","💾":"save","💬":"chat","🏷":"tag","🎫":"tag","🖨":"print","🔑":"key","🔒":"lock","👁":"eye",
    "🏭":"factory","ℹ":"info","📦":"box","🚚":"truck","🚛":"truck","🚗":"truck","🔔":"bell","🔕":"bell0","🎯":"target","📚":"book","🗑":"trash","✏":"edit",
    "🕒":"clock","👍":"like","🏆":"trophy","📣":"mega","📴":"nowifi","🎛":"sliders","💡":"bulb","🛠":"wrench","🫧":"drop","🛢":"barrel","🍷":"glass","🪪":"id","📭":"box","💥":"alert",
    "🐺":"","🎲":"","👋":""
  };
  var RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B05}-\u{2B07}\u{2B50}\u{2139}\u{2705}\u{274C}\u2611\u2612\u2713\u2714\u2715][\uFE0F\u200D]?/gu;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, SVG: 1, NOSCRIPT: 1, TITLE: 1, CODE: 0 };
  function svg(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || P.info) + "</svg>"; }
  function troca(node) {
    var t = node.nodeValue; if (!RE.test(t)) { RE.lastIndex = 0; return; } RE.lastIndex = 0;
    var parts = [], last = 0, m, html = "", tem = false;
    while ((m = RE.exec(t))) {
      var ch = Array.from(m[0])[0]; var k = M[ch]; if (k === undefined) k = "info";
      html += esc(t.slice(last, m.index)) + (k ? svg(k) : ""); last = m.index + m[0].length; tem = true;
    }
    if (!tem) return; html += esc(t.slice(last));
    var s = document.createElement("span"); s.className = "ie"; s.innerHTML = html;
    node.parentNode.replaceChild(s, node);
  }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function varre(raiz) {
    if (!raiz || raiz.nodeType === 8) return;
    if (raiz.nodeType === 3) { if (raiz.parentNode && !SKIP[raiz.parentNode.nodeName.toUpperCase()]) troca(raiz); return; }
    if (raiz.nodeType !== 1 || SKIP[raiz.nodeName.toUpperCase()] || (raiz.classList && raiz.classList.contains("ie"))) return;
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), l = [], n;
    while ((n = w.nextNode())) { var p = n.parentNode; if (p && !SKIP[p.nodeName.toUpperCase()] && p.nodeName.toLowerCase() !== "svg") l.push(n); }
    l.forEach(troca);
  }
  var agenda = 0, fila = [];
  function roda() { agenda = 0; var f = fila; fila = []; obs.disconnect(); f.forEach(varre); obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true }); }
  var obs = new MutationObserver(function (ms) {
    ms.forEach(function (m) { if (m.type === "characterData") fila.push(m.target); else m.addedNodes.forEach(function (n) { fila.push(n); }); });
    if (!agenda) agenda = requestAnimationFrame(roda);
  });
  function ini() { varre(document.body); obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ini); else ini();
})();
