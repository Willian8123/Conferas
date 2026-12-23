// Quebra de produto (em caixas): seletor de produtos reutilizado em "Quebra" e no "Alerta Fábrica".
// Precisa de rv-config.js e rv.js antes. Uso: const Q = Quebra.montar(elemento, { causador: "obrigatorio" | "opcional" });
//   Q.itens(); Q.causador(); Q.validar(); Q.limpar();   await Quebra.registrar(origem, fabrica, referencia, itens, causador)
(function () {
  const CK = "quebra_produtos_v1";
  const ROTULO = { carregamento: "Carregamento", picking: "Picking", empurrada: "Empurrada", estoque: "Estoque", mariamole: "Maria Mole", retorno: "Retorno de Rota" };
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let lista = null, pessoas = null, nSeq = 0;
  const CKP = "quebra_pessoas_v1";
  async function listaPessoas() {
    if (!pessoas) { try { const c = JSON.parse(localStorage.getItem(CKP)); if (Array.isArray(c)) pessoas = c; } catch (e) {} }
    try {
      const l = await RV.rpc("quebra_pessoas");
      if (Array.isArray(l)) { pessoas = l.map((p) => [String(p[0]), String(p[1])]); try { localStorage.setItem(CKP, JSON.stringify(pessoas)); } catch (e) {} }
    } catch (e) { /* sem rede: usa a cópia do aparelho */ }
    return pessoas || [];
  }

  function doCache() { try { const c = JSON.parse(localStorage.getItem(CK)); if (Array.isArray(c) && c.length) return c; } catch (e) {} return null; }
  async function produtos() {
    if (!lista) lista = doCache() || (window.Catalogo && Catalogo.lista()) || [];
    try {
      const l = await RV.rpc("quebra_produtos");
      if (Array.isArray(l) && l.length) { lista = l.map((p) => [String(p[0]), String(p[1])]); try { localStorage.setItem(CK, JSON.stringify(lista)); } catch (e) {} }
    } catch (e) { /* sem rede: usa a cópia do aparelho */ }
    return lista;
  }

  const css = document.createElement("style");
  css.textContent = ".qb-busca{position:relative}.qb-res{position:absolute;left:0;right:0;top:100%;z-index:20;background:var(--callout);border:1px solid var(--border);border-radius:8px;margin-top:4px;max-height:320px;overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.45)}" +
    ".qb-res button{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--border);color:var(--text);padding:12px 14px;font:inherit;font-size:15px}.qb-res button:last-child{border-bottom:0}.qb-res button:hover,.qb-res button:active{background:var(--bg-hover)}.qb-res small{color:var(--ouro-t);font-weight:700;margin-right:6px}" +
    ".qb-it{display:flex;gap:10px;align-items:center;padding:12px;border:1px solid var(--border);border-radius:10px;margin-top:8px;background:var(--bg)}.qb-it .t{flex:1;min-width:0}.qb-it .t b{display:block;font-size:15px}.qb-it .t span{font-size:12px;color:var(--ouro-t);font-weight:700}" +
    ".qb-q{display:flex;align-items:center;gap:6px}.qb-q button{width:44px;height:44px;border-radius:10px;border:1px solid var(--border);background:var(--callout);color:var(--text);font-size:22px;font-weight:700}.qb-q input{width:62px;height:44px;text-align:center;font:inherit;font-size:20px;font-weight:700;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:10px}" +
    ".qb-m{display:inline-flex;margin-top:6px;border:1px solid var(--border);border-radius:99px;overflow:hidden}.qb-m button{border:0;background:none;color:var(--muted);font:inherit;font-size:12px;font-weight:700;padding:5px 12px;cursor:pointer}.qb-m button.on{background:var(--accent);color:var(--accent-t)}" +
    ".qb-x{background:none;border:0;color:var(--muted);font-size:20px;padding:8px}.qb-tot{margin-top:10px;color:var(--muted);font-size:14px}" +
    ".qb-fotos{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}.qb-th{position:relative;width:84px;height:84px;border-radius:10px;overflow:hidden;border:1px solid var(--border)}.qb-th img{width:100%;height:100%;object-fit:cover;display:block}.qb-th button{position:absolute;top:3px;right:3px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:13px}";
  document.head.appendChild(css);

  function montar(el, opt) {
    opt = opt || {};
    const soCaixa = opt.medida === "caixa", modoC = opt.causador || "opcional", idL = "qb-pessoas-" + (++nSeq);
    let itens = [], P = [], pessoasL = [];
    el.innerHTML = '<div class="field qb-busca"><label>Produto (código ou nome)</label><input type="search" autocomplete="off" placeholder="Digite para buscar…"><div class="qb-res hidden"></div></div><div class="qb-lista"></div><div class="qb-tot"></div>' +
      '<div class="field" style="margin-top:14px"><label>Quem causou a quebra' + (modoC === "obrigatorio" ? "" : " <small>(opcional)</small>") + '</label><input type="text" class="qb-causa" list="' + idL + '" autocomplete="off" placeholder="Escolha na lista ou digite o nome"><datalist id="' + idL + '"></datalist></div>';
    const inp = el.querySelector(".qb-busca input"), cau = el.querySelector(".qb-causa"), dl = el.querySelector("datalist"), res = el.querySelector(".qb-res"), lis = el.querySelector(".qb-lista"), tot = el.querySelector(".qb-tot");
    P = lista || [];
    listaPessoas().then((l) => { pessoasL = l; dl.innerHTML = l.map((p) => '<option value="' + esc(p[1]) + '"></option>').join(""); });

    function buscar() {
      const q = norm(inp.value).trim();
      if (!q) { res.classList.add("hidden"); return; }
      const ts = q.split(/\s+/);
      const ach = P.filter((p) => { const t = norm(p[0] + " " + p[1]); return ts.every((x) => t.includes(x)); }).slice(0, 8);
      res.innerHTML = ach.length ? ach.map((p, i) => '<button type="button" data-i="' + i + '"><small>' + esc(p[0]) + "</small>" + esc(p[1]) + "</button>").join("") : '<button type="button" disabled>Nenhum produto encontrado</button>';
      res._ach = ach; res.classList.remove("hidden");
    }
    function desenhar() {
      lis.innerHTML = itens.map((it, i) => '<div class="qb-it" data-i="' + i + '"><div class="t"><span>' + esc(it.cod) + "</span><b>" + esc(it.nome) + "</b>" + (soCaixa ? "" : '<div class="qb-m"><button type="button" data-m="un" class="' + (it.cx ? "" : "on") + '">Unidade</button><button type="button" data-m="cx" class="' + (it.cx ? "on" : "") + '">Caixa</button></div>') + '</div><div class="qb-q"><button type="button" data-a="-">−</button><input type="number" inputmode="numeric" min="1" max="100000" value="' + it.caixas + '"><button type="button" data-a="+">+</button></div><button type="button" class="qb-x" data-a="x" aria-label="Remover">✕</button></div>').join("");
      const nc = itens.filter((it) => it.cx).reduce((s, it) => s + (+it.caixas || 0), 0), nu = itens.filter((it) => !it.cx).reduce((s, it) => s + (+it.caixas || 0), 0);
      tot.textContent = itens.length ? itens.length + " produto(s)" + (nu ? " · " + nu + " unidade(s)" : "") + (nc ? " · " + nc + " caixa(s)" : "") : "";
      el.dispatchEvent(new CustomEvent("quebra-mudou"));
    }
    produtos().then((l) => { P = l; if (inp.value.trim()) buscar(); }); // se digitou antes da lista chegar, busca de novo
    inp.addEventListener("input", buscar);
    inp.addEventListener("focus", buscar);
    res.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-i]"); if (!b) return;
      const p = res._ach[+b.dataset.i], ja = itens.find((x) => x.cod === p[0]);
      if (ja) ja.caixas = Math.min(100000, (+ja.caixas || 0) + 1); else itens.push({ cod: p[0], nome: p[1], caixas: 1, cx: soCaixa });
      inp.value = ""; res.classList.add("hidden"); desenhar();
    });
    document.addEventListener("click", (e) => { if (!el.contains(e.target)) res.classList.add("hidden"); });
    lis.addEventListener("click", (e) => {
      const m = e.target.closest("button[data-m]");
      if (m) { itens[+m.closest(".qb-it").dataset.i].cx = m.dataset.m === "cx"; desenhar(); return; }
      const b = e.target.closest("button[data-a]"); if (!b) return;
      const i = +b.closest(".qb-it").dataset.i, a = b.dataset.a;
      if (a === "x") itens.splice(i, 1); else itens[i].caixas = Math.max(1, Math.min(100000, (+itens[i].caixas || 1) + (a === "+" ? 1 : -1)));
      desenhar();
    });
    lis.addEventListener("change", (e) => {
      if (e.target.tagName !== "INPUT") return;
      const i = +e.target.closest(".qb-it").dataset.i; itens[i].caixas = Math.max(1, Math.min(100000, parseInt(e.target.value, 10) || 1)); desenhar();
    });
    desenhar();
    return {
      itens: () => itens.map((it) => ({ cod: it.cod, nome: it.nome, caixas: it.cx ? +it.caixas : 0, unidades: it.cx ? 0 : +it.caixas })),
      vazio: () => !itens.length,
      causador: () => {
        const nome = cau.value.trim().replace(/\s+/g, " "), ach = pessoasL.filter((p) => norm(p[1]) === norm(nome));
        return { nome, mat: ach.length === 1 ? ach[0][0] : "" };
      },
      validar: () => (itens.some((it) => !(+it.caixas >= 1)) ? "Informe a quantidade de cada produto." : (modoC === "obrigatorio" && !cau.value.trim() ? "Informe quem causou a quebra." : "")),
      limpar: () => { itens = []; inp.value = ""; cau.value = ""; desenhar(); }
    };
  }

  async function registrar(origem, fabrica, ref, itens, causador) {
    const c = causador || {};
    return RV.rpc("quebra_registrar", { p_origem: origem, p_fabrica: fabrica || "", p_ref: ref || "", p_itens: itens, p_causador: c.nome || "", p_causador_mat: c.mat || "" });
  }

  /* ---------- fotos do B.O ---------- */
  const MAXF = 8;
  async function comprimir(file) {
    try {
      const bmp = await createImageBitmap(file), r = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(bmp.width * r)); c.height = Math.max(1, Math.round(bmp.height * r));
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.72));
      return blob && blob.size ? new File([blob], "foto.jpg", { type: "image/jpeg" }) : file;
    } catch (e) { return file; }
  }
  function fotos(el) {
    let lista = []; // { file, url }
    el.innerHTML = '<div class="field"><label>Fotos <small>(opcional · ajudam o conferente a lançar no WMS)</small></label><div class="qb-fotos"></div><button type="button" class="btn qb-add">📷 Adicionar foto</button><input type="file" accept="image/*" multiple hidden></div>';
    const box = el.querySelector(".qb-fotos"), add = el.querySelector(".qb-add"), inp = el.querySelector("input");
    function desenhar() {
      box.innerHTML = lista.map((f, i) => '<div class="qb-th"><img src="' + f.url + '" alt="Foto ' + (i + 1) + '"><button type="button" data-i="' + i + '" aria-label="Remover foto">✕</button></div>').join("");
      add.textContent = lista.length ? "📷 Adicionar outra foto" : "📷 Adicionar foto";
      add.disabled = lista.length >= MAXF;
    }
    add.addEventListener("click", () => inp.click());
    inp.addEventListener("change", async () => {
      const arqs = [...inp.files].slice(0, MAXF - lista.length); inp.value = "";
      add.disabled = true; add.textContent = "⏳ Preparando…";
      for (const f of arqs) { const c = await comprimir(f); lista.push({ file: c, url: URL.createObjectURL(c) }); }
      desenhar();
    });
    box.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (!b) return; const [f] = lista.splice(+b.dataset.i, 1); URL.revokeObjectURL(f.url); desenhar(); });
    desenhar();
    return { arquivos: () => lista.map((f) => f.file), limpar: () => { lista.forEach((f) => URL.revokeObjectURL(f.url)); lista = []; desenhar(); } };
  }
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === "x" ? r : (r & 3) | 8).toString(16); }));
  async function enviarFotos(arquivos, aoProgredir) {
    const pasta = uuid(), caminhos = [];
    for (let i = 0; i < arquivos.length; i++) {
      if (aoProgredir) aoProgredir(i + 1, arquivos.length);
      const cam = pasta + "/" + (i + 1) + ".jpg";
      await RV.enviarArquivo("quebras", cam, arquivos[i]); caminhos.push(cam);
    }
    return caminhos;
  }
  async function registrarBO(origem, itens, causador, obs, caminhos, fabrica, ref) {
    const c = causador || {};
    return RV.rpc("quebra_bo_registrar", { p_origem: origem, p_itens: itens, p_causador: c.nome || "", p_causador_mat: c.mat || "", p_obs: obs || "", p_fotos: caminhos || [], p_fabrica: fabrica || "", p_ref: ref || "" });
  }
  // fotos do B.O ficam na pasta "quebras"; as que vieram do Alerta Fábrica ficam na pasta "evidencias" (caminho começa com "evidencias/")
  const urlFoto = (cam) => (cam.indexOf("evidencias/") === 0 ? RV.urlPublica("evidencias", cam.slice(11)) : RV.urlPublica("quebras", cam));
  window.Quebra = { montar, registrar, fotos, enviarFotos, registrarBO, urlFoto, ROTULO, esc };
})();
