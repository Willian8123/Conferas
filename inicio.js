// Início: quadrados das áreas, busca (abas e rotinas) e resumo da quebra para ADM e Controle.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = RV.esc;
  const IC = {
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    out: '<path d="M10 4H5v16h5"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', conf: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>', alerta: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>', feed: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>', ctrl: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    chart2: '<path d="M3 17l5-6 4 3 8-9"/><path d="M3 21h18"/>',
    tag: '<path d="M3 7h18v10H3z"/><path d="M7 7v10M11 7v10M15 7v10"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
    page: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>'
  };
  const svg = (n) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || IC.page) + "</svg>";

  /* ---------- acesso (igual ao que o Início já usava) ---------- */
  function pode(p, perm) {
    if (!perm || p.admin) return true;
    const a = p.acessos || [];
    if (perm === "menuconf") return a.includes("conferente") || a.includes("identificacao");
    if (perm === "identificacao") return a.includes("identificacao") || a.includes("conferente") || a.includes("controle");
    if (perm === "admin") return false;
    return a.includes(perm);
  }
  const portas = Array.from(document.querySelectorAll(".nv-sq"));
  portas.forEach((a, i) => {
    a.dataset.dest = a.getAttribute("href");
    a.style.setProperty("--i", i);
    const ic = a.getAttribute("data-ic");
    if (ic) a.insertAdjacentHTML("afterbegin", '<span class="ic">' + svg(ic) + "</span>");
  });

  /* ---------- busca ---------- */
  // [nome, palavras-chave, destino, permissão, ícone]
  const ABAS = [
    ["Feed", "avisos enquete novidades", "feed.html", "", "page"],
    ["Quebra", "registrar quebra bo b.o carregamento picking empurrada estoque maria mole retorno", "quebra.html", "", "plus"],
    ["Alerta Fábrica", "alerta fabrica ocorrencia email fotos avaria", "ocorrencias.html", "ocorrencias", "page"],
    ["Novo alerta", "alerta fabrica novo enviar email", "chamado.html", "ocorrencias", "page"],
    ["Cadastro de fábricas", "fabrica fabricas cadastrar email", "fabricas.html", "controle", "page"],
    ["Conferente", "menu conferente", "conferente.html", "conferente", "list"],
    ["Quebras (B.O)", "bo b.o quebra lancar wms baixa pendente", "quebras-bo.html", "conferente", "page"],
    ["Recontagem", "contar pallets lastros caixas pdf", "contagem.html", "conferente", "page"],
    ["Farol", "mensagem fim de turno", "farol.html", "conferente", "page"],
    ["Identificação", "etiqueta nri vencimento pallets imprimir operador", "identificacao.html", "identificacao", "tag"],
    ["Produtos", "lista de produtos codigo", "produtos.html", "conferente", "book"],
    ["Retorno de rota", "prestacao de contas paineis refugo", "retorno.html", "conferente", "page"],
    ["Puxada / Empurrada", "placa op mapas nf", "puxada.html", "conferente", "page"],
    ["Carregamento", "blitz reposicao produtividade", "carregamento.html", "conferente", "page"],
    ["Etiquetas, PCF e mapa negativo", "controle etiquetas pcf mapa negativo", "controle.html", "conferente", "page"],
    ["Passo a passo", "procedimentos placa nf manual quebrar mapa wms sap", "procedimentos.html", "conferente", "page"],
    ["Referências", "centros das fabricas chamados sti", "referencias.html", "conferente", "page"],
    ["Controle", "recontagem enviar controle conferentes", "recontrole.html", "controle", "page"],
    ["Relatório de quebra", "relatorio quebra grafico csv", "relatorio-quebra.html", "controle", "chart"],
    ["Lobinho", "rv valores indicadores mes", "rv.html", "lobinho", "chart2"],
    ["Notificações", "avisos sino", "notificacoes.html", "", "bell"],
    ["Painel do administrador", "admin usuarios acessos permissoes", "rv-admin.html", "admin", "shield"]
  ];
  const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const bq = $("bq"), br = $("br");
  let achados = [];
  function toast(t) { const e = document.createElement("div"); e.className = "nv-toast"; e.textContent = t; document.body.appendChild(e); setTimeout(() => e.remove(), 1800); }
  function copiar(c) {
    const ok = () => toast("Código " + c + " copiado");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(ok, ok); else ok();
  }
  function buscar() {
    const t = norm(bq.value.trim()), p = RV.logado() ? RV.perfilCache() : null;
    if (!t || !p) { br.classList.add("hidden"); achados = []; return; }
    const abas = ABAS.filter((x) => pode(p, x[3]) && norm(x[0] + " " + x[1]).includes(t)).slice(0, 8);
    const rots = pode(p, "conferente") && window.ROTINAS_DADOS ? window.ROTINAS_DADOS.filter((r) => norm(r.join(" ")).includes(t)).slice(0, 12) : [];
    achados = abas.map((x) => ({ href: x[2] })).concat(rots.map((r) => ({ cod: r[0] })));
    let h = "";
    if (abas.length) h += "<h4>Abas</h4>" + abas.map((x) => '<a href="' + x[2] + '"><span class="ic">' + svg(x[4]) + "</span><span>" + esc(x[0]) + "</span></a>").join("");
    if (rots.length) h += "<h4>Rotinas</h4>" + rots.map((r) => '<button type="button" data-c="' + esc(r[0]) + '"><span class="cod">' + esc(r[0]) + "</span><span>" + esc(r[1]) + "<small>" + esc(r[2]) + "</small></span></button>").join("");
    br.innerHTML = h || '<div class="vazio">Nada encontrado.</div>';
    br.classList.remove("hidden");
    br.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => copiar(b.dataset.c)));
  }
  bq.addEventListener("input", buscar);
  bq.addEventListener("focus", () => { if (bq.value) buscar(); });
  bq.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { bq.value = ""; br.classList.add("hidden"); }
    if (e.key === "Enter" && achados[0]) { if (achados[0].href) location.href = achados[0].href; else copiar(achados[0].cod); }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nv-busca")) br.classList.add("hidden"); });

  /* ---------- resumo da quebra (só administrador e Controle) ---------- */
  const AREAS = { carregamento: ["Carregamento", ""], picking: ["Picking", ""], empurrada: ["Empurrada", ""], estoque: ["Estoque", ""], mariamole: ["Maria Mole", ""], retorno: ["Retorno de Rota", ""] };
  const p2 = (n) => String(n).padStart(2, "0"), ymd = (d) => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  async function cartaoQuebra(p) {
    const box = $("nvQuebra");
    if (!(p && (p.admin || (p.acessos || []).includes("controle")))) { box.classList.add("hidden"); return; }
    try {
      const hoje = new Date(), ini = new Date(hoje.getTime() - 27 * 864e5);
      const rows = await RV.rpc("quebra_relatorio", { p_de: ymd(ini), p_ate: ymd(hoje) });
      if (!Array.isArray(rows)) return;
      const corte = ymd(new Date(hoje.getTime() - 13 * 864e5));
      const atual = rows.filter((x) => x.data >= corte), ant = rows.filter((x) => x.data < corte);
      const soma = (l) => l.reduce((s, x) => s + (+x.unidades || 0), 0), cxF = atual.reduce((s, x) => s + (+x.caixas || 0), 0);
      const tot = soma(atual), totA = soma(ant);
      // a área que mais quebra leva o destaque; as outras ficam em degraus de cinza
      const COR = {}, GRIS = ["#8a8a90", "#6a6a70", "#505055", "#3d3d41", "#303033", "#2a2a2d"];
      Object.keys(AREAS).map((k) => [k, soma(atual.filter((x) => x.origem === k))]).sort((a, b) => b[1] - a[1]).forEach((x, i) => { COR[x[0]] = i === 0 ? "#c8f43a" : GRIS[i - 1]; });
      const dias = Array.from({ length: 14 }, (_, i) => ymd(new Date(hoje.getTime() - (13 - i) * 864e5)));
      const por = dias.map((d) => atual.filter((x) => x.data === d));
      const mx = Math.max(1, ...por.map(soma));
      const barras = por.map((l, i) => {
        const t = soma(l);
        return '<div class="b" style="--h:' + Math.max(t ? 6 : 3, (t / mx) * 100) + "%;--k:" + i + '">' + Object.keys(AREAS).map((k) => '<i style="height:' + (t ? (soma(l.filter((x) => x.origem === k)) / t) * 100 : 0) + "%;background:" + COR[k] + '"></i>').join("") + "</div>";
      }).join("");
      const top = Object.keys(AREAS).map((k) => [k, soma(atual.filter((x) => x.origem === k))]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const dif = totA ? Math.round(((tot - totA) / totA) * 100) : null;
      box.innerHTML = "<h3><span>Quebra · 14 dias</span><span>Relatório</span></h3>" +
        '<div class="nv-num">' + tot.toLocaleString("pt-BR") + "<small>unidades</small></div>" +
        (cxF ? '<div class="nv-d">+ ' + cxF.toLocaleString("pt-BR") + " caixas da fábrica</div>" : "") +
        (dif == null ? "" : '<div class="nv-d ' + (dif > 0 ? "up" : "dn") + '">' + (dif > 0 ? "▲ " : dif < 0 ? "▼ " : "") + Math.abs(dif) + "% vs. 14 dias anteriores</div>") +
        '<div class="nv-bars">' + barras + "</div>" +
        (top.length ? '<div class="nv-leg">' + top.map((x) => '<span><i style="background:' + COR[x[0]] + '"></i>' + AREAS[x[0]][0] + " " + Math.round((x[1] / tot) * 100) + "%</span>").join("") + "</div>" : "");
      box.classList.remove("hidden");
    } catch (e) { box.classList.add("hidden"); }
  }

  /* ---------- tela ---------- */
  function desenhar() {
    const p = RV.logado() ? RV.perfilCache() : null;
    if (p) {
      const img = Foto.minha();
      $("nome").textContent = p.nome.trim().split(/\s+/)[0];
      (function () { const d = new Date(), D = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"], M = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]; $("nvDia").textContent = (D[d.getDay()][0].toUpperCase() + D[d.getDay()].slice(1) + ", " + d.getDate() + " de " + M[d.getMonth()]); })();
      $("quem").innerHTML =
        '<button class="avbtn" id="bFoto" type="button" aria-label="Minha foto">' + Foto.avatar(p.nome, img) + (img ? "" : '<span class="cam" aria-hidden="true"></span>') + "</button>" +
        '<a class="nv-ib sino" href="notificacoes.html" aria-label="Notificações">' + svg("bell") + '<span class="dotnovo hidden" data-sino-badge></span></a>' +
        '<button class="nv-ib" id="bSenha" type="button" aria-label="Trocar senha">' + svg("key") + "</button>" +
        '<button class="nv-ib" id="bSair" type="button" aria-label="Sair">' + svg("out") + "</button>";
      $("bSenha").addEventListener("click", () => Conta.abrirSenha());
      $("bFoto").addEventListener("click", () => Foto.abrir(desenhar));
      $("bSair").addEventListener("click", async () => { await RV.sair(); location.replace("entrar.html"); });
    } else {
      if (!RV.logado()) { location.replace("entrar.html"); return; }
      $("nome").textContent = "…";
    }
    portas.forEach((a) => {
      const liberada = !!p && pode(p, a.getAttribute("data-perm"));
      a.style.display = p && !liberada ? "none" : "";
      a.setAttribute("href", p ? a.dataset.dest : "entrar.html?volta=" + encodeURIComponent(a.dataset.dest));
    });
    $("semNada").classList.toggle("hidden", !(p && portas.filter((a) => a.id !== "portaFeed").every((a) => a.style.display === "none")));
    if (window.Aviso && p) { Aviso.cartao($("avisoCard")); Aviso.repintar(); }
  }
  desenhar();
  function feedNovidades() {
    if (!RV.logado()) { $("feedNovo").classList.add("hidden"); return; }
    RV.rpc("feed_novidades", { p_desde: +(localStorage.getItem("feed_visto_v1") || 0) }).then((r) => {
      const n = (r && r.qtd) || 0; $("feedNovo").textContent = n > 9 ? "9+" : n; $("feedNovo").classList.toggle("hidden", !n);
    }).catch(() => {});
  }
  feedNovidades();
  cartaoQuebra(RV.logado() ? RV.perfilCache() : null);
  if (RV.logado()) RV.meuPerfil().then(desenhar).then(() => Foto.sincronizar()).then(desenhar).then(() => cartaoQuebra(RV.perfilCache())).catch((e) => {
    if (e.status === 400 || e.status === 401 || e.status === 403) RV.sair().then(desenhar);
  });
})();
