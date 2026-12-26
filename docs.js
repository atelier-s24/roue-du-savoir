"use strict";
// Documentaires : domaine | titre | année | auteur ou chaîne | pourquoi le regarder. Les liens sont des recherches : l'appli n'héberge rien.
window.DOCS = `his|Apocalypse, la Deuxième Guerre mondiale|2009|Isabelle Clarke et Daniel Costelle|La guerre en images d'époque, expliquée simplement.
his|Décolonisations|2020|Karim Miské, Marc Ball et Pierre Singaravélou, ARTE|150 ans de luttes racontés du côté des colonisés.
his|Les Routes de l'esclavage|2018|Cattier, Gélas et Glissant, ARTE|Comment la traite a construit une partie du monde actuel.
his|C'était la guerre d'Algérie|2022|Georges-Marc Benamou et Benjamin Stora, France 2|130 ans d'histoire, avec les témoins de tous les côtés.
his|En guerre(s) pour l'Algérie|2022|Raphaëlle Branche et Rafael Lewandowski, ARTE|Ceux qui l'ont vécue racontent, sans filtre.
his|Shoah|1985|Claude Lanzmann|9 heures de témoignages. Dur et essentiel, à voir par morceaux.
his|Nuit et Brouillard|1956|Alain Resnais|32 minutes pour comprendre les camps. Images très dures.
his|Exterminez toutes ces brutes|2021|Raoul Peck|Une autre façon de raconter l'histoire du monde.
his|C'est pas sorcier : les pyramides|2000|France 3|Comment on a pu les construire, avec des maquettes.
mon|Le Dessous des cartes|depuis 1990|ARTE|Un pays ou un conflit compris en 12 minutes, avec des cartes.
mon|Home|2009|Yann Arthus-Bertrand|La Terre vue du ciel et ce qu'on lui fait.
mon|Human|2015|Yann Arthus-Bertrand|2 000 personnes de 60 pays parlent d'amour, de travail et de peur.
mon|Winter on Fire|2015|Evgeny Afineevsky|93 jours de révolte à Kiev, de l'intérieur.
mon|20 jours à Marioupol|2023|Mstyslav Chernov|Le travail des journalistes dans une ville assiégée. Images très dures.
mon|Pour Sama|2019|Waad al-Kateab et Edward Watts|Une mère filme sa vie à Alep pendant le siège. Très dur.
sci|Cosmos : une odyssée à travers l'univers|2014|Neil deGrasse Tyson|L'univers expliqué comme une aventure.
sci|Apollo 11|2019|Todd Douglas Miller|Le voyage vers la Lune, seulement avec les images de l'époque.
sci|Planète Terre|2006|BBC, David Attenborough|Les plus belles images de la nature.
sci|La Sagesse de la pieuvre|2020|Pippa Ehrlich et James Reed|Un plongeur suit la même pieuvre pendant un an.
sci|L'Odyssée de l'espèce|2003|Jacques Malaterre|D'où viennent les humains, en images reconstituées.
sci|La Marche de l'empereur|2005|Luc Jacquet|Les manchots face au froid. Facile et beau.
sci|Microcosmos|1996|Claude Nuridsany et Marie Pérennou|Une prairie filmée à hauteur d'insecte.
sci|Océans|2009|Jacques Perrin et Jacques Cluzaud|Sous l'eau, presque sans un mot.
sci|Science et islam|2009|BBC, Jim Al-Khalili|Ce que la science doit aux savants du monde musulman.
sci|C'est pas sorcier : les volcans|1994|France 3|Fred et Jamy expliquent tout avec des maquettes.
cer|Dopamine|2019|Léo Favier, ARTE|Pourquoi tu n'arrives pas à lâcher tes applis, en épisodes courts.
cer|Le Cerveau et ses automatismes|2011|Francesca D'Amicis, ARTE|La plupart de tes choix se font sans toi.
cer|Le Ventre, notre deuxième cerveau|2013|Cécile Denjean, ARTE|200 millions de neurones dans l'intestin.
cer|Demain, tous crétins ?|2017|Sylvie Gilman et Thierry de Lestrade, ARTE|Les produits chimiques et le cerveau des enfants.
cer|C'est pas sorcier : le cerveau|2003|France 3|Les bases, en 26 minutes.
mat|Voyages au pays des maths|depuis 2021|Denis van Waerebeke, ARTE|10 minutes par idée, drôle et clair.
mat|Comment j'ai détesté les maths|2013|Olivier Peyon|Pour ceux qui n'aiment pas ça.
mat|AlphaGo|2017|Greg Kohs|Une machine bat le champion du jeu de go. Émouvant.
mat|Le Dernier Théorème de Fermat|1996|Simon Singh, BBC|Un homme cherche pendant 7 ans, en secret.
esp|La Fabrique de l'ignorance|2020|Franck Cuveillier et Pascal Vasselin, ARTE|Comment on fabrique du doute pour vendre.
esp|Propaganda, la fabrique du consentement|2017|Jimmy Leipold, ARTE|L'homme qui a appris aux marques à te manipuler.
esp|Derrière nos écrans de fumée|2020|Jeff Orlowski|D'anciens ingénieurs racontent comment les réseaux te retiennent.
esp|The Great Hack : l'affaire Cambridge Analytica|2019|Karim Amer et Jehane Noujaim|Tes données au service d'une élection.
esp|Les Marchands de doute|2014|Robert Kenner|Du tabac au climat, les mêmes méthodes.
esp|Opération Lune|2002|William Karel, ARTE|Regarde-le sans rien lire dessus. Jusqu'au bout.
esp|Tous surveillés : 7 milliards de suspects|2020|Sylvain Louvet, ARTE|Caméras et reconnaissance faciale dans le monde.
esp|Le Jeu de la mort|2010|Christophe Nick et Thomas Bornot|Jusqu'où obéit-on à la télé ?
eco|Inside Job|2010|Charles Ferguson|La crise de 2008 expliquée, avec les responsables face caméra.
eco|Capitalisme|2014|Ilan Ziv, ARTE|D'Adam Smith à aujourd'hui, en 6 épisodes.
eco|Travail, salaire, profit|2019|Gérard Mordillat et Bertrand Rothé, ARTE|Ce que valent ces mots, par des chercheurs.
eco|Prêt à jeter|2010|Cosima Dannoritzer|Pourquoi tes objets tombent en panne.
eco|Le Capital au XXIe siècle|2019|Justin Pemberton|Le livre de Thomas Piketty en images.
eco|The True Cost|2015|Andrew Morgan|Le vrai prix d'un tee-shirt à 5 €.
eco|Enron, the smartest guys in the room|2005|Alex Gibney|La plus grosse fraude d'une époque, pas à pas.
eco|Fyre, le meilleur festival qui n'a jamais eu lieu|2019|Chris Smith|Vendre du rêve sans rien derrière. Une leçon de business.
eco|Cash Investigation|depuis 2012|France 2|Des enquêtes sur les grandes entreprises. Compare avec leur réponse.
phi|Philosophie|depuis 2008|Raphaël Enthoven, ARTE|Une question par émission, en 26 minutes.
phi|En quête de sens|2015|Nathanaël Coste et Marc de la Ménardière|Un jeune cadre lâche tout pour chercher autre chose.
phi|L'Abécédaire de Gilles Deleuze|1996|Pierre-André Boutang|De A à Z avec un philosophe. Exigeant.
soc|À voix haute, la force de la parole|2017|Stéphane de Freitas|Des étudiants de Saint-Denis apprennent à parler en public. À voir absolument.
soc|Être et avoir|2002|Nicolas Philibert|Un instituteur et sa classe unique.
soc|Sur le chemin de l'école|2013|Pascal Plisson|4 enfants, des heures de route pour apprendre.
soc|Demain|2015|Cyril Dion et Mélanie Laurent|Des gens qui ont déjà trouvé des solutions.
soc|Le 13e|2016|Ava DuVernay|Les prisons américaines et l'esclavage.
soc|I Am Not Your Negro|2016|Raoul Peck|Les mots de James Baldwin sur l'Amérique.
art|Palettes|1988 à 2003|Alain Jaubert|Un tableau par épisode, comme une enquête.
art|D'art d'art|depuis 2002|France 2|Une œuvre en deux minutes.
art|Le Sel de la Terre|2014|Wim Wenders et Juliano Ribeiro Salgado|La vie du photographe Sebastião Salgado. Des images dures.
art|Faites le mur !|2010|Banksy|L'art de rue, et peut-être une blague géante.
art|Visages, villages|2017|Agnès Varda et JR|Des portraits géants dans les villages de France.
cin|Voyage à travers le cinéma français|2016|Bertrand Tavernier|3 heures avec un passionné.
cin|Lumière ! L'aventure commence|2016|Thierry Frémaux|Les tout premiers films, commentés.
cin|Blow Up|depuis 2010|ARTE|Le cinéma par thèmes, en 10 minutes.
cin|Hitchcock/Truffaut|2015|Kent Jones|Deux maîtres parlent de leur métier.
lan|L'Odyssée de l'écriture|2020|David Sington, ARTE|Des hiéroglyphes à ton clavier, en 3 épisodes.
lan|C'est pas sorcier : l'imprimerie|2003|France 3|Comment on fabrique un journal ou un livre.
soc|The Last Dance|2020|Jason Hehir|Michael Jordan et l'obsession de gagner.
cer|Free Solo|2018|Elizabeth Chai Vasarhelyi et Jimmy Chin|Un homme grimpe 900 mètres sans corde. Peur et maîtrise.
esp|Icare|2017|Bryan Fogel|Une enquête sur le dopage qui change en cours de route.`.split("\n").map(l => { const [d, t, y, a, p] = l.split("|"); return {d, t, y, a, p, id:"d-" + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "").slice(0, 26)}; });
// Chaînes : pour qu'il y ait toujours du nouveau, même quand la liste est finie.
window.CHAINES = `his|Nota Bene|l'histoire racontée comme des histoires
mon|Le Dessous des Cartes|la géopolitique avec des cartes
sci|ScienceEtonnante|les sciences bien expliquées
sci|C'est pas sorcier|des centaines d'épisodes, sur tout
sci|Balade Mentale|l'univers en douceur
cer|Le Psylab|la psychologie sérieuse
mat|Mickaël Launay|les maths comme un jeu
esp|Hygiène Mentale|l'esprit critique, le meilleur début
eco|Heu?reka|l'économie et la finance sans jargon
phi|Monsieur Phi|la philosophie avec de vrais arguments
soc|Le Réveilleur|l'énergie et le climat, très documenté
lan|Linguisticae|l'histoire des langues
art|ARTE|des documentaires entiers et gratuits`.split("\n").map(l => l.split("|"));
