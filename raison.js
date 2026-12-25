"use strict";
// Test de raisonnement original : 24 questions fabriquées à partir d'une graine, donc nouvelles à chaque fois.
// Chaque question : {f:famille, q:consigne, fig:dessin, c:[choix], ok:indice, x:explication, g:grille de choix}
window.FAM = {mat:"Matrices",sui:"Suites",log:"Logique",rot:"Rotations"};
window.raisonnement = graine => {
let z = graine >>> 0;
const al = () => { z = z + 0x6D2B79F5 | 0; let t = Math.imul(z ^ z >>> 15, 1 | z); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const n = (a, b) => a + Math.floor(al()*(b-a+1)), un = a => a[n(0, a.length-1)], mel = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = n(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pose = (f, q, fig, bon, faux, x, g) => { const c = mel([bon, ...faux]); return {f, q, fig, c, ok:c.indexOf(bon), x, g}; };
/* ----- Matrices ----- */
const FO = ["rond","carré","triangle","losange"], TR = 'stroke="currentColor" stroke-width="3" stroke-linejoin="round"';
const trace = (f, x, y, r, p) => { const s = `${TR} fill="${["none","currentColor","currentColor"][p]}" ${p === 1 ? 'fill-opacity=".32"' : ""}`;
  return f === 0 ? `<circle cx="${x}" cy="${y}" r="${r}" ${s}/>` : f === 1 ? `<rect x="${x-r*.88}" y="${y-r*.88}" width="${r*1.76}" height="${r*1.76}" ${s}/>` : f === 2 ? `<path d="M${x} ${y-r}L${x+r} ${y+r*.8}H${x-r}z" ${s}/>` : `<path d="M${x} ${y-r*1.1}L${x+r*.8} ${y}L${x} ${y+r*1.1}L${x-r*.8} ${y}z" ${s}/>`; };
const PL = {1:[[30,30]],2:[[17,30],[43,30]],3:[[30,17],[17,42],[43,42]]};
const cel = i => `<svg viewBox="0 0 60 60" aria-hidden="true">${i}</svg>`;
const des = a => cel(PL[a.nb].map(([x, y]) => trace(a.fo, x, y, a.nb === 1 ? [8,14,21][a.ta] : 10, a.pl)).join(""));
const grille = l => `<div class="matr">${l.map(c => `<span>${c}</span>`).join("")}<span class="vide">?</span></div>`;
const NA = {fo:"la forme",pl:"le remplissage",nb:"le nombre",ta:"la taille"};
const REG = [["l", (r) => r, k => `${NA[k]} reste pareil${k === "fo" || k === "ta" ? "le" : ""} sur une ligne`], ["c", (r, c) => c, k => `${NA[k]} change de colonne en colonne`], ["a", (r, c) => (r+c)%3, k => `chaque ligne contient une fois chaque version pour ${NA[k]}`], ["b", (r, c) => (c-r+3)%3, k => `chaque ligne contient une fois chaque version pour ${NA[k]}`]];
function matrice(niv) {
  const t = al() < .5 ? "ta" : "nb", cs = mel(["fo","pl",t]), va = {fo:mel([0,1,2,3]), pl:mel([0,1,2]), nb:al() < .5 ? [1,2,3] : [3,2,1], ta:al() < .5 ? [0,1,2] : [2,1,0]};
  const nr = Math.min(3, niv), rs = niv === 1 ? [REG[1]] : niv === 2 ? mel([REG[0], REG[2]]) : niv === 3 ? mel([REG[2], REG[3], un([REG[0], REG[1]])]) : mel([REG[2], REG[3], REG[2]]);
  const val = (r, c) => { const o = {nb:1, ta:1}; cs.forEach((k, i) => o[k] = i < nr ? va[k][rs[i][1](r, c)] : va[k][1]); return o; };
  const l = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) l.push(val(r, c));
  const b = l.pop(), au = {}; cs.forEach(k => au[k] = un(va[k].slice(0, 3).filter(v => v !== b[k])));
  const ch = []; for (let i = 1; i < 8; i++) { const o = {...b}; cs.forEach((k, j) => { if (i >> j & 1) o[k] = au[k]; }); ch.push(des(o)); }
  const x = cs.slice(0, nr).map((k, i) => rs[i][2](k)).join(" ; ");
  return pose("mat", "Quelle case complète la grille ?", grille(l.map(des)), des(b), ch, x[0].toUpperCase() + x.slice(1) + ".", 4);
}
const SEG = ["M12 12H48","M12 48H48","M12 12V48","M48 12V48","M12 12L48 48","M48 12L12 48","M30 12V48","M12 30H48"];
const trait = m => cel(`<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">${SEG.map((s, i) => m >> i & 1 ? `<path d="${s}"/>` : "").join("")}</g>`);
const cpt = m => { let k = 0; for (; m; m >>= 1) k += m & 1; return k; };
function matLogique(op) {
  const F = {ou:(a, b) => a|b, xou:(a, b) => a^b, et:(a, b) => a&b}[op], l = [];
  while (l.length < 9) { const a = n(1,255), b = n(1,255), r = F(a, b); if (cpt(a) < 2 || cpt(a) > 4 || cpt(b) < 2 || cpt(b) > 4 || a === b || !(a & b) || !r || cpt(r) > 6 || !(a & ~b) || !(b & ~a) || l.includes(a) || l.includes(r) && op !== "et") continue; l.push(a, b, r); }
  const b = l[8], ix = mel([0,1,2,3,4,5,6,7]).slice(0, 3), ch = []; for (let i = 1; i < 8; i++) { let o = b; ix.forEach((k, j) => { if (i >> j & 1) o ^= 1 << k; }); ch.push(o); }
  if (ch.includes(0)) return matLogique(op);
  return pose("mat", "Quelle case complète la grille ?", grille(l.slice(0, 8).map(trait)), trait(b), ch.map(trait), {ou:"La 3e case réunit tous les traits des deux premières.",xou:"La 3e case garde seulement les traits présents dans une seule des deux premières : ce qui est commun disparaît.",et:"La 3e case garde seulement les traits communs aux deux premières."}[op], 4);
}
/* ----- Suites ----- */
function suite(niv) {
  let s = [], x, a = n(2, 9), b = n(3, 9), i;
  const k = un({1:["ar","geo"],2:["dif","car"],3:["alt","dou"],4:["fib","mix"]}[niv]);
  if (k === "ar") { const d = un([-1, 1])*n(4, 13); a = d < 0 ? n(70, 95) : n(3, 20); for (i = 0; i < 6; i++) s.push(a+i*d); x = `On ${d > 0 ? "ajoute" : "retire"} ${Math.abs(d)} à chaque fois.`; }
  if (k === "geo") { const m = un([2, 3]); a = m === 3 ? n(1, 4) : n(3, 9); for (i = 0; i < 6; i++) s.push(a*m**i); x = `On multiplie par ${m} à chaque fois.`; }
  if (k === "dif") { const d = n(1, 4), p = n(2, 4); let v = a; for (i = 0; i < 6; i++) { s.push(v); v += d + i*p; } x = `On ajoute ${d}, puis ${d+p}, puis ${d+2*p}… : l'écart grandit de ${p}.`; }
  if (k === "car") { const p = n(1, 4), c = un([-1, 1, 2, 3]); for (i = 0; i < 6; i++) s.push((p+i)**2+c); x = `Ce sont les carrés de ${p}, ${p+1}, ${p+2}…, ${c > 0 ? "plus" : "moins"} ${Math.abs(c)}.`; }
  if (k === "alt") { const d = n(2, 6), e = -n(2, 5); b = n(30, 50); for (i = 0; i < 7; i++) s.push(i%2 ? b+(i-1)/2*e : a+i/2*d); x = `Deux suites se croisent : une sur deux avance de ${d}, l'autre recule de ${-e}.`; }
  if (k === "dou") { const c = un([-1, 1, 2, 3]); let v = n(3, 7); for (i = 0; i < 6; i++) { s.push(v); v = v*2+c; } x = `On double, puis on ${c > 0 ? "ajoute" : "retire"} ${Math.abs(c)}.`; }
  if (k === "fib") { const c = un([0, 1, 2]); s = [n(1, 4), n(3, 7)]; for (i = 2; i < 7; i++) s.push(s[i-1]+s[i-2]+c); x = `Chaque nombre est la somme des deux précédents${c ? `, plus ${c}` : ""}.`; }
  if (k === "mix") { const m = 2, d = n(1, 5); let v = n(3, 8); for (i = 0; i < 7; i++) { s.push(v); v = i%2 ? v*m : v+d; } x = `On ajoute ${d}, puis on multiplie par ${m}, en alternance.`; }
  const r = s.pop(), e = Math.abs(r - s.at(-1)) || 3, st = new Set(), cd = mel([r+1, r-1, r+2, r-2, r+3, r-3, r+10, r-10, 2*s.at(-1)-s.at(-2), r+Math.round(e/2), s.at(-1)+s.at(-2)]);
  for (const v of cd) if (v !== r && v > 0 && st.size < 5) st.add(v);
  return pose("sui", "Quel nombre vient ensuite ?", `<p class="suite">${s.map(v => `<span>${v}</span>`).join("")}<span class="vide">?</span></p>`, String(r), [...st].map(String), x, 3);
}
/* ----- Logique ----- */
const PR = ["Lina","Karim","Louise","Malik","Nora","Paul","Sami","Zoé"];
function ordre(k) {
  const g = mel(PR).slice(0, k), ad = un(["rapide","jeune","célèbre"]), ph = []; // g[0] est au sommet
  for (let i = 0; i < k-1; i++) ph.push(al() < .5 ? `${g[i]} est plus ${ad} que ${g[i+1]}.` : `${g[i+1]} est moins ${ad} que ${g[i]}.`);
  const p = n(1, k-2), nom = ["", "2e", "3e", "4e"][p], bas = al() < .5;
  return pose("log", `${mel(ph).join(" ")} Du plus ${ad} au moins ${ad}, qui est ${nom} ?`, "", g[p], g.filter(v => v !== g[p]), `L'ordre complet : ${g.join(", ")}.`, 2);
}
const RG = [["il pleut","la terrasse est fermée"],["l'alarme sonne","la porte est verrouillée"],["le feu est rouge","la voiture s'arrête"],["le magasin est ouvert","la lumière est allumée"],["le four est chaud","le voyant est orange"],["le train est en retard","un message s'affiche"]];
const non = s => ({"il pleut":"il ne pleut pas","la terrasse est fermée":"la terrasse n'est pas fermée","l'alarme sonne":"l'alarme ne sonne pas","la porte est verrouillée":"la porte n'est pas verrouillée","le feu est rouge":"le feu n'est pas rouge","la voiture s'arrête":"la voiture ne s'arrête pas","le magasin est ouvert":"le magasin n'est pas ouvert","la lumière est allumée":"la lumière n'est pas allumée","le four est chaud":"le four n'est pas chaud","le voyant est orange":"le voyant n'est pas orange","le train est en retard":"le train n'est pas en retard","un message s'affiche":"aucun message ne s'affiche"})[s];
const maj = s => s[0].toUpperCase() + s.slice(1);
function si(piege) {
  const [p, c] = un(RG), T3 = ["Oui, forcément","Non, impossible","On ne peut pas savoir"], k = piege ? un(["ac","da"]) : "mt";
  const [f, q, r, x] = {mt:[non(c), p, 1, `Si c'était le cas, on aurait « ${c} ». Or ce n'est pas vrai.`], ac:[c, p, 2, `La règle dit ce qui se passe quand « ${p} », pas que c'est la seule cause possible.`], da:[non(p), c, 2, `La règle ne dit rien de ce qui se passe quand « ${non(p)} ».`]}[k];
  return {f:"log", q:`Règle toujours vraie : si ${p}, alors ${c}. Aujourd'hui, ${f}. Peut-on dire que ${q} ?`.replace("que il", "qu'il").replace("si il", "s'il").replace("que un", "qu'un"), fig:"", c:T3, ok:r, x, g:1};
}
const SY = [["Tous les tavis sont des molas. Aucun mola n'est un rivet.","Aucun tavi n'est un rivet.",0,"Les tavis sont dans les molas, et les molas sont séparés des rivets."],["Tous les pomes sont des nivors. Certains nivors sont des galets.","Certains pomes sont des galets.",2,"Les nivors qui sont des galets ne sont peut-être pas des pomes."],["Certains lurons sont des bakas. Tous les bakas sont des soles.","Certains lurons sont des soles.",0,"Les lurons qui sont des bakas sont forcément aussi des soles."],["Aucun dorin n'est un félu. Tous les félus sont des cabris.","Aucun dorin n'est un cabri.",2,"Des cabris peuvent ne pas être des félus, et donc être des dorins."],["Tous les zirs sont des mokas. Tous les zirs sont des tapons.","Aucun moka n'est un tapon.",1,"Un zir est à la fois un moka et un tapon (il existe au moins un zir)."],["Tous les ormas sont des quilis. Ce bidule n'est pas un quili.","Ce bidule est un orma.",1,"S'il était un orma, il serait un quili."],["Aucun plim n'est un sard. Certains sards sont des joules.","Certains joules ne sont pas des plims.",0,"Les joules qui sont des sards ne peuvent pas être des plims."],["Certains varos sont des nubes. Certains nubes sont des cotis.","Certains varos sont des cotis.",2,"Ce ne sont pas forcément les mêmes nubes."]];
const syl = i => { const [a, b, r, x] = SY[i]; return {f:"log", q:`${a}${/zirs/.test(a) ? " Il existe au moins un zir." : ""} Que penser de : « ${b} »`, fig:"", c:["C'est vrai","C'est faux","On ne peut pas savoir"], ok:r, x, g:1}; };
/* ----- Rotations ----- */
const cle = p => { const a = Math.min(...p.map(c => c[0])), b = Math.min(...p.map(c => c[1])); return p.map(([x, y]) => (x-a)+","+(y-b)).sort().join(";"); };
const tour = p => p.map(([x, y]) => [-y, x]), mir = p => p.map(([x, y]) => [-x, y]);
const orb = p => { const s = new Set(); for (let i = 0; i < 4; i++) { s.add(cle(p)); p = tour(p); } return s; };
const forme = k => { for (;;) { const p = [[0,0]]; while (p.length < k) { const [x, y] = un(p), [a, b] = un([[1,0],[-1,0],[0,1],[0,-1]]); if (!p.some(c => c[0] === x+a && c[1] === y+b)) p.push([x+a, y+b]); } const w = Math.max(...p.map(c => c[0])) - Math.min(...p.map(c => c[0])), h = Math.max(...p.map(c => c[1])) - Math.min(...p.map(c => c[1])); if (!orb(p).has(cle(mir(p))) && orb(p).size === 4 && w < 4 && h < 4 && w && h) return p; } };
const bloc = (p, an) => { const xs = p.map(c => c[0]), ys = p.map(c => c[1]), cx = (Math.min(...xs)+Math.max(...xs)+1)/2, cy = (Math.min(...ys)+Math.max(...ys)+1)/2; return `<svg viewBox="-3 -3 6 6" aria-hidden="true"><g transform="rotate(${an}) translate(${-cx} ${-cy})" fill="currentColor" fill-opacity=".3" stroke="currentColor" stroke-width=".13" stroke-linejoin="round">${p.map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1"/>`).join("")}</g></svg>`; };
function rotation(niv) {
  const k = niv < 3 ? 5 : 6, p = forme(k), o = orb(p), om = orb(mir(p)), an = niv === 1 ? [un([90,180,270]), ...mel([0,90,180,270])] : mel([40,85,130,175,220,265,310]), au = [];
  let g = 0; while (au.length < 2 && g++ < 400) { const w = p.map(c => [...c]), i = n(0, k-1); w.splice(i, 1); const [x, y] = un(w), [a, b] = un([[1,0],[-1,0],[0,1],[0,-1]]); if (w.some(c => c[0] === x+a && c[1] === y+b)) continue; w.push([x+a, y+b]); const c = cle(w); if (o.has(c) || om.has(c) || au.some(q => orb(q).has(c))) continue; const vu = new Set([w[0]+""]), f = [w[0]]; while (f.length) { const [u, v] = f.pop(); for (const d of w) if (Math.abs(d[0]-u)+Math.abs(d[1]-v) === 1 && !vu.has(d+"")) { vu.add(d+""); f.push(d); } } if (vu.size === k) au.push(w); }
  const m = mir(p); return pose("rot", "Quelle figure est la même, simplement tournée ?", `<div class="modele">${bloc(p, 0)}</div>`, bloc(p, an[0]), [bloc(m, an[1]), bloc(m, an[2]), bloc(m, an[3]), ...au.map((w, i) => bloc(w, an[4-i]))], "Les autres sont des reflets dans un miroir, ou ont un carré déplacé.", 3);
}
const sy = mel([0,1,2,3,4,5,6,7]);
return [matrice(1), suite(1), ordre(4), rotation(1), matrice(2), suite(1), si(false), rotation(1), matrice(3), suite(2), syl(sy[0]), rotation(2), matLogique(un(["ou","et"])), suite(2), si(true), rotation(2), matrice(4), suite(3), syl(sy[1]), rotation(3), matLogique("xou"), suite(un([3,4])), ordre(5), rotation(3)];
};
