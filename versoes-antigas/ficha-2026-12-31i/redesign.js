/* ============================================================
   REDESIGN - Ficha do Kenji
   Camada de redesign por cima do index.html vigente.
   - Refaz Personas com cartoes com foto (mesmo padrao nos 2 lados),
     valores brutos vigentes, sem "efetivo" e sem desconto.
   - Redesenha Dojutsu e Kurama no padrao "pelos olhos do Ketsugan".
   - Troca a foto "carregando chakra" pela arte nova (v4) e mostra
     a arte de carga maxima (v3) na Kurama e no Menma.
   - As fotos dos NPCs sao corrigidas pelo redesign.css (contain).
   Nao altera textos nem valores vigentes; so apresentacao.
   ============================================================ */
(function () {
  "use strict";
  var CHAKRA_NOVO = "img/kenji-chakra-simples-v4.webp";
  var USO_TOTAL = "img/kenji-uso-total-v3.webp";
  var NOTA_ANTIGA = "Primeira arte: vento e chakra começando a sair.";
  var NOTA_NOVA = "Nova arte: Kenji sozinho carregando o próprio chakra, olhos azuis.";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* tira qualquer resto de "efetivo" / desconto de um texto exibido */
  function limpa(t) {
    return String(t || "")
      .replace(/[,;]?\s*efetivo[^.;]*/gi, "")
      .replace(/\s+com desconto[^.;]*/gi, "")
      .replace(/\s{2,}/g, " ").trim();
  }
  function fmt(n) {
    n = Number(n);
    if (isNaN(n)) return "";
    return n >= 1000 ? String(Math.floor(n / 1000)) + "." + String(n % 1000).padStart(3, "0") : String(n);
  }
  function dados() {
    try { if (window.__fichaS) { var s0 = window.__fichaS(); if (s0 && s0.personas) return s0; } } catch (e) {}
    try { if (typeof S !== "undefined" && S && S.personas) return S; } catch (e) {} try { if (typeof DEF !== "undefined" && DEF && DEF.personas) return DEF; } catch (e) {} try { if (window.__SEED) return window.__SEED; } catch (e) {}
    try { if (typeof DEF !== "undefined" && DEF) return DEF; } catch (e) {}
    return null;
  }
  function jutsuPorNome(nome) {
    var d = dados();
    if (!d || !d.jutsus) return null;
    for (var i = 0; i < d.jutsus.length; i++) {
      if (d.jutsus[i].nome === nome) return d.jutsus[i];
    }
    return null;
  }
  function custoDoJutsu(j) { if (!j) return null; if (j.custoBruto != null) return Number(j.custoBruto); if (j.custo != null && String(j.custo) !== "") return Number(j.custo); return null; } function rankDoTipo(j) { var m = /rank\s*([A-Z]\+?)/i.exec((j && j.tipo) || ""); return m ? m[1] : null; } function execucaoDe(nota) {
    var m = /execu[^0-9]*?(\d+)/i.exec(String(nota || ""));
    return m ? Number(m[1]) : null;
  }
  function custoDaNota(nota) {
    var m = /custo[^0-9]*?(\d+)/i.exec(String(nota || ""));
    return m ? Number(m[1]) : null;
  }

  /* ---------- foto do Kenji carregando chakra (arte nova v4) ---------- */
  function trocaChakra() {
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      var alt = im.getAttribute("alt") || "";
      var src = im.getAttribute("src") || "";
      if (alt.indexOf("carregando chakra") >= 0 || src.indexOf("kenji-chakra.webp") >= 0) {
        if (src !== CHAKRA_NOVO) im.setAttribute("src", CHAKRA_NOVO);
      }
    }
    var campos = document.querySelectorAll("input, textarea");
    for (var j = 0; j < campos.length; j++) {
      if (String(campos[j].value || "").trim() === NOTA_ANTIGA) campos[j].value = NOTA_NOVA;
    }
    try { if (typeof S !== "undefined" && S && S.fotoChakra) { S.fotoChakra.src = CHAKRA_NOVO; S.fotoChakra.nota = NOTA_NOVA; } } catch (e) {} try { if (typeof DEF !== "undefined" && DEF && DEF.fotoChakra && typeof DEF.fotoChakra === "object") { DEF.fotoChakra.src = CHAKRA_NOVO; DEF.fotoChakra.nota = NOTA_NOVA; } } catch (e) {}
    try { if (window.__SEED && window.__SEED.fotoChakra && typeof window.__SEED.fotoChakra === "object") { window.__SEED.fotoChakra.src = CHAKRA_NOVO; window.__SEED.fotoChakra.nota = NOTA_NOVA; } } catch (e) {}
  }

  /* ---------- Personas: cartoes com foto ---------- */
  function habCard(tipo, h) {
    var foto = h.foto || "";
    var rank = h.rank ? '<span class="rd-rank">Rank ' + esc(h.rank) + "</span>" : "";
    var custo = (h.custoBruto != null)
      ? '<span class="rd-custo">Custo bruto ' + fmt(h.custoBruto) + "</span>" : "";
    var nota = h.nota ? "<p>" + esc(limpa(h.nota)) + "</p>" : "";
    var cls = "rd-hab" + (tipo === "Ultimate" ? " rd-ultimate" : "");
    return '<article class="' + cls + '">' +
      (foto ? '<img src="' + esc(foto) + '" alt="' + esc(h.nome || "") + '" loading="lazy">' : "") +
      '<div class="rd-hab-corpo"><span class="rd-tipo">' + esc(tipo) + "</span><h4>" + esc(h.nome || "") + "</h4>" +
      '<div class="rd-meta">' + rank + custo + "</div>" + nota + "</div></article>";
  }
  function buildPersonas(sec) {
    var d = dados();
    if (!d || !d.personas) return;
    var secP = document.getElementById("personas");
    if (secP && secP.hidden) return;
    if (sec.querySelector(".rd-personas-lados")) return;
    var antigos = sec.querySelectorAll(".persona");
    for (var ai = 0; ai < antigos.length; ai++) antigos[ai].remove();
    var root = document.createElement("div");
    root.className = "rd-personas-lados";
    d.personas.forEach(function (p) {
      var sig = p.signature || {};
      var sinc = (p.sincronizacao && p.sincronizacao[0]) || sig.sincronizacao || {};
      var ult = sig.ultimate || p.ultimate || {};
      var jSig = jutsuPorNome(sig.nome);
      var jSinc = jutsuPorNome(sinc.nome);
      var jUlt = jutsuPorNome(ult.nome);
      var art = document.createElement("article");
      art.className = "rd-persona " + (p.id === "menma" ? "menma" : "naruto");
      var habs = "";
      habs += habCard("Signature", {
        nome: sig.nome,
        rank: sig.rank || (jSig && jSig.rank) || rankDoTipo(jSig),
        custoBruto: (sig.custoBruto != null) ? sig.custoBruto : (custoDoJutsu(jSig) != null ? custoDoJutsu(jSig) : execucaoDe(sinc.nota)),
        foto: sig.foto || (jSig && jSig.foto),
        nota: sig.nota || ""
      });
      habs += habCard("Sincronização", {
        nome: sinc.nome,
        rank: sinc.rank || (jSinc && jSinc.rank) || rankDoTipo(jSinc),
        custoBruto: (sinc.custoBruto != null) ? sinc.custoBruto : (execucaoDe(sinc.nota) != null ? execucaoDe(sinc.nota) : custoDaNota(sinc.nota)),
        foto: sinc.foto || (jSinc && jSinc.foto),
        nota: sinc.nota || ""
      });
      habs += habCard("Ultimate", {
        nome: ult.nome,
        rank: ult.rank || (jUlt && jUlt.rank) || rankDoTipo(jUlt),
        custoBruto: ult.custoBruto,
        foto: ult.foto || (jUlt && jUlt.foto),
        nota: ult.nota || ""
      });
      var carga = "";
      if (p.id === "menma") {
        carga = '<figure class="rd-carga"><img src="' + USO_TOTAL + '" alt="Kenji em carga máxima, sincronizado com o Menma" loading="lazy">' +
          "<figcaption><b>Carga máxima.</b> Kenji sincronizado com o Menma: o vermelho toma conta quando ele usa tudo o que tem.</figcaption></figure>";
      }
      art.innerHTML =
        "<header><img src=\"" + esc(p.foto || "") + "\" alt=\"" + esc(p.nome || "") + "\" loading=\"lazy\">" +
        "<div><h3>" + esc(p.nome || "") + "</h3>" +
        '<span class="rd-status">' + esc(p.status || (p.desbloqueada ? "Persona atual" : "Bloqueada")) + "</span>" +
        '<div class="rd-chakra">Chakra da persona<b>' + esc(p.chakra || "") + ' <small>chakra</small></b></div>' +
        (p.desbloqueada ? '<div class="rd-trilha" data-id="' + esc(p.id) + '">Trilha de Influência <b><span class="rd-tn">' + (Number(p.trilha) || 0) + '</span>/10</b> <button type="button" data-dv="-1" aria-label="Baixar a Trilha de Influência de ' + esc(p.nome || "") + '">−</button><button type="button" data-dv="1" aria-label="Subir a Trilha de Influência de ' + esc(p.nome || "") + '">+</button></div>' : "") +
        "</div></header>" +
        '<div class="rd-habs">' + habs + "</div>" + carga;
      root.appendChild(art);
    });
    root.addEventListener("click", function (ev) {
      var b = ev.target.closest ? ev.target.closest(".rd-trilha button") : null;
      if (!b || !window.__fichaTrilha) return;
      var box = b.parentNode, v = window.__fichaTrilha(box.getAttribute("data-id"), Number(b.getAttribute("data-dv")));
      if (v != null) box.querySelector(".rd-tn").textContent = v;
    });
    var caixa = document.getElementById("l-personas");
    if (caixa && caixa.parentNode) caixa.parentNode.insertBefore(root, caixa);
    else sec.appendChild(root);
  }

  /* ---------- Kurama: camadas do selo + carga maxima ---------- */
  function buildKurama(sec) {
    var ps = sec.querySelectorAll("p");
    var selo = null;
    for (var i = 0; i < ps.length; i++) {
      if (ps[i].textContent.indexOf("quatro camadas") >= 0) { selo = ps[i]; break; }
    }
    if (selo && !sec.querySelector(".rd-selo-camadas")) {
      var div = document.createElement("div");
      div.className = "rd-selo-camadas";
      div.innerHTML =
        '<div class="camada"><i>Camada 1</i><b>Jaula</b><span>O selo segura a Kurama dentro do Kenji.</span></div>' +
        '<div class="camada"><i>Camada 2</i><b>Mordaça</b><span>A energia da raposa não vaza para fora.</span></div>' +
        '<div class="camada"><i>Camada 3</i><b>Coleira</b><span>Só abre com a chave — e com a permissão do Kenji.</span></div>' +
        '<div class="camada"><i>Camada 4</i><b>Âncora</b><span>A rede da vontade do Kenji mantém o selo firme.</span></div>';
      selo.parentNode.insertBefore(div, selo);
    }
    if (!sec.querySelector(".rd-carga-maxima")) {
      var fig = document.createElement("figure");
      fig.className = "rd-carga-maxima";
      fig.innerHTML = '<img src="' + USO_TOTAL + '" alt="Kenji em carga máxima, sincronizado com o Menma" loading="lazy">' +
        "<figcaption><b>Carga máxima.</b> Kenji sincronizado com o Menma: o vermelho toma conta quando ele usa tudo o que tem.</figcaption>";
      var painel = sec.querySelector(".dpanel");
      if (painel && painel.parentNode) painel.parentNode.insertBefore(fig, painel.nextSibling);
      else sec.appendChild(fig);
    }
  }

  /* ---------- Dojutsu: olho do Ketsugan ---------- */
  function buildDojutsu(sec) {
    if (sec.querySelector(".rd-olho")) return;
    var h2 = sec.querySelector("h2");
    if (!h2) return;
    var olho = document.createElement("div");
    olho.className = "rd-olho";
    olho.setAttribute("aria-hidden", "true");
    var leg = document.createElement("p");
    leg.className = "rd-olho-legenda";
    leg.textContent = "Pelos olhos do Ketsugan";
    h2.parentNode.insertBefore(olho, h2.nextSibling);
    h2.parentNode.insertBefore(leg, olho.nextSibling);
  }

  /* ---------- aplica o redesign na secao visivel ---------- */
  function enhance() {
    try { trocaChakra(); } catch (e) {}
    var m = document.querySelector("main section:not([hidden])") || document.querySelector("main");
    if (!m) return;
    var h2 = m.querySelector("h2");
    if (!h2) return;
    var t = h2.textContent || "";
    document.body.classList.remove("rd-dojutsu", "rd-kurama", "rd-personas");
    try {
      if (t.indexOf("jutsu") >= 0) { document.body.classList.add("rd-dojutsu"); buildDojutsu(m); }
      else if (t.indexOf("Kurama") === 0) { document.body.classList.add("rd-kurama"); buildKurama(m); }
      else if (t.indexOf("Personas") === 0) {
        document.body.classList.add("rd-personas"); buildPersonas(m);
        try {
          if (typeof drawPersonas === "function" && !window.__rdPatchedDp) {
            window.__rdPatchedDp = true;
            window.drawPersonas = function () {
              try { var s = document.getElementById("personas"); if (s && !s.hidden) buildPersonas(s); } catch (e) {}
            };
          }
        } catch (e) {}
      }
    } catch (e) {}
  }

  var timer = null;
  function agenda() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; enhance(); }, 60);
  }
  document.addEventListener("DOMContentLoaded", enhance);
  window.addEventListener("hashchange", enhance);
  window.addEventListener("load", enhance);
  try {
    var obs = new MutationObserver(agenda);
    obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
  } catch (e) {}
  enhance(); setTimeout(enhance, 1500);
})();
