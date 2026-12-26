"use strict";
// Respirations : [phase, secondes, taille du rond]
window.SOUFFLES = [
{id:"soupir",n:"Le long soupir",r:"Pour redescendre vite",x:"Deux inspirations par le nez, puis une très longue expiration par la bouche.",c:[["Inspire",3,.8],["Encore un peu",1,1],["Expire doucement",7,.42]],s:["Balban et ses collègues, 2023 : 5 minutes par jour améliorent l'humeur","https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947"]},
{id:"egal",n:"Cinq et cinq",r:"Pour se poser",x:"5 secondes dedans, 5 secondes dehors. Le ventre bouge, pas les épaules.",c:[["Inspire",5,1],["Expire",5,.42]]},
{id:"carre",n:"Le carré",r:"Avant un moment important",x:"4 temps égaux. Si retenir l'air te gêne, choisis un autre exercice.",c:[["Inspire",4,1],["Garde",4,1],["Expire",4,.42],["Garde",4,.42]]}];
// Séances guidées : [geste, secondes, consigne]
window.SEANCES = [
{id:"reveil",n:"Réveil du corps",g:"Bouger",m:"4 min",p:[["Épaules",30,"Grands cercles lents, 15 s dans chaque sens."],["Buste",30,"Tourne à droite, puis à gauche, bras relâchés."],["Squats doux",40,"Comme pour t'asseoir sur une chaise. Descends seulement où c'est facile."],["Pompes contre un mur",40,"Corps droit, mains à hauteur d'épaules."],["Montées de genoux",40,"Sur place, à ton rythme."],["Grand étirement",30,"Bras vers le plafond, puis relâche."],["Marche sur place",30,"Respire par le nez."]]},
{id:"dos",n:"Dos et nuque",g:"Bouger",m:"3 min",p:[["Double menton",30,"Recule la tête, tiens 3 s, relâche."],["Oreille vers l'épaule",40,"20 s de chaque côté, sans forcer."],["Omoplates",30,"Serre-les dans le dos, tiens 3 s, relâche."],["Poitrine ouverte",30,"Mains dans le dos, regarde devant toi."],["Dos rond, dos creux",40,"Debout, mains sur les cuisses, lentement."]]},
{id:"energie",n:"Coup d'énergie",g:"Bouger",m:"6 min",p:[["Marche rapide sur place",40,"Balance les bras."],["Squats",40,"Talons au sol."],["Repos",20,"Marche doucement."],["Pompes",40,"Sur les genoux ou contre un mur si besoin."],["Repos",20,"Secoue les bras."],["Fentes",40,"Un pas en arrière, une jambe puis l'autre."],["Repos",20,"Respire."],["Planche",30,"Sur les genoux si besoin. Ne bloque pas ton souffle."],["Repos",20,"Debout, tranquille."],["Montées de genoux",40,"Vite si tu peux."],["Retour au calme",40,"Marche et respire lentement."]]},
{id:"brouillard",n:"Sortir du brouillard",g:"Se reconcentrer",m:"2 min",p:[["Téléphone loin",10,"Après cet exercice, pose-le hors de portée."],["Regarde au loin",30,"Le plus loin possible, par la fenêtre."],["Trois longues expirations",30,"Sans te presser."],["Choisis une seule tâche",30,"Dis-la à voix haute en une phrase."],["Commence petit",20,"Quel est le tout premier geste ? Fais-le dès la fin."]]},
{id:"sens",n:"Revenir ici",g:"Se reconcentrer",m:"2 min",p:[["5 choses que tu vois",30,"Nomme-les dans ta tête."],["4 choses que tu touches",25,"Le tissu, la table, le sol…"],["3 sons",25,"Le plus proche, puis le plus loin."],["2 odeurs",20,"Ou deux que tu aimes."],["1 longue expiration",15,"Et tu reprends."]]},
{id:"soir",n:"Fermer la journée",g:"Évacuer",m:"3 min",p:[["Une chose bien",40,"Un moment d'aujourd'hui, même petit. Revois-le en détail."],["Une chose lourde",40,"Nomme-la. Peux-tu y faire quelque chose demain ? Sinon, laisse-la là."],["Une chose pour demain",30,"Une seule. La plus importante."],["Relâche",60,"Front, mâchoire, épaules, mains, ventre, jambes."]]}];
window.MINUTEURS = [["Concentration",25,"Une seule tâche, téléphone dans une autre pièce."],["Petit démarrage",10,"Quand tu n'as pas envie. Après 10 minutes, tu as le droit d'arrêter."],["Marche dehors",10,"Sans écouteurs si possible. Les idées viennent mieux en marchant."]];
// La journée au mieux. [id, nom, pourquoi, lien]
window.JOURNEE = [
["dodo","J'ai dormi au moins 7 heures","La mémoire se range pendant la nuit."],
["dehors","Je suis sorti à la lumière du jour","Même 10 minutes, tôt si possible."],
["bouge","J'ai bougé 20 minutes","La marche compte."],
["apprend","J'ai fait ma séance","Même la version 5 minutes.","#aujourdhui"],
["lit","J'ai lu quelques pages","Et dit ce que j'en retiens.","#livre"],
["lien","J'ai eu une vraie conversation","Pas seulement des messages."],
["calme","J'ai pris un moment de calme","Sans écran.","#zen"],
["ecran","J'ai coupé les écrans avant de dormir","30 minutes avant, si tu peux."]];
