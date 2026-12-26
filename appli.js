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
 wiki:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', etoile:'<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', va:'<path d="M7 17 17 7M9 7h8v8"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', play:'<path d="M8 5v14l11-7z"/>', temps:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', ex:'<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>'};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.article}</svg>`;

/* ---------- État et sauvegarde ---------- */
const CLE = "roue-du-savoir";
const neuf = () => ({v:1,maj:0,raz:0,budget:20,cur:null,th:{},cartes:{},min:{},joker:"",tests:[],te:null,mois:{},fav:{},oeu:{},passe:"",rais:[],rz:null,defi:{},livre:null,plan:null,defs:[],ds:null,dos:{},livres:[],zen:{},dn:{},mi:null,ordre:null,act:{},wt:{},wf:{},imp:0,qz:null});
let S = neuf();
try { const x = JSON.parse(localStorage.getItem(CLE)); if (x && x.v) S = {...neuf(), ...x}; } catch {}
const reprise = () => { const l = S.livre; if (l?.t) S.livres.push({id:"v5" + Date.now().toString(36), t:l.t, a:"", st:"cours", p:l.p||0, tot:0, k:"", cov:"", d:l.d, no:(l.no||[]).map((n, i, a) => ({...n, n:Math.max(0, n.p - (a[i-1]?.p||0))})), u:Date.now()}); S.livre = null; }; reprise(); // livre noté dans la version 5
let averti = false; const local = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { if (!averti) { averti = true; setTimeout(() => dit("Mémoire pleine : va dans Profil et sauvegarde tes progrès.", 7000), 50); } } };
const garde = () => { S.maj = Date.now(); local(); };
// Réunit deux sauvegardes sans perdre de progrès (reprise d'un fichier).
function fusion(a, b) {
  if (!b || !b.v) return a; if ((a.raz||0) !== (b.raz||0)) return (a.raz||0) > (b.raz||0) ? a : {...neuf(), ...b};
  const [x, y] = a.maj >= b.maj ? [a, b] : [b, a], o = {...neuf(), ...y, ...x};
  const cle = (k, f) => { o[k] = {...y[k]}; for (const i in x[k]) if (!(i in o[k]) || f(x[k][i]) >= f(o[k][i])) o[k][i] = x[k][i]; };
  cle("th", v => v.u||0); cle("cartes", v => v.t||0); cle("fav", v => v.u||0); cle("oeu", v => v.u||0); cle("min", v => v); cle("mois", v => v[0]); cle("dos", v => v); o.wt = {...y.wt, ...x.wt}; o.wf = {...y.wf, ...x.wf}; cle("dn", v => v.x.length); cle("act", v => v.length); { const z = {...y.zen}; for (const d in x.zen||{}) z[d] = [...new Set([...(z[d]||[]), ...x.zen[d]])]; o.zen = z; const lv = {}; for (const l of [...(y.livres||[]), ...(x.livres||[])]) if (!lv[l.id] || l.u >= lv[l.id].u) lv[l.id] = l; o.livres = Object.values(lv); } o.defs = [...new Set([...(y.defs||[]), ...(x.defs||[])])];
  const vus = {}; for (const t of [...(y.tests||[]), ...(x.tests||[])]) vus[t.t] = t; o.tests = Object.values(vus).sort((p, q) => p.t - q.t);
  const vr = {}; for (const t of [...(y.rais||[]), ...(x.rais||[])]) vr[t.t] = t; o.rais = Object.values(vr).sort((p, q) => p.t - q.t);
  return o;
}
function branche() {
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.storage?.persist?.().catch(() => {}); // demande au navigateur de ne pas effacer les progrès
}
const iphone = /iPhone|iPad/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
const saisie = () => tourne || rv || S.te && route() === "test" || S.rz && route() === "raison" || dm || dic || zp || oj || im || /TEXTAREA|INPUT/.test(document.activeElement?.tagName || "");
const th = id => S.th[id] ||= {e:0, u:Date.now()};
const touche = id => { th(id).u = Date.now(); garde(); };

/* ---------- Contenus ajoutés tout seuls (Wikipédia) ---------- */
const BASE_T = T.length, BASE_F = FI.length;
const poseT = t => { if (PAR[t.id]) return; T.push(t); PAR[t.id] = t; }, poseF = f => { if (FIG[f.id]) return; FI.push(f); FIG[f.id] = f; };
const branche2 = () => { for (const t of T.splice(BASE_T)) delete PAR[t.id]; for (const f of FI.splice(BASE_F)) delete FIG[f.id]; Object.values(S.wt).forEach(poseT); Object.values(S.wf).forEach(poseF); }; branche2();
const WIKI = "https://fr.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&redirects=1&action=query&", lireW = async t => { const p = (await jsonDe(WIKI + "prop=extracts|description|pageprops&ppprop=disambiguation&explaintext=1&titles=" + encodeURIComponent(t))).query?.pages?.[0]; return p && !p.missing && !p.pageprops && (p.extract||"").length > 1500 ? p : null; };
const descW = async l => ((await jsonDe(WIKI + "prop=description&titles=" + encodeURIComponent(l.join("|")))).query?.pages || []).map(p => p.description).filter(Boolean);
const QUOTA = 72; // toujours 72 thèmes non finis dans la machine
let plein = false;
async function ajouteT() { // le domaine le plus vide reçoit le nouveau sujet
  const reste = Object.fromEntries(DOM.map(([d]) => [d, T.filter(t => t.d === d && !S.th[t.id]?.fin).length])), pris = new Set([...Object.values(S.wt).map(t => t.art), ...(S.wko||[])].map(plat)), vus = new Set(T.map(t => plat(t.t)));
  for (const [d] of melange(DOM).sort((a, b) => reste[a[0]] - reste[b[0]])) {
    const tous = RESERVE[d].split("|"), l = melange(tous.filter(x => !pris.has(plat(x)) && !vus.has(plat(x))));
    for (const x of l.slice(0, 3)) { const a = await lireW(x), t = a && AUTO.theme("w" + d + tous.indexOf(x), d, a, await descW(melange(tous.filter(y => y !== x)).slice(0, 14))); if (t) { t.art = x; t.pg = a.title; S.wt[t.id] = t; poseT(t); garde(); return t; } (S.wko ||= []).push(x); }
  }
  return null;
}
async function ajouteF(g) {
  const tous = RESERVE_FIG[g].split("|"), vus = new Set(FI.map(f => plat(f.n))), l = melange(tous.filter(x => !vus.has(plat(x)) && !S.wf["w" + g + tous.indexOf(x)]));
  for (const x of l.slice(0, 3)) { const a = await lireW(x); if (!a) continue; const p = AUTO.phrases(a.extract.split(/\n==/)[0]), an = (p[0]||"").match(/\b(\d{3,4})\b(?!.{0,4}av\.)/g) || [], ne = /\bnée? .{0,60}?(\d{3,4})/.exec(p[0])?.[1], mo = /\bmorte? .{0,60}?(\d{3,4})/.exec(p[0])?.[1], id = "w" + g + tous.indexOf(x);
    const f = {id, g, n:x.replace(/ \(.*/, ""), w:a.title, y:ne && !/av\. J/.test(p[0]) ? [+ne, mo ? +mo : null] : null, i:p.slice(0, 3).join(" "), a:"Cherche dans sa vie un moment où il fallait choisir. Qu'aurais-tu fait à sa place ?", o:"Lis le début de son article, puis raconte sa vie en 3 phrases sans regarder.", q:[`Qui est ${x.replace(/ \(.*/, "")}, et pourquoi le nom est-il connu ?`, p.slice(0, 2).join(" ")], lib:1}; S.wf[id] = f; poseF(f); garde(); return f; }
  return null;
}
const manqueF = () => { for (const g in GROUPES) if (FI.filter(f => f.g === g && !S.cartes["f-"+f.id+":o0"]).length < 8 && Object.keys(S.wf).filter(k => k.startsWith("w" + g)).length < 16) return g; };
async function remplit(dis) { // complète la réserve dès qu'il y a internet
  if (plein) return; plein = true; let n = 0;
  try { while (n < 4 && T.filter(t => !S.th[t.id]?.fin).length < QUOTA) { const t = await ajouteT(); if (!t) break; n++; if (dis) dit(`Nouveau thème ajouté : ${t.t}`, 5000); }
    for (let i = 0, g; i < 3 && (g = manqueF()); i++) { const f = await ajouteF(g); if (!f) break; n++; if (dis) dit(`Nouvelle figure ajoutée : ${f.n}`, 5000); } } catch {}
  plein = false; if (n && ["themes","figures","explorer"].includes(route()) && !saisie()) rendu();
}
/* ---------- Suivi d'un thème : ce que j'ai vu ou lu ---------- */
const liensT = t => t.lib ? [["wiki", t.t, "Wikipédia, version du jour", "https://fr.wikipedia.org/wiki/" + encodeURIComponent((t.pg||t.art).replace(/ /g, "_"))], ["video", "Des vidéos sur le sujet", "Recherche YouTube", "https://www.youtube.com/results?search_query=" + encodeURIComponent(t.t + " documentaire"), ""], ["podcast", "Des émissions sur le sujet", "Recherche Radio France", "https://www.radiofrance.fr/recherche?term=" + encodeURIComponent(t.t), ""]] : [...(L[t.id]||[]), ...t.w.slice(0, 2).map(w => ["wiki", w, "Wikipédia", wiki(w)])];
const points = t => { const h = S.th[t.id] || {}, c = h.ck || {}; return [...liensT(t).map((_, i) => !!c["l"+i]), ...t.l.map(o => !!S.oeu[o[0]+":"+o[1]]?.vu), !!(h.ses || h.fin), mots(h.txt) >= 5, mots(h.deb) >= 8]; };
const avance = t => { const p = points(t); return [p.filter(Boolean).length, p.length]; };
let surC = "";
function suivi(t) {
  const h = S.th[t.id] || {}, [a, b] = avance(t);
  if (h.fin) return `<section class="bloc"><h2>Thème complet</h2><p>Fini le ${dateFr(h.fin)}, avec ${a} points sur ${b}. Il ne retombera plus.</p><button class="lien" data-a="rouvre" data-k="${t.id}">Le remettre dans la machine</button></section>`;
  return `<section class="bloc"><h2>Où tu en es</h2>${barre(a, b, a === b ? "v" : "")}<p>${a} sur ${b}. Coche ce que tu as vu ou lu. Ce thème peut retomber tant que tu ne le déclares pas fini.</p><button class="btn p" data-a="complet" data-k="${t.id}">${surC === t.id ? `Il reste ${b - a} points. Toucher encore pour finir` : "Thème complet, fini"}</button></section>`;
}

/* ---------- Cartes de révision ---------- */
function carte(k) {
  const [id, r] = k.split(":"), t = PAR[id], n = +r.slice(1);
  if (id.startsWith("f-")) { const f = FIG[id.slice(2)]; return f ? {k, t:{d:GROUPES[f.g][1], t:f.n}, g:"o", q:f.q[0], r:f.q[1]} : null; }
  if (id.startsWith("r-")) { const f = REF[id.slice(2)]; return f ? {k, t:{d:"art", t:"Références"}, g:"o", q:`« ${f.n} » : qu'est-ce que ça veut dire, et d'où ça vient ?`, r:f.s + " " + f.o} : null; }
  if (id.startsWith("l-")) { const l = LV(id.slice(2)), x = l?.no.find(z => z.c === n); return x ? {k, t:{d:"phi", t:l.t}, g:"o", q:`Que raconte ce passage, ${x.n ? `pages ${Math.max(0, x.p - x.n)} à ${x.p}` : `page ${x.p}`} ?`, r:x.x} : null; }
  if (!t) return null;
  if (r[0] === "q") { const q = t.q[n]; return q && {k, t, g:"q", q:q[0], r:q[1], c:[q[1],q[2],q[3]], x:q[4]}; }
  if (r[0] === "o") { const o = t.o[n]; return o && {k, t, g:"o", q:o[0], r:o[1]}; }
  const v = t.v[n]; return v && {k, t, g:"v", q:v[1], r:v[0]};
}
const total = () => T.reduce((a, t) => a + t.q.length + t.o.length + t.v.length, FI.length + REFS.length);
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
  const c = Object.entries(S.cartes).filter(([k]) => !k.startsWith("l-")).map(([, v]) => v); let sol = 0, anc = 0, n = 0, k = 0, sn = 0, sk = 0;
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
  if (!document.hidden && !chrono && Date.now()-actif < 9e4 && (r.startsWith("t-") || r.startsWith("f-") || r === "culture" || rv || r === "test" || r === "raison")) { ajoute(.25); local(); }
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
const frais = t => { const h = S.th[t.id]; return h?.dj && ecart(h.dj, jour()) < 3; }; // vu il y a moins de 3 jours : on laisse reposer
function tirage() { // les domaines les moins explorés sortent un peu plus souvent
  const e = mesures().dom, r = restants().filter(t => t.id !== S.passe.split("|")[1] || restants().length === 1), z = r.some(t => !frais(t)), p = r.map(t => z && frais(t) ? 0 : (S.th[t.id]?.ses && !S.th[t.id].fin ? 2 : 1)/(1+(e[t.d]||0))); let x = Math.random()*p.reduce((a, b) => a+b, 0);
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
function choisis(id) { S.cur = id; const h = th(id); if (h.fin) { h.e = 0; h.av = h.ap = null; h.bis = true; } else if (h.ses && !h.e) h.e = 1; touche(id); rendu(); if (montre) scrollTo(0, 0); }
function vJour() {
  const j = jour(), mi = S.min[j]||0, l = semaine(), sem = [...Array(7)].map((_, i) => plus(i, l)), nd = dues().length, t = S.cur && PAR[S.cur], jok = S.joker !== l, fa = d => (S.min[d]||0) >= 5 || S.dos[d], ns = sem.filter(fa).length;
  const bande = `<div class="rang entre"><div class="sem" role="img" aria-label="${pl(ns,"jour")} d'étude cette semaine">${sem.map((d, i) => `<i class="${fa(d) ? "f" : d === j ? "j" : ""}">${JOURS[i]}</i>`).join("")}</div><span class="gras">${nb(mi)} / ${S.budget} min</span></div>${S.plan ? `<p class="pt">Ton moment : ${esc(S.plan)}</p>` : ""}`;
  const vieux = mesures().themes >= 3 && (!S.sauv || ecart(S.sauv, j) >= 14) ? `<section class="bloc"><p>Pense à sauvegarder tes progrès : ils n'existent que dans ce téléphone.</p><button class="btn s" data-a="exporte">Sauvegarder</button></section>` : "";
  const debut = !S.tests.length ? `<section class="bloc"><h3>Mesure ton point de départ</h3><p>24 questions, environ 6 minutes. Sans ce test, tu ne pourras pas voir ta progression.</p><a class="btn p" href="#test">Faire le test</a></section>` : S.tests.length && ecart(jour(new Date(S.tests.at(-1).t)), j) >= 30 ? `<section class="bloc"><h3>Ton test du mois est prêt</h3><p>24 nouvelles questions pour comparer avec la dernière fois.</p><a class="btn p" href="#test">Faire le test</a></section>` : "";
  const rev = nd ? `<a class="res" href="#revisions">${ic("rev")}<span><span class="gras">${pl(nd,"carte")} à revoir</span><small>Commence par là : ${Math.max(1, Math.round(Math.min(nd,20)*.25))} min</small></span>${ic("va")}</a>` : "";
  const court = S.dos[j] || mi >= 5 ? "" : `<button class="lien" data-a="dose">Pas le temps ? Fais juste 5 minutes</button>`;
  if (t) {
    const h = th(t.id), long = t.min > S.budget + 10;
    return `<header>${bande}</header><section class="theme" id="tire"><div class="affiche">${dessin(t.d)}</div><div class="rang entre"><span class="puce">${DN[t.d]}</span>${etoile(t.id, t.t)}</div><h1>${esc(t.t)}</h1><p class="acc">${esc(t.acc)}</p>${h.ses && !h.fin ? `<p class="gras">Déjà commencé : ${avance(t).join(" sur ")}. Continue où tu en étais.</p>` : ""}<p class="gras">${FORM[t.f]}, environ ${t.min} min.${long ? ` C'est plus que tes ${S.budget} min : étale-le sur plusieurs jours, ta place est gardée.` : ""}</p><a class="btn p l" href="#t-${t.id}">${h.e ? "Continuer" : "Commencer"}</a>${S.passe.split("|")[0] !== j ? `<button class="lien" data-a="passe">Remettre ce thème dans la machine (1 fois par jour)</button>` : ""}${court}</section>` + rev + coteJour() + debut + vieux;
  }
  const fait = T.filter(x => S.th[x.id]?.dj === j);
  const nr = T.filter(x => !S.th[x.id]?.fin).length;
  return `<header>${bande}<h1>${fait.length ? "Encore un ?" : "Tire ton thème du jour"}</h1></header>${fait.length ? `<p><span class="gras">Séance terminée : ${esc(fait.map(x => x.t).join(", "))}.</span> Tu peux t'arrêter là, ou refaire un tirage.</p>` : ""}${machine(nr ? `${pl(nr, "thème")} à découvrir` : "Deuxième tour")}<section><button class="btn tir l" data-a="lance">Tirer un thème</button><button class="lien" data-a="joker" ${jok ? "" : "disabled"}>${jok ? "Choisir moi-même avec mon joker" : "Joker utilisé, le prochain arrive lundi"}</button>${court}</section>` + rev + coteJour() + debut + vieux;
}

/* ---------- À côté de la séance : livre, défi de la semaine, figure ---------- */
const ligne = (h, i, a, b, c = "") => `<a class="res" ${c} href="${h}">${ic(i)}<span><span class="gras">${a}</span><small>${b}</small></span>${ic("va")}</a>`;
const coteJour = () => { const d = defiSem(), l = enCours()[0], z = (S.zen[jour()]||[]).length;
  return `<section class="cote"><h2>À côté de la séance</h2>${l ? `<a class="res" href="#b-${l.id}">${couverture(l)}<span><span class="gras">${esc(l.t)}</span><small>${l.no.at(-1)?.j === jour() ? "Lu aujourd'hui, " + ouJ(l) : "Reprends : " + ouJ(l)}</small></span>${ic("va")}</a>` : ligne("#livre", "oe", "Ton livre du moment", "Cherche-le, sa couverture s'affiche")}${ligne("#defis", "ex", S.ds.ok ? "Défi de la semaine : fait" : "Défi de la semaine", S.ds.ok ? "Mini-défi : " + esc(miniJour()) : esc(d.t))}${`<a class="res" href="#actu">${ic("article")}<span><span class="gras">Actu du jour</span><small id="acl">${esc(AC.une[0] && tete(AC.une[0]).t || "L'essentiel en 5 minutes")}</small></span>${ic("va")}</a>`}${ligne("#zen", "temps", "Zen", z ? `${z} sur ${JOURNEE.length} pour ta journée au mieux` : "Te mettre en état d'apprendre")}${S.plan ? "" : ligne("#moment", "tirage", "Choisis ton moment", "Décider quand aide vraiment à tenir")}</section>`; };
const vMoment = () => `<header><a class="lien" href="#aujourdhui">Retour</a><h1>Choisis ton moment</h1><p>Un plan précis tient mieux qu'une bonne intention. Colle ta séance à une chose que tu fais déjà.</p></header><section><div class="ch">${["Après le petit-déjeuner","Dans les transports","Après le dîner","Une heure avant de dormir"].map(x => `<button data-a="plan" data-k="${x}" aria-pressed="${S.plan === x}">${x}</button>`).join("")}</div><form data-f="plan"><input type="text" id="px" maxlength="60" placeholder="Ou écris le tien : après le sport…" aria-label="Ton moment"><button class="btn" style="margin-top:12px">Garder ce moment</button></form><p class="mut">Mets aussi une alarme à cette heure sur ton téléphone : l'appli ne peut pas t'envoyer de rappel.</p></section>`;
function vCapitaux() {
  const n = c => S.defs.filter(x => x.startsWith(c)).length;
  return `<header><a class="lien" href="#explorer">Retour</a><h1>Tes 4 capitaux</h1><p>Pour le sociologue Pierre Bourdieu, l'argent n'est pas la seule richesse. Il y en a quatre, et l'une aide à gagner les autres.</p></header><section><div class="liste">${CAPITAUX.map(c => `<details class="met cap" style="${monde(c.d)}"><summary><span><span class="capn">${c.n}</span><span class="pt" style="display:block;font-weight:500">${esc(c.r)}</span></span></summary><h3>Comment en avoir plus aujourd'hui</h3><ol class="et3">${c.o.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p><span class="gras">Le piège.</span> ${esc(c.p)}</p><p>${esc(c.v)}</p>${c.s ? lk(...c.s) : ""}${c.v2 ? `<p>${esc(c.v2)}</p>${lk(...c.s2)}` : ""}${c.l.map(ressource).join("")}<p class="pt mut">${pl(n(c.id), "défi fait", "défis faits")} sur ${c.f.length}. <a href="#defis" data-a="fD2" data-k="${c.id}">Voir ses défis</a></p></details>`).join("")}</div></section>
  <section><h2>Par lequel commencer ?</h2><p>Par le culturel et le social : ils demandent surtout du temps, et ils ouvrent les deux autres. Ne cherche pas à tout monter d'un coup. Un défi par semaine, c'est 52 par an.</p><p class="pt mut">Bourdieu décrivait surtout des inégalités : beaucoup de ces capitaux s'héritent, et ne pas les avoir reçus n'est pas une faute. Ce sont des infos générales, pas un conseil financier.</p><a class="btn" href="#f-bourdieu">Qui est Pierre Bourdieu ?</a></section>`;
}

/* ---------- Dictée : la voix de l'iPhone écrit dans la zone de texte ---------- */
const VOIX = window.SpeechRecognition || window.webkitSpeechRecognition; let dic = null;
const micro = id => `<button class="btn mic" data-a="micro" data-k="${id}" aria-label="Dicter">${ic("mic")}<span>Parler</span></button>`;
const claviers = z => { z.focus(); dit("Touche plutôt le micro en bas du clavier, puis parle.", 5000); };
function finDictee() { const d = dic; if (!d) return; dic = null; clearTimeout(d.t); try { d.r.stop(); } catch {} const b = $(".mic.on"); if (b) { b.classList.remove("on"); b.querySelector("span").textContent = "Parler"; } }
function dicte(id, b) {
  const z = document.getElementById(id); if (!z) return; if (dic) return finDictee(); if (!VOIX) return claviers(z);
  const r = new VOIX(), base = z.value.trim(); r.lang = "fr-FR"; r.interimResults = true; r.continuous = true;
  const d = dic = {r, vu:false}; b.classList.add("on"); b.querySelector("span").textContent = "J'écoute. Toucher pour finir";
  r.onresult = e => { if (dic !== d) return; d.vu = true; let x = ""; for (const s of e.results) x += s[0].transcript + " "; x = x.replace(/\s+/g, " ").trim(); z.value = (base ? base + " " : "") + x; z.dispatchEvent(new Event("input", {bubbles:true})); };
  r.onerror = e => { if (dic !== d) return; finDictee(); if (e.error === "not-allowed" || e.error === "service-not-allowed") dit("Le micro est refusé. Autorise-le dans les réglages, ou touche le micro du clavier.", 6000); else if (!d.vu) claviers(z); };
  r.onend = () => { if (dic === d) finDictee(); };
  d.t = setTimeout(() => { if (dic === d && !d.vu) { finDictee(); claviers(z); } }, 9000); // l'iPhone reste parfois muet : on propose alors le clavier
  try { r.start(); } catch { finDictee(); claviers(z); }
}

/* ---------- Livres ---------- */
const LV = id => (S.livres||[]).find(l => l.id === id), enCours = () => S.livres.filter(l => l.st === "cours").sort((a, b) => b.u - a.u);
const couvLue = id => { try { return localStorage.getItem("roue-couv-" + id) || ""; } catch { return ""; } };
const garderCouv = (id, d) => { try { localStorage.setItem("roue-couv-" + id, d); return true; } catch { dit("Plus de place pour la couverture."); return false; } };
const COUL = ["his","mon","sci","cer","esp","eco","phi","art","cin","lan"];
const couverture = l => { const c = couvLue(l.id) || l.cov; return `<span class="cv" style="${monde(COUL[l.id.charCodeAt(l.id.length-1) % 10])}"><span class="cvt">${esc(l.t)}</span>${c ? `<img src="${esc(c)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`; };
const pct = l => l.st === "fini" ? 100 : l.tot ? Math.min(100, Math.round(100*l.p/l.tot)) : null, ouJ = l => pct(l) == null ? `Page ${l.p}` : `${pct(l)} %, page ${l.p} sur ${l.tot}`;
const pagesLues = l => l.no.reduce((a, n) => a + (n.n||0), 0);
function vLivres() {
  const c = enCours(), f = S.livres.filter(l => l.st !== "cours").sort((a, b) => b.u - a.u), carteL = l => `<a class="lv" href="#b-${l.id}">${couverture(l)}<span class="gras">${esc(l.t)}</span><small>${l.st === "cours" ? ouJ(l) : l.st === "fini" ? "Fini" : "En pause, " + ouJ(l)}</small>${l.st !== "fini" && l.tot ? barre(l.p, l.tot) : ""}</a>`;
  const j = jour(), sept = [...Array(7)].map((_, i) => plus(i-6)), pg = d => S.livres.reduce((a, l) => a + l.no.filter(n => n.j === d).reduce((x, n) => x + (n.n||0), 0), 0), s7 = sept.reduce((a, d) => a + pg(d), 0);
  return `<header><h1>Mes livres</h1><p>${s7 ? `${pl(s7, "page lue", "pages lues")} ces 7 derniers jours.` : "Lis un peu, puis dis ce que tu as retenu. C'est ça qui reste."}</p></header>
  ${c.length ? `<section><h2>En cours</h2><div class="lvs">${c.map(carteL).join("")}</div></section>` : ""}
  <section><h2>Ajouter un livre</h2><form data-f="cherche" class="rang" style="flex-wrap:nowrap"><input type="search" id="lq" value="${esc(rl.q)}" placeholder="Titre ou auteur" aria-label="Titre ou auteur"><button class="btn p">Chercher</button></form>${micro("lq")}<p class="mut pt">Écris ou dis le titre : la recherche part toute seule.</p><div id="rl">${vResL()}</div>${rl.l ? "" : `<a class="lien" href="#oeuvres" data-a="faciles">Pas d'idée ? Voir les livres faciles</a>`}</section>
  ${f.length ? `<section><h2>Finis ou en pause</h2><div class="lvs">${f.map(carteL).join("")}</div></section>` : ""}`;
}
let rl = {q:"", l:null, e:""}; const OL = "https://openlibrary.org", COV = n => `https://covers.openlibrary.org/b/id/${n}-M.jpg`;
const vResL = () => rl.e === "cours" ? `<p>Je cherche…</p>` : (rl.l ? (rl.l.length ? `<div class="lvs">${rl.l.map((x, i) => `<button class="lv" data-a="prendsL" data-k="${i}"><span class="cv" style="${monde("nuit")}"><span class="cvt">${esc(x.t)}</span>${x.c || x.u ? `<img src="${esc(x.u || COV(x.c))}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span><span class="gras">${esc(x.t)}</span><small>${esc(x.a)}</small></button>`).join("")}</div>` : `<p>${rl.e === "reseau" ? "La recherche ne répond pas. Vérifie ta connexion." : "Rien trouvé avec ces mots."}</p>`) + `<button class="btn" data-a="sansL" style="margin-top:14px">Ajouter « ${esc(rl.q)} » sans recherche</button>` : "");
const majRL = () => { const o = $("#rl"); if (o) { o.innerHTML = vResL(); typo(o); } };
const jsonDe = async (u, ms = 12000) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(u, {signal:c.signal}); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); } };
async function chercheL(x) {
  clearTimeout(tL); const q = rl = {q:x, l:null, e:"cours", fait:x}; majRL();
  try { const ad = `${OL}/search.json?q=${encodeURIComponent(x)}&lang=fr&limit=12&fields=key,title,author_name,cover_i,number_of_pages_median,editions,editions.title,editions.language`, d = await jsonDe(ad, 15000).catch(() => jsonDe(ad, 20000)); // un deuxième essai si la bibliothèque est lente
    q.l = d.docs.map(b => { const e = b.editions?.docs?.[0]; return {k:b.key, t:(e?.language?.includes("fre") && e.title || b.title).replace(/ (par|de|by) \p{Lu}.*$/iu, (z, m) => (b.author_name||[]).some(n => plat(z).includes(plat(n))) ? "" : z).slice(0, 90), a:(b.author_name||[""])[0], c:b.cover_i, n:b.number_of_pages_median||0}; }).sort((p, r) => !!r.c - !!p.c).slice(0, 9); q.e = "";
  } catch { q.l = []; q.e = "reseau"; }
  if (rl === q && q.l.filter(b => b.c).length < 3) try { // Google Livres en secours
    const g = await jsonDe("https://www.googleapis.com/books/v1/volumes?maxResults=9&printType=books&country=FR&langRestrict=fr&q=" + encodeURIComponent(x), 8000), n = (g.items||[]).map(({volumeInfo:v}) => ({k:"", t:(v.title||"").slice(0, 90), a:(v.authors||[""])[0], u:(v.imageLinks?.thumbnail||"").replace(/^http:/, "https:"), n:v.pageCount||0})).filter(b => b.t && b.u && !q.l.some(o => (o.c || o.u) && plat(o.t) === plat(b.t))); if (n.length) { q.l = [...n, ...q.l].slice(0, 9); q.e = ""; } } catch {}
  if (rl === q) majRL();
}
const reduit = src => new Promise((ok, ko) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => { try { const w = Math.min(260, i.width), h = Math.round(i.height*w/i.width), c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(i, 0, 0, w, h); ok(c.toDataURL("image/jpeg", .78)); } catch (e) { ko(e); } }; i.onerror = ko; i.src = src; });
async function editions(k) { const d = await jsonDe(`${OL}${k}/editions.json?limit=300`), fr = e => (e.languages||[]).some(l => l.key.endsWith("fre")); return d.entries.filter(e => e.covers?.[0] > 0).sort((a, b) => fr(b) - fr(a)).map(e => ({c:e.covers[0], fr:fr(e)})); }
async function habille(l) { // garde une copie de la couverture dans le téléphone, en français si elle existe
  try { if (l.k) { const e = (await editions(l.k)).find(x => x.fr); if (e) l.cov = COV(e.c); } } catch {}
  if (l.cov) try { garderCouv(l.id, await reduit(l.cov)); } catch {}
  l.u = Date.now(); garde(); if (!saisie() && (route() === "b-" + l.id || route() === "livre")) rendu();
}
function nouveauL(t, a = "", o = {}) { const l = {id:Date.now().toString(36) + Math.floor(Math.random()*1296).toString(36), t, a, st:"cours", p:0, tot:o.n||0, k:o.k||"", cov:o.u || (o.c ? COV(o.c) : ""), d:jour(), no:[], dem:1, u:Date.now()}; S.livres.push(l); rl = {q:"", l:null, e:""}; garde(); location.hash = "b-" + l.id; if (l.cov || l.k) habille(l); return l; }
let chL = null; // choix d'une autre couverture : {id, l}
function vLivre(id) {
  const l = LV(id); if (!l) return `<header><a class="lien" href="#livre">Retour</a><h1>Livre introuvable</h1></header>`;
  const dem = l.st === "cours" && (l.dem || !l.tot && !l.sans);
  const der = l.no.at(-1), j14 = [...Array(14)].map((_, i) => plus(i-13)), pj = j14.map(d => l.no.filter(n => n.j === d).reduce((a, n) => a + (n.n||0), 0)), mx = Math.max(10, ...pj);
  return `<header><a class="lien" href="#livre">Retour</a><div class="lvh">${couverture(l)}<div><h1>${esc(l.t)}</h1><p>${esc(l.a)}</p>${pct(l) == null ? `<p class="gras">Page ${l.p}</p>` : `<p class="num" style="font-size:46px;font-weight:800">${pct(l)} %</p><p class="gras">${l.st === "fini" ? "Fini" : `Page ${l.p} sur ${l.tot}`}</p>`}</div></div>${l.tot ? barre(l.p, l.tot) : `<p class="pt">Ajoute le nombre de pages, plus bas, pour voir ton pourcentage.</p>`}</header>
  ${dem ? `<section class="bloc ciel"><h2>Combien de pages a ton livre ?</h2><form data-f="tot" data-l="${l.id}" style="display:grid;gap:14px"><p>${l.tot ? "J'ai trouvé ce chiffre, mais il change selon l'édition. Regarde la dernière page de ton livre." : "Regarde le numéro de la dernière page."}</p><input type="text" id="lt" inputmode="numeric" value="${l.tot || ""}" placeholder="Nombre de pages" aria-label="Nombre de pages"><label style="display:grid;gap:6px"><span class="gras">Tu en es à quelle page ?</span><input type="text" id="l0" inputmode="numeric" value="${l.p || ""}" placeholder="0 si tu commences"></label><button class="btn p l">C'est parti</button></form><button class="lien" data-a="sansT" data-k="${l.id}">Je ne sais pas, je le mettrai plus tard</button></section>` : l.st === "cours" ? `${der ? `<section class="bloc ciel"><h3>La dernière fois, page ${der.p}</h3><p>${esc(der.x)}</p></section>` : ""}<section><h2>Aujourd'hui</h2><label class="rang">Je suis à la page <input type="text" id="lp" inputmode="numeric" value="${l.bp ?? ""}" placeholder="${l.p + 10}" style="width:100px"></label><p>Livre fermé : qu'as-tu retenu ? Parle comme à un ami.</p>${micro("ln")}<textarea id="ln" data-l="${l.id}" style="min-height:130px" maxlength="3000" placeholder="J'ai retenu que…" aria-label="Ce que j'ai retenu">${esc(l.br||"")}</textarea><button class="btn p l" data-a="lu" data-k="${l.id}">Enregistrer</button></section>` : `<button class="btn p l" data-a="reprendsL" data-k="${l.id}">Reprendre ce livre</button>`}
  ${l.no.length ? `<section><h2>Pages par jour</h2><div class="pj" role="img" aria-label="${pl(pagesLues(l), "page lue", "pages lues")} au total">${pj.map((n, i) => `<span><i style="height:${n ? Math.max(6, 100*n/mx) : 0}%"></i><small>${n || ""}</small></span>`).join("")}</div><div class="rang entre pt mut"><span>${dateFr(j14[0])}</span><span>aujourd'hui</span></div></section>
  <section><h2>Mon carnet</h2><p class="mut pt">Ces notes reviennent dans tes révisions : essaie de les retrouver avant de regarder.</p><div class="liste">${[...l.no].reverse().map(n => `<div class="gens"><p class="pt gras">${dateFr(n.j)}, page ${n.p}${n.n ? ` (${pl(n.n, "page")})` : ""}</p><p class="pre">${esc(n.x)}</p></div>`).join("")}</div></section>` : ""}
  <section><h2>Ce livre</h2><div class="rang">${l.st === "cours" ? `<button class="btn s" data-a="etatL" data-k="${l.id}" data-n="fini">Je l'ai fini</button><button class="btn s" data-a="etatL" data-k="${l.id}" data-n="pause">Mettre en pause</button>` : ""}<label class="btn s">Photo de la couverture<input type="file" id="cvf" data-l="${l.id}" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px"></label>${l.k ? `<button class="btn s" data-a="autresC" data-k="${l.id}">Autre couverture</button>` : ""}</div>${chL?.id === l.id ? chL.l ? `<div class="lvs">${chL.l.map(x => `<button class="lv" data-a="prendsC" data-k="${x.c}" aria-label="Choisir cette couverture"><span class="cv"><img src="${COV(x.c)}" alt="" loading="lazy" onerror="this.closest('.lv').remove()"></span></button>`).join("") || "<p>Pas d'autre couverture.</p>"}</div>` : `<p>Je cherche…</p>` : ""}
  ${dem ? "" : `<form data-f="tot" data-l="${l.id}" class="rang"><label class="rang">Nombre de pages <input type="text" id="lt" inputmode="numeric" value="${l.tot || ""}" style="width:100px"></label><button class="btn s">Changer</button></form>`}<button class="lien" style="color:var(--ko)" data-a="supL" data-k="${l.id}">${supL === l.id ? "Toucher encore pour supprimer le livre et ses notes" : "Supprimer ce livre"}</button></section>`;
}
let supL = "";

/* ---------- Défis ---------- */
const CATD = [...CAPITAUX.map(c => ({id:c.id, d:c.d, n:c.n, f:c.f})), {id:"cor", d:"his", n:"Corps et tête", f:DEFIS_CORPS}];
const DEFIS = [...Array(20)].flatMap((_, i) => CATD.map(c => ({id:c.id + i, c, t:c.f[i]}))), DEF = Object.fromEntries(DEFIS.map(d => [d.id, d]));
const pris = (w, id) => S.ds = {w, id, ok:false};
function autreDefi() { const i = DEFIS.findIndex(d => d.id === S.ds?.id), r = DEFIS.filter(d => !S.defs.includes(d.id)), l = r.length ? r : DEFIS, c = DEF[S.ds?.id]?.c.id, x = l.filter(d => d.c.id !== c); return melange(x.length ? x : l)[0].id; }
function defiSem() { // un défi par semaine, jamais deux fois de suite le même domaine
  const w = semaine(); if (S.ds?.w === w && DEF[S.ds.id]) return DEF[S.ds.id];
  if (S.ds?.w === w && S.ds.i != null) { const x = ["cul","soc","eco","sym"][S.ds.i % 4] + Math.floor(S.ds.i/4); S.ds = {w, id:x, ok:S.ds.ok}; } else pris(w, S.ds?.id || S.defs.length ? autreDefi() : "soc0");
  local(); return DEF[S.ds.id];
}
const miniJour = () => MINIS[(Math.floor(Date.now()/864e5)*11 + (S.mi?.j === jour() ? S.mi.s : 0)) % MINIS.length];
let fD = "cul";
function vDefis() {
  const d = defiSem(), c = CATD.find(x => x.id === fD), mf = S.mi?.j === jour() && S.mi.ok;
  return `<header><a class="lien" href="#explorer">Retour</a><h1>Défis</h1><p>${DEFIS.length} défis à faire dans la vraie vie. ${pl(S.defs.length, "réussi")}.</p></header>
  <section class="cap bd" style="${monde(d.c.d)}"><p class="gras">Défi de la semaine</p><p class="gd">${esc(d.t)}</p>${S.ds.ok ? `<p class="gras">Fait. Le prochain arrive lundi.</p>` : `<div class="rang"><button class="btn s blanc" data-a="dfait">C'est fait</button><button class="btn s vide2" data-a="dautre">Un autre</button></div>`}</section>
  ${S.ds.ok ? `<section><h2>Comment c'était ?</h2>${micro("dn")}<textarea id="dn" style="min-height:96px" maxlength="1500" placeholder="Ce qui s'est passé, ce que j'ai appris…" aria-label="Comment c'était">${esc(S.dn[d.id]?.x || "")}</textarea><button class="btn p" data-a="dnote">Garder ce souvenir</button></section>` : ""}
  <section class="bloc"><h2>Mini-défi du jour</h2><p>${esc(miniJour())}</p>${mf ? `<p class="gras" style="color:var(--ok)">Fait. À demain.</p>` : `<div class="rang"><button class="btn p s" data-a="mfait">C'est fait</button><button class="btn s" data-a="mautre">Un autre</button></div>`}</section>
  <section><h2>Tous les défis</h2>${filtres("fD", [...CATD.map(x => [x.id, x.n]), ["fait", "Réussis"]], fD)}<div class="liste">${fD === "fait" ? S.defs.filter(i => DEF[i]).reverse().map(i => `<div class="gens"><p class="gras">${esc(DEF[i].t)}</p>${S.dn[i] ? `<p class="pre">${esc(S.dn[i].x)}</p><p class="pt mut">${dateFr(S.dn[i].j)}</p>` : ""}</div>`).join("") || "<p>Aucun défi réussi pour l'instant. Commence par celui de la semaine.</p>" : c.f.map((t, i) => { const id = c.id + i, ok = S.defs.includes(id); return `<div class="gens df" style="${monde(c.d)}"><p>${esc(t)}</p>${ok ? `<span class="vd ok">Réussi</span>` : S.ds.id === id ? `<span class="vd mo">En cours</span>` : `<button class="btn s" data-a="dprend" data-k="${id}">Je le prends</button>`}</div>`; }).join("")}</div></section>`;
}

/* ---------- Culture ---------- */
const REF = Object.fromEntries(REFS.map(r => [r.id, r])), refJour = () => REFS[(Math.floor(Date.now()/864e5)*5) % REFS.length];
let cR = "", oj = null;
const uneRef = r => { const k = "r-" + r.id + ":o0"; return `<details class="met"><summary><span>${esc(r.n)}<span class="mut pt" style="display:block;font-weight:500">${esc(r.s)}</span></span></summary><p>${esc(r.o)}</p><p class="exr">${esc(r.x)}</p>${S.cartes[k] ? `<p class="gras" style="color:var(--ok)">Dans tes révisions.</p>` : `<button class="btn s" data-a="refrev" data-k="${r.id}">Ajouter à mes révisions</button>`}</details>`; };
const listeR = () => { const c = plat(cR), l = REFS.filter(r => !c || plat(r.n + r.s + r.o).includes(c)); return l.length ? l.map(uneRef).join("") : "<p>Aucune référence avec ce mot.</p>"; };
const an = a => a < 0 ? `${-a} av. J.-C.` : a;
const nvOrdre = () => { const n = Math.min(5, 3 + Math.floor((S.ordre?.s || 0)/3)), l = []; for (const d of melange(DATES)) if (l.length < n && l.every(x => Math.abs(x[0]-d[0]) > 4)) l.push(d); return {l, r:[], fin:false}; };
function ordre() {
  if (!oj) return `<section class="bloc" id="ordre"><h2>Dans l'ordre</h2><p>Des événements mélangés. Touche-les du plus ancien au plus récent. Plus tu gagnes, plus il y en a.</p><div class="rang"><button class="btn p s" data-a="ordre">Jouer</button>${S.ordre?.m ? `<span class="gras">Record : ${S.ordre.m} de suite</span>` : ""}</div></section>`;
  const b = [...oj.l].sort((x, y) => x[0]-y[0]);
  return `<section class="bloc" id="ordre"><h2>${oj.fin ? oj.ok ? "Tout juste" : "Pas tout à fait" : "Du plus ancien au plus récent"}</h2><div class="ch">${(oj.fin ? b : oj.l).map(d => { const i = oj.r.indexOf(d); return oj.fin ? `<div class="od ${oj.r[b.indexOf(d)] === d ? "ok" : "ko"}"><b>${an(d[0])}</b><span>${esc(d[1])}</span></div>` : `<button data-a="ordreT" data-k="${oj.l.indexOf(d)}" aria-pressed="${i >= 0}">${i >= 0 ? `<b>${i+1}.</b> ` : ""}${esc(d[1])}</button>`; }).join("")}</div>${oj.fin ? `<div class="rang"><button class="btn p s" data-a="ordre">Encore</button><span class="gras">${S.ordre.s} de suite, record ${S.ordre.m}</span></div>` : ""}</section>`;
}
/* Parler 2 minutes : l'enregistrement reste dans la page et disparaît quand on la quitte */
let im = null; const sujetIm = () => { const d = melange(DOM)[0][0]; return melange(RESERVE[d].split("|"))[0].replace(/ \(.*/, ""); };
function parler2() {
  if (!im) return `<section class="bloc" id="im"><h2>Parle 2 minutes</h2><p>Un sujet au hasard. Tu parles, puis tu te réécoutes : c'est la réécoute qui fait progresser.</p><div class="rang"><button class="btn p s" data-a="imNv">Tirer un sujet</button>${S.imp ? `<span class="gras">Fait ${pl(S.imp, "fois", "fois")}</span>` : ""}</div></section>`;
  if (im.e === 0) return `<section class="bloc" id="im"><p class="gras">Ton sujet</p><p class="gd">${esc(im.t)}</p><ol class="et3"><li>Ton idée principale.</li><li>Une raison.</li><li>Un exemple. Puis recommence.</li></ol><p class="pt mut">Tu ne connais rien au sujet ? Lis 1 minute <a href="${wiki(im.t)}" target="_blank" rel="noopener">sur Wikipédia</a>.</p><div class="rang"><button class="btn p s" data-a="imGo">Commencer à parler</button><button class="btn s" data-a="imNv">Un autre sujet</button></div></section>`;
  if (im.e === 1) return `<section class="bloc" id="im"><p class="gras">${esc(im.t)}</p><p class="num" id="imT" style="font-size:64px;font-weight:800">2:00</p><p>${im.r ? "Ça enregistre." : "Pas de micro : parle quand même, à voix haute."} Une idée, une raison, un exemple.</p><button class="btn p s" data-a="imFin">J'ai fini</button></section>`;
  return `<section class="bloc" id="im"><h2>Réécoute-toi</h2>${im.u ? `<audio controls src="${im.u}" style="width:100%"></audio>` : ""}<ol class="et3"><li>Combien de « euh » ?</li><li>Quelle est ta phrase la plus claire ?</li><li>Quelle idée n'avait pas d'exemple ?</li></ol><p class="pt mut">${im.u ? "L'enregistrement n'est pas gardé : il disparaît quand tu quittes la page." : "Sans enregistrement cette fois."}</p><div class="rang"><button class="btn p s" data-a="imNv">Un autre sujet</button><button class="btn s" data-a="imGo">Refaire le même</button></div></section>`;
}
const majIm = () => { const o = $("#im"); if (o) { o.outerHTML = parler2(); typo($("#im")); } };
const videIm = () => { if (!im) return; const x = im; im = null; try { x.r?.stop(); } catch {} x.f?.getTracks().forEach(p => p.stop()); if (x.u) URL.revokeObjectURL(x.u); };
async function debutIm() { const t = im.t; videIm(); const x = im = {t, e:1, d:Date.now() + 12e4, m:[]};
  try { const f = await navigator.mediaDevices.getUserMedia({audio:true}); if (im !== x) return f.getTracks().forEach(p => p.stop()); x.f = f; x.r = new MediaRecorder(f); x.r.ondataavailable = e => e.data.size && x.m.push(e.data); x.r.onstop = () => { f.getTracks().forEach(p => p.stop()); if (im !== x) return; if (x.m.length) x.u = URL.createObjectURL(new Blob(x.m, {type:x.r.mimeType})); x.e = 2; majIm(); }; x.r.start(); } catch { x.r = null; }
  if (im === x) { x.d = Date.now() + 12e4; eveil(true); majIm(); } }
function finIm() { if (im?.e !== 1) return; eveil(false); S.imp = (S.imp||0) + 1; S.dos[jour()] = 1; ajoute(Math.max(0, 2 - (im.d - Date.now())/6e4)); garde(); if (im.r && im.r.state !== "inactive") im.r.stop(); else { im.e = 2; majIm(); } }
setInterval(() => { if (im?.e !== 1) return; const r = im.d - Date.now(), o = $("#imT"); if (r <= 0) return finIm(); if (o) o.textContent = duree(r + 999); }, 300);
const majOrdre = () => { const o = $("#ordre"); if (o) { o.outerHTML = ordre(); typo($("#ordre")); } };
const vCulture = () => { const r = refJour(); return `<header><a class="lien" href="#explorer">Retour</a><h1>Culture</h1><p>Ce qui te permet de suivre une discussion, un article ou un film sans rater les sous-entendus.</p></header>
<section class="cap bd" style="${monde("art")}"><p class="gras">La référence du jour</p><p class="gd">${esc(r.n)}</p><p>${esc(r.s)} ${esc(r.o)}</p><p class="exr">${esc(r.x)}</p>${S.cartes["r-"+r.id+":o0"] ? `<p class="gras">Dans tes révisions.</p>` : `<button class="btn s blanc" data-a="refrev" data-k="${r.id}">Ajouter à mes révisions</button>`}</section>
${parler2()}
${ordre()}
<section><h2>${REFS.length} références qu'on entend partout</h2><input type="search" id="cR" value="${esc(cR)}" placeholder="Chercher : Achille, Molière, guerre…" aria-label="Chercher une référence"><div class="liste" id="lR">${listeR()}</div></section>`; };
const vSignes = () => `<header><a class="lien" href="#explorer">Retour</a><h1>Être intelligent aujourd'hui</h1><p>Ce n'est plus savoir beaucoup de choses par cœur : un téléphone le fait. Voici 7 signes, et où les travailler.</p></header><section><div class="liste">${SIGNES.map(([a, b, h, t]) => `<div class="gens"><h3>${esc(a)}</h3><p>${esc(b)}</p><a class="lien" href="${h}">${esc(t)}</a></div>`).join("")}</div></section><section><h2>D'où ça vient</h2><p>Quand on demande aux gens de décrire quelqu'un d'intelligent, trois idées reviennent : résoudre des problèmes, bien parler, être à l'aise avec les autres.</p>${lk("Robert Sternberg, 1985", "https://faculty.weber.edu/eamsel/Research%20Groups/Dual%20PRocess%20Research/Papers/Sternberg%20(1985).pdf")}<p>Chez les employeurs, la réflexion analytique est la compétence la plus demandée : 7 entreprises sur 10 la jugent essentielle.</p>${lk("Forum économique mondial, 2025", "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/")}<p>La liste des 7 signes est une synthèse faite pour cette appli, pas une définition officielle : les chercheurs eux-mêmes ne sont pas tous d'accord.</p></section>`;

/* ---------- Zen ---------- */
let zp = null; // séance en cours : {g:"souffle"|"seance"|"min", id, i, t0, fin}
const ZS = Object.fromEntries(SOUFFLES.map(x => [x.id, x])), ZG = Object.fromEntries(SEANCES.map(x => [x.id, x]));
const caseZ = id => (S.zen[jour()]||[]).includes(id), coche = id => { const j = jour(), l = S.zen[j] || []; if (!l.includes(id)) S.zen[j] = [...l, id]; };
let verrou = null; const eveil = async on => { try { if (on) verrou = await navigator.wakeLock?.request("screen"); else { await verrou?.release(); verrou = null; } } catch {} };
function vZen() {
  if (zp) return vJoue();
  const j = jour(), f = S.zen[j] || [], s = [...Array(7)].map((_, i) => plus(i-6)), grp = {}; SEANCES.forEach(x => (grp[x.g] ||= []).push(x));
  const lig = x => `<button class="res" data-a="seance" data-k="${x.id}">${ic("play")}<span><span class="gras">${x.n}</span><small>${x.m}, guidé</small></span>${ic("va")}</button>`;
  const cj = CONSEILS.filter(c => c[0] !== "Ça ne sert à rien"), c = cj[(Math.floor(Date.now()/864e5)*5) % cj.length], quand = [...new Set(CONSEILS.map(c => c[0]))];
  return `<header><a class="lien" href="#explorer">Retour</a><h1>Zen</h1><p>Ce qui met ton cerveau en état d'apprendre et de retenir.</p></header>
  <section class="cap bd" style="${monde("esp")}"><p class="gras">Conseil du jour</p><p class="gd">${esc(c[1])}</p><p>${esc(c[2])} ${esc(c[3])}</p></section>
  <section><h2>Prêt à apprendre ?</h2><p>30 secondes avant ta séance.</p><div class="ck">${PRET.map((x, i) => `<button data-a="pret" data-k="${i}" aria-pressed="${pretC.has(i)}"><i></i><span class="gras">${esc(x)}</span></button>`).join("")}</div>${pretC.size >= PRET.length ? `<a class="btn p l" href="#aujourdhui">C'est parti</a>` : ""}</section>
  ${quand.map(q => `<section><h2>${esc(q)}</h2><div class="liste">${CONSEILS.filter(c => c[0] === q).map(c => `<details class="met"><summary><span>${esc(c[1])}<span class="mut pt" style="display:block;font-weight:500">${esc(c[2])}</span></span>${jauge(c[4])}</summary><p>${esc(c[3])}</p>${c[5] ? `<p class="pt"><span class="gras">${PRV[c[4]]}.</span> <a href="${esc(c[6])}" target="_blank" rel="noopener">${esc(c[5])}</a></p>` : ""}</details>`).join("")}</div></section>`).join("")}
  <section><h2>Ma journée au mieux</h2><p>${f.length} sur ${JOURNEE.length} aujourd'hui. Vise 6, pas la perfection.</p><div class="ck">${JOURNEE.map(([id, n, p]) => `<button data-a="zcase" data-k="${id}" aria-pressed="${f.includes(id)}"><i></i><span><span class="gras">${esc(n)}</span><small>${esc(p)}</small></span></button>`).join("")}</div><div class="pj" role="img" aria-label="Cases cochées ces 7 derniers jours">${s.map(d => { const n = (S.zen[d]||[]).length; return `<span><i style="height:${n ? 100*n/JOURNEE.length : 0}%"></i><small>${n || ""}</small></span>`; }).join("")}</div><div class="rang entre pt mut"><span>il y a 6 jours</span><span>aujourd'hui</span></div></section>
  <section><h2>Si tu veux un coup de pouce</h2><div class="liste"><details class="met"><summary><span>Exercices guidés</span></summary><div class="souf">${SOUFFLES.map(x => `<button data-a="souffle" data-k="${x.id}"><span class="gras">${x.n}</span><small>${x.r}</small></button>`).join("")}</div><div class="liste">${MINUTEURS.map((x, i) => `<button class="res" data-a="minut" data-k="${i}">${ic("temps")}<span><span class="gras">${x[0]}, ${x[1]} min</span><small>${esc(x[2])}</small></span>${ic("va")}</button>`).join("")}${Object.values(grp).flat().map(lig).join("")}</div><p class="pt mut">Douleur ou vertige : arrête. En cas de problème de santé, demande d'abord à un médecin.</p></details><details class="met"><summary><span>Vider mon sac</span></summary><p>Rien n'est enregistré : quand tu jettes, c'est parti.</p>${micro("zt")}<textarea id="zt" style="margin:12px 0" placeholder="Ce qui me pèse…" aria-label="Ce qui me pèse"></textarea><button class="btn p" data-a="jette">Jeter</button></details></div></section>
  <section class="bloc"><h3>Si ça ne va pas</h3><p>Mal-être depuis plus de deux semaines : parles-en à un médecin. Idées noires, pour toi ou un proche : appelle le 3114, gratuit, jour et nuit, en France. Danger immédiat : le 15 ou le 112.</p></section>`;
}
const pretC = new Set();
function vJoue() {
  const s = zp.g === "souffle" ? ZS[zp.id] : zp.g === "seance" ? ZG[zp.id] : null;
  if (zp.fin) return `<div class="joue"><h1>C'est fait</h1><p>${zp.g === "min" ? "Lève-toi, bois un verre d'eau, puis décide si tu continues." : "Prends 10 secondes pour voir comment tu te sens."}</p><button class="btn blanc l" data-a="zstop">Terminer</button></div>`;
  return `<div class="joue"><h1>${zp.g === "min" ? MINUTEURS[zp.id][0] : s.n}</h1><p>${zp.g === "min" ? esc(MINUTEURS[zp.id][2]) : zp.g === "souffle" ? esc(s.x) : ""}</p>${zp.g === "souffle" ? `<div class="rond"><i id="zr"></i><strong id="zm" aria-live="off"></strong></div>` : `<div class="rond fixe"><strong id="zm"></strong></div>`}<p class="gd" id="zg"></p><p id="zh"></p><p class="num" id="zt2"></p>${zp.g === "souffle" ? `<div class="rang" role="group" aria-label="Durée">${[1,3,5].map(n => `<button class="btn s ${zp.min === n ? "blanc" : "vide2"}" data-a="zmin" data-k="${n}">${n} min</button>`).join("")}</div><p class="pt">Assis ou allongé, jamais en conduisant. Si la tête tourne, respire normalement.</p>${s.s ? `<p class="pt"><a href="${s.s[1]}" target="_blank" rel="noopener">${esc(s.s[0])}</a></p>` : ""}` : ""}<button class="lien" data-a="zstop">Arrêter</button></div>`;
}
const finZ = () => { zp.fin = true; if (zp.g !== "min") coche("calme"); if (zp.g === "seance" && ZG[zp.id].g === "Bouger") S.dos[jour()] ||= 0; garde(); eveil(false); navigator.vibrate?.(200); rendu(); };
function tic() {
  if (!zp || zp.fin || route() !== "zen") return; const t = (Date.now() - zp.t0)/1000, E1 = (i, x) => { const o = $(i); if (o && o.textContent !== String(x)) o.textContent = x; };
  if (zp.g === "min") { const r = MINUTEURS[zp.id][1]*60 - t; if (r <= 0) return finZ(); return E1("#zm", duree(r*1000 + 999)); }
  if (zp.g === "souffle") { const c = ZS[zp.id].c, tour = c.reduce((a, x) => a + x[1], 0), tot = Math.ceil(zp.min*60/tour)*tour; if (t >= tot) return finZ(); let u = t % tour, i = 0; while (u >= c[i][1]) u -= c[i++][1];
    if (zp.ph !== i + "/" + Math.floor(t/tour)) { zp.ph = i + "/" + Math.floor(t/tour); const o = $("#zr"); if (o) { o.style.transitionDuration = c[i][1] - u + "s"; o.style.transform = `scale(${c[i][2]})`; } }
    E1("#zm", Math.ceil(c[i][1] - u)); E1("#zg", c[i][0]); return E1("#zt2", duree((tot - t)*1000 + 999)); }
  const p = ZG[zp.id].p; let u = t, i = 0; while (i < p.length && u >= p[i][1]) u -= p[i++][1]; if (i >= p.length) return finZ();
  if (zp.ph !== i) { if (zp.ph != null) navigator.vibrate?.(80); zp.ph = i; } E1("#zm", Math.ceil(p[i][1] - u)); E1("#zg", p[i][0]); E1("#zh", p[i][2]); E1("#zt2", i + 1 < p.length ? "Ensuite : " + p[i+1][0] : "Dernier geste");
}
setInterval(tic, 200);
const lanceZ = x => { zp = {...x, t0:Date.now()}; eveil(true); rendu(); scrollTo(0, 0); tic(); };

/* ---------- Actualité : le téléphone lit les flux des médias, rien ne passe par un serveur à nous ---------- */
let AC = {t:0, une:[], rub:{}, mois:null, ko:[]}, acE = "", fA = "pol"; try { const x = JSON.parse(localStorage.getItem("roue-actu")); if (x?.une) AC = {...AC, ...x}; } catch {}
const VIDE = new Set("unis direct quelque chose comment apres dans pour avec sans plus moins selon apres avant entre leur leurs cette sont etait etre avoir fait faire tout tous toute contre comme mais elle elles nous vous dont depuis encore aussi deux trois quatre annee annees jour jours vendredi samedi dimanche lundi mardi mercredi jeudi janvier fevrier mars avril juin juillet aout septembre octobre novembre decembre france francais francaise noel monde pays apres face ceux quand peut doit sera cela".split(" "));
const cleMots = x => new Set((x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]{4,}/g) || []).filter(w => !VIDE.has(w)).map(w => w.slice(0, 6)));
async function litFlux([m, u]) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
  try { const r = await fetch(u, {signal:c.signal}); if (!r.ok) throw 0; const d = new DOMParser().parseFromString(await r.text(), "text/xml"), net = x => { const e = document.createElement("textarea"); e.innerHTML = String(x || "").replace(/<[^>]*>/g, " "); return e.value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); };
    return [...d.querySelectorAll("item")].map(i => { const g = n => i.getElementsByTagName(n)[0]?.textContent || ""; return {m, t:net(g("title")), x:net(g("description")).slice(0, 240), u:g("link").trim().replace(/#xtor.*$/, ""), d:Date.parse(g("pubDate")) || 0}; }).filter(a => a.t && /^https:\/\//.test(a.u) && a.d > Date.now() - 6048e5 && !/\/(sport|a-vif|debat|debats|opinions?|horoscope|jeux)\//.test(a.u));
  } finally { clearTimeout(t); }
}
function regroupe(l) { // même sujet = plusieurs mots rares en commun ; plus il y a de médias, plus c'est important
  const g = []; for (const a of l.filter(a => a.d > Date.now() - 1728e5).sort((p, q) => q.d - p.d)) { const k = cleMots(a.t); let b = null, bs = 0; for (const x of g) for (const y of x.k) { let n = 0; for (const w of k) if (y.has(w)) n++; const s = n/Math.min(k.size, y.size); if (n >= 2 && s >= .34 && s > bs) { b = x; bs = s; } } if (b) { b.a.push(a); b.k.push(k); } else g.push({a:[a], k:[k]}); }
  return g.map(x => { const u = []; for (const a of x.a) if (!u.some(b => b.m === a.m)) u.push(a); return {a:u, n:u.length, d:Math.max(...u.map(a => a.d))}; }).sort((p, q) => q.n - p.n || (q.a.some(a => a.m === "fi") - p.a.some(a => a.m === "fi")) || q.d - p.d).slice(0, 8);
}
async function moisWiki() { // faits du mois, écrits par les contributeurs de Wikipédia
  const d = new Date(), p = d.toLocaleDateString("fr-FR", {month:"long"}), t = p[0].toUpperCase() + p.slice(1) + "_" + d.getFullYear(), j = await jsonDe("https://fr.wikipedia.org/w/api.php?action=parse&prop=text&format=json&formatversion=2&origin=*&redirects=1&page=" + encodeURIComponent(t)), h = new DOMParser().parseFromString(j.parse.text, "text/html"); h.querySelectorAll("sup.reference,style,.mw-editsection").forEach(e => e.remove());
  return {p:t, l:[...h.querySelectorAll("li")].map(e => e.textContent.replace(/\s+/g, " ").trim()).filter(x => /^\d{1,2}(er)?( et \d{1,2}| au \d{1,2}|-\d{1,2})? \p{L}+( \d{4})? ?:/u.test(x) && x.length > 40).slice(-8).reverse().map(x => x.length > 330 ? x.slice(0, 325).replace(/\s\S*$/, "") + "…" : x)};
}
async function actu(force) {
  if (acE === "cours" || !force && Date.now() - AC.t < 18e5) return; acE = "cours"; majA();
  const cles = Object.keys(FLUX), taches = cles.flatMap(k => FLUX[k].map(f => [k, f])), res = await Promise.allSettled(taches.map(([, f]) => litFlux(f))), ko = [], lots = {};
  res.forEach((x, i) => { const [k, f] = taches[i]; if (x.status === "fulfilled") (lots[k] ||= []).push(...x.value); else if (k === "une") ko.push(f[0]); });
  if (!Object.values(lots).some(l => l.length)) { acE = "ko"; return majA(); }
  const uniq = l => { const v = new Set(); return (l||[]).sort((p, q) => q.d - p.d).filter(a => !v.has(a.u) && v.add(a.u)); }, rub = {}; for (const [k] of RUBRIQUES) if (k !== "gue") rub[k] = uniq(lots[k]).slice(0, 10);
  rub.gue = uniq([...(lots.mon||[]), ...(lots.une||[])].filter(a => GUERRE.test(a.t))).slice(0, 10);
  AC = {t:Date.now(), une:regroupe([...(lots.une||[]), ...["pol","mon","eco"].flatMap(k => lots[k]||[])]), rub, mois:AC.mois, ko}; acE = "";
  const garderA = () => { try { localStorage.setItem("roue-actu", JSON.stringify(AC)); } catch {} }; garderA(); majA();
  try { AC.mois = await moisWiki(); garderA(); majA(); } catch {}
}
const heure = d => { const h = (Date.now() - d)/36e5; return h < 1 ? `il y a ${Math.max(1, Math.round(h*60))} min` : h < 24 ? `il y a ${Math.round(h)} h` : dateFr(jour(new Date(d))); };
const art = a => `<a class="gens ar" href="${esc(a.u)}" target="_blank" rel="noopener"><h3>${esc(a.t)}</h3>${a.x ? `<p>${esc(a.x)}${a.x.length >= 240 ? "…" : ""}</p>` : ""}<p class="pt mut">${MEDIAS[a.m][0]}, ${heure(a.d)}</p></a>`;
const tete = g => g.a.find(x => x.m === "fi") || g.a[0];
const gros = g => { const a = tete(g); return `<div class="gens"><p class="pt gras">${g.n > 1 ? `${g.n} médias en parlent` : MEDIAS[a.m][0]}, ${heure(g.d)}</p><h3 style="font-size:23px">${esc(a.t)}</h3>${a.x ? `<p>${esc(a.x)}${a.x.length >= 240 ? "…" : ""}</p>` : ""}<div class="rang">${g.a.map(x => `<a class="btn s" href="${esc(x.u)}" target="_blank" rel="noopener">${MEDIAS[x.m][0]}</a>`).join("")}</div></div>`; };
const corpsA = () => !AC.t ? `<p>${acE === "ko" ? "Les médias ne répondent pas. Vérifie ta connexion, puis touche « Actualiser »." : "Je lis les journaux…"}</p>` : `<section><h2>L'essentiel</h2><p class="pt mut">Classé par nombre de médias qui en parlent. ${heure(AC.t) === "il y a 1 min" ? "À jour." : `Lu ${heure(AC.t)}.`}${acE === "ko" ? " Pas de connexion : voici la dernière lecture." : ""}${AC.ko?.length ? ` Sans réponse : ${AC.ko.map(m => MEDIAS[m][0]).join(", ")}.` : ""}</p><div class="liste">${AC.une.slice(0, 6).map(gros).join("")}</div></section>
  <section><h2>Par sujet</h2>${filtres("fA", RUBRIQUES, fA)}<div class="liste">${(AC.rub[fA]||[]).slice(0, 8).map(art).join("") || "<p>Rien de récent sur ce sujet.</p>"}</div></section>
  ${AC.mois?.l?.length ? `<section><h2>Le mois en bref</h2><ul class="mb">${AC.mois.l.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="pt mut">Écrit par les contributeurs de Wikipédia, licence CC BY-SA. <a href="https://fr.wikipedia.org/wiki/${encodeURIComponent(AC.mois.p)}" target="_blank" rel="noopener">Voir la page et les sources</a></p></section>` : ""}`;
const majA = () => { const o = $("#ac"); if (o && !dic) { o.innerHTML = corpsA(); typo(o); } const b = $("#acb"); if (b) { b.disabled = acE === "cours"; b.textContent = acE === "cours" ? "Lecture…" : "Actualiser"; } const l = $("#acl"); if (l && AC.une[0]) l.textContent = tete(AC.une[0]).t; };
const vActu = () => { const j = jour(); setTimeout(actu, 0); return `<header><a class="lien" href="#explorer">Retour</a><div class="rang entre"><h1>Actu</h1><button class="btn s blanc" id="acb" data-a="actuR">Actualiser</button></div><p>Le ${new Date().toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long"})}. L'essentiel en 5 minutes, puis tu fermes.</p></header><div id="ac" style="display:grid;gap:30px">${corpsA()}</div>
  <section class="bloc"><h2>Et toi, tu retiens quoi ?</h2><p>Dis les 3 infos du jour sans regarder. C'est ça qui te rend capable d'en parler.</p>${micro("an")}<textarea id="an" style="min-height:110px" maxlength="2000" placeholder="1. …" aria-label="Ce que je retiens de l'actu">${esc(S.act[j] || "")}</textarea></section>
  <section><h2>Lire sans se faire avoir</h2><ol class="et3">${ACTU.r.map(x => `<li>${esc(x)}</li>`).join("")}</ol>${ACTU.l.map(ressource).join("")}<p class="pt mut">Sources : ${Object.values(MEDIAS).map(([n, d]) => `${n} (${d})`).join(", ")}. Les titres et les extraits sont ceux des médias, l'appli ne réécrit rien et ne prend pas parti.</p></section>`; };

/* ---------- Explorer ---------- */
const vExplorer = () => { const f = FI[(Math.floor(Date.now()/864e5)*7) % FI.length], T1 = (h, d, n, s, ds, g = "") => `<a class="ex ${g}" href="${h}" style="${monde(d)}">${ds ? dessin(ds) : ""}<strong>${n}</strong><small>${s}</small></a>`;
  return `<header><h1>Explorer</h1></header><div class="exs">${T1("#defis", "his", "Défis", `${DEFIS.length} défis dans la vraie vie`, "soc", "gr")}${T1("#actu", "mon", "Actu", "Ce qui se passe, chaque jour", "mon", "gr")}${T1("#culture", "art", "Culture", "Références et repères", "art")}${T1("#zen", "esp", "Zen", "Être prêt à apprendre", "cer")}${T1("#themes", "soc", "Thèmes", `${mesures().themes} sur ${T.length} terminés`, "his")}${T1("#oeuvres", "phi", "Œuvres", `${OE.length} livres et films`, "cin")}${T1("#figures", "cin", "Figures", `Aujourd'hui : ${esc(f.n)}`, "phi")}${T1("#methodes", "sci", "Méthodes", "Apprendre à apprendre", "sci")}${T1("#capitaux", "eco", "4 capitaux", "Culturel, social, argent, réputation", "eco")}${T1("#signes", "lan", "Intelligent ?", "Ce que ça veut dire aujourd'hui", "esp")}</div>`; };

/* ---------- Séance ---------- */
const PAS = ["Avant","Mission","De mémoire","Quiz","Prends la parole"];
let q = S.qz || null; // quiz en cours : {id, i, ordre, choix, vu}
function vTheme(id) {
  const t = PAR[id]; if (!t) return `<p>Ce thème n'existe pas.</p>`;
  const h = S.th[id] || {e:0}, cur = S.cur === id, e = cur ? h.e : -1;
  const tete = `<header><div class="rang entre"><a class="lien" href="${cur ? "#aujourdhui" : "#themes"}">Retour</a>${etoile(id, t.t)}</div><p class="gras">${DN[t.d]}</p><h1>${esc(t.t)}</h1>${cur && e < 5 ? `<div class="pas" role="img" aria-label="Étape ${e+1} sur 5">${PAS.map((_, i) => `<i class="${i < e ? "f" : i === e ? "c" : ""}"></i>`).join("")}</div><p class="pt gras">${e+1}. ${PAS[e]}</p>` : ""}${e >= 0 ? "" : dessin(t.d)}</header>`;
  if (!cur) { // fiche libre
    if (!h.fin && !h.ses) return tete + `<p>${esc(t.acc)}</p><p class="bloc ciel">Ce thème est encore dans la machine. Attends qu'il sorte, ou prends-le avec ton joker de la semaine.</p><button class="btn p" data-a="prend" data-k="${id}" ${S.joker === semaine() ? "disabled" : ""}>${S.joker === semaine() ? "Joker déjà utilisé cette semaine" : "Prendre ce thème avec mon joker"}</button>${oeuvresDe(t)}`;
    return tete + bilan(t, h) + suivi(t) + res(t) + oeuvresDe(t) + leçon(t) + `<section><h2>Ce que tu avais écrit</h2><p class="pre">${esc(h.txt || "Rien pour l'instant.")}</p>${h.deb ? `<p class="pre">${esc(h.deb)}</p>` : ""}</section><button class="btn" data-a="refaire" data-k="${id}">Refaire la séance</button>`;
  }
  if (e === 0) { q = q?.id === id && q.m === "av" ? q : {id, m:"av", i:0, r:[], c:melange([1,2,3])}; const x = t.q[q.i];
    return tete + `<section><p>${esc(t.acc)}</p><p class="mut pt">Question ${q.i+1} sur 3. Réponds au feeling : tu verras les réponses à la fin. Chercher avant d'apprendre aide à retenir.</p><h2>${esc(x[0])}</h2><div class="ch">${q.c.map(c => `<button data-a="avant" data-k="${c}">${esc(x[c])}</button>`).join("")}<button data-a="avant" data-k="0">Je ne sais pas</button></div></section>`; }
  if (e === 1) { const ch = h.ch;
    return tete + `<section class="bloc ciel"><h2>Ta mission</h2><p>${esc(t.m)}</p><div class="rang">${ch ? `<span class="num" style="font-size:28px;font-weight:800" id="chrono" data-t="${ch}">${duree(Date.now()-ch)}</span><button class="btn p s" data-a="stop">J'ai fini</button>` : `<button class="btn p s" data-a="chrono">Lancer le chrono</button>${h.mi ? `<span class="gras">${nb(h.mi)} min déjà faites</span>` : ""}`}</div><p class="pt mut">Le chrono compte ton temps pendant que tu es sur une vidéo ou un livre.</p></section>${conseil(t)}${res(t)}${t.jeu ? monty() : ""}${leçon(t)}${oeuvresDe(t)}${h.ses ? suivi(t) : ""}<button class="btn p l" data-a="pas">J'ai compris, je passe à la suite</button>`; }
  if (e === 2) return tete + `<section><h2>Sans regarder : qu'as-tu retenu ?</h2><p>Écris au moins 3 choses avec tes mots. C'est l'étape la plus utile de toute la séance.</p><textarea id="txt" data-c="txt" placeholder="1. …">${esc(h.txt||"")}</textarea><div class="rang entre"><span class="mut pt" id="cpt">${pl(mots(h.txt),"mot")}</span></div></section><button class="btn p l" data-a="pas">Continuer</button>`;
  if (e === 3) return tete + quiz(t);
  if (e === 4) return tete + parole(t, h);
  return tete;
}
const conseil = t => { const x = MET[CONSEIL[t.f][T.indexOf(t) % 2]]; return `<section><h2>Ta méthode aujourd'hui : ${esc(x.n.toLowerCase())}</h2><ol class="et3">${x.e.map(e => `<li>${esc(e)}</li>`).join("")}</ol><a class="lien" href="#methodes">Voir les 12 méthodes</a></section>`; };
const leçon = t => `<section><h2>L'essentiel</h2><p class="pre">${esc(t.n)}</p>${t.lib ? `<p class="pt mut">Texte de Wikipédia, licence CC BY-SA. Les questions de ce thème sont fabriquées automatiquement à partir de l'article.</p>` : ""}</section>${!t.v.length ? "" : `<section><h2>Les mots à avoir</h2><dl>${t.v.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></section>`}`;
const res = t => `<section><h2>À ouvrir</h2><p class="mut pt">Coche ce que tu as vu ou lu.</p>${liensT(t).map((x, i) => { const v = !!S.th[t.id]?.ck?.["l"+i]; return `<div class="coch"><button data-a="coch" data-k="${t.id}" data-n="l${i}" aria-pressed="${v}" aria-label="Vu ou lu : ${esc(x[1])}"><i></i></button>${ressource(x)}</div>`; }).join("")}</section>`;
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
const oeuvresDe = t => !t.l.length ? "" : `<section><h2>Pour aller plus loin</h2>${t.l.map(o => oeuvre(o, t)).join("")}</section>`;
const NV = ["","Facile","Moyen","Exigeant"];
function oeuvre([g, ti, au, no, ni], t) {
  const k = g + ":" + ti, s = S.oeu[k] || {}, u = lienOeuvre(g, ti, au), lib = /[Gg]ratuit/.test(no);
  return `<details style="${monde(t.d)}"><summary><span class="couv ${g}">${dessin(t.d)}</span><span>${esc(ti)}<span class="mut pt" style="display:block;font-weight:500">${g === "film" ? "Film" : "Livre"} de ${esc(au)}. ${NV[ni]}${s.vu ? ", " + (g === "film" ? "vu" : "lu") + (s.no ? ` ${s.no}/5` : "") : ""}</span></span></summary><p>${esc(no)}</p><div class="rang"><a class="btn s" href="${u.avis}" target="_blank" rel="noopener">Avis des gens</a>${lib ? `<a class="btn s" href="${u.gratuit}" target="_blank" rel="noopener">Lire gratuitement</a>` : ""}<a class="btn s" href="${u.ou}" target="_blank" rel="noopener">${g === "film" ? "Où le voir" : "Trouver en bibliothèque"}</a></div><div class="rang"><button class="btn s ${s.vu ? "p" : ""}" data-a="vu" data-k="${esc(k)}" aria-pressed="${!!s.vu}">${g === "film" ? "Je l'ai vu" : "Je l'ai lu"}</button>${g === "livre" && !s.vu && !S.livres.some(l => plat(l.t) === plat(ti)) ? `<button class="btn s" data-a="jelis" data-k="${esc(ti)}" data-n="${esc(au.split(",")[0])}">Je le lis en ce moment</button>` : ""}${s.vu ? [1,2,3,4,5].map(n => `<button class="btn s ${s.no === n ? "b" : ""}" data-a="noteo" data-k="${esc(k)}" data-n="${n}" aria-label="Ma note : ${n} sur 5">${n}</button>`).join("") : ""}${etoile(k, ti)}</div></details>`;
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
  const c = plat(cT), l = [...ROND, ...T.slice(BASE_T).reverse()].filter(t => (fT === "tous" || fT === "faits" && S.th[t.id]?.fin || fT === "cours" && S.th[t.id]?.ses && !S.th[t.id].fin || fT === "auto" && t.lib || fT === "reste" && !S.th[t.id]?.fin || fT === "fav" && S.fav[t.id]?.on || t.d === fT) && (!c || plat(t.t + t.acc + DN[t.d] + t.v.map(v => v[0]).join("")).includes(c)));
  return l.length ? l.map(t => { const x = `class="tuile" style="${monde(t.d)}"`, y = `${dessin(t.d)}<strong>${esc(t.t)}</strong><small>${FORM[t.f]}, ${t.min} min</small>`; return `<div class="carte" style="${monde(t.d)}">${choix ? `<button ${x} data-a="prend" data-k="${t.id}">${y}</button>` : `<a ${x} href="#t-${t.id}">${y}</a>`}${etoile(t.id, t.t)}${S.th[t.id]?.fin ? '<span class="fait">Fini</span>' : S.th[t.id]?.ses ? `<span class="fait">${avance(t).join(" sur ")}</span>` : t.lib ? '<span class="fait">Nouveau</span>' : ""}</div>`; }).join("") : `<p>Aucun thème ici. ${fT === "fav" ? "Touche l'étoile d'un thème pour l'ajouter." : ""}</p>`;
}
const vThemes = () => `<header>${choix ? "" : `<a class="lien" href="#explorer">Retour</a>`}<h1>${choix ? "Choisis ton thème" : `${T.length} thèmes`}</h1><p class="mut">${choix ? "Ton joker est utilisé quand tu touches un thème." : `${pl(mesures().themes,"terminé")}. Touche l'étoile pour garder un favori.`}</p><input type="search" id="cT" value="${esc(cT)}" placeholder="Chercher un thème ou un mot" aria-label="Chercher un thème"></header>${filtres("fT", [["tous","Tous"],["reste","À faire"],["cours","En cours"],["faits","Finis"],["auto","Ajoutés"],["fav","Favoris"], ...DOM], fT)}<div class="liste grille" id="lT">${listeT()}</div>`;
const OE = []; { const vus = new Set(); for (const t of ROND) for (const o of t.l) { const k = o[0]+o[1]; if (!vus.has(k)) { vus.add(k); OE.push([o, t]); } } }
function listeO() {
  const c = plat(cO), l = OE.filter(([o, t]) => { const k = o[0]+":"+o[1]; return (fO === "tous" || fO === o[0] || fO === "n"+o[4] || fO === "lib" && /[Gg]ratuit/.test(o[3]) || fO === "fav" && S.fav[k]?.on || fO === "vu" && S.oeu[k]?.vu) && (!c || plat(o[1]+o[2]+DN[t.d]).includes(c)); });
  return l.length ? l.map(([o, t]) => oeuvre(o, t)).join("") : `<p class="mut" style="padding:16px 0">Aucune œuvre ici.</p>`;
}
const seg = v => `<a class="lien" href="#explorer">Retour</a><div class="seg" role="group" aria-label="Bibliothèque">${[["oeuvres","Œuvres"],["figures","Figures"],["methodes","Méthodes"]].map(([k, n]) => `<a href="#${k}" ${k === v ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</div>`;
const vOeuvres = () => `<header>${seg("oeuvres")}<h1>${OE.length} œuvres à connaître</h1><p class="mut">Commence par « Facile ». « Avis des gens » ouvre les critiques de SensCritique.</p><input type="search" id="cO" value="${esc(cO)}" placeholder="Titre ou auteur" aria-label="Chercher une œuvre"></header>${filtres("fO", [["tous","Tout"],["n1","Facile"],["livre","Livres"],["film","Films"],["lib","Gratuits"],["fav","Favoris"],["vu","Lus et vus"],["n2","Moyen"],["n3","Exigeant"]], fO)}<div class="liste" id="lO">${listeO()}</div>`;

/* ---------- Figures ---------- */
let fF = "tous";
const ini = f => { const l = f.n.replace(/\(.*/, "").split(/[ -]+/).filter(w => /^[A-ZÀ-Ý]/.test(w)); return l.length > 1 ? l[0][0] + l.at(-1)[0] : f.n.slice(0, 2); };
const ans = ([a, b]) => a < 0 ? `${-a} à ${-b} av. J.-C.` : b ? `${a} à ${b}` : `${a}`;
const vie = f => !f.y ? "" : f.y[1] ? ans(f.y) : `depuis ${f.y[0]}`;
const vFigures = () => `<header>${seg("figures")}<h1>${FI.length} figures à connaître</h1><p class="mut">Pour chacune : son idée, ce que tu peux lui prendre, par où commencer.</p></header>${filtres("fF", [["tous","Toutes"],["fav","Favoris"], ...Object.entries(GROUPES).map(([k, [n]]) => [k, n])], fF)}<div class="liste grille">${FI.filter(f => fF === "tous" || f.g === fF || fF === "fav" && S.fav["f-"+f.id]?.on).map(f => `<div class="carte fig" style="${monde(GROUPES[f.g][1])}"><a class="tuile" href="#f-${f.id}"><span class="mono" aria-hidden="true">${ini(f)}</span><strong>${esc(f.n)}</strong><small>${vie(f)}</small></a>${etoile("f-"+f.id, f.n)}${S.cartes["f-"+f.id+":o0"] ? '<span class="fait">En révision</span>' : ""}</div>`).join("") || `<p>Aucune figure ici. Touche l'étoile d'une figure pour l'ajouter.</p>`}</div>`;
function vFigure(id) {
  const f = FIG[id]; if (!f) return `<p>Cette figure n'existe pas.</p>`; const k = "f-"+id+":o0", c = S.cartes[k];
  return `<header class="fg"><span class="mono" aria-hidden="true">${ini(f)}</span><div class="rang entre"><a class="lien" href="#figures">Retour</a>${etoile("f-"+id, f.n)}</div><p class="gras">${GROUPES[f.g][0]}${f.y ? ", " + vie(f) : ""}</p><h1>${esc(f.n)}</h1></header><section><h2>Son idée</h2><p>${esc(f.i)}</p></section><section class="bloc ciel"><h2>À lui prendre</h2><p>${esc(f.a)}</p></section><section><h2>Par où commencer</h2><p>${esc(f.o)}</p>${ressource(["wiki", f.n, "Wikipédia", wiki(f.w || f.n)])}</section><section><h2>Pour t'en souvenir</h2><p>${esc(f.q[0])}</p>${c ? `<p class="gras" style="color:var(--ok)">Dans tes révisions, prochaine fois le ${dateFr(c.d)}.</p>` : `<button class="btn p l" data-a="figrev" data-k="${id}">Ajouter à mes révisions</button>`}</section>`;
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
  <section><h2>Tes chiffres</h2><div class="tuiles"><div><span class="num">${e.n ? nb(100*e.k/e.n) + " %" : "–"}</span>retenu après 7 jours ou plus${e.n && e.n < 20 ? ` (${e.n} réponses, encore fragile)` : ""}</div><div><span class="num">${e.solides}</span>savoirs solides sur ${total()}</div><div><span class="num">${e.sn ? nb(100*(Object.values(S.cartes).reduce((x, c) => x+c.s[1], 0))/e.sn) + " %" : "–"}</span>de justesse quand tu te dis sûr</div><div><span class="num">${e.avis ? nb(e.clarte,1) : "–"}</span>${e.avis ? `clarté sur 5, selon ${pl(e.avis,"proche")}` : "aucun avis de proche"}</div></div>
  <div class="cond"><div><span>Équivalent d'une année de collège (environ 900 h de cours)</span><span class="gras" style="white-space:nowrap;flex:none">${nb(e.heures/9,1)} %</span></div>${barre(e.heures, 900)}</div></section>
  <section><h2>Domaine par domaine</h2>${DOM.map(([k, n]) => `<div class="dom" style="${monde(k)}"><span>${n}</span>${barre(e.dom[k]||0, 6)}<span class="gras">${e.dom[k]||0} / 6</span></div>`).join("")}</section>
  <a class="res" href="#methodes">${ic("oe")}<span><span class="gras">Ce qui rend vraiment plus intelligent</span><small>Les études, et comment l'appli les utilise</small></span>${ic("va")}</a>
  <section><h2>Réglages</h2><p>Ton moment : ${S.plan ? esc(S.plan) : "pas encore choisi"}. <a href="#moment">Changer</a></p><p>Temps par jour</p><div class="filtres" style="margin:0;padding:0" role="group" aria-label="Temps par jour">${[10,15,20,30].map(n => `<button data-a="budget" data-k="${n}" aria-pressed="${S.budget === n}">${n} min</button>`).join("")}</div>
  <p>Tes progrès restent dans ce téléphone. L'actu et les nouveaux thèmes sont lus directement chez les médias et sur Wikipédia. Seuls le titre d'un livre que tu cherches (Open Library, Google Livres) et ta voix quand tu dictes (Apple ou Google) passent par internet. ${S.sauv ? `Dernière sauvegarde : ${dateFr(S.sauv)}.` : "Aucune sauvegarde pour l'instant."}</p><div class="rang"><button class="btn s b" data-a="exporte">Sauvegarder dans un fichier</button><label class="btn s">Reprendre un fichier<input type="file" id="imp" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div><button class="lien" style="color:var(--ko)" data-a="raz">${razP ? "Toucher encore pour tout effacer" : "Tout remettre à zéro"}</button></section>`;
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
const ONG = [["aujourdhui","Tirage","tirage"],["revisions","Révisions","rev"],["livre","Livres","oe"],["explorer","Explorer","ex"],["profil","Profil","pr"]];
let der = "";
function peint(r) {
  const t = r === "aujourdhui" ? S.cur && PAR[S.cur] : r.startsWith("t-") ? PAR[r.slice(2)] : rv ? rv.l[rv.i] && carte(rv.l[rv.i])?.t : r === "test" && S.te && S.te.r.length < 24 ? PAR[serie(S.te.f)[S.te.r.length][0]] : null;
  const w = MONDES[r.startsWith("f-") && FIG[r.slice(2)] ? GROUPES[FIG[r.slice(2)].g][1] : t ? t.d : r === "zen" ? "esp" : "nuit"], z = document.documentElement.style;
  for (const k in w) z.setProperty("--" + k, w[k]); document.body.classList.toggle("plein", r === "aujourdhui" || r === "zen" && !!zp); document.body.classList.toggle("accueil", r === "aujourdhui" && !t); $("meta[name=theme-color]").content = w.c;
}
function rendu() {
  const r = route(), o = r.startsWith("t-") ? S.cur === r.slice(2) ? "aujourdhui" : "explorer" : r.startsWith("b-") ? "livre" : r === "moment" ? "aujourdhui" : r === "raison" || r === "test" ? "profil" : r.startsWith("f-") || ["themes","oeuvres","figures","methodes","science","capitaux","actu","defis","culture","signes","zen"].includes(r) ? "explorer" : r, haut = r !== der; der = r; peint(r); const y = scrollY, op = [...document.querySelectorAll("details")].map(d => d.open);
  m.innerHTML = r.startsWith("t-") ? vTheme(r.slice(2)) : r === "revisions" ? vRev() : r === "themes" ? vThemes() : r === "oeuvres" ? vOeuvres() : r === "profil" ? vProfil() : r === "livre" ? vLivres() : r.startsWith("b-") ? vLivre(r.slice(2)) : r === "explorer" ? vExplorer() : r === "defis" ? vDefis() : r === "culture" ? vCulture() : r === "signes" ? vSignes() : r === "actu" ? vActu() : r === "zen" ? vZen() : r === "moment" ? vMoment() : r === "capitaux" ? vCapitaux() : r === "raison" ? vRaison() : r === "figures" ? vFigures() : r.startsWith("f-") ? vFigure(r.slice(2)) : r === "methodes" || r === "science" ? vMethodes() : r === "test" ? vTest() : vJour();
  const nd = dues().length; nav.innerHTML = ONG.map(([k, n, i]) => `<a href="#${k}" ${o === k ? 'aria-current="page"' : ""}>${ic(i)}<span>${n}</span>${k === "revisions" && nd ? `<b aria-label="${nd} à revoir">${nd > 99 ? "99+" : nd}</b>` : ""}</a>`).join("");
  typo(m); if (r.startsWith("t-")) { S.qz = q; local(); } // le quiz reprend à la même question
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
  fini() { const id = S.cur, h = th(id); h.dj = jour(); h.ses = (h.ses||0) + 1; h.e = 0; S.cur = null; montre = false; touche(id); verifNiveau(); location.hash = "t-" + id; rendu(); scrollTo(0, 0); dit(`Séance terminée. ${nb(S.min[jour()]||0)} min aujourd'hui.`); },
  coch(k, b) { const h = th(k), n = b.dataset.n; h.ck = {...h.ck, [n]:!h.ck?.[n]}; touche(k); rendu(); },
  complet(k) { const t = PAR[k], h = th(k), [a, b] = avance(t); if (!h.ses && !h.fin) return dit("Fais d'abord la séance jusqu'au bout."); if (a < b && surC !== k) { surC = k; rendu(); setTimeout(() => { if (surC === k) { surC = ""; if (!saisie()) rendu(); } }, 5000); return; } surC = ""; h.fin = jour(); h.e = 0; delete h.ch; if (S.cur === k) S.cur = null; touche(k); verifNiveau(); location.hash = "t-" + k; rendu(); scrollTo(0, 0); dit(navigator.onLine === false ? "Thème complet. Un nouveau s'ajoutera dès que tu auras internet." : "Thème complet. Je cherche un nouveau sujet…", 5000); remplit(true); },
  rouvre(k) { const h = th(k); delete h.fin; h.ses ||= 1; touche(k); rendu(); dit("Ce thème peut retomber."); },
  refaire(k) { if (S.cur) return dit("Termine d'abord ton thème en cours."); montre = false; choisis(k); scrollTo(0, 0); },
  porte(k) { mo.ch = +k; const l = [0,1,2].filter(i => i !== mo.ch && i !== mo.tr); mo.ou = l[Math.floor(Math.random()*l.length)]; majMonty(); }, garde() { finMonty(false); }, change() { finMonty(true); }, rejoue() { mo = {tr:0, ch:null, ou:null, fin:false, st:mo.st}; majMonty(); },
  revoir() { rv = {l:melange(dues().slice(0,20)), i:0, ok:0}; rendu(); scrollTo(0, 0); }, rcoche(k) { rv.s = +k; rendu(); }, rvalide(k) { rv.vu = true; rnote(rv.s === 0, k === "1"); rendu(); }, rvoir() { rv.vu = true; rendu(); }, rauto(k) { rnote(k === "1", null); rsuite(); }, compte() { rv.b = true; rendu(); }, rsuite, arret() { rv = null; rendu(); }, finrev() { rv = null; },
  test() { S.te = {f:S.tests.length % 9, r:[]}; garde(); rendu(); }, trep(k) { const e = S.te; e.r.push(+k); e.c = null; if (e.r.length === 24) { const l = serie(e.f), d = {}; let ok = 0; e.r.forEach((x, i) => { if (x === 1) { ok++; const z = PAR[l[i][0]].d; d[z] = (d[z]||0)+1; } }); S.tests.push({t:Date.now(), f:e.f, ok, d}); verifNiveau(); } garde(); rendu(); scrollTo(0, 0); }, fintest() { S.te = null; garde(); },
  fF(k) { fF = k; rendu(); }, dose() { const d = dues(); if (d.length) { rv = {l:d.slice(0,8), i:0, ok:0, dose:true}; location.hash = "revisions"; } else { const f = FI.find(f => !S.cartes["f-"+f.id+":o0"]); location.hash = f ? "f-" + f.id : "figures"; if (f) dit("Lis cette page, puis ajoute-la à tes révisions."); } },
  jelis(k, b) { nouveauL(k, b?.dataset.n || ""); const l = S.livres.at(-1); jsonDe(`${OL}/search.json?q=${encodeURIComponent(k + " " + l.a)}&lang=fr&limit=1&fields=key,cover_i,number_of_pages_median`).then(d => { const x = d.docs[0]; if (!x) return; l.k = x.key; l.tot ||= x.number_of_pages_median || 0; if (x.cover_i) l.cov = COV(x.cover_i); habille(l); }).catch(() => {}); }, faciles() { fO = "n1"; },
  micro(k, b) { dicte(k, b); }, prendsL(i) { const x = rl.l[i]; nouveauL(x.t, x.a, x); }, sansL() { if (rl.q) nouveauL(rl.q); },
  lu(k) { finDictee(); const l = LV(k), x = $("#ln").value.trim(), v = $("#lp").value.trim(), p = v ? parseInt(v, 10) : l.p; if (!(p >= 0 && p < 1e4)) return dit("Écris un numéro de page."); if (mots(x) < 4) return dit("Dis au moins une phrase : c'est elle qui te fera retenir."); const c = l.no.reduce((a, n) => Math.max(a, n.c ?? -1), -1) + 1; l.no.push({j:jour(), p, n:Math.max(0, p - l.p), x, c}); l.p = p; if (l.tot && p > l.tot) l.tot = p; l.u = Date.now(); delete l.br; delete l.bp; note(`l-${l.id}:o${c}`, true, null); coche("lit"); garde(); rendu(); scrollTo(0, 0); dit(l.tot && p >= l.tot ? "Dernière page ! Tu peux toucher « Je l'ai fini »." : "Enregistré. Cette note reviendra demain dans tes révisions.", 4000); },
  etatL(k, b) { const l = LV(k); l.st = b.dataset.n; l.u = Date.now(); if (l.st === "fini") { if (l.tot) l.p = l.tot; const o = OE.find(([o]) => o[0] === "livre" && plat(o[1]) === plat(l.t)); if (o) S.oeu["livre:" + o[0][1]] = {...S.oeu["livre:" + o[0][1]], vu:true, u:Date.now()}; } garde(); rendu(); scrollTo(0, 0); dit(l.st === "fini" ? "Livre fini." : "Livre en pause."); }, reprendsL(k) { const l = LV(k); l.st = "cours"; l.u = Date.now(); garde(); rendu(); },
  async autresC(k) { const l = LV(k); chL = {id:k, l:null}; rendu(); try { const v = new Set(); chL.l = (await editions(l.k)).filter(x => !v.has(x.c) && v.add(x.c)).slice(0, 18); } catch { chL = null; dit("La recherche ne répond pas."); } rendu(); },
  async prendsC(c) { const l = LV(chL.id); chL = null; l.cov = COV(c); try { localStorage.removeItem("roue-couv-" + l.id); } catch {} rendu(); try { garderCouv(l.id, await reduit(l.cov)); } catch {} l.k = l.k; l.u = Date.now(); garde(); },
  sansT(k) { const l = LV(k); delete l.dem; if (!l.tot) l.sans = 1; l.u = Date.now(); garde(); rendu(); },
  supL(k) { if (supL !== k) { supL = k; rendu(); setTimeout(() => { if (supL === k) { supL = ""; if (route() === "b-" + k) rendu(); } }, 5000); return; } supL = ""; S.livres = S.livres.filter(l => l.id !== k); for (const c in S.cartes) if (c.startsWith("l-" + k + ":")) delete S.cartes[c]; try { localStorage.removeItem("roue-couv-" + k); } catch {} garde(); location.hash = "livre"; dit("Livre supprimé."); },
  fD(k) { fD = k; rendu(); }, fD2(k) { fD = k; }, dprend(k) { pris(semaine(), k); garde(); rendu(); scrollTo(0, 0); }, dnote() { finDictee(); const x = $("#dn").value.trim(); if (!x) return dit("Écris ou dis quelque chose d'abord."); S.dn[S.ds.id] = {j:jour(), x}; garde(); dit("Gardé dans « Réussis »."); },
  mfait() { S.mi = {j:jour(), s:S.mi?.j === jour() ? S.mi.s : 0, ok:true}; garde(); rendu(); }, mautre() { S.mi = {j:jour(), s:(S.mi?.j === jour() ? S.mi.s : 0) + 7}; garde(); rendu(); },
  actuR() { actu(true); }, fA(k) { fA = k; majA(); }, pret(k) { k = +k; pretC.has(k) ? pretC.delete(k) : pretC.add(k); rendu(); },
  refrev(k) { note("r-"+k+":o0", true, null); garde(); rendu(); dit("Ajoutée : elle revient demain."); },
  imNv() { videIm(); im = {t:sujetIm(), e:0}; majIm(); }, imGo() { debutIm(); }, imFin() { finIm(); },
  ordre() { oj = nvOrdre(); majOrdre(); }, ordreT(k) { const d = oj.l[k], i = oj.r.indexOf(d); if (i >= 0) oj.r.splice(i); else oj.r.push(d); if (oj.r.length === oj.l.length) { oj.fin = true; oj.ok = oj.r.every((x, n) => !n || x[0] > oj.r[n-1][0]); const o = S.ordre || {s:0, m:0}; o.s = oj.ok ? o.s + 1 : 0; o.m = Math.max(o.m, o.s); S.ordre = o; garde(); } majOrdre(); },
  souffle(k) { lanceZ({g:"souffle", id:k, min:3}); }, zmin(k) { lanceZ({...zp, min:+k, ph:null}); }, seance(k) { lanceZ({g:"seance", id:k}); }, minut(k) { lanceZ({g:"min", id:+k}); }, zstop() { zp = null; eveil(false); rendu(); scrollTo(0, 0); },
  zcase(k) { const j = jour(), l = S.zen[j] || []; S.zen[j] = l.includes(k) ? l.filter(x => x !== k) : [...l, k]; garde(); rendu(); }, jette() { finDictee(); const z = $("#zt"); if (!z.value.trim()) return dit("Écris ou dis quelque chose d'abord."); z.classList.add("part"); setTimeout(() => { z.value = ""; z.classList.remove("part"); dit("C'est parti."); }, 600); },
  plan(k) { S.plan = k; garde(); location.hash = "aujourdhui"; dit("C'est noté."); },
  dfait() { const d = defiSem(); S.ds.ok = true; if (!S.defs.includes(d.id)) S.defs.push(d.id); garde(); rendu(); dit("Bien joué."); }, dautre() { pris(semaine(), autreDefi()); garde(); rendu(); },
  figrev(k) { note("f-"+k+":o0", true, null); S.dos[jour()] = 1; garde(); rendu(); remplit(true); dit("Ajoutée : elle revient demain."); },
  defi(k) { dm = {k, e:0, l:melange(MOTS10).slice(0, 10), fin:Date.now()+45e3}; majDefi(); }, defi2() { dm.e = 1; majDefi(); $("#dmx")?.focus(); }, defi0() { dm = null; majDefi(); },
  defi3() { const r = $("#dmx").value.split(/[\n,;]+/).map(w => w.trim()).filter(Boolean); dm.ok = dm.l.filter((w, i) => r[i] && proche(r[i], w)).length; dm.nb = dm.l.filter(w => r.some(z => proche(z, w))).length; dm.e = 2; S.defi[dm.k] = [...(S.defi[dm.k]||[]), dm.ok].slice(-30); garde(); majDefi(); },
  rz() { S.rz = {g:Math.floor(Math.random()*2**31), d:Date.now(), r:[]}; garde(); rendu(); scrollTo(0, 0); }, rzr(k) { const e = S.rz; if (!e || e.fini) return; e.r.push(+k); garde(); if (e.r.length >= 24) return finRz(); rendu(); scrollTo(0, 0); }, rzfin() { S.rz = null; garde(); },
  fT(k) { fT = k; rendu(); }, fO(k) { fO = k; rendu(); },
  vu(k) { const o = S.oeu[k] || {}; S.oeu[k] = {...o, vu:!o.vu, u:Date.now()}; garde(); rendu(); }, noteo(k, b) { S.oeu[k] = {...S.oeu[k], no:+b.dataset.n, u:Date.now()}; garde(); rendu(); },
  budget(k) { S.budget = +k; garde(); rendu(); }, async exporte() {
    const nom = "roue-du-savoir-" + jour() + ".json", f = new File([JSON.stringify({...S, couv:Object.fromEntries(S.livres.map(l => [l.id, couvLue(l.id)]).filter(x => x[1]))})], nom, {type:"application/json"});
    try {
      if (iphone && navigator.canShare?.({files:[f]})) await navigator.share({files:[f]});
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      S.sauv = jour(); garde(); rendu(); dit("Sauvegarde faite.");
    } catch (e) { if (e?.name !== "AbortError") dit("La sauvegarde n'a pas marché. Réessaie."); }
  },
  raz() { if (!razP) { razP = true; rendu(); setTimeout(() => { if (razP) { razP = false; if (route() === "profil") rendu(); } }, 5000); return; } razP = false; S.livres.forEach(l => { try { localStorage.removeItem("roue-couv-" + l.id); } catch {} }); S = {...neuf(), raz:Date.now()}; branche2(); vuNiv = 0; q = rv = null; garde(); rendu(); dit("Tout est effacé."); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled) return; A[b.dataset.a]?.(b.dataset.k, b); });
document.addEventListener("submit", e => { e.preventDefault(); const f = e.target.dataset.f; if (f === "cherche") { const x = $("#lq").value.trim(); $("#lq").blur(); return x ? chercheL(x) : dit("Écris un titre ou un auteur."); } if (f === "tot") { const l = LV(e.target.dataset.l), n = parseInt($("#lt").value, 10); if (!(n > 0 && n < 1e4)) return dit("Écris un nombre de pages."); const p0 = $("#l0") ? parseInt($("#l0").value || "0", 10) : l.p; if (!(p0 >= 0 && p0 <= n)) return dit(`Ta page doit être entre 0 et ${n}.`); l.tot = n; l.p = p0; delete l.dem; l.u = Date.now(); garde(); rendu(); return scrollTo(0, 0); } if (f === "plan") { const x = $("#px").value.trim(); return x ? A.plan(x) : dit("Écris ton moment."); } if (e.target.dataset.f === "mot") { const c = carte(rv.l[rv.i]); rv.e = $("#mot").value.trim(); rv.vu = true; rnote(!!rv.e && proche(rv.e, c.r.split(" / ")[0]) || plat(rv.e) === plat(c.r), null); rendu(); } });
document.addEventListener("change", async e => { if (e.target.id === "cvf" && e.target.files[0]) { const l = LV(e.target.dataset.l), u = URL.createObjectURL(e.target.files[0]); try { if (garderCouv(l.id, await reduit(u))) { l.u = Date.now(); garde(); rendu(); } } catch { dit("Cette image ne marche pas."); } return URL.revokeObjectURL(u); } if (e.target.id !== "imp") return; const f = e.target.files[0]; if (!f) return;
  try { const x = JSON.parse(await f.text()); if (x.v !== 1 || !x.th || !x.cartes) throw 0; for (const i in x.couv||{}) if (/^data:image\/jpeg/.test(x.couv[i])) garderCouv(i, x.couv[i]); delete x.couv; S = fusion(S, x); reprise(); branche2(); garde(); vuNiv = niveau(mesures()); rendu(); dit("Progrès repris."); } catch { dit("Ce fichier n'est pas une sauvegarde valide."); } });
let tS, tL; document.addEventListener("input", e => { const z = e.target; if (z.dataset.c) { const h = th(S.cur); h[z.dataset.c] = z.value; h.u = Date.now(); local(); clearTimeout(tS); tS = setTimeout(garde, 900); const c = $("#cpt"); if (c) c.textContent = pl(mots(z.value), "mot"); } if (z.id === "ln") { LV(z.dataset.l).br = z.value; local(); } if (z.id === "lp") { LV(route().slice(2)).bp = z.value; local(); } if (z.id === "lq") { rl.q = z.value; clearTimeout(tL); const x = z.value.trim(); if (x.length > 3) tL = setTimeout(() => { if (route() === "livre" && $("#lq")?.value.trim() === x && !(rl.fait === x)) chercheL(x); }, 1100); } if (z.id === "an") { S.act[jour()] = z.value; clearTimeout(tS); tS = setTimeout(garde, 700); } if (z.id === "cR") { cR = z.value; $("#lR").innerHTML = listeR(); typo($("#lR")); } if (z.id === "cT") { cT = z.value; $("#lT").innerHTML = listeT(); typo($("#lT")); } if (z.id === "cO") { cO = z.value; $("#lO").innerHTML = listeO(); typo($("#lO")); } });
addEventListener("hashchange", () => { const r = route(); if (r !== "themes") choix = false; if (r !== "revisions" && rv) rv = null; if (r !== "methodes") dm = null; if (r !== "culture") { oj = null; videIm(); } if (r !== "zen" && zp) { zp = null; eveil(false); } finDictee(); chL = null; if (tourne) return; rendu(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && !saisie()) rendu(); });
vuNiv = niveau(mesures()); rendu(); branche(); if (route() === "aujourdhui" && Date.now() - AC.t > 108e5) setTimeout(actu, 1500); setTimeout(() => remplit(false), 4000); addEventListener("online", () => remplit(false));
}
