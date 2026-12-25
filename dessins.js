"use strict";
// Un monde de couleurs et un dessin par domaine. c fond, t texte, l clair, d foncé, a accent.
window.MONDES = {
 his:{c:"#c93c14",t:"#ffffff",l:"#ffe1c8",d:"#4a1206",a:"#ffc42e"}, mon:{c:"#1766d6",t:"#ffffff",l:"#cfe6ff",d:"#062456",a:"#ffc42e"},
 sci:{c:"#3a35b8",t:"#ffffff",l:"#dcdaff",d:"#130f52",a:"#ff7a59"}, cer:{c:"#ff9dbb",t:"#4d0b29",l:"#ffe3ec",d:"#5e0f33",a:"#ff4b33"},
 mat:{c:"#bce04a",t:"#1f3308",l:"#eff9d0",d:"#23390a",a:"#ff4b33"}, esp:{c:"#12b8a8",t:"#032b28",l:"#cffaf3",d:"#03312e",a:"#ffc42e"},
 eco:{c:"#187d43",t:"#ffffff",l:"#d2f3d9",d:"#062e17",a:"#ffc42e"}, phi:{c:"#7447dc",t:"#ffffff",l:"#e8deff",d:"#230b57",a:"#ffc42e"},
 soc:{c:"#ff8a2b",t:"#401a00",l:"#ffe6cc",d:"#4a1e00",a:"#ffffff"}, art:{c:"#cf2673",t:"#ffffff",l:"#ffd9e8",d:"#470626",a:"#ffc42e"},
 cin:{c:"#8e1230",t:"#ffffff",l:"#fbdcc6",d:"#2e0410",a:"#ff6a4d"}, lan:{c:"#62c8f7",t:"#062a40",l:"#e1f6ff",d:"#06314a",a:"#ff4b33"},
 jaune:{c:"#ffc42e",t:"#2b1045",l:"#fff0c4",d:"#9a5b00",a:"#ff4b33"}, nuit:{c:"#2b1045",t:"#ffffff",l:"#efe6f8",d:"#14052a",a:"#ffc42e"}};
{
const v = k => `var(--${k})`, r = (x, y, w, h, k, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${v(k)}"/>`, o = (x, y, n, k) => `<circle cx="${x}" cy="${y}" r="${n}" fill="${v(k)}"/>`, p = (d, k) => `<path d="${d}" fill="${v(k)}"/>`, li = (d, k, w) => `<path d="${d}" fill="none" stroke="${v(k)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pile = (x, n, k1, k2) => [...Array(n)].map((_, i) => { const y = 172 - i*17; return `<path d="M${x} ${y}v11a27 9 0 0 0 54 0v-11z" fill="${v(k2)}"/><ellipse cx="${x+27}" cy="${y}" rx="27" ry="9" fill="${v(k1)}"/>`; }).join("");
const sieges = [[88,11],[64,8],[40,5]].map(([R, n], l) => [...Array(n)].map((_, i) => { const a = Math.PI*(i/(n-1)); return o((100 - R*Math.cos(a)).toFixed(1), (150 - R*Math.sin(a)).toFixed(1), 9.5, (i + l) % 4 === 1 ? "a" : i < n/2 ? "d" : "l"); }).join("")).join("");
const D = {
 his: o(142,62,40,"a") + p("M18 98 100 48l82 50v14H18z","l") + [30,66,102,138].map(x => r(x,118,24,52,"l",3)).join("") + [30,66,102,138].map(x => r(x+15,118,9,52,"d",2)).join("") + r(18,174,164,14,"l",2) + r(6,190,188,14,"d",2) + o(100,86,9,"d"),
 mon: o(104,104,76,"l") + p("M62 50c22-12 40-8 46 6s-10 20-8 32-20 16-32 8-24 0-28-8 6-30 22-38zM120 96c16-6 40-4 48 10s-6 44-26 56-26-10-24-26-14-34 2-40zM58 128c12 0 20 12 18 26l-14-4c-12-8-14-22-4-22z","d") + li("M20 148c40 34 140 6 164-78","a",9) + o(184,68,14,"a"),
 sci: o(100,102,45,"a") + p("M64 75a45 45 0 0 1 60-11c-14 14-40 22-66 25z","l") + li("M53 121C22 138 8 150 13 158c8 14 58-2 104-32s80-62 73-75c-5-8-24-6-50 6","l",11) + o(38,42,8,"l") + o(168,150,13,"l") + o(74,22,5,"l") + o(180,24,5,"a") + o(162,146,5,"d"),
 cer: p("M52 200v-42C22 138 12 108 20 78 30 40 68 18 108 24c42 6 66 38 62 74l17 28c3 6-1 10-6 10h-11v18c0 14-12 20-34 17v29z","d") + o(94,88,46,"l") + o(94,88,31,"c") + o(94,88,17,"a") + li("M94 28v14M94 134v14M34 88h14M140 88h14","a",7),
 mat: p("M16 104A88 88 0 0 1 104 16v88z","l") + r(112,16,72,72,"d",4) + p("M148 26l27 52h-54z","a") + p("M16 184l76-72v72z","d") + o(148,144,40,"l") + o(148,144,20,"a") + [0,1,2].map(i => o(28+i*17,130,5,"l")).join(""),
 esp: li("M132 136l46 48","d",24) + o(88,88,70,"d") + o(88,88,54,"l") + p("M36 88c24-38 80-38 104 0-24 38-80 38-104 0z","a") + o(88,88,23,"d") + o(96,79,7,"l"),
 eco: pile(12,3,"a","l") + pile(73,6,"l","a") + pile(134,9,"a","l"),
 phi: r(0,0,200,200,"d",0) + p("M46 200v-86a56 56 0 0 1 112 0v86z","l") + p("M66 200v-84a36 36 0 0 1 72 0v84z","a") + o(102,138,12,"d") + p("M86 200v-28a16 16 0 0 1 32 0v28z","d") + p("M86 200 40 220h34l20-20z","d"),
 soc: sieges + r(78,142,44,34,"d",7) + r(70,170,60,16,"d",4) + o(100,130,11,"l"),
 art: r(26,22,150,156,"a",6) + r(42,38,118,124,"l",2) + o(122,74,18,"a") + p("M42 162v-40l34-40 34 44 18-20 32 36v20z","d") + p("M42 162v-20c30-14 60 10 118-8v28z","c"),
 cin: p("M112 84 206 34v136l-94-46z","l") + o(52,54,33,"a") + o(110,58,24,"a") + o(52,54,11,"d") + o(110,58,8,"d") + r(18,86,102,68,"d",13) + r(112,100,20,40,"d",5) + li("M50 160l-18 40M90 160l18 40","d",11) + r(32,102,36,12,"a",6),
 lan: p("M22 20h118a18 18 0 0 1 18 18v54a18 18 0 0 1-18 18H74l-32 30v-30H22A18 18 0 0 1 4 92V38a18 18 0 0 1 18-18z","l") + p("M88 88h88a18 18 0 0 1 18 18v42a18 18 0 0 1-18 18h-4v28l-30-28H88a18 18 0 0 1-18-18v-42a18 18 0 0 1 18-18z","d") + [32,70].map(x => p(`M${x} 78V60c0-14 8-22 22-24v11c-7 2-10 5-10 11h10v20z`,"a")).join("") + li("M92 114h80M92 138h50","l",9)};
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(D).map(([k, s]) => `<symbol id="d-${k}" viewBox="0 0 200 200">${s}</symbol>`).join("")}</svg>`);
}
window.dessin = d => `<svg class="dess" viewBox="0 0 200 200" aria-hidden="true"><use href="#d-${d}"/></svg>`;
window.monde = d => Object.entries(MONDES[d]).map(([k, v]) => `--${k}:${v}`).join(";");
