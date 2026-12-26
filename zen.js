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
// Conseils pour être prêt à apprendre. [quand, titre, comment, pourquoi, solidité 1 à 4, source, lien]
window.CONSEILS = [
["Avant d'apprendre","Dors la nuit d'avant","Une nuit normale vaut mieux que deux heures de plus à réviser.","Apprendre après une nuit blanche gêne nettement la mémoire.",4,"Newbury et ses collègues, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"],
["Avant d'apprendre","Sors ton téléphone de la pièce","Pas à l'envers sur la table : ailleurs.","Deux semaines sans internet sur le téléphone ont amélioré l'attention de 467 personnes.",3,"Castelo et ses collègues, 2025","https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017"],
["Avant d'apprendre","Marche 10 minutes","Dehors si tu peux, sans écouteurs.","Marcher aide à trouver plus d'idées, pendant et juste après.",3,"Oppezzo et Schwartz, 2014","https://www.apa.org/news/press/releases/2014/04/creativity-walk"],
["Avant d'apprendre","Fais une courte sieste si tu es fatigué","20 à 30 minutes, avant 15 h, avec un réveil.","Sur 54 études, la sieste aide un peu la mémoire et l'attention.",3,"Leong, Lo et Chee, 2022","https://katalog.lib.cas.cz/KNAV/EdsRecord/edo,159601602"],
["Avant d'apprendre","Pose-toi une question","« Qu'est-ce que je veux savoir en sortant ? »","Chercher une réponse avant de la lire aide à la retenir.",3,"St. Hilaire et ses collègues, 2023","https://doi.org/10.3758/s13423-023-02353-8"],
["Pendant","Coupe la musique avec des paroles","Silence, ou musique sans paroles si tu y tiens.","Les paroles gênent la mémoire et la lecture, même quand on croit que non.",3,"Souza et Barbosa, 2023","https://pmc.ncbi.nlm.nih.gov/articles/PMC10162369/"],
["Pendant","Fais une seule chose","Un onglet, un livre, une feuille.","L'attention passe mal d'une tâche à l'autre : chaque aller-retour coûte un peu.",2,"",""],
["Pendant","Arrête-toi avant d'être vidé","Une pause de 5 à 10 minutes, debout, sans écran.","Les petites pauses rendent un peu d'énergie. L'effet sur les résultats est moins sûr.",2,"Albulescu et ses collègues, 2022","https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/"],
["Pendant","Ferme et redis","Toutes les 10 minutes, cache et raconte ce que tu viens de voir.","Se tester bat la relecture, de loin.",4,"Donoghue et Hattie, 2021","https://doi.org/10.3389/feduc.2021.581216"],
["Après","Ne fais rien pendant 5 minutes","Yeux fermés, pas de téléphone.","51 études ont été réunies sur ce repos. Il aide surtout pour des listes ; avec de vrais textes, c'est discuté.",2,"Parra et ses collègues, 2026","https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12808189/"],
["Après","Revois 2 minutes, puis dors","Redis l'essentiel le soir, sans regarder.","Le cerveau range pendant la nuit ce que tu viens d'apprendre.",3,"Newbury et ses collègues, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"],
["Après","Raconte-le à quelqu'un","Le jour même, en deux minutes.","Expliquer montre tout de suite ce que tu n'as pas compris.",3,"Bisra et ses collègues, 2018","https://doi.org/10.1007/s10648-018-9434-x"],
["Chaque jour","Bouge, même un peu","20 à 30 minutes de marche rapide comptent.","2 724 essais : l'exercice améliore un peu la réflexion et la mémoire.",4,"Singh et ses collègues, 2025","https://pubmed.ncbi.nlm.nih.gov/40049759/"],
["Chaque jour","Arrête le café en début d'après-midi","Garde au moins 8 heures avant de dormir si tu y es sensible.","Dans 24 études, la caféine enlève environ 45 minutes de sommeil. Tout dépend de la dose et de la personne.",3,"Gardiner et ses collègues, 2023","https://doi.org/10.1016/j.smrv.2023.101764"],
["Chaque jour","Lève-toi à la même heure","Même le week-end, à une heure près.","Un rythme régulier aide à s'endormir le soir. C'est un repère simple, sans source citée ici.",2,"",""],
["Chaque jour","Fais 5 minutes de respiration si tu es tendu","Deux inspirations, puis une longue expiration.","Le stress prend la place dont tu as besoin pour réfléchir.",3,"Balban et ses collègues, 2023","https://pmc.ncbi.nlm.nih.gov/articles/PMC9873947"],
["Ça ne sert à rien","Les jeux d'entraînement cérébral","Lis ou apprends quelque chose à la place.","On devient fort au jeu, pas plus intelligent.",4,"Gobet et Sala, 2023","https://pmc.ncbi.nlm.nih.gov/articles/PMC9903001/"],
["Ça ne sert à rien","Réviser toute la nuit","Dors, et revois 10 minutes le matin.","Tu perds plus en fatigue que tu ne gagnes en révision.",4,"Newbury et ses collègues, 2021","https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"]];
window.PRET = ["J'ai assez dormi, ou fait une courte sieste","Mon téléphone est dans une autre pièce","Je sais ce que je veux apprendre","J'ai une seule chose devant moi","J'ai bu et je n'ai pas faim"];
