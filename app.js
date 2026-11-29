/* À mon initiative : moteur du jeu. Aucune donnée stockée hors de la page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#main");
  const root = document.documentElement;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const track = (n) => window.amiAnalytics && window.amiAnalytics.track(n);
  const sent = new Set();
  const trackOnce = (n) => { if (!sent.has(n)) { sent.add(n); track(n); } };
  const COLKEYS = ["A", "P", "AS", "X"];

  // draft[key] = { i: col } en cours ; done[key] = { i: col } validé ; order[key] = ordre des actions
  const state = { draft: {}, done: {}, order: {}, cur: null };

  let theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const applyTheme = () => { root.dataset.theme = theme; $("#theme").textContent = theme === "dark" ? "Clair" : "Sombre"; };
  $("#theme").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });
  applyTheme();

  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const mod = (id) => MODULES.find((m) => m.id === id);
  const key = (m, s) => `${m}-${s}`;
  const sitDone = (m, s) => !!state.done[key(m, s)];
  const modDone = (m) => mod(m).situations.every((_, s) => sitDone(m, s));
  const modStarted = (m) => mod(m).situations.some((_, s) => sitDone(m, s) || state.draft[key(m, s)]);
  const decisionAt = (m, s, i) => {
    const done = state.done[key(m, s)];
    return done ? assessDecision(mod(m).situations[s].actions[i], done[i]) : null;
  };
  const totalActions = (m) => mod(m).situations.reduce((n, S) => n + S.actions.length, 0);
  const tally = (m) => {
    const t = { ok: 0, risk: 0, legal: 0, delay: 0, excess: 0, omit: 0, critical: 0 };
    mod(m).situations.forEach((S, s) => S.actions.forEach((_, i) => {
      const decision = decisionAt(m, s, i);
      if (!decision) return;
      t[decision.kind]++;
      if (decision.critical) t.critical++;
    }));
    return t;
  };
  const allActions = MODULES.reduce((n, M) => n + totalActions(M.id), 0);

  function setNav(view) { document.querySelectorAll(".topnav .nav").forEach((b) => b.classList.toggle("active", b.dataset.view === view)); }
  function show(html, view, keepScroll) {
    main.innerHTML = html; setNav(view);
    if (!keepScroll) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  function confirmBox(title, text, okLabel, onOk) {
    const dlg = $("#dialog");
    $("#dialog-content").innerHTML = `<h3 id="dialog-title">${esc(title)}</h3><p>${esc(text)}</p>
      <div class="row end"><button class="btn ghost" data-dlg="no">Annuler</button><button class="btn" data-dlg="yes">${esc(okLabel)}</button></div>`;
    dlg.onclick = (e) => { const b = e.target.closest("[data-dlg]"); if (!b) return; dlg.close(); if (b.dataset.dlg === "yes") onOk(); };
    dlg.showModal(); dlg.querySelector('[data-dlg="yes"]').focus();
  }
  const srcList = (keys) => `<ul class="srcs">${keys.map((k) => `<li><a href="${SOURCES[k].url}" target="_blank" rel="noopener">${esc(SOURCES[k].name)}</a></li>`).join("")}</ul>`;
  const colsKey = () => `<section class="cols-key" aria-label="Les quatre colonnes">${COLKEYS.map((c) => `<div class="ck c${c}"><b>${esc(COLS[c].long)}</b><span>${esc(COLS[c].hint)}</span></div>`).join("")}</section>`;
  const firstOpen = () => { const m = MODULES.find((x) => !modDone(x.id)); return m ? m.id : 1; };

  /* Accueil */
  function home() {
    const mods = MODULES.map((M) => {
      const t = tally(M.id), tot = totalActions(M.id);
      const dots = M.situations.map((_, s) => `<i class="${sitDone(M.id, s) ? "on" : ""}"></i>`).join("");
      const status = !modStarted(M.id) ? "Non commencé" : modDone(M.id) ? `Terminé · ${t.ok}/${tot}` : `En cours · ${M.situations.filter((_, s) => sitDone(M.id, s)).length}/${M.situations.length} situations`;
      return `<article class="module">
        <div class="mtop"><span class="code">${M.code}</span><span class="meta">${esc(M.unit)}</span></div>
        <h3>${esc(M.title)}</h3>
        <p class="muted">${esc(M.intro)}</p>
        <ul class="germs">${M.situations.map((S) => `<li>${esc(S.tag)}</li>`).join("")}</ul>
        <div class="mfoot"><div class="dots" aria-label="${status}">${dots}</div><span class="meta">${status}</span></div>
        <div class="row">
          <button class="btn" data-act="start" data-m="${M.id}">${!modStarted(M.id) ? "Commencer" : modDone(M.id) ? "Voir le rapport" : "Reprendre"}</button>
          ${modStarted(M.id) ? `<button class="btn ghost" data-act="replay" data-m="${M.id}">Rejouer</button>` : ""}
        </div>
      </article>`;
    }).join("");
    show(`
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow">Serious game · infirmiers des services</p>
          <h1>À mon initiative</h1>
          <p class="lede">Ce que vous pouvez faire seul pour prévenir une infection, et ce qui demande une prescription.</p>
          <p>12 situations, ${allActions} actions à trier. Pour chacune, choisissez : je peux le faire en autonomie, je dois avoir une prescription médicale avant d'agir, je peux déléguer à un ASD, ou je ne fais pas. Le jeu s'appuie sur le nouveau cadre infirmier en vigueur depuis juin 2026.</p>
          <div class="row"><button class="btn big" data-act="start" data-m="${firstOpen()}">Commencer la prise de poste</button><button class="btn ghost" data-view="memo">Qui fait quoi ?</button></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="on"><b>1</b>En autonomie</div><div><b>2</b>Prescription médicale</div><div><b>3</b>Délégation à l'ASD</div><div><b>4</b>Je ne fais pas</div>
        </div>
      </section>
      ${colsKey()}
      <h2 class="sec">Classement des réponses et erreurs critiques</h2>
      <section class="legend" aria-label="Classement des réponses">
        <div class="lg ok"><b>${KINDS.ok.label}</b><span>Bonne colonne</span></div>
        <div class="lg risk"><b>${KINDS.risk.label}</b><span>Erreur critique : barrière non posée ou retardée</span></div>
        <div class="lg delay"><b>${KINDS.delay.label}</b><span>Vous attendiez une prescription inutile</span></div>
        <div class="lg legal"><b>${KINDS.legal.label}</b><span>Acte hors de votre champ ou non délégable. Certaines délégations inadaptées sont aussi critiques.</span></div>
        <div class="lg excess"><b>${KINDS.excess.label}</b><span>Examen ou geste sans indication</span></div>
        <div class="lg omit"><b>${KINDS.omit.label}</b><span>Action utile écartée</span></div>
      </section>
      <h2 class="sec">Trois parcours, environ 15 minutes chacun</h2>
      <section class="modules">${mods}</section>
    `, "home");
  }

  function startModule(id) {
    trackOnce("Jeu démarré"); trackOnce(`Module ${id} démarré`);
    if (modDone(id)) return report(id);
    const s = mod(id).situations.findIndex((_, k) => !sitDone(id, k));
    openSit(id, s < 0 ? 0 : s);
  }
  function orderOf(m, s) {
    const k = key(m, s);
    if (!state.order[k]) state.order[k] = shuffle(mod(m).situations[s].actions.map((_, i) => i));
    return state.order[k];
  }

  /* Situation */
  function openSit(m, s, keepScroll) {
    state.cur = { m, s };
    const M = mod(m), S = M.situations[s], k = key(m, s);
    const done = state.done[k], draft = state.draft[k] || {};
    const steps = M.situations.map((_, j) => `<i class="${sitDone(m, j) ? "on" : ""} ${j === s ? "cur" : ""}"></i>`).join("");
    const acts = orderOf(m, s).map((i, n) => {
      const a = S.actions[i];
      const chosen = done ? done[i] : draft[i];
      const decision = done ? assessDecision(a, chosen) : null;
      const kind = decision?.kind;
      const btns = COLKEYS.map((c) => {
        const cls = [`c${c}`];
        if (done && c !== chosen) cls.push(a.ok.includes(c) ? "expect" : "dim");
        return `<button class="${cls.join(" ")}" data-act="col" data-i="${i}" data-c="${c}" aria-pressed="${chosen === c}" ${done ? "disabled" : ""}>${esc(COLS[c].label)}</button>`;
      }).join("");
      const fb = done ? `<div class="fb k-${kind}"><div class="badge k-${kind}">${KINDS[kind].label}</div>
          ${kind !== "ok" ? `<p><b>Attendu :</b> ${a.ok.map((c) => esc(COLS[c].long)).join(" ou ")}.</p>` : ""}
          ${decision.delegationRisk ? `<p><b>Erreur critique :</b> ${esc(decision.delegationRisk)}</p>` : ""}
          <p>${esc(a.why)}</p><p class="base"><b>Cadre :</b> ${esc(a.base)}</p>${srcList(a.src)}</div>` : "";
      return `<article class="act${done ? ` k-${kind}` : ""}" id="a${i}">
        <span class="qn">Action ${n + 1}/${S.actions.length}</span>
        <p class="act-t">${esc(a.t)}</p>
        <div class="seg" role="group" aria-label="Classer l'action ${n + 1}">${btns}</div>${fb}</article>`;
    }).join("");
    const nChosen = Object.keys(draft).length;
    const isLast = s === M.situations.length - 1;
    const footer = done
      ? `<div class="rule${state.fresh ? " fresh" : ""}" id="rule"><p class="eyebrow">À retenir</p><h3>${esc(S.memo.title)}</h3>
          <ul class="points">${S.memo.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <div class="row end"><button class="btn big" data-act="next">${isLast ? "Rapport du parcours" : "Situation suivante"}</button></div></div>`
      : `<div class="validate"><span class="meta" id="count">${nChosen}/${S.actions.length} actions classées</span>
          <button class="btn big" data-act="validate" ${nChosen < S.actions.length ? "disabled" : ""}>Valider mes choix</button></div>`;
    state.fresh = false;
    show(`
      <div class="crumbs"><button class="link" data-view="home">Parcours</button><span>/</span><span>${M.code} · ${esc(M.title)}</span><div class="steps" aria-label="Situation ${s + 1} sur ${M.situations.length}">${steps}</div></div>
      <div class="dossier">
        <aside class="chart">
          <div class="chart-band"><span>Situation ${s + 1}/${M.situations.length}</span><span class="fam">${esc(S.tag)}</span></div>
          <div class="chart-body">
            <p class="unit">${esc(M.unit)}</p>
            <h2>${esc(S.title)}</h2>
            <p class="patient">${esc(S.patient)}</p>
            <ul class="facts">${S.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            <p class="howto">Pour chaque action, choisissez une colonne, puis validez. Une même action peut parfois relever de deux colonnes.</p>
          </div>
          <div class="chart-foot ${done ? "lifted" : ""}">${done ? "Situation traitée" : "À vous de trier"}</div>
        </aside>
        <section class="decisions">${acts}${footer}</section>
      </div>`, "home", keepScroll);
  }

  function choose(i, c) {
    const { m, s } = state.cur, k = key(m, s);
    if (state.done[k]) return;
    state.draft[k] = state.draft[k] || {};
    state.draft[k][i] = c;
    const art = main.querySelector(`#a${i}`);
    art.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c === c)));
    const n = Object.keys(state.draft[k]).length, tot = mod(m).situations[s].actions.length;
    $("#count").textContent = `${n}/${tot} actions classées`;
    main.querySelector('[data-act="validate"]').disabled = n < tot;
  }

  function validate() {
    const { m, s } = state.cur, k = key(m, s);
    const S = mod(m).situations[s];
    if (Object.keys(state.draft[k] || {}).length < S.actions.length) return;
    state.done[k] = state.draft[k]; delete state.draft[k];
    state.fresh = true;
    openSit(m, s, true);
    const first = orderOf(m, s)[0];
    setTimeout(() => { const el = main.querySelector(`#a${first}`); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
    if (modDone(m)) trackOnce(`Module ${m} terminé`);
    if (MODULES.every((x) => modDone(x.id))) trackOnce("Parcours terminé");
  }

  function next() {
    const { m, s } = state.cur, M = mod(m);
    const n = M.situations.findIndex((_, j) => j > s && !sitDone(m, j));
    const any = M.situations.findIndex((_, j) => !sitDone(m, j));
    if (n >= 0) openSit(m, n); else if (any >= 0) openSit(m, any); else report(m);
  }

  /* Rapport */
  function report(id) {
    const M = mod(id), t = tally(id), tot = totalActions(id);
    const rows = M.situations.map((S, s) => {
      const cells = orderOf(id, s).map((i) => { const k = decisionAt(id, s, i)?.kind; return `<span class="pill k-${k || "none"}" title="${k ? KINDS[k].label : "Non traité"}">${k ? KINDS[k].short : "·"}</span>`; }).join("");
      return `<tr><td><button class="link" data-act="open" data-m="${id}" data-s="${s}">${esc(S.title)}</button><small>${esc(S.tag)}</small></td><td class="pills">${cells}</td></tr>`;
    }).join("");
    const risks = [];
    M.situations.forEach((S, s) => S.actions.forEach((a, i) => {
      const decision = decisionAt(id, s, i);
      if (!decision?.critical) return;
      const expected = a.ok.map((c) => esc(COLS[c].long.charAt(0).toLowerCase() + COLS[c].long.slice(1))).join(" ou ");
      const detail = decision.delegationRisk ? ` <strong>Délégation à risque :</strong> ${esc(decision.delegationRisk)}` : "";
      risks.push(`<li><b>${esc(S.tag)} :</b> ${esc(a.t)} (${expected})${detail}</li>`);
    }));
    const others = MODULES.filter((x) => !modDone(x.id) && x.id !== id);
    const msg = t.critical > 0 ? "Au moins une décision critique aurait compromis la sécurité. Reprenez les points ci-dessous."
      : t.delay > 0 ? "Aucun risque de transmission, mais vous avez attendu une prescription alors que vous aviez la main."
      : t.legal > 0 ? "Aucun risque de transmission. Quelques actes sortaient de votre cadre : revoyez le mémo « Qui fait quoi ? »."
      : "Aucun risque de transmission, et vous connaissez bien votre champ d'initiative.";
    show(`
      <div class="crumbs"><button class="link" data-view="home">Parcours</button><span>/</span><span>Rapport ${M.code}</span></div>
      <section class="report">
        <p class="eyebrow">${M.code} · ${esc(M.unit)}</p>
        <h1>${esc(M.title)} : rapport</h1>
        <p class="lede">${msg}</p>
        <div class="kpis">
          <div class="kpi ok"><b>${t.ok}<small>/${tot}</small></b><span>${KINDS.ok.label}</span></div>
          <div class="kpi risk"><b>${t.risk}</b><span>${KINDS.risk.label}</span></div>
          <div class="kpi delay"><b>${t.delay}</b><span>${KINDS.delay.label}</span></div>
          <div class="kpi legal"><b>${t.legal}</b><span>${KINDS.legal.label}</span></div>
          <div class="kpi excess"><b>${t.excess}</b><span>${KINDS.excess.label}</span></div>
          <div class="kpi omit"><b>${t.omit}</b><span>${KINDS.omit.label}</span></div>
        </div>
        <table class="rtable"><thead><tr><th>Situation</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>
        ${risks.length ? `<div class="alert"><h3>Erreurs critiques à reprendre (${t.critical})</h3><ul>${risks.join("")}</ul></div>` : ""}
        <p class="muted small">Score pédagogique, sans valeur d'évaluation des compétences. L'attestation indique seulement le palier atteint. Aucune réponse ni aucun nom n'est enregistré ou transmis.</p>
        <div class="row noprint">
          ${others.length ? `<button class="btn" data-act="start" data-m="${others[0].id}">Parcours suivant : ${esc(others[0].title)}</button>` : ""}
          ${modDone(id) ? `<button class="btn" data-act="attest" data-m="${id}">Obtenir mon attestation</button>` : ""}
          <button class="btn ghost" data-act="print">Imprimer le rapport</button>
          <button class="btn ghost" data-act="replay" data-m="${id}">Rejouer ce parcours</button>
          <button class="btn ghost" data-view="memo">Qui fait quoi ?</button>
        </div>
      </section>`, "home");
  }

  function replay(id) {
    confirmBox("Rejouer ce parcours ?", "Les réponses de ce parcours seront effacées.", "Rejouer", () => {
      mod(id).situations.forEach((_, s) => { const k = key(id, s); delete state.done[k]; delete state.draft[k]; delete state.order[k]; });
      openSit(id, 0);
    });
  }

  /* Qui fait quoi */
  function memo() {
    const groups = MEMO.map((g) => `<section class="memo-g"><h2><i style="background:var(--c${g.col})"></i>${esc(g.group)}</h2>
      <div class="memo-rows">${g.rows.map(([a, b, s]) => `<div class="memo-row"><div class="memo-a">${esc(a)}</div><div class="memo-b">${esc(b)}<div class="memo-s">${s.map((k) => `<a href="${SOURCES[k].url}" target="_blank" rel="noopener">${esc(SHORT[k] || SOURCES[k].name.split(",")[0])}</a>`).join(" · ")}</div></div></div>`).join("")}</div></section>`).join("");
    show(`
      <section class="page">
        <p class="eyebrow">Aide-mémoire</p>
        <h1>Qui fait quoi ?</h1>
        <p class="lede">Lecture pédagogique du décret du 24 décembre 2025 et des deux arrêtés du 26 juin 2026, croisée avec les recommandations d'hygiène.</p>
        <div class="row noprint"><button class="btn ghost" data-act="print">Imprimer l'aide-mémoire</button></div>
        ${groups}
        <div class="alert soft"><h3>Avant d'agir</h3><p>Lecture à valider par l'EOH et la direction des soins de votre établissement. Les procédures et protocoles locaux prévalent pour l'organisation. La délégation à l'aide-soignant se fait sous la responsabilité de l'infirmier et dans la limite de la formation de l'aide-soignant.</p></div>
      </section>`, "memo");
  }

  /* Animer */
  function guide() {
    const mods = MODULES.map((M) => `<article class="module"><div class="mtop"><span class="code">${M.code}</span><span class="meta">${esc(M.unit)}</span></div><h3>${esc(M.title)}</h3>
      <p><b>Situations :</b> ${M.situations.map((S) => esc(S.tag)).join(", ")}.</p>
      <div class="eyebrow">Questions de discussion</div><ol class="srcs">${GUIDE_QUESTIONS[M.id].map((q) => `<li>${esc(q)}</li>`).join("")}</ol></article>`).join("");
    show(`
      <section class="page">
        <p class="eyebrow">Animer une séance</p>
        <h1>Guide d'animation</h1>
        <p class="lede">Une séance de 30 à 45 minutes, projetée, pour une équipe infirmière de 6 à 15 personnes, animée par l'EOH, un cadre ou un référent hygiène.</p>
        <ol class="steps-list">
          <li><b>5 min · Ouverture.</b> Demander : « Cette nuit, un patient a une diarrhée sous antibiotique. Qu'avez-vous le droit de faire avant l'arrivée du médecin ? » Noter les réponses.</li>
          <li><b>20 à 25 min · Situations.</b> Projeter une situation, faire trier les actions en petits groupes, puis valider ensemble et lire les corrections.</li>
          <li><b>5 min · Le bilan.</b> Compter les « Vous aviez la main » : ce sont les marges d'autonomie que l'équipe n'utilise pas encore.</li>
          <li><b>5 à 10 min · Action.</b> Lister les protocoles médicaux à écrire pour agir sans attendre (dépistage à l'admission, recherche de C. difficile, retrait du cathéter sur signes locaux), avec un responsable et une date.</li>
        </ol>
        <h2 class="sec">Par parcours</h2>
        <section class="modules">${mods}</section>
        <div class="alert soft"><h3>Règles pour l'animateur</h3><ul>
          <li>Les situations sont fictives. Ne pas les rapprocher de patients réels.</li>
          <li>Signaler tout écart entre le jeu et le protocole local : c'est un résultat utile de la séance.</li>
          <li>Le score est pédagogique et ne sert pas à évaluer une compétence. L'attestation indique le palier atteint (réussite à partir de 80 % de bonnes réponses, sans erreur critique).</li>
        </ul></div>
        <div class="row noprint"><button class="btn ghost" data-act="print">Imprimer le guide</button></div>
      </section>`, "guide");
  }

  function sources() {
    show(`
      <section class="page">
        <p class="eyebrow">Sources</p>
        <h1>Références utilisées</h1>
        <p class="lede">Textes réglementaires et recommandations en vigueur en novembre 2026. Vérifier les mises à jour avant tout usage institutionnel.</p>
        ${srcList(Object.keys(SOURCES))}
        <div class="alert soft"><h3>Statut du prototype</h3><p>Prototype pédagogique v0.1, novembre 2026, cas fictifs. Lecture pédagogique des textes 2025-2026, à valider par l'EOH et la direction des soins ; le protocole local prévaut. Ce jeu n'est ni un protocole de soins ni un examen validant.</p></div>
      </section>`, "sources");
  }

  document.addEventListener("click", (e) => {
    const v = e.target.closest("[data-view]");
    if (v) { ({ home, memo, guide, sources })[v.dataset.view](); return; }
    const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === "start") startModule(+b.dataset.m);
    else if (a === "replay") replay(+b.dataset.m);
    else if (a === "col") choose(+b.dataset.i, b.dataset.c);
    else if (a === "validate") validate();
    else if (a === "next") next();
    else if (a === "open") openSit(+b.dataset.m, +b.dataset.s);
    else if (a === "print") window.print();
    else if (a === "attest") { const m = +b.dataset.m, M = mod(m), t = tally(m); window.SGAttestation && window.SGAttestation.open({ jeu: "À mon initiative", module: `module ${M.code} : ${M.title}`, code: "AMI", color: "#1b6f6a", ratio: t.ok / totalActions(m), critical: t.critical }); }
  });
  $("#brand").addEventListener("click", (e) => { e.preventDefault(); home(); });
  home();
})();
