"use strict";
{
const T = window.THEMES, L = window.LIENS, PAR = Object.fromEntries(T.map(t => [t.id, t]));
const FI = (g => [...Array(Math.max(...g.map(l => l.length)))].flatMap((_, i) => g.map(l => l[i]).filter(Boolean)))(Object.keys(GROUPES).map(k => window.FIGURES.filter(f => f.g === k))), FIG = Object.fromEntries(FI.map(f => [f.id, f])), ME = window.METHODES, MET = Object.fromEntries(ME.map(x => [x.id, x]));
const DOM = [["his","Histoire"],["mon","Monde"],["sci","Sciences"],["cer","Cerveau"],["mat","Maths"],["esp","Critique"],["eco","Argent"],["phi","Philo"],["soc","Société"],["art","Arts"],["cin","Cinéma"],["lan","Langue"]];
const DN = Object.fromEntries(DOM);
const FORM = {video:"Tu regardes",lecture:"Tu lis",podcast:"Tu écoutes",film:"Tu regardes un film",notion:"Tu apprends une notion",debat:"Tu débats",expression:"Tu t'exprimes",vocabulaire:"Tu enrichis tes mots",jeu:"Tu joues"};
const PALIERS = [1,3,7,16,35,75,150,300]; // jours entre deux révisions
const JOURS = ["L","M","M","J","V","S","D"];
const $ = s => document.querySelector(s), m = $("#m"), nav = $("#n");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jour = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
const plus = (n, s = jour()) => { const [a,b,c] = s.split("-").map(Number); return jour(new Date(a, b-1, c+n, 12)); };
const ecart = (a, b) => Math.round((new Date(b+"T12:00") - new Date(a+"T12:00")) / 864e5);
const dateFr = s => new Date(s+"T12:00").toLocaleDateString("fr-FR", {day:"numeric",month:"short"});
const nb = (n, d = 0) => n.toLocaleString("fr-FR", {maximumFractionDigits:d});
const pl = (n, a, b = a+"s") => nb(n) + " " + (n >= 2 ? b : a);
const mots = s => (String(s||"").match(/[\p{L}\d]+/gu) || []).length;
const melange = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const semaine = () => { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() - (d.getDay()+6)%7); return jour(d); }; // lundi de la semaine

/* ---------- Icônes ---------- */
const I = {
 tirage:'<rect x="3" y="4" width="14" height="16" rx="3.500"/><rect x="6.500" y="8" width="7" height="7" rx="1.500"/><path d="M17 13h3.500V7"/><circle cx="20.500" cy="5" r="1.500"/>',
 rev:'<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 7V4h14v13h-4M7 13.5l2.2 2.2L13.500 11"/>',
 th:'<path d="M4 6h16M4 12h16M4 18h10"/>', oe:'<path d="M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>',
 pr:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
 video:'<rect x="2.500" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>', doc:'<rect x="2.500" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 podcast:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>',
 article:'<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>', texte:'<path d="M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>',
 jeu:'<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>',
 wiki:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', etoile:'<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', va:'<path d="M7 17 17 7M9 7h8v8"/>'};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.article}</svg>`;

/* ---------- État et sauvegarde ---------- */
const CLE = "roue-du-savoir";
const neuf = () => ({v:1,maj:0,raz:0,budget:20,cur:null,th:{},cartes:{},min:{},joker:"",tests:[],te:null,mois:{},fav:{},oeu:{},passe:"",rais:[],rz:null,defi:{},livre:null,plan:null,defs:[],ds:null,dos:{}});
let S = neuf();
try { const x = JSON.parse(localStorage.getItem(CLE)); if (x && x.v) S = {...neuf(), ...x}; } catch {}
const local = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch {} };
const garde = () => { S.maj = Date.now(); local(); };
// Réunit deux sauvegardes sans perdre de progrès (reprise d'un fichier).
function fusion(a, b) {
  if (!b || !b.v) return a; if ((a.raz||0) !== (b.raz||0)) return (a.raz||0) > (b.raz||0) ? a : {...neuf(), ...b};
  const [x, y] = a.maj >= b.maj ? [a, b] : [b, a], o = {...neuf(), ...y, ...x};
  const cle = (k, f) => { o[k] = {...y[k]}; for (const i in x[k]) if (!(i in o[k]) || f(x[k][i]) >= f(o[k][i])) o[k][i] = x[k][i]; };
  cle("th", v => v.u||0); cle("cartes", v => v.t||0); cle("fav", v => v.u||0); cle("oeu", v => v.u||0); cle("min", v => v); cle("mois", v => v[0]); cle("dos", v => v); o.defs = [...new Set([...(y.defs||[]), ...(x.defs||[])])];
  const vus = {}; for (const t of [...(y.tests||[]), ...(x.tests||[])]) vus[t.t] = t; o.tests = Object.values(vus).sort((p, q) => p.t - q.t);
  const vr = {}; for (const t of [...(y.rais||[]), ...(x.rais||[])]) vr[t.t] = t; o.rais = Object.values(vr).sort((p, q) => p.t - q.t);
  return o;
}
function branche() {
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.storage?.persist?.().catch(() => {}); // demande au navigateur de ne pas effacer les progrès
}
const iphone = /iPhone|iPad/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
const saisie = () => tourne || rv || S.te && route() === "test" || S.rz && route() === "raison" || dm || /TEXTAREA|INPUT/.test(document.activeElement?.tagName || "");
const th = id => S.th[id] ||= {e:0, u:Date.now()};
const touche = id => { th(id).u = Date.now(); garde(); };

/* ---------- Cartes de révision ---------- */
function carte(k) {
  const [id, r] = k.split(":"), t = PAR[id], n = +r.slice(1);
  if (id.startsWith("f-")) { const f = FIG[id.slice(2)]; return f ? {k, t:{d:GROUPES[f.g][1], t:f.n}, g:"o", q:f.q[0], r:f.q[1]} : null; }
  if (!t) return null;
  if (r[0] === "q") { const q = t.q[n]; return q && {k, t, g:"q", q:q[0], r:q[1], c:[q[1],q[2],q[3]], x:q[4]}; }
  if (r[0] === "o") { const o = t.o[n]; return o && {k, t, g:"o", q:o[0], r:o[1]}; }
  const v = t.v[n]; return v && {k, t, g:"v", q:v[1], r:v[0]};
}
const TOTAL = T.reduce((a, t) => a + t.q.length + t.o.length + t.v.length, FI.length);
const cles = t => [...t.q.map((_, i) => t.id+":q"+i), ...t.o.map((_, i) => t.id+":o"+i), ...t.v.map((_, i) => t.id+":v"+i)];
function note(k, ok, sur) {
  const j = jour(), c = S.cartes[k];
  if (!c) { S.cartes[k] = {r:0, d:plus(1), l:j, n:0, k:0, s:[0,0], t:Date.now()}; if (sur != null) conf(S.cartes[k], ok, sur); return; }
  const e = ecart(c.l, j);
  if (e >= 7) { c.n++; if (ok) c.k++; const y = j.slice(0,7), z = S.mois[y] || [0,0]; S.mois[y] = [z[0]+1, z[1]+(ok?1:0)]; }
  if (sur != null) conf(c, ok, sur);
  c.r = ok ? Math.min(c.r + 1, PALIERS.length-1) : 0; c.d = plus(PALIERS[c.r]); c.l = j; c.t = Date.now();
}
const conf = (c, ok, sur) => { if (sur) { c.s = [c.s[0]+1, c.s[1]+(ok?1:0)]; } };
const dues = () => { const j = jour(); return Object.keys(S.cartes).filter(k => S.cartes[k].d <= j && carte(k)).sort((a, b) => S.cartes[a].d < S.cartes[b].d ? -1 : 1); };

/* ---------- Mesures et niveaux ---------- */
function mesures() {
  const c = Object.values(S.cartes); let sol = 0, anc = 0, n = 0, k = 0, sn = 0, sk = 0;
  for (const x of c) { const iv = PALIERS[x.r]; if (iv >= 35) sol++; if (iv >= 75) anc++; n += x.n; k += x.k; sn += x.s[0]; sk += x.s[1]; }
  const f = T.filter(t => S.th[t.id]?.fin), dom = {}; f.forEach(t => dom[t.d] = (dom[t.d]||0)+1);
  const pr = Object.values(S.th).map(x => x.pr).filter(Boolean), der = S.tests.at(-1);
  return {themes:f.length, dom, domaines:Object.keys(dom).length, solides:sol, ancres:anc, n, k, rappel:n >= 20 ? 100*k/n : 0, sn, justesse:sn >= 20 ? 100*sk/sn : 0,
    heures:Object.values(S.min).reduce((a, b) => a+b, 0)/60, textes:Object.values(S.th).filter(x => mots(x.txt)+mots(x.deb) >= 40).length,
    test:der ? 100*der.ok/24 : 0, avis:pr.length, clarte:pr.length ? pr.reduce((a, b) => a+b, 0)/pr.length : 0, vues:c.length};
}
const NOM = {themes:["Thèmes terminés",""],domaines:["Domaines explorés",""],heures:["Heures d'étude"," h"],solides:["Savoirs solides (retrouvés après 16 jours)",""],ancres:["Savoirs ancrés (retrouvés après 35 jours)",""],rappel:["Réussite après 7 jours ou plus"," %"],textes:["Textes d'au moins 40 mots",""],justesse:["Justesse quand tu te dis sûr"," %"],test:["Dernier test de niveau"," %"],avis:["Avis de proches reçus",""],clarte:["Note de clarté moyenne"," / 5"]};
const NIV = [
 {n:"Fer",c:["#5b626d","#8c949f","#3d434c"],d:"Le point de départ"},
 {n:"Bronze",c:["#a8652c","#d99a5f","#7a4417"],d:"environ 1 semaine",x:{themes:5,domaines:3,heures:2}},
 {n:"Argent",c:["#9aa5b1","#e3e9ef","#6f7a86"],d:"environ 1 mois",x:{themes:15,domaines:8,heures:8,solides:20,rappel:70}},
 {n:"Or",c:["#e0a800","#ffdf6b","#a87800"],d:"environ 3 mois",x:{themes:35,domaines:12,heures:25,solides:150,rappel:75,textes:10}},
 {n:"Platine",c:["#3fa7a0","#a8ece4","#22736d"],d:"environ 5 mois",x:{themes:55,heures:45,solides:300,rappel:80,textes:25,test:70}},
 {n:"Diamant",c:["#3d9df0","#bfe3ff","#0d5ea8"],d:"environ 8 mois",x:{themes:72,heures:75,solides:420,rappel:85,textes:40,test:80}},
 {n:"Maître",c:["#c8233f","#ff8d9d","#83102a"],d:"environ 1 an",x:{themes:72,heures:110,solides:500,rappel:88,textes:55,justesse:85,test:85}},
 {n:"Suprême",c:["#ff4b33","#ffc42e","#c4211b"],d:"plus d'un an et demi",x:{themes:72,heures:200,solides:560,ancres:540,rappel:90,textes:72,justesse:90,test:90,avis:10,clarte:4}}];
const niveau = e => { let i = 0; while (i+1 < NIV.length && Object.entries(NIV[i+1].x).every(([k, v]) => e[k] >= v)) i++; return i; };
const medaille = (i, c = "med") => { const [a, b, d] = NIV[i].c; return `<svg class="${c}" viewBox="0 0 100 100" role="img" aria-label="Niveau ${NIV[i].n}"><g><path fill="${a}" d="M50 5 89 27v46L50 95 11 73V27z"/><path fill="${b}" d="M50 5 89 27 68 39 50 28.500 32 39 11 27z"/><path fill="${d}" d="M11 73 32 61 50 71.500 68 61l21 12-39 22z"/><path fill="${i === 7 ? "#14052a" : b}" d="M50 28.500 68 39v22L50 71.500 32 61V39z"/><path fill="#fff" opacity=".45" d="M50 28.500 32 39v22l18-32.500z"/></g>${i === 7 ? '<path fill="#ffc42e" d="m50 36 4 9.500 10 1-7.600 6.600 2.300 9.900-8.700-5.300-8.700 5.300 2.300-9.900-7.600-6.600 10-1z"/>' : ""}</svg>`; };
let vuNiv = null;
function verifNiveau() { const i = niveau(mesures()); if (vuNiv != null && i > vuNiv) dit(`Nouveau palier : ${NIV[i].n} !`, 5000); vuNiv = i; }

/* ---------- Temps d'étude ---------- */
let actif = Date.now();
["pointerdown","keydown","scroll"].forEach(e => addEventListener(e, () => actif = Date.now(), {passive:true}));
const ajoute = n => { const j = jour(); S.min[j] = Math.round(((S.min[j]||0) + n)*100)/100; };
setInterval(() => { // compte seulement quand tu es vraiment en séance
  const r = route(), chrono = S.cur && S.th[S.cur]?.ch;
  if (!document.hidden && !chrono && Date.now()-actif < 9e4 && (r.startsWith("t-") || r.startsWith("f-") || rv || r === "test" || r === "raison")) { ajoute(.25); local(); }
  const c = $("#chrono"); if (c && chrono) c.textContent = duree(Date.now()-S.th[S.cur].ch);
}, 15000);
setInterval(() => { const c = $("#chrono"); if (c && c.dataset.t) c.textContent = duree(Date.now() - c.dataset.t); }, 1000);
const duree = ms => { const s = Math.max(0, Math.floor(ms/1000)); return Math.floor(s/60) + ":" + String(s%60).padStart(2,"0"); };

/* ---------- Petits morceaux ---------- */
let tAvis; function dit(x, ms = 2800) { $(".avis")?.remove(); const d = document.createElement("div"); d.className = "avis"; d.setAttribute("role","status"); d.textContent = x; document.body.append(d); clearTimeout(tAvis); tAvis = setTimeout(() => d.remove(), ms); }
const etoile = (k, nom) => `<button class="et" data-a="fav" data-k="${esc(k)}" aria-pressed="${!!S.fav[k]?.on}" aria-label="Favori : ${esc(nom)}">${ic("etoile")}</button>`;
const barre = (v, max, c = "") => `<div class="barre ${c}"><i style="width:${Math.min(100, max ? 100*v/max : 0)}%"></i></div>`;
const wiki = s => "https://fr.wikipedia.org/w/index.php?title=Sp%C3%A9cial:Recherche&go=Go&search=" + encodeURIComponent(s);
const ressource = ([ty, ti, so, u, du]) => `<a class="res" href="${esc(u)}" target="_blank" rel="noopener">${ic(ty)}<span><span class="gras">${esc(ti)}</span><small>${esc(so)}${du ? ", " + esc(du) : ""}</small></span>${ic("va")}</a>`;


/* ---------- Aujourd'hui ---------- */
let tourne = false, montre = false;
const MOSA = melange(DOM.map(d => d[0])).slice(0, 9);
const tuile = t => `<span class="tuile" style="${monde(t.d)}">${dessin(t.d)}<strong>${esc(t.t)}</strong></span>`;
const mosaique = () => `<div class="mosa">${MOSA.map(d => `<span style="${monde(d)}">${dessin(d)}</span>`).join("")}</div>`;
const machine = n => `<div class="mach"><div class="caisse"><div class="vitre"><div class="bande">${mosaique()}</div></div><div class="pied" id="pied"><span>${n}</span></div></div><button class="lev" id="lev" aria-label="Tirer le levier"><i></i><b></b></button></div>`;
const restants = () => { const r = T.filter(t => !S.th[t.id]?.fin); return r.length ? r : T; };
function tirage() { // les domaines les moins explorés sortent un peu plus souvent
  const e = mesures().dom, r = restants().filter(t => t.id !== S.passe.split("|")[1] || restants().length === 1), p = r.map(t => 1/(1+(e[t.d]||0))); let x = Math.random()*p.reduce((a, b) => a+b, 0);
  for (let i = 0; i < r.length; i++) if ((x -= p[i]) <= 0) return r[i]; return r.at(-1);
}
function lance() {
  if (tourne) return; tourne = true;
  const t = tirage(), calme = matchMedia("(prefers-reduced-motion:reduce)").matches, b = $(".bande"), bt = $(".btn.tir"), lev = $("#lev");
  bt.disabled = true; bt.textContent = "Ça tourne…"; $("#pied span").textContent = "Et ton thème est…";
  lev.classList.remove("ret"); lev.classList.add("bas"); lev.style.setProperty("--p", 1); setTimeout(() => { lev.classList.replace("bas", "ret"); lev.style.setProperty("--p", 0); }, calme ? 0 : 230);
  // Les tuiles descendent : [une de plus, le thème tiré, ..., l'image de départ]. Deux voisines ne sont jamais du même domaine.
  const suite = [t]; while (suite.length < 17) { const x = T[Math.floor(Math.random()*T.length)]; if (x.d !== suite.at(-1).d) suite.push(x); }
  const plus1 = T.find(x => x.d !== t.d), n = suite.length + 2;
  b.innerHTML = tuile(plus1) + suite.map(tuile).join("") + mosaique(); typo(b);
  const pos = i => ({transform:`translateY(${-i*100/n}%)`}), fin = () => { tourne = false; montre = true; anime(() => choisis(t.id)); };
  b.style.transform = pos(1).transform;
  if (calme) return setTimeout(fin, 700);
  const an = b.animate([{...pos(n-1), easing:"cubic-bezier(.16,.62,.22,1)"}, {...pos(.93), offset:.9, easing:"ease-in-out"}, pos(1)], {duration:3300, delay:170, fill:"backwards"});
  an.onfinish = () => setTimeout(fin, 420);
}
const anime = f => document.startViewTransition && !document.hidden ? document.startViewTransition(f) : f();
// Le levier se tire au doigt, ou se touche simplement.
let tire = null;
document.addEventListener("pointerdown", e => { const l = e.target.closest("#lev"); if (!l || tourne) return; tire = {l, y:e.clientY, p:0}; l.classList.remove("ret", "bas"); l.setPointerCapture(e.pointerId); });
document.addEventListener("pointermove", e => { if (tire) { tire.p = Math.max(0, Math.min(1, (e.clientY - tire.y)/150)); tire.l.style.setProperty("--p", tire.p); } });
for (const ev of ["pointerup","pointercancel"]) document.addEventListener(ev, e => { if (!tire) return; const {l, p} = tire; tire = null; if (ev === "pointerup" && (p > .5 || p < .06)) lance(); else { l.classList.add("ret"); l.style.setProperty("--p", 0); } });
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.id === "lev") { e.preventDefault(); lance(); } });
function choisis(id) { S.cur = id; const h = th(id); if (h.fin) { h.e = 0; h.av = h.ap = null; h.bis = true; } touche(id); rendu(); if (montre) scrollTo(0, 0); }
function vJour() {
  const j = jour(), mi = S.min[j]||0, l = semaine(), sem = [...Array(7)].map((_, i) => plus(i, l)), nd = dues().length, t = S.cur && PAR[S.cur], jok = S.joker !== l, fa = d => (S.min[d]||0) >= 5 || S.dos[d], ns = sem.filter(fa).length;
  const bande = `<div class="rang entre"><div class="sem" role="img" aria-label="${pl(ns,"jour")} d'étude cette semaine">${sem.map((d, i) => `<i class="${fa(d) ? "f" : d === j ? "j" : ""}">${JOURS[i]}</i>`).join("")}</div><span class="gras">${nb(mi)} / ${S.budget} min</span></div>${S.plan ? `<p class="pt">Ton moment : ${esc(S.plan)}</p>` : ""}`;
  const vieux = mesures().themes >= 3 && (!S.sauv || ecart(S.sauv, j) >= 14) ? `<section class="bloc"><p>Pense à sauvegarder tes progrès : ils n'existent que dans ce téléphone.</p><button class="btn s" data-a="exporte">Sauvegarder</button></section>` : "";
  const debut = !S.tests.length ? `<section class="bloc"><h3>Mesure ton point de départ</h3><p>24 questions, environ 6 minutes. Sans ce test, tu ne pourras pas voir ta progression.</p><a class="btn p" href="#test">Faire le test</a></section>` : S.tests.length && ecart(jour(new Date(S.tests.at(-1).t)), j) >= 30 ? `<section class="bloc"><h3>Ton test du mois est prêt</h3><p>24 nouvelles questions pour comparer avec la dernière fois.</p><a class="btn p" href="#test">Faire le test</a></section>` : "";
  const rev = nd ? `<a class="res" href="#revisions">${ic("rev")}<span><span class="gras">${pl(nd,"carte")} à revoir</span><small>Commence par là : ${Math.max(1, Math.round(Math.min(nd,20)*.25))} min</small></span>${ic("va")}</a>` : "";
  const court = S.dos[j] || mi >= 5 ? "" : `<button class="lien" data-a="dose">Pas le temps ? Fais juste 5 minutes</button>`;
  if (t) {
    const h = th(t.id), long = t.min > S.budget + 10;
    return `<header>${bande}</header><section class="theme" id="tire"><div class="affiche">${dessin(t.d)}</div><div class="rang entre"><span class="puce">${DN[t.d]}</span>${etoile(t.id, t.t)}</div><h1>${esc(t.t)}</h1><p class="acc">${esc(t.acc)}</p><p class="gras">${FORM[t.f]}, environ ${t.min} min.${long ? ` C'est plus que tes ${S.budget} min : étale-le sur plusieurs jours, ta place est gardée.` : ""}</p><a class="btn p l" href="#t-${t.id}">${h.e ? "Continuer" : "Commencer"}</a>${S.passe.split("|")[0] !== j ? `<button class="lien" data-a="passe">Remettre ce thème dans la machine (1 fois par jour)</button>` : ""}${court}</section>` + rev + coteJour() + debut + vieux;
  }
  const fait = T.filter(x => S.th[x.id]?.fin === j);
  const nr = T.filter(x => !S.th[x.id]?.fin).length;
  return `<header>${bande}<h1>${fait.length ? "Encore un ?" : "Tire ton thème du jour"}</h1></header>${fait.length ? `<p><span class="gras">Séance terminée : ${esc(fait.map(x => x.t).join(", "))}.</span> Tu peux t'arrêter là, ou refaire un tirage.</p>` : ""}${machine(nr ? `${pl(nr, "thème")} à découvrir` : "Deuxième tour")}<section><button class="btn tir l" data-a="lance">Tirer un thème</button><button class="lien" data-a="joker" ${jok ? "" : "disabled"}>${jok ? "Choisir moi-même avec mon joker" : "Joker utilisé, le prochain arrive lundi"}</button>${court}</section>` + rev + coteJour() + debut + vieux;
}

/* ---------- À côté de la séance : livre, défi de la semaine, figure ---------- */
const DEFIS = [0,1,2,3].flatMap(i => CAPITAUX.map(c => ({id:c.id + i, c, t:c.f[i]})));
function defiSem() { // un défi par semaine, en changeant de capital à chaque fois
  const w = semaine(); if (S.ds?.w === w && DEFIS[S.ds.i]) return DEFIS[S.ds.i];
  let i = S.ds ? (S.ds.i + 1) % 16 : 0; for (let n = 0; n < 16 && S.defs.length < 16 && S.defs.includes(DEFIS[i].id); n++) i = (i + 1) % 16;
  S.ds = {w, i, ok:false}; local(); return DEFIS[i];
}
const ligne = (h, i, a, b, c = "") => `<a class="res" ${c} href="${h}">${ic(i)}<span><span class="gras">${a}</span><small>${b}</small></span>${ic("va")}</a>`;
const coteJour = () => { const d = defiSem(), f = FI[(Math.floor(Date.now()/864e5)*7) % FI.length], l = S.livre;
  return `<section class="cote"><h2>À côté de la séance</h2>${ligne("#livre", "oe", l ? esc(l.t) : "Ton livre du moment", l ? `Page ${l.p}. ${l.lu === jour() ? "Fait aujourd'hui" : "10 pages aujourd'hui ?"}` : "Choisis-en un facile, 10 pages par jour")}${ligne("#capitaux", "va", S.ds.ok ? "Défi de la semaine : fait" : "Défi de la semaine", esc(S.ds.ok ? "Le prochain arrive lundi" : d.t))}${ligne("#f-" + f.id, "pr", esc(f.n), "Figure du jour")}${S.plan ? "" : ligne("#moment", "tirage", "Choisis ton moment", "Décider quand aide vraiment à tenir")}</section>`; };
function vLivre() {
  const l = S.livre; if (!l) return `<header><a class="lien" href="#aujourdhui">Retour</a><h1>Ton livre du moment</h1><p>Un seul à la fois, facile, 10 pages par jour : environ 300 pages par mois.</p></header><section><h2>Choisis-le</h2><a class="btn p l" href="#oeuvres" data-a="faciles">Voir les livres faciles</a><p>Ou écris le titre du livre que tu as déjà :</p><form data-f="livre"><input type="text" id="lt" maxlength="90" placeholder="Titre du livre" aria-label="Titre du livre"><button class="btn" style="margin-top:12px">Commencer ce livre</button></form></section>`;
  const der = l.no.at(-1);
  return `<header><a class="lien" href="#aujourdhui">Retour</a><h1>${esc(l.t)}</h1><p>Page ${l.p}, commencé le ${dateFr(l.d)}</p></header>${der ? `<section class="bloc ciel"><h3>La dernière fois</h3><p>${esc(der.x)}</p></section>` : ""}<section><h2>J'ai lu</h2><p>Ferme le livre. En une phrase, sans regarder : qu'as-tu retenu ?</p><textarea id="ln" style="min-height:104px" maxlength="600" placeholder="J'ai retenu que…">${esc(l.br||"")}</textarea><label class="rang">Je suis à la page <input type="text" id="lp" inputmode="numeric" value="${l.p + 10}" style="width:96px"></label><button class="btn p l" data-a="lu">Enregistrer</button></section>${l.no.length > 1 ? `<section><h2>Tes phrases</h2><div class="liste">${l.no.slice(0, -1).reverse().slice(0, 40).map(n => `<div class="gens"><p>${esc(n.x)}</p><p class="pt mut">Page ${n.p}, ${dateFr(n.j)}</p></div>`).join("")}</div></section>` : ""}<div class="rang"><button class="btn" data-a="livrefin" data-k="1">Je l'ai fini</button><button class="btn" data-a="livrefin">Changer de livre</button></div>`;
}
const vMoment = () => `<header><a class="lien" href="#aujourdhui">Retour</a><h1>Choisis ton moment</h1><p>Un plan précis tient mieux qu'une bonne intention. Colle ta séance à une chose que tu fais déjà.</p></header><section><div class="ch">${["Après le petit-déjeuner","Dans les transports","Après le dîner","Une heure avant de dormir"].map(x => `<button data-a="plan" data-k="${x}" aria-pressed="${S.plan === x}">${x}</button>`).join("")}</div><form data-f="plan"><input type="text" id="px" maxlength="60" placeholder="Ou écris le tien : après le sport…" aria-label="Ton moment"><button class="btn" style="margin-top:12px">Garder ce moment</button></form><p class="mut">Mets aussi une alarme à cette heure sur ton téléphone : l'appli ne peut pas t'envoyer de rappel.</p></section>`;
function vCapitaux() {
  const d = defiSem(), n = c => S.defs.filter(x => x.startsWith(c)).length;
  return `<header><a class="lien" href="#profil">Retour</a><h1>Tes 4 capitaux</h1><p>Pour le sociologue Pierre Bourdieu, l'argent n'est pas la seule richesse. Il y en a quatre, et l'une aide à gagner les autres.</p></header><section class="bloc ciel" style="${monde(d.c.d)}"><h2>Défi de la semaine</h2><p>${esc(d.t)}</p><p class="pt mut">Capital ${d.c.n.toLowerCase()}</p>${S.ds.ok ? `<p class="gras" style="color:var(--ok)">Fait. Le prochain arrive lundi.</p>` : `<div class="rang"><button class="btn p s" data-a="dfait">C'est fait</button><button class="btn s" data-a="dautre">Un autre</button></div>`}</section>
  <section><div class="liste">${CAPITAUX.map(c => `<details class="met cap" style="${monde(c.d)}"><summary><span><span class="capn">${c.n}</span><span class="pt" style="display:block;font-weight:500">${esc(c.r)}</span></span></summary><h3>Comment en avoir plus aujourd'hui</h3><ol class="et3">${c.o.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p><span class="gras">Le piège.</span> ${esc(c.p)}</p><p>${esc(c.v)}</p>${c.s ? lk(...c.s) : ""}${c.v2 ? `<p>${esc(c.v2)}</p>${lk(...c.s2)}` : ""}${c.l.map(ressource).join("")}<p class="pt mut">${pl(n(c.id), "défi fait", "défis faits")} sur 4</p></details>`).join("")}</div></section>
  <section><h2>Par lequel commencer ?</h2><p>Par le culturel et le social : ils demandent surtout du temps, et ils ouvrent les deux autres. Ne cherche pas à tout monter d'un coup. Un défi par semaine, c'est 52 par an.</p><p class="pt mut">Bourdieu décrivait surtout des inégalités : beaucoup de ces capitaux s'héritent, et ne pas les avoir reçus n'est pas une faute. Ce sont des infos générales, pas un conseil financier.</p><a class="btn" href="#f-bourdieu">Qui est Pierre Bourdieu ?</a></section>`;
}

/* ---------- Séance ---------- */
const PAS = ["Avant","Mission","De mémoire","Quiz","Prends la parole"];
let q = null; // quiz en cours : {id, i, ordre, choix, vu}
function vTheme(id) {
  const t = PAR[id]; if (!t) return `<p>Ce thème n'existe pas.</p>`;
  const h = S.th[id] || {e:0}, cur = S.cur === id, e = cur ? h.e : -1;
  const tete = `<header><div class="rang entre"><a class="lien" href="${cur ? "#aujourdhui" : "#themes"}">Retour</a>${etoile(id, t.t)}</div><p class="gras">${DN[t.d]}</p><h1>${esc(t.t)}</h1>${cur && e < 5 ? `<div class="pas" role="img" aria-label="Étape ${e+1} sur 5">${PAS.map((_, i) => `<i class="${i < e ? "f" : i === e ? "c" : ""}"></i>`).join("")}</div><p class="pt gras">${e+1}. ${PAS[e]}</p>` : ""}${e >= 0 ? "" : dessin(t.d)}</header>`;
  if (!cur) { // fiche libre
    if (!h.fin) return tete + `<p>${esc(t.acc)}</p><p class="bloc ciel">Ce thème est encore dans la machine. Attends qu'il sorte, ou prends-le avec ton joker de la semaine.</p><button class="btn p" data-a="prend" data-k="${id}" ${S.joker === semaine() ? "disabled" : ""}>${S.joker === semaine() ? "Joker déjà utilisé cette semaine" : "Prendre ce thème avec mon joker"}</button>${oeuvresDe(t)}`;
    return tete + bilan(t, h) + leçon(t) + res(t) + oeuvresDe(t) + `<section><h2>Ce que tu avais écrit</h2><p class="pre">${esc(h.txt || "Rien pour l'instant.")}</p>${h.deb ? `<p class="pre">${esc(h.deb)}</p>` : ""}</section><button class="btn" data-a="refaire" data-k="${id}">Refaire la séance</button>`;
  }
  if (e === 0) { q = q?.id === id && q.m === "av" ? q : {id, m:"av", i:0, r:[], c:melange([1,2,3])}; const x = t.q[q.i];
    return tete + `<section><p>${esc(t.acc)}</p><p class="mut pt">Question ${q.i+1} sur 3. Réponds au feeling : tu verras les réponses à la fin. Chercher avant d'apprendre aide à retenir.</p><h2>${esc(x[0])}</h2><div class="ch">${q.c.map(c => `<button data-a="avant" data-k="${c}">${esc(x[c])}</button>`).join("")}<button data-a="avant" data-k="0">Je ne sais pas</button></div></section>`; }
  if (e === 1) { const ch = h.ch;
    return tete + `<section class="bloc ciel"><h2>Ta mission</h2><p>${esc(t.m)}</p><div class="rang">${ch ? `<span class="num" style="font-size:28px;font-weight:800" id="chrono" data-t="${ch}">${duree(Date.now()-ch)}</span><button class="btn p s" data-a="stop">J'ai fini</button>` : `<button class="btn p s" data-a="chrono">Lancer le chrono</button>${h.mi ? `<span class="gras">${nb(h.mi)} min déjà faites</span>` : ""}`}</div><p class="pt mut">Le chrono compte ton temps pendant que tu es sur une vidéo ou un livre.</p></section>${conseil(t)}${res(t)}${t.jeu ? monty() : ""}${leçon(t)}${oeuvresDe(t)}<button class="btn p l" data-a="pas">J'ai compris, je passe à la suite</button>`; }
  if (e === 2) return tete + `<section><h2>Sans regarder : qu'as-tu retenu ?</h2><p>Écris au moins 3 choses avec tes mots. C'est l'étape la plus utile de toute la séance.</p><textarea id="txt" data-c="txt" placeholder="1. …">${esc(h.txt||"")}</textarea><div class="rang entre"><span class="mut pt" id="cpt">${pl(mots(h.txt),"mot")}</span></div></section><button class="btn p l" data-a="pas">Continuer</button>`;
  if (e === 3) return tete + quiz(t);
  if (e === 4) return tete + parole(t, h);
  return tete;
}
const conseil = t => { const x = MET[CONSEIL[t.f][T.indexOf(t) % 2]]; return `<section><h2>Ta méthode aujourd'hui : ${esc(x.n.toLowerCase())}</h2><ol class="et3">${x.e.map(e => `<li>${esc(e)}</li>`).join("")}</ol><a class="lien" href="#methodes">Voir les 12 méthodes</a></section>`; };
const leçon = t => `<section><h2>L'essentiel</h2><p class="pre">${esc(t.n)}</p></section><section><h2>Les mots à avoir</h2><dl>${t.v.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></section>`;
const res = t => `<section><h2>À ouvrir</h2>${(L[t.id]||[]).map(ressource).join("")}${t.w.slice(0,2).map(w => ressource(["wiki", w, "Wikipédia", wiki(w)])).join("")}</section>`;
function quiz(t) {
  if (q?.id !== t.id || q.m !== "ap") q = {id:t.id, m:"ap", i:0, r:[], c:melange([1,2,3]), vu:false};
  const i = q.i;
  if (i < 3) { const x = t.q[i];
    return `<section><p class="mut pt">Question ${i+1} sur 5</p><h2>${esc(x[0])}</h2><div class="ch">${q.c.map(c => `<button ${q.vu ? "disabled" : `data-a="coche" data-k="${c}"`} aria-pressed="${q.s === c}" class="${q.vu ? c === 1 ? "ok" : q.s === c ? "ko" : "" : ""}">${esc(x[c])}</button>`).join("")}</div>${q.vu ? `<p class="gras" style="color:var(--${q.s === 1 ? "ok" : "ko"})">${q.s === 1 ? "Juste." : "Faux."}</p><p>${esc(x[4])}</p><button class="btn p l" data-a="qsuite">Suivante</button>` : `<div class="rang"><button class="btn b" data-a="valide" data-k="1" ${q.s ? "" : "disabled"}>Je suis sûr</button><button class="btn" data-a="valide" data-k="0" ${q.s ? "" : "disabled"}>J'hésite</button></div>`}</section>`; }
  const o = t.o[i-3];
  return `<section><p class="mut pt">Question ${i+1} sur 5. Réponds à voix haute avant de regarder.</p><h2>${esc(o[0])}</h2>${q.vu ? `<p class="bloc ciel">${esc(o[1])}</p><p>Ta réponse disait-elle l'essentiel ?</p><div class="rang"><button class="btn b" data-a="auto" data-k="1">Oui, je savais</button><button class="btn" data-a="auto" data-k="0">Pas vraiment</button></div>` : `<button class="btn p l" data-a="voir">Voir la réponse</button>`}</section>`;
}
let cop = "", camps = false;
function parole(t, h) {
  const d = t.deb;
  return `<section><h2>${esc(d[0])}</h2><p>Choisis ton camp et défends-le en 6 à 10 lignes : ton idée, une raison, un exemple. Tu peux aussi le dire à voix haute.</p><textarea id="deb" data-c="deb" placeholder="Je pense que…">${esc(h.deb||"")}</textarea><div class="rang entre"><span class="mut pt" id="cpt">${pl(mots(h.deb),"mot")}</span></div>
  <div class="rang"><button class="btn b" data-a="copie" data-k="c">Faire corriger</button><button class="btn" data-a="copie" data-k="d">Débattre contre une IA</button></div>${cop ? `<div class="bloc ciel" style="display:grid;gap:11px"><p><span class="gras">C'est copié.</span> Ouvre Claude, colle, envoie. Puis reviens ici améliorer ton texte.</p><a class="btn p" href="https://claude.ai/new" target="_blank" rel="noopener">Ouvrir Claude</a></div>` : ""}</section>
  <section>${camps ? `<h2>Les deux camps</h2><p><span class="gras">Pour certains.</span> ${esc(d[1])}</p><p><span class="gras">Pour d'autres.</span> ${esc(d[2])}</p>` : `<button class="btn" data-a="camps">Voir les arguments des deux camps</button>`}</section>
  <section class="bloc"><h3>L'avis d'un proche</h3><p>Explique le thème en 2 minutes à quelqu'un. Il te note : c'était clair ?</p><div class="rang" role="group" aria-label="Note de clarté">${[1,2,3,4,5].map(n => `<button class="btn s ${h.pr === n ? "p" : ""}" data-a="proche" data-k="${n}" aria-pressed="${h.pr === n}">${n}</button>`).join("")}</div></section>
  <button class="btn p l" data-a="fini">Terminer la séance</button>`;
}
const bilan = (t, h) => h.ap != null ? `<section class="bloc ciel"><h2>${h.ap} bonne${h.ap > 1 ? "s" : ""} réponse${h.ap > 1 ? "s" : ""} sur 3</h2><p>Avant la séance : ${h.av ?? 0} sur 3. ${h.ap > (h.av||0) ? "C'est ce que tu viens d'apprendre." : h.ap === 3 ? "Tu connaissais déjà le sujet : le débat était le vrai défi." : "Les cartes reviendront demain, c'est là que ça se fixe."}</p><p class="pt mut">${cles(t).length} cartes de ce thème reviennent dans tes révisions.</p></section>` : "";
const lienOeuvre = (g, ti, au) => { const s = encodeURIComponent(ti + " " + au.split(",")[0].replace(/^Anonyme.*/, "")); return {avis:"https://www.senscritique.com/search?query=" + encodeURIComponent(ti), ou:g === "film" ? "https://www.justwatch.com/fr/recherche?q=" + encodeURIComponent(ti) : "https://search.worldcat.org/fr/search?q=" + s, gratuit:"https://fr.wikisource.org/w/index.php?search=" + s}; };
const oeuvresDe = t => `<section><h2>Pour aller plus loin</h2>${t.l.map(o => oeuvre(o, t)).join("")}</section>`;
const NV = ["","Facile","Moyen","Exigeant"];
function oeuvre([g, ti, au, no, ni], t) {
  const k = g + ":" + ti, s = S.oeu[k] || {}, u = lienOeuvre(g, ti, au), lib = /[Gg]ratuit/.test(no);
  return `<details style="${monde(t.d)}"><summary><span class="couv ${g}">${dessin(t.d)}</span><span>${esc(ti)}<span class="mut pt" style="display:block;font-weight:500">${g === "film" ? "Film" : "Livre"} de ${esc(au)}. ${NV[ni]}${s.vu ? ", " + (g === "film" ? "vu" : "lu") + (s.no ? ` ${s.no}/5` : "") : ""}</span></span></summary><p>${esc(no)}</p><div class="rang"><a class="btn s" href="${u.avis}" target="_blank" rel="noopener">Avis des gens</a>${lib ? `<a class="btn s" href="${u.gratuit}" target="_blank" rel="noopener">Lire gratuitement</a>` : ""}<a class="btn s" href="${u.ou}" target="_blank" rel="noopener">${g === "film" ? "Où le voir" : "Trouver en bibliothèque"}</a></div><div class="rang"><button class="btn s ${s.vu ? "p" : ""}" data-a="vu" data-k="${esc(k)}" aria-pressed="${!!s.vu}">${g === "film" ? "Je l'ai vu" : "Je l'ai lu"}</button>${g === "livre" && !s.vu && S.livre?.t !== ti ? `<button class="btn s" data-a="jelis" data-k="${esc(ti)}">Je le lis en ce moment</button>` : ""}${s.vu ? [1,2,3,4,5].map(n => `<button class="btn s ${s.no === n ? "b" : ""}" data-a="noteo" data-k="${esc(k)}" data-n="${n}" aria-label="Ma note : ${n} sur 5">${n}</button>`).join("") : ""}${etoile(k, ti)}</div></details>`;
}
/* Jeu des 3 portes */
let mo = {tr:0, ch:null, ou:null, fin:false, st:[0,0,0,0]};
const monty = () => { const {ch, ou, fin, tr, st} = mo; if (!mo.pret) { mo.tr = Math.floor(Math.random()*3); mo.pret = true; }
  return `<section class="bloc" id="monty"><h2>Le jeu des 3 portes</h2><p>${ch == null ? "Choisis une porte." : !fin ? `La porte ${ou+1} est vide. Tu gardes la ${ch+1} ou tu changes ?` : mo.gagne ? "Gagné !" : "Perdu."}</p><div class="portes">${[0,1,2].map(i => `<button data-a="porte" data-k="${i}" class="${i === ou ? "v" : ""} ${fin && i === mo.tr ? "g" : fin && i !== ou ? "v" : ""} ${i === ch ? "c" : ""}" ${ch != null ? "disabled" : ""} aria-label="Porte ${i+1}">${fin && i === mo.tr ? "Trésor" : i === ou || fin ? "Vide" : i+1}</button>`).join("")}</div><div class="rang">${ch != null && !fin ? `<button class="btn p s" data-a="garde">Je garde</button><button class="btn b s" data-a="change">Je change</button>` : fin ? `<button class="btn p s" data-a="rejoue">Rejouer</button>` : ""}</div><p class="pt">En changeant : ${st[1]} gagnées sur ${st[0]}. En gardant : ${st[3]} gagnées sur ${st[2]}.</p></section>`; };
const majMonty = () => { const o = $("#monty"); if (o) o.outerHTML = monty(); };
const finMonty = c => { const f = c ? 3 - mo.ch - mo.ou : mo.ch; mo.ch = f; mo.gagne = f === mo.tr; mo.fin = true; mo.st[c ? 0 : 2]++; if (mo.gagne) mo.st[c ? 1 : 3]++; majMonty(); };

/* ---------- Révisions ---------- */
let rv = null;
const plat = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
const proche = (a, b) => { a = plat(a); b = plat(b); if (a === b) return true; if (b.length < 6 || Math.abs(a.length-b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i+1) === b.slice(i+1) || a.slice(i+1) === b.slice(i) || a.slice(i) === b.slice(i+1); };
function vRev() {
  const d = dues(), n = Object.keys(S.cartes).length;
  if (!rv) {
    const pr = Object.values(S.cartes).map(c => c.d).sort()[0];
    return `<header><h1>Révisions</h1><p class="mut">Chaque carte revient après 1, 3, 7, 16, 35, 75 jours… juste avant que tu l'oublies.</p></header>` + (d.length ? `<section class="bloc ciel"><p class="num" style="font-size:76px;font-weight:850">${d.length}</p><p>${d.length > 1 ? "cartes à revoir" : "carte à revoir"} aujourd'hui${d.length > 20 ? ". On en prend 20 à la fois." : "."}</p><button class="btn p l" data-a="revoir">Commencer</button></section>` : `<section class="bloc"><h2>${n ? "Rien à revoir aujourd'hui" : "Pas encore de cartes"}</h2><p>${n ? `Prochaine carte : ${dateFr(pr)}.` : "Termine un premier thème : ses questions et ses mots arriveront ici dès le lendemain."}</p><a class="btn" href="#aujourdhui">Aller au tirage</a></section>`) + (n ? `<section><h2>Tes ${n} cartes</h2>${[["Nouvelles ou à consolider",0,2],["En bonne voie",3,3],["Solides",4,4],["Ancrées",5,9]].map(([l, a, b]) => { const x = Object.values(S.cartes).filter(c => c.r >= a && c.r <= b).length; return `<div class="cond"><div><span>${l}</span><span class="gras">${x}</span></div>${barre(x, n, a > 3 ? "v" : "")}</div>`; }).join("")}</section>` : "");
  }
  const k = rv.l[rv.i], c = k && carte(k);
  if (!c) return `<header><h1>Révision terminée</h1></header><section class="bloc ciel"><p class="num" style="font-size:46px;font-weight:800">${rv.ok} / ${rv.l.length}</p><p>${rv.ok === rv.l.length ? "Tout retrouvé. Ces cartes reviendront plus tard." : "Les cartes ratées reviennent demain. Se tromper puis corriger fait progresser."}</p></section><a class="btn p l" href="#aujourdhui" data-a="finrev">Continuer</a>`;
  let corps;
  if (c.g === "q") { rv.c ||= melange([0,1,2]); corps = `<div class="ch">${rv.c.map(i => `<button ${rv.vu ? "disabled" : `data-a="rcoche" data-k="${i}"`} aria-pressed="${rv.s === i}" class="${rv.vu ? i === 0 ? "ok" : rv.s === i ? "ko" : "" : ""}">${esc(c.c[i])}</button>`).join("")}</div>${rv.vu ? `<p>${esc(c.x)}</p>` : `<div class="rang"><button class="btn b" data-a="rvalide" data-k="1" ${rv.s == null ? "disabled" : ""}>Je suis sûr</button><button class="btn" data-a="rvalide" data-k="0" ${rv.s == null ? "disabled" : ""}>J'hésite</button></div>`}`; }
  else if (c.g === "v") corps = rv.vu ? `<p class="bloc ciel"><span class="gras">${esc(c.r)}</span></p><p class="gras" style="color:var(--${rv.b ? "ok" : "ko"})">${rv.b ? "Juste." : `Tu avais écrit : ${esc(rv.e || "rien")}`}</p>${rv.b ? "" : `<button class="lien" data-a="compte">Ma réponse était bonne, compte-la</button>`}` : `<form data-f="mot"><input type="text" id="mot" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Quel est ce mot ?" aria-label="Quel est ce mot ?"><p class="mut pt" style="padding:8px 0">${plat(c.r).length} lettres, commence par « ${esc(c.r[0].toUpperCase())} »</p><button class="btn p">Vérifier</button></form>`;
  else corps = rv.vu ? `<p class="bloc ciel">${esc(c.r)}</p><p>Ta réponse disait-elle l'essentiel ?</p><div class="rang"><button class="btn b" data-a="rauto" data-k="1">Oui, je savais</button><button class="btn" data-a="rauto" data-k="0">Pas vraiment</button></div>` : `<p class="mut">Réponds à voix haute, puis regarde.</p><button class="btn p" data-a="rvoir">Voir la réponse</button>`;
  return `<header><div class="rang entre"><span class="puce">${DN[c.t.d]}</span><span class="gras">${rv.i+1} / ${rv.l.length}</span></div>${barre(rv.i, rv.l.length)}</header><section><p class="mut pt">${esc(c.t.t)}</p><h2>${esc(c.q)}</h2>${corps}${rv.vu && c.g !== "o" ? `<button class="btn p l" data-a="rsuite">Suivante</button>` : ""}</section><button class="lien" data-a="arret">Arrêter ici</button>`;
}
function rnote(ok, sur) { rv.b = ok; rv.sur = sur; }
function rsuite() { const k = rv.l[rv.i]; note(k, rv.b, rv.sur); if (rv.b) rv.ok++; Object.assign(rv, {i:rv.i+1, c:null, vu:false, s:null, b:null, sur:null, e:""}); if (rv.i >= rv.l.length) S.dos[jour()] = 1; garde(); verifNiveau(); rendu(); }

/* ---------- Test de niveau : 9 séries de 24 questions différentes ---------- */
// Un thème de chaque domaine à tour de rôle : la liste change de couleur à chaque ligne.
const ROND = [0,1,2,3,4,5].flatMap(i => DOM.map(([d]) => T.filter(t => t.d === d)[i]));
const serie = f => DOM.flatMap(([d]) => { const x = T.filter(t => t.d === d), l = []; for (let i = 0; i < 18; i++) l.push([x[i%6].id, Math.floor(i/6)]); return [l[2*f], l[2*f+1]]; });
function vTest() {
  const e = S.te;
  if (!e) { const d = S.tests.at(-1); return `<header><a class="lien" href="#profil">Retour</a><h1>Test de niveau</h1></header><section class="bloc ciel"><p>24 questions, 2 par domaine, environ 6 minutes. Chaque test utilise des questions différentes, pour ne pas mesurer seulement ta mémoire du test précédent.</p><p class="gras">Ne cherche rien et ne devine pas : choisis « Je ne sais pas » si c'est le cas.</p><button class="btn p l" data-a="test">Commencer</button></section>${d ? `<p>Dernier résultat : ${d.ok} sur 24, le ${dateFr(jour(new Date(d.t)))}. Refais-le environ tous les 30 jours.</p>` : ""}`; }
  const l = serie(e.f), i = e.r.length;
  if (i >= 24) { const d = S.tests.at(-1), a = S.tests[0]; return `<header><h1>${d.ok} sur 24</h1><p>${S.tests.length > 1 ? `Ton premier test : ${a.ok} sur 24. Écart : ${d.ok-a.ok >= 0 ? "+" : ""}${d.ok-a.ok}.` : "C'est ton point de départ. Un score bas est normal : ces questions couvrent tout ce que tu vas apprendre."}</p></header><section><h2>Par domaine</h2>${DOM.map(([k, n]) => `<div class="dom" style="${monde(k)}"><span>${n}</span>${barre(d.d[k]||0, 2)}<span class="gras">${d.d[k]||0} / 2</span></div>`).join("")}</section><p class="mut">Les corrections ne sont pas affichées : tu verras ces questions dans les thèmes.</p><a class="btn p l" href="#aujourdhui" data-a="fintest">Continuer</a>`; }
  const [id, n] = l[i], x = PAR[id].q[n]; e.c ||= melange([1,2,3]);
  return `<header><div class="rang entre"><span class="puce">${DN[PAR[id].d]}</span><span class="gras">${i+1} / 24</span></div>${barre(i, 24)}</header><section><h2>${esc(x[0])}</h2><div class="ch">${e.c.map(c => `<button data-a="trep" data-k="${c}">${esc(x[c])}</button>`).join("")}<button data-a="trep" data-k="0">Je ne sais pas</button></div></section>`;
}

/* ---------- Thèmes et œuvres ---------- */
let fT = "tous", cT = "", fO = "tous", cO = "", choix = false;
const filtres = (a, l, v) => `<div class="filtres" role="group" aria-label="Filtres">${l.map(([k, n]) => `<button data-a="${a}" data-k="${k}" aria-pressed="${v === k}">${n}</button>`).join("")}</div>`;
function listeT() {
  const c = plat(cT), l = ROND.filter(t => (fT === "tous" || fT === "faits" && S.th[t.id]?.fin || fT === "reste" && !S.th[t.id]?.fin || fT === "fav" && S.fav[t.id]?.on || t.d === fT) && (!c || plat(t.t + t.acc + DN[t.d] + t.v.map(v => v[0]).join("")).includes(c)));
  return l.length ? l.map(t => { const x = `class="tuile" style="${monde(t.d)}"`, y = `${dessin(t.d)}<strong>${esc(t.t)}</strong><small>${FORM[t.f]}, ${t.min} min</small>`; return `<div class="carte" style="${monde(t.d)}">${choix ? `<button ${x} data-a="prend" data-k="${t.id}">${y}</button>` : `<a ${x} href="#t-${t.id}">${y}</a>`}${etoile(t.id, t.t)}${S.th[t.id]?.fin ? '<span class="fait">Fait</span>' : ""}</div>`; }).join("") : `<p>Aucun thème ici. ${fT === "fav" ? "Touche l'étoile d'un thème pour l'ajouter." : ""}</p>`;
}
const vThemes = () => `<header><h1>${choix ? "Choisis ton thème" : `${T.length} thèmes`}</h1><p class="mut">${choix ? "Ton joker est utilisé quand tu touches un thème." : `${pl(mesures().themes,"terminé")}. Touche l'étoile pour garder un favori.`}</p><input type="search" id="cT" value="${esc(cT)}" placeholder="Chercher un thème ou un mot" aria-label="Chercher un thème"></header>${filtres("fT", [["tous","Tous"],["reste","À faire"],["faits","Faits"],["fav","Favoris"], ...DOM], fT)}<div class="liste grille" id="lT">${listeT()}</div>`;
const OE = []; { const vus = new Set(); for (const t of ROND) for (const o of t.l) { const k = o[0]+o[1]; if (!vus.has(k)) { vus.add(k); OE.push([o, t]); } } }
function listeO() {
  const c = plat(cO), l = OE.filter(([o, t]) => { const k = o[0]+":"+o[1]; return (fO === "tous" || fO === o[0] || fO === "n"+o[4] || fO === "lib" && /[Gg]ratuit/.test(o[3]) || fO === "fav" && S.fav[k]?.on || fO === "vu" && S.oeu[k]?.vu) && (!c || plat(o[1]+o[2]+DN[t.d]).includes(c)); });
  return l.length ? l.map(([o, t]) => oeuvre(o, t)).join("") : `<p class="mut" style="padding:16px 0">Aucune œuvre ici.</p>`;
}
const seg = v => `<div class="seg" role="group" aria-label="Bibliothèque">${[["oeuvres","Œuvres"],["figures","Figures"],["methodes","Méthodes"]].map(([k, n]) => `<a href="#${k}" ${k === v ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</div>`;
const vOeuvres = () => `<header>${seg("oeuvres")}<h1>${OE.length} œuvres à connaître</h1><p class="mut">Commence par « Facile ». « Avis des gens » ouvre les critiques de SensCritique.</p><input type="search" id="cO" value="${esc(cO)}" placeholder="Titre ou auteur" aria-label="Chercher une œuvre"></header>${filtres("fO", [["tous","Tout"],["n1","Facile"],["livre","Livres"],["film","Films"],["lib","Gratuits"],["fav","Favoris"],["vu","Lus et vus"],["n2","Moyen"],["n3","Exigeant"]], fO)}<div class="liste" id="lO">${listeO()}</div>`;

/* ---------- Figures ---------- */
let fF = "tous";
const ini = f => { const l = f.n.replace(/\(.*/, "").split(/[ -]+/).filter(w => /^[A-ZÀ-Ý]/.test(w)); return l.length > 1 ? l[0][0] + l.at(-1)[0] : f.n.slice(0, 2); };
const ans = ([a, b]) => a < 0 ? `${-a} à ${-b} av. J.-C.` : b ? `${a} à ${b}` : `${a}`;
const vie = f => f.y[1] ? ans(f.y) : `depuis ${f.y[0]}`;
const vFigures = () => `<header>${seg("figures")}<h1>${FI.length} figures à connaître</h1><p class="mut">Pour chacune : son idée, ce que tu peux lui prendre, par où commencer.</p></header>${filtres("fF", [["tous","Toutes"],["fav","Favoris"], ...Object.entries(GROUPES).map(([k, [n]]) => [k, n])], fF)}<div class="liste grille">${FI.filter(f => fF === "tous" || f.g === fF || fF === "fav" && S.fav["f-"+f.id]?.on).map(f => `<div class="carte fig" style="${monde(GROUPES[f.g][1])}"><a class="tuile" href="#f-${f.id}"><span class="mono" aria-hidden="true">${ini(f)}</span><strong>${esc(f.n)}</strong><small>${vie(f)}</small></a>${etoile("f-"+f.id, f.n)}${S.cartes["f-"+f.id+":o0"] ? '<span class="fait">En révision</span>' : ""}</div>`).join("") || `<p>Aucune figure ici. Touche l'étoile d'une figure pour l'ajouter.</p>`}</div>`;
function vFigure(id) {
  const f = FIG[id]; if (!f) return `<p>Cette figure n'existe pas.</p>`; const k = "f-"+id+":o0", c = S.cartes[k];
  return `<header class="fg"><span class="mono" aria-hidden="true">${ini(f)}</span><div class="rang entre"><a class="lien" href="#figures">Retour</a>${etoile("f-"+id, f.n)}</div><p class="gras">${GROUPES[f.g][0]}, ${vie(f)}</p><h1>${esc(f.n)}</h1></header><section><h2>Son idée</h2><p>${esc(f.i)}</p></section><section class="bloc ciel"><h2>À lui prendre</h2><p>${esc(f.a)}</p></section><section><h2>Par où commencer</h2><p>${esc(f.o)}</p>${ressource(["wiki", f.n, "Wikipédia", wiki(f.w || f.n)])}</section><section><h2>Pour t'en souvenir</h2><p>${esc(f.q[0])}</p>${c ? `<p class="gras" style="color:var(--ok)">Dans tes révisions, prochaine fois le ${dateFr(c.d)}.</p>` : `<button class="btn p l" data-a="figrev" data-k="${id}">Ajouter à mes révisions</button>`}</section>`;
}

/* ---------- Méthodes ---------- */
const PRV = ["","Preuves partagées","Preuves moyennes","Bonnes preuves","Preuves très solides"], VRD = {3:["Solide","ok"],2:["Plausible","mo"],0:["Faux","ko"]};
const jauge = p => `<span class="jauge" role="img" aria-label="${PRV[p]}">${[1,2,3,4].map(i => `<i class="${i <= p ? "a" : ""}"></i>`).join("")}</span>`;
const lk = (t, u) => `<p class="pt"><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></p>`;
let dm = null, dmT;
function defi() {
  const b = S.defi, m = x => b[x]?.length ? `${Math.max(...b[x])} sur 10` : "pas encore fait";
  if (!dm) return `<section class="bloc" id="defi"><h2>Le défi des 10 mots</h2><p>45 secondes pour retenir 10 mots dans l'ordre. Fais-le une fois normalement, puis une fois avec le palais de mémoire.</p><p class="gras">Sans méthode : ${m("sans")}. Avec le palais : ${m("avec")}.</p><div class="rang"><button class="btn p s" data-a="defi" data-k="sans">Sans méthode</button><button class="btn s" data-a="defi" data-k="avec">Avec le palais</button></div></section>`;
  if (dm.e === 0) return `<section class="bloc" id="defi"><div class="rang entre"><h2>Retiens-les dans l'ordre</h2><span class="num" style="font-size:28px;font-weight:800" id="dmT">${Math.max(0, Math.ceil((dm.fin-Date.now())/1000))}</span></div>${dm.k === "avec" ? "<p>Place chaque mot à un endroit de chez toi, dans l'ordre où tu marches : porte, couloir, canapé… Plus l'image est bizarre, mieux c'est.</p>" : ""}<ol class="mots10">${dm.l.map(w => `<li>${w}</li>`).join("")}</ol><button class="btn p s" data-a="defi2">Je suis prêt</button></section>`;
  if (dm.e === 1) return `<section class="bloc" id="defi"><h2>Écris-les dans l'ordre</h2><textarea id="dmx" placeholder="Un mot par ligne" autocapitalize="off" aria-label="Les 10 mots"></textarea><button class="btn p s" data-a="defi3">Corriger</button></section>`;
  return `<section class="bloc" id="defi"><h2>${dm.ok} sur 10 à la bonne place</h2><p>${dm.nb} mots retrouvés en tout. Il fallait : ${dm.l.join(", ")}.</p><button class="btn p s" data-a="defi0">Recommencer</button></section>`;
}
const majDefi = () => { const o = $("#defi"); if (o) { o.outerHTML = defi(); typo($("#defi")); } };
const vMethodes = () => `<header>${seg("methodes")}<h1>Apprendre à apprendre</h1><p class="mut">12 méthodes classées par solidité des preuves. L'appli t'en propose une à chaque séance.</p></header>
<section><div class="liste">${[...ME].sort((a, b) => b.p - a.p).map(x => `<details class="met"><summary><span>${esc(x.n)}<span class="mut pt" style="display:block;font-weight:500">${esc(x.r)}</span></span>${jauge(x.p)}</summary><ol class="et3">${x.e.map(e => `<li>${esc(e)}</li>`).join("")}</ol><p>${esc(x.x)}</p><p><span class="gras">Limite.</span> ${esc(x.l)}</p><p class="pt"><span class="gras">${PRV[x.p]}.</span> <a href="${x.s[1]}" target="_blank" rel="noopener">${esc(x.s[0])}</a></p></details>`).join("")}</div></section>
${defi()}
<section><h2>Ce qui bloque les gens</h2><p>Quatre plaintes lues en ligne, et la réponse de l'appli.</p><div class="liste">${BLOCAGES.map(([a, b, s, u]) => `<div class="gens"><h3>${esc(a)}</h3><p>${esc(b)}</p>${lk(s, u)}</div>`).join("")}</div></section>
<section><h2>Ce que conseillent les gens en ligne</h2><p>Les conseils les plus partagés, comparés aux études.</p><div class="liste">${RESEAUX.map(x => `<div class="gens"><span class="vd ${VRD[x.v][1]}">${VRD[x.v][0]}</span><h3>${esc(x.c)}</h3><p>${esc(x.t)}</p>${lk(x.o, x.u)}</div>`).join("")}</div></section>
<section><h2>Des vidéos très vues sur le sujet</h2>${VIDEOS.map(ressource).join("")}</section>
<section><h2>Trois idées fausses</h2><div class="liste">${MYTHES.map(([a, b, s, u]) => `<div class="gens"><h3>${esc(a)}</h3><p>${esc(b)}</p>${lk(s, u)}</div>`).join("")}</div></section>
<section><h2>Ce qui rend vraiment plus intelligent</h2><p>Ton QI bouge peu. Ce que tu sais, tes mots, ta mémoire et ta façon de raisonner bougent beaucoup.</p><div class="liste">${E.map(([a, b, c, s, u]) => `<details class="met"><summary><span>${a}</span></summary><p>${b}</p><p><span class="gras">Dans l'appli.</span> ${c}</p>${lk(s, u)}</details>`).join("")}</div></section>
<section><h2>D'où viennent les paliers ?</h2><p>Les mesures sont réelles : temps, bonnes réponses, oublis, textes. Les seuils (Bronze, Argent, Or…) sont un choix, réglé pour 20 minutes par jour. Aucune étude ne dit qu'un palier vaut un nombre de points de QI.</p></section>`;

/* ---------- Test de raisonnement ---------- */
const LIMITE = 20; let rzl = null, rzv = false, rzT;
const questions = g => rzl?.g === g ? rzl.l : (rzl = {g, l:raisonnement(g)}).l;
const hasard = l => l.reduce((a, x) => a + 1/x.c.length, 0);
const vraiQI = `<section><h2>Et un vrai QI ?</h2><p>Un QI compare ta note à celle d'un large groupe testé dans les mêmes conditions. Aucune appli ne peut le faire honnêtement, celle-ci non plus. Deux vraies options :</p>${[["article","Test surveillé de Mensa France","50 € sur les séances affichées, tarif réduit avant 26 ans","https://www.mensa.fr/","décembre 2026"],["article","Pré-test gratuit de Mensa France","Pour voir à quoi ça ressemble","https://www.mensa.fr/autotest",""]].map(ressource).join("")}<p>Le bilan complet (tests de Wechsler, comme la WAIS) se passe chez un psychologue. Il coûte souvent de 150 à 300 €. Utile pour une vraie question de santé ou d'école, pas pour la curiosité.</p></section>`;
function vRaison() {
  const e = S.rz, d = S.rais.at(-1), a = S.rais[0];
  if (!e) return `<header><a class="lien" href="#profil">Retour</a><h1>Test de raisonnement</h1><p>24 questions, ${LIMITE} minutes au plus. Matrices, suites, logique et rotations : les familles de questions qu'on trouve dans les tests de QI.</p></header><section><p>Prends un endroit calme, une feuille, et ne reviens pas en arrière. Les questions sont nouvelles à chaque fois.</p><button class="btn p l" data-a="rz">Commencer</button>${d ? `<p>Dernier résultat : ${d.ok} sur 24, le ${dateFr(jour(new Date(d.t)))}. Premier : ${a.ok} sur 24.</p>` : ""}</section><section class="bloc"><h2>Ce que ton score veut dire</h2><p>C'est un score brut, à comparer seulement avec toi-même. Le 2e passage monte souvent un peu par simple habitude : compare plutôt à partir du 2e, à un mois d'intervalle.</p></section>${vraiQI}`;
  const l = questions(e.g), i = e.r.length;
  if (e.fini) return `<header><a class="lien" href="#profil" data-a="rzfin">Fermer</a><h1>${d.ok} sur 24</h1><p>En ${duree(d.ms)}. Au hasard, on obtient environ ${nb(hasard(l))} sur 24.${S.rais.length > 1 ? ` Ton premier test : ${a.ok}.` : ""}</p></header><section><h2>Par famille</h2>${Object.entries(FAM).map(([k, n]) => `<div class="dom"><span>${n}</span>${barre(d.f[k]||0, 6)}<span class="gras">${d.f[k]||0} / 6</span></div>`).join("")}</section><section><h2>Corrections</h2>${l.map((x, n) => `<details class="met"><summary><span><span class="${e.r[n] === x.ok ? "bon" : "mal"}">${e.r[n] === x.ok ? "Juste" : e.r[n] == null || e.r[n] < 0 ? "Sans réponse" : "Faux"}</span> ${n+1}. ${FAM[x.f]}</span></summary><p class="gras">${esc(x.q)}</p>${x.fig}<div class="choix g${x.g}">${x.c.map((c, j) => `<span class="${j === x.ok ? "ok" : j === e.r[n] ? "ko" : ""}">${c}</span>`).join("")}</div><p>${esc(x.x)}</p></details>`).join("")}</section>${vraiQI}`;
  const x = l[i];
  return `<header><div class="rang entre"><span class="puce">${FAM[x.f]}</span><span class="gras">${i+1} / 24, <span id="rzT">${duree(e.d + LIMITE*6e4 - Date.now())}</span></span></div>${barre(i, 24)}</header><section class="rz"><h2>${esc(x.q)}</h2>${x.fig}<div class="choix g${x.g}">${x.c.map((c, j) => `<button data-a="rzr" data-k="${j}" aria-label="Réponse ${j+1}${/^</.test(c) ? "" : " : " + esc(c)}">${c}</button>`).join("")}</div><button class="lien" data-a="rzr" data-k="-1">Je ne sais pas</button></section>`;
}
function finRz() { const e = S.rz; if (!e || e.fini) return; const l = questions(e.g), f = {}; let ok = 0; l.forEach((x, i) => { if (e.r[i] === x.ok) { ok++; f[x.f] = (f[x.f]||0)+1; } }); e.fini = true; S.rais.push({t:Date.now(), ok, f, ms:Math.min(Date.now()-e.d, LIMITE*6e4)}); garde(); if (route() === "raison") { rendu(); scrollTo(0, 0); } }
setInterval(() => { const e = S.rz; if (e && !e.fini) { const r = e.d + LIMITE*6e4 - Date.now(); if (r <= 0) finRz(); else { const c = $("#rzT"); if (c) c.textContent = duree(r); } } if (dm?.e === 0) { const c = $("#dmT"), r = Math.ceil((dm.fin-Date.now())/1000); if (r <= 0) { dm.e = 1; majDefi(); } else if (c) c.textContent = r; } }, 500);

/* ---------- Profil ---------- */
function courbe() {
  const t = S.tests; if (!t.length) return `<p>Aucun test pour l'instant. <a href="#test">Faire le premier</a>, en 6 minutes.</p>`;
  const W = 340, H = 150, x = i => t.length === 1 ? W/2 : 24 + i*(W-48)/(t.length-1), y = v => H-26 - v/24*(H-56);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:560px" role="img" aria-label="Scores des tests : ${t.map(z => z.ok + " sur 24").join(", ")}"><path d="M10 ${y(0)}H${W-10}" stroke="#ddd7e5" stroke-width="1.500"/><polyline points="${t.map((z, i) => x(i)+","+y(z.ok)).join(" ")}" fill="none" stroke="#2b1045" stroke-width="4" stroke-linejoin="round"/>${t.map((z, i) => `<circle cx="${x(i)}" cy="${y(z.ok)}" r="6" fill="#ff4b33" stroke="#2b1045" stroke-width="3"/>${t.length < 7 || i === 0 || i === t.length-1 ? `<text x="${x(i)}" y="${y(z.ok)-13}" text-anchor="middle" font-size="15" font-weight="700">${z.ok}</text><text x="${x(i)}" y="${H-7}" text-anchor="middle" font-size="13" fill="#665673">${dateFr(jour(new Date(z.t)))}</text>` : ""}`).join("")}</svg><p class="pt mut">Bonnes réponses sur 24, avec des questions différentes à chaque test.</p>`;
}
let razP = false;
function vProfil() {
  const e = mesures(), i = niveau(e), s = NIV[i+1], a = S.tests[0], d = S.tests.at(-1);
  const cd = s ? Object.entries(s.x).map(([k, v]) => { const ok = e[k] >= v, u = NOM[k][1], dc = k === "clarte" || k === "heures" ? 1 : 0; return `<div class="cond"><div><span>${NOM[k][0]}</span><span class="gras" style="white-space:nowrap;flex:none;${ok ? "color:var(--ok)" : ""}">${nb(Math.floor(e[k]*10)/10, dc)} / ${v}${u}</span></div>${barre(e[k], v, ok ? "v" : "")}</div>`; }).join("") : "";
  const verdict = !d ? "Pas encore mesurable : fais ton test de départ." : S.tests.length < 2 ? "Trop tôt pour le dire. Il faut un deuxième test, dans environ 30 jours." : d.ok-a.ok >= 5 ? `Tes connaissances ont nettement progressé : ${a.ok} puis ${d.ok} sur 24.` : d.ok > a.ok ? `Léger mieux : ${a.ok} puis ${d.ok} sur 24. Un écart de moins de 5 points peut encore venir du hasard.` : `Pas de progrès mesuré pour l'instant : ${a.ok} puis ${d.ok} sur 24. Mise sur les révisions.`;
  return `<header class="niv">${medaille(i)}<div><h1>${NIV[i].n}</h1><p>${pl(e.themes,"thème")}, ${nb(e.heures,1)} h d'étude</p></div></header>
  <div class="rampe">${NIV.map((z, n) => `<div class="${n <= i ? "a" : ""}">${medaille(n,"")}<span>${z.n}</span></div>`).join("")}</div>
  ${s ? `<section class="bloc"><h2>Pour passer ${s.n}</h2><p class="mut pt">Il faut remplir toutes les conditions. À 20 min par jour : ${s.d} depuis le début (estimation).</p>${cd}</section>` : `<section class="bloc ciel"><h2>Palier suprême atteint</h2><p>Garde-le : si tu oublies, tes savoirs solides baissent et le niveau aussi.</p></section>`}
  <section><h2>Suis-je plus intelligent ?</h2><p class="gras">${verdict}</p>${courbe()}<a class="btn" href="#test">${d ? "Refaire un test" : "Faire le test"}</a>
  <p>Cette appli mesure ce que tu sais, ce que tu retiens, ta clarté et si tu juges bien ce que tu sais. Elle ne donne pas de QI : aucune appli ne peut le faire honnêtement.</p></section>
  <section class="bloc"><h2>Ton raisonnement</h2><p>${S.rais.length ? `Dernier test : ${S.rais.at(-1).ok} sur 24. Premier : ${S.rais[0].ok} sur 24.` : "Matrices, suites, logique, rotations : 24 questions en 20 minutes, nouvelles à chaque fois."}</p><a class="btn p" href="#raison">${S.rz && !S.rz.fini ? "Reprendre le test" : S.rais.length ? "Refaire le test" : "Faire le test"}</a></section>
  <section><h2>Tes chiffres</h2><div class="tuiles"><div><span class="num">${e.n ? nb(100*e.k/e.n) + " %" : "–"}</span>retenu après 7 jours ou plus${e.n && e.n < 20 ? ` (${e.n} réponses, encore fragile)` : ""}</div><div><span class="num">${e.solides}</span>savoirs solides sur ${TOTAL}</div><div><span class="num">${e.sn ? nb(100*(Object.values(S.cartes).reduce((x, c) => x+c.s[1], 0))/e.sn) + " %" : "–"}</span>de justesse quand tu te dis sûr</div><div><span class="num">${e.avis ? nb(e.clarte,1) : "–"}</span>${e.avis ? `clarté sur 5, selon ${pl(e.avis,"proche")}` : "aucun avis de proche"}</div></div>
  <div class="cond"><div><span>Équivalent d'une année de collège (environ 900 h de cours)</span><span class="gras" style="white-space:nowrap;flex:none">${nb(e.heures/9,1)} %</span></div>${barre(e.heures, 900)}</div></section>
  <section><h2>Domaine par domaine</h2>${DOM.map(([k, n]) => `<div class="dom" style="${monde(k)}"><span>${n}</span>${barre(e.dom[k]||0, 6)}<span class="gras">${e.dom[k]||0} / 6</span></div>`).join("")}</section>
  <a class="res" href="#methodes">${ic("oe")}<span><span class="gras">Ce qui rend vraiment plus intelligent</span><small>Les études, et comment l'appli les utilise</small></span>${ic("va")}</a>
  <a class="res" href="#capitaux">${ic("article")}<span><span class="gras">Se renseigner : les 4 capitaux</span><small>Culturel, social, économique, symbolique</small></span>${ic("va")}</a>
  <section><h2>Réglages</h2><p>Ton moment : ${S.plan ? esc(S.plan) : "pas encore choisi"}. <a href="#moment">Changer</a></p><p>Temps par jour</p><div class="filtres" style="margin:0;padding:0" role="group" aria-label="Temps par jour">${[10,15,20,30].map(n => `<button data-a="budget" data-k="${n}" aria-pressed="${S.budget === n}">${n} min</button>`).join("")}</div>
  <p>Tes progrès restent dans ce téléphone : personne d'autre ne les voit. ${S.sauv ? `Dernière sauvegarde : ${dateFr(S.sauv)}.` : "Aucune sauvegarde pour l'instant."}</p><div class="rang"><button class="btn s b" data-a="exporte">Sauvegarder dans un fichier</button><label class="btn s">Reprendre un fichier<input type="file" id="imp" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div><button class="lien" style="color:var(--ko)" data-a="raz">${razP ? "Toucher encore pour tout effacer" : "Tout remettre à zéro"}</button></section>`;
}
const E = [
 ["Continuer à apprendre","C'est le levier le mieux prouvé. Sur 42 jeux de données et plus de 600 000 personnes, chaque année d'études ajoute environ 1 à 5 points de QI.","Un thème par séance, dans 12 domaines.","Ritchie et Tucker-Drob, 2018","https://pubmed.ncbi.nlm.nih.gov/29911926/"],
 ["Se tester au lieu de relire","Une semaine après, des étudiants testés retenaient 61 % d'un texte, contre 40 % pour ceux qui l'avaient seulement relu.","L'étape « De mémoire », le quiz et « Voir la réponse ».","Roediger et Karpicke, 2006","https://pubmed.ncbi.nlm.nih.gov/16507066/"],
 ["Espacer les révisions","Revoir en plusieurs fois bat nettement tout revoir d'un coup, d'après une synthèse de 29 études.","Les cartes à 1, 3, 7, 16, 35, 75 jours.","Latimier et ses collègues, 2021","https://link.springer.com/10.1007/s10648-020-09572-8"],
 ["Lire","Les gens qui lisent beaucoup ont plus de vocabulaire et de culture, même à capacités comparables. C'est un lien, pas une preuve absolue de cause.","Des livres dans chaque thème, classés du facile à l'exigeant.","Stanovich et Cunningham, 1992","https://link.springer.com/content/pdf/10.3758/BF03208254.pdf"],
 ["Dormir","Une nuit blanche avant d'apprendre gêne nettement la mémoire. Après, elle gêne aussi, mais moins.","À toi de jouer : une séance courte vaut mieux qu'une nuit raccourcie.","Newbury et ses collègues, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"],
 ["Couper internet sur le téléphone","467 personnes ont bloqué internet sur leur téléphone pendant 2 semaines : leur attention et leur moral se sont améliorés.","Mets le téléphone en mode avion pour ta lecture. 20 minutes suffisent pour commencer.","Castelo et ses collègues, 2025","https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017"],
 ["Tenir environ deux mois","Dans les études qui l'ont mesuré, une habitude de santé met en général 59 à 66 jours à s'installer, parfois bien plus.","Un moment fixe, et la version 5 minutes les mauvais jours.","Singh et ses collègues, 2024","https://pubmed.ncbi.nlm.nih.gov/39685110/"],
 ["Bouger","Sur 2 724 essais et 258 279 personnes, l'exercice améliore un peu à modérément les capacités de réflexion, la mémoire et le contrôle de soi.","Écoute les podcasts en marchant.","Singh et ses collègues, 2025","https://pubmed.ncbi.nlm.nih.gov/40049759/"],
 ["Se servir de l'IA comme d'un prof","Près de 1 000 lycéens ont travaillé avec une IA. Sans garde-fous, ils ont fait 17 % de moins à l'examen sans elle.","Tu écris d'abord, l'IA corrige ensuite. Jamais l'inverse.","Bastani et ses collègues, 2025","https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/"]];

/* ---------- Textes à copier pour l'IA ---------- */
const base = t => `Thème : ${t.t}\nNotes de cours : ${t.n}\nQuestion : ${t.deb[0]}`;
const colle = async x => { try { await navigator.clipboard.writeText(x); return true; } catch { dit("Copie impossible ici."); return false; } };

/* ---------- Affichage ---------- */
// Typographie française : espaces insécables et apostrophes courbes.
function typo(z) { const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.parentNode.nodeName === "TEXTAREA") continue; const x = n.data.replace(/ ([:;!?»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\p{L})'/gu, "$1’"); if (x !== n.data) n.data = x; } }
const route = () => decodeURIComponent(location.hash.slice(1)) || "aujourdhui";
const ONG = [["aujourdhui","Tirage","tirage"],["revisions","Révisions","rev"],["themes","Thèmes","th"],["oeuvres","Biblio","oe"],["profil","Profil","pr"]];
let der = "";
function peint(r) {
  const t = r === "aujourdhui" ? S.cur && PAR[S.cur] : r.startsWith("t-") ? PAR[r.slice(2)] : rv ? rv.l[rv.i] && carte(rv.l[rv.i])?.t : r === "test" && S.te && S.te.r.length < 24 ? PAR[serie(S.te.f)[S.te.r.length][0]] : null;
  const w = MONDES[r.startsWith("f-") && FIG[r.slice(2)] ? GROUPES[FIG[r.slice(2)].g][1] : t ? t.d : "nuit"], z = document.documentElement.style;
  for (const k in w) z.setProperty("--" + k, w[k]); document.body.classList.toggle("plein", r === "aujourdhui"); document.body.classList.toggle("accueil", r === "aujourdhui" && !t); $("meta[name=theme-color]").content = w.c;
}
function rendu() {
  const r = route(), o = r.startsWith("t-") ? S.cur === r.slice(2) ? "aujourdhui" : "themes" : r === "livre" || r === "moment" ? "aujourdhui" : r === "raison" || r === "test" || r === "capitaux" ? "profil" : r === "figures" || r === "methodes" || r === "science" || r.startsWith("f-") ? "oeuvres" : r, haut = r !== der; der = r; peint(r); const y = scrollY, op = [...document.querySelectorAll("details")].map(d => d.open);
  m.innerHTML = r.startsWith("t-") ? vTheme(r.slice(2)) : r === "revisions" ? vRev() : r === "themes" ? vThemes() : r === "oeuvres" ? vOeuvres() : r === "profil" ? vProfil() : r === "livre" ? vLivre() : r === "moment" ? vMoment() : r === "capitaux" ? vCapitaux() : r === "raison" ? vRaison() : r === "figures" ? vFigures() : r.startsWith("f-") ? vFigure(r.slice(2)) : r === "methodes" || r === "science" ? vMethodes() : r === "test" ? vTest() : vJour();
  const nd = dues().length; nav.innerHTML = ONG.map(([k, n, i]) => `<a href="#${k}" ${o === k ? 'aria-current="page"' : ""}>${ic(i)}<span>${n}</span>${k === "revisions" && nd ? `<b aria-label="${nd} à revoir">${nd > 99 ? "99+" : nd}</b>` : ""}</a>`).join("");
  typo(m);
  if (haut) scrollTo(0, 0); else { document.querySelectorAll("details").forEach((d, i) => { if (op.length === document.querySelectorAll("details").length) d.open = op[i]; }); scrollTo(0, y); }
}
const suite = id => { const h = th(id); h.e++; q = null; touche(id); rendu(); scrollTo(0, 0); };
const A = {
  lance, joker() { choix = true; fT = "reste"; location.hash = "themes"; },
  prend(k) { S.joker = semaine(); choix = false; fT = "tous"; montre = false; choisis(k); location.hash = "aujourdhui"; dit("Joker utilisé."); },
  passe() { S.passe = jour() + "|" + S.cur; delete th(S.cur).ch; S.cur = null; montre = false; garde(); rendu(); },
  fav(k) { S.fav[k] = {on:!S.fav[k]?.on, u:Date.now()}; garde(); document.querySelectorAll(".et").forEach(b => { if (b.dataset.k === k) b.setAttribute("aria-pressed", S.fav[k].on); }); },
  avant(k) { q.r.push(+k); if (++q.i < 3) { q.c = melange([1,2,3]); rendu(); } else { th(q.id).av = q.r.filter(x => x === 1).length; suite(q.id); } },
  pas() { const id = S.cur; if (th(id).ch) A.stop(); if (th(id).e === 2 && mots(th(id).txt) < 5) return dit("Écris au moins une phrase : c'est ce qui fait retenir."); suite(id); },
  chrono() { th(S.cur).ch = Date.now(); touche(S.cur); rendu(); },
  stop() { const h = th(S.cur), t = PAR[S.cur], v = (Date.now()-h.ch)/6e4, max = Math.max(45, t.min*1.3), n = Math.min(v, max); delete h.ch; h.mi = Math.round(((h.mi||0)+n)*10)/10; ajoute(n); touche(S.cur); verifNiveau(); rendu(); if (v > max) dit(`Chrono oublié ? J'ai compté ${nb(max)} min.`, 4000); },
  coche(k) { q.s = +k; rendu(); }, valide(k) { q.vu = true; q.r.push(q.s === 1); note(q.id+":q"+q.i, q.s === 1, +k === 1); garde(); rendu(); },
  qsuite() { Object.assign(q, {i:q.i+1, vu:false, s:null, c:melange([1,2,3])}); rendu(); scrollTo(0, 0); }, voir() { q.vu = true; rendu(); },
  auto(k) { note(q.id+":o"+(q.i-3), k === "1", null); if (q.i < 4) return A.qsuite(); const id = q.id; PAR[id].v.forEach((_, n) => S.cartes[id+":v"+n] || note(id+":v"+n, true, null)); th(id).ap = q.r.filter(Boolean).length; cop = ""; camps = false; suite(id); },
  camps() { camps = true; rendu(); },
  async copie(k) {
    const t = PAR[S.cur], x = th(S.cur).deb || ""; if (mots(x) < 8) return dit("Écris d'abord ton avis, au moins 8 mots.");
    const c = k === "c" ? `Tu es un professeur exigeant et bienveillant. Corrige mon texte en français simple. Ne me flatte pas et ne juge pas mon opinion. Donne : une note sur 5 pour la clarté, la justesse et le vocabulaire ; un vrai point fort ; 3 corrections précises ; mon idée mieux écrite en 3 phrases ; un mot utile à retenir.` : `Joue mon adversaire dans un débat d'entraînement. Prends le meilleur camp opposé au mien, sans insulte, avec des faits sûrs. Si je fais un faux argument ou une erreur, dis-le. 70 mots au plus par réponse, et finis par une question. Après ma 4e réponse, arrête et donne-moi mon meilleur argument, mon point le plus faible et une phrase que j'aurais pu dire. Ne me flatte pas.`;
    if (await colle(`${c}\n\n${base(t)}\n\nMon texte :\n${x}`)) { cop = k; rendu(); }
  },
  proche(k) { th(S.cur).pr = +k; touche(S.cur); rendu(); },
  fini() { const id = S.cur, h = th(id); h.fin = jour(); h.e = 0; S.cur = null; montre = false; touche(id); verifNiveau(); location.hash = "t-" + id; rendu(); scrollTo(0, 0); dit(`Séance terminée. ${nb(S.min[jour()]||0)} min aujourd'hui.`); },
  refaire(k) { if (S.cur) return dit("Termine d'abord ton thème en cours."); montre = false; choisis(k); scrollTo(0, 0); },
  porte(k) { mo.ch = +k; const l = [0,1,2].filter(i => i !== mo.ch && i !== mo.tr); mo.ou = l[Math.floor(Math.random()*l.length)]; majMonty(); }, garde() { finMonty(false); }, change() { finMonty(true); }, rejoue() { mo = {tr:0, ch:null, ou:null, fin:false, st:mo.st}; majMonty(); },
  revoir() { rv = {l:melange(dues().slice(0,20)), i:0, ok:0}; rendu(); scrollTo(0, 0); }, rcoche(k) { rv.s = +k; rendu(); }, rvalide(k) { rv.vu = true; rnote(rv.s === 0, k === "1"); rendu(); }, rvoir() { rv.vu = true; rendu(); }, rauto(k) { rnote(k === "1", null); rsuite(); }, compte() { rv.b = true; rendu(); }, rsuite, arret() { rv = null; rendu(); }, finrev() { rv = null; },
  test() { S.te = {f:S.tests.length % 9, r:[]}; garde(); rendu(); }, trep(k) { const e = S.te; e.r.push(+k); e.c = null; if (e.r.length === 24) { const l = serie(e.f), d = {}; let ok = 0; e.r.forEach((x, i) => { if (x === 1) { ok++; const z = PAR[l[i][0]].d; d[z] = (d[z]||0)+1; } }); S.tests.push({t:Date.now(), f:e.f, ok, d}); verifNiveau(); } garde(); rendu(); scrollTo(0, 0); }, fintest() { S.te = null; garde(); },
  fF(k) { fF = k; rendu(); }, dose() { const d = dues(); if (d.length) { rv = {l:d.slice(0,8), i:0, ok:0, dose:true}; location.hash = "revisions"; } else { const f = FI.find(f => !S.cartes["f-"+f.id+":o0"]); location.hash = f ? "f-" + f.id : "figures"; if (f) dit("Lis cette page, puis ajoute-la à tes révisions."); } },
  jelis(k) { if (S.livre) return dit("Finis ou change d'abord ton livre en cours."); S.livre = {t:k, p:0, d:jour(), no:[]}; garde(); route() === "livre" ? (rendu(), scrollTo(0, 0)) : location.hash = "livre"; }, faciles() { fO = "n1"; },
  lu() { const x = $("#ln").value.trim(), p = parseInt($("#lp").value, 10); if (mots(x) < 4) return dit("Écris une phrase : c'est elle qui te fera retenir."); if (!(p >= 0 && p < 1e4)) return dit("Écris un numéro de page."); const l = S.livre; l.no.push({j:jour(), p, x}); l.no = l.no.slice(-300); l.p = p; l.lu = jour(); delete l.br; garde(); rendu(); scrollTo(0, 0); dit("Enregistré."); },
  livrefin(k) { const l = S.livre; if (k) { const o = "livre:" + l.t; S.oeu[o] = {...S.oeu[o], vu:true, u:Date.now()}; } S.livre = null; garde(); rendu(); scrollTo(0, 0); dit(k ? "Bravo, un livre de plus." : "Livre retiré."); },
  plan(k) { S.plan = k; garde(); location.hash = "aujourdhui"; dit("C'est noté."); },
  dfait() { const d = defiSem(); S.ds.ok = true; if (!S.defs.includes(d.id)) S.defs.push(d.id); garde(); rendu(); }, dautre() { S.ds.i = (S.ds.i + 1) % 16; garde(); rendu(); },
  figrev(k) { note("f-"+k+":o0", true, null); S.dos[jour()] = 1; garde(); rendu(); dit("Ajoutée : elle revient demain."); },
  defi(k) { dm = {k, e:0, l:melange(MOTS10).slice(0, 10), fin:Date.now()+45e3}; majDefi(); }, defi2() { dm.e = 1; majDefi(); $("#dmx")?.focus(); }, defi0() { dm = null; majDefi(); },
  defi3() { const r = $("#dmx").value.split(/[\n,;]+/).map(w => w.trim()).filter(Boolean); dm.ok = dm.l.filter((w, i) => r[i] && proche(r[i], w)).length; dm.nb = dm.l.filter(w => r.some(z => proche(z, w))).length; dm.e = 2; S.defi[dm.k] = [...(S.defi[dm.k]||[]), dm.ok].slice(-30); garde(); majDefi(); },
  rz() { S.rz = {g:Math.floor(Math.random()*2**31), d:Date.now(), r:[]}; garde(); rendu(); scrollTo(0, 0); }, rzr(k) { const e = S.rz; if (!e || e.fini) return; e.r.push(+k); garde(); if (e.r.length >= 24) return finRz(); rendu(); scrollTo(0, 0); }, rzfin() { S.rz = null; garde(); },
  fT(k) { fT = k; rendu(); }, fO(k) { fO = k; rendu(); },
  vu(k) { const o = S.oeu[k] || {}; S.oeu[k] = {...o, vu:!o.vu, u:Date.now()}; garde(); rendu(); }, noteo(k, b) { S.oeu[k] = {...S.oeu[k], no:+b.dataset.n, u:Date.now()}; garde(); rendu(); },
  budget(k) { S.budget = +k; garde(); rendu(); }, async exporte() {
    const nom = "roue-du-savoir-" + jour() + ".json", f = new File([JSON.stringify(S)], nom, {type:"application/json"});
    try {
      if (iphone && navigator.canShare?.({files:[f]})) await navigator.share({files:[f]});
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      S.sauv = jour(); garde(); rendu(); dit("Sauvegarde faite.");
    } catch (e) { if (e?.name !== "AbortError") dit("La sauvegarde n'a pas marché. Réessaie."); }
  },
  raz() { if (!razP) { razP = true; rendu(); setTimeout(() => { if (razP) { razP = false; if (route() === "profil") rendu(); } }, 5000); return; } razP = false; S = {...neuf(), raz:Date.now()}; vuNiv = 0; q = rv = null; garde(); rendu(); dit("Tout est effacé."); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled) return; A[b.dataset.a]?.(b.dataset.k, b); });
document.addEventListener("submit", e => { e.preventDefault(); const f = e.target.dataset.f; if (f === "livre") { const x = $("#lt").value.trim(); return x ? A.jelis(x) : dit("Écris le titre."); } if (f === "plan") { const x = $("#px").value.trim(); return x ? A.plan(x) : dit("Écris ton moment."); } if (e.target.dataset.f === "mot") { const c = carte(rv.l[rv.i]); rv.e = $("#mot").value.trim(); rv.vu = true; rnote(!!rv.e && proche(rv.e, c.r.split(" / ")[0]) || plat(rv.e) === plat(c.r), null); rendu(); } });
document.addEventListener("change", async e => { if (e.target.id !== "imp") return; const f = e.target.files[0]; if (!f) return;
  try { const x = JSON.parse(await f.text()); if (x.v !== 1 || !x.th || !x.cartes) throw 0; S = fusion(S, x); garde(); vuNiv = niveau(mesures()); rendu(); dit("Progrès repris."); } catch { dit("Ce fichier n'est pas une sauvegarde valide."); } });
let tS; document.addEventListener("input", e => { const z = e.target; if (z.dataset.c) { const h = th(S.cur); h[z.dataset.c] = z.value; h.u = Date.now(); local(); clearTimeout(tS); tS = setTimeout(garde, 900); const c = $("#cpt"); if (c) c.textContent = pl(mots(z.value), "mot"); } if (z.id === "ln") { S.livre.br = z.value; local(); } if (z.id === "cT") { cT = z.value; $("#lT").innerHTML = listeT(); typo($("#lT")); } if (z.id === "cO") { cO = z.value; $("#lO").innerHTML = listeO(); typo($("#lO")); } });
addEventListener("hashchange", () => { const r = route(); if (r !== "themes") choix = false; if (r !== "revisions" && rv) rv = null; if (r !== "methodes") dm = null; if (tourne) return; rendu(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && !saisie()) rendu(); });
vuNiv = niveau(mesures()); rendu(); branche();
}
