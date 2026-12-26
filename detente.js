"use strict";
// Détente. Sorties : zone (y Yvelines, p Paris, t partout) | titre | détail | prix | lien ou recherche
window.VILLES = [["Saint-Germain-en-Laye",48.8989,2.0938,"y"],["Versailles",48.8049,2.1204,"y"],["Paris",48.8566,2.3522,"p"]];
window.SORTIES = `y|Terrasse de Saint-Germain-en-Laye|2 km au-dessus de la Seine, Paris au loin. Au coucher du soleil.|Gratuit
y|Musée d'Archéologie nationale|Dans le château de Saint-Germain : des objets vieux de milliers d'années.|Gratuit avant 26 ans dans l'UE
y|Forêt de Saint-Germain-en-Laye|3 500 hectares pour marcher, courir ou faire du vélo.|Gratuit
y|Parc du château de Versailles|Le Grand Canal à pied ou à vélo. Vérifie les jours de grandes eaux, payants.|Souvent gratuit
y|Potager du roi, Versailles|Le jardin qui nourrissait Louis XIV.|Petit prix
y|Domaine de Marly|Le parc du château disparu de Louis XIV.|Gratuit
y|Château de Maisons-Laffitte|Un des plus beaux de la région, sans la foule.|Petit prix
y|Villa Savoye, Poissy|La maison blanche de Le Corbusier.|Gratuit avant 26 ans dans l'UE
y|Île des Impressionnistes, Chatou|Là où Renoir peignait.|Gratuit
y|Rambouillet, château et forêt|Une journée dehors, avec les cerfs si tu es discret.|Forêt gratuite
y|Étangs de Hollande|Baignade l'été, marche le reste de l'année.|Petit prix l'été
y|Île de loisirs de Saint-Quentin-en-Yvelines|Vélo, voile et oiseaux.|Entrée libre à pied
y|Vallée de Chevreuse|Randonnée et ruines du château de la Madeleine.|Gratuit
y|Musée Lambinet, Versailles|Une maison du 18e siècle, calme.|Petit prix
p|Grande Mosquée de Paris|Les jardins, puis un thé à la menthe.|Petit prix
p|Institut du monde arabe|Expos, bibliothèque et vue sur la Seine depuis la terrasse.|Terrasse gratuite
p|Louvre, département des Arts de l'islam|Des merveilles, et moins de monde.|Gratuit avant 26 ans dans l'UE
p|Musée d'Orsay|Monet, Van Gogh, dans une ancienne gare.|Gratuit avant 26 ans dans l'UE
p|Petit Palais|Les collections permanentes, en plein centre.|Gratuit
p|Musée Carnavalet|L'histoire de Paris.|Collections gratuites
p|Cité des sciences|Expériences et planétarium.|Payant
p|Parc des Buttes-Chaumont|Une falaise et un lac en pleine ville.|Gratuit
p|Coulée verte René-Dumont|Marcher au-dessus des rues, de Bastille vers Vincennes.|Gratuit
p|Bibliothèque nationale, site Richelieu|La salle Ovale est ouverte à tous.|Gratuit
p|Passages couverts|Panoramas, Jouffroy et Verdeau d'un seul trait.|Gratuit
p|Canal Saint-Martin jusqu'à la Villette|Une heure à pied au bord de l'eau.|Gratuit
p|Jardin des Plantes et Muséum|La Grande Galerie de l'évolution.|Jardin gratuit
p|Marché d'Aligre|Le matin, pour goûter et discuter.|Gratuit
t|Bowling, escalade ou karting|À plusieurs, au plus proche.|Payant
t|Une piscine que tu ne connais pas|Nager 30 minutes, puis goûter.|Petit prix
t|La meilleure pâtisserie de ta ville|Demande à 3 personnes, puis compare.|Petit prix
t|Un match amateur le week-end|Du foot, du basket, au stade du coin.|Souvent gratuit
t|Un coucher de soleil d'un point haut|Cherche l'heure, arrive 20 minutes avant.|Gratuit
t|Un cinéma, séance du matin|Moins cher et presque vide.|Petit prix
t|Une brocante|Trouve un objet à moins de 5 € avec une histoire.|Gratuit`.split("\n").map(l => l.split("|"));
window.MAISON = ["Fais une soirée film avec quelqu'un, téléphone dans une autre pièce.","Cuisine un plat que tu as vu dans un film ou un anime.","Fais un puzzle ou un jeu de société avec ta famille.","Écoute un livre audio ou un podcast allongé, lumière éteinte.","Prends une longue douche, puis ne fais rien pendant 20 minutes.","Regarde de vieilles photos avec quelqu'un qui connaît les histoires.","Joue à un jeu vidéo une heure, avec une alarme pour t'arrêter.","Fais un gâteau et portes-en une part à un voisin.","Dessine en écoutant de quoi te détendre.","Fais 15 minutes d'étirements puis bois un thé.","Refais la déco d'un coin de ta chambre sans rien acheter.","Regarde un spectacle ou un concert filmé sur ARTE.","Fais une sieste de 20 minutes.","Joue aux échecs en ligne ou aux dames avec quelqu'un.","Lis une histoire courte dans l'appli, puis dors.","Appelle un ami juste pour rire.","Fais un karaoké ou un quiz en famille.","Prépare la liste des 10 endroits que tu veux voir un jour."];
window.PLATEFORMES = [["Netflix","Le top 10 en France, officiel","https://www.netflix.com/tudum/top10/france"],["Crunchyroll","Les animés en français","https://www.crunchyroll.com/fr/videos/popular"],["YouTube","Les vidéos du moment","https://www.youtube.com/"],["ARTE","Films et séries gratuits","https://www.arte.tv/fr/"],["france.tv","Films et séries gratuits","https://www.france.tv/"],["JustWatch","Où voir un film, légalement","https://www.justwatch.com/fr"]];
// Mots qui écartent un événement (alcool, jeux d'argent, rencontres, et annonces de test)
window.PAS_ICI = /\bvins?\b|bi[èe]re|œnolog|oenolog|champagne|cocktail|ap[ée]ro|spiritueux|whisky|brasserie artisanale|casino|poker|loto|bingo|burlesque|voyance|tarot|astrolog|c[ée]libataire|\d+ femmes et|rando-resto|speed.?dating|DEMO\d*/i;
