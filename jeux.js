"use strict";
// Jeux rapides. PAYS : code | nom | capitale | continent | superficie en km². Drapeaux : caractères du téléphone.
window.PAYS = `FR|France|Paris|e|551695
DZ|Algérie|Alger|f|2381741
MA|Maroc|Rabat|f|446550
TN|Tunisie|Tunis|f|163610
ES|Espagne|Madrid|e|505992
IT|Italie|Rome|e|301336
DE|Allemagne|Berlin|e|357114
GB|Royaume-Uni|Londres|e|242900
BE|Belgique|Bruxelles|e|30528
CH|Suisse|Berne|e|41284
PT|Portugal|Lisbonne|e|92090
NL|Pays-Bas|Amsterdam|e|41850
US|États-Unis|Washington|m|9372610
CA|Canada|Ottawa|m|9984670
BR|Brésil|Brasilia|m|8515767
AR|Argentine|Buenos Aires|m|2780400
MX|Mexique|Mexico|m|1964375
JP|Japon|Tokyo|a|377930
CN|Chine|Pékin|a|9706961
IN|Inde|New Delhi|a|3287590
RU|Russie|Moscou|e|17098242
TR|Turquie|Ankara|a|783562
EG|Égypte|Le Caire|f|1002450
SA|Arabie saoudite|Riyad|a|2149690
SN|Sénégal|Dakar|f|196722
CI|Côte d'Ivoire|Yamoussoukro|f|322463
ML|Mali|Bamako|f|1240192
CM|Cameroun|Yaoundé|f|475442
CD|République démocratique du Congo|Kinshasa|f|2344858
ZA|Afrique du Sud|Pretoria|f|1221037
NG|Nigeria|Abuja|f|923768
AU|Australie|Canberra|o|7692024
KR|Corée du Sud|Séoul|a|100210
GR|Grèce|Athènes|e|131990
SE|Suède|Stockholm|e|450295
NO|Norvège|Oslo|e|323802
DK|Danemark|Copenhague|e|43094
FI|Finlande|Helsinki|e|338424
IE|Irlande|Dublin|e|70273
PL|Pologne|Varsovie|e|312679
UA|Ukraine|Kiev|e|603500
HR|Croatie|Zagreb|e|56594
AT|Autriche|Vienne|e|83871
CZ|Tchéquie|Prague|e|78865
HU|Hongrie|Budapest|e|93028
RO|Roumanie|Bucarest|e|238391
BG|Bulgarie|Sofia|e|110879
RS|Serbie|Belgrade|e|88361
BA|Bosnie-Herzégovine|Sarajevo|e|51209
AL|Albanie|Tirana|e|28748
IS|Islande|Reykjavik|e|103000
LU|Luxembourg|Luxembourg|e|2586
MT|Malte|La Valette|e|316
LY|Libye|Tripoli|f|1759540
MR|Mauritanie|Nouakchott|f|1030700
PS|Palestine|Ramallah|a|6220
LB|Liban|Beyrouth|a|10452
SY|Syrie|Damas|a|185180
JO|Jordanie|Amman|a|89342
IQ|Irak|Bagdad|a|438317
IR|Iran|Téhéran|a|1648195
QA|Qatar|Doha|a|11586
AE|Émirats arabes unis|Abou Dhabi|a|83600
KW|Koweït|Koweït|a|17818
OM|Oman|Mascate|a|309500
YE|Yémen|Sanaa|a|527968
SD|Soudan|Khartoum|f|1886068
SO|Somalie|Mogadiscio|f|637657
DJ|Djibouti|Djibouti|f|23200
KM|Comores|Moroni|f|1862
ET|Éthiopie|Addis-Abeba|f|1104300
KE|Kenya|Nairobi|f|580367
TZ|Tanzanie|Dodoma|f|945087
RW|Rwanda|Kigali|f|26338
MG|Madagascar|Antananarivo|f|587041
AO|Angola|Luanda|f|1246700
MZ|Mozambique|Maputo|f|801590
GH|Ghana|Accra|f|238533
GN|Guinée|Conakry|f|245857
BF|Burkina Faso|Ouagadougou|f|272967
NE|Niger|Niamey|f|1267000
TD|Tchad|N'Djaména|f|1284000
TG|Togo|Lomé|f|56785
BJ|Bénin|Porto-Novo|f|112622
GA|Gabon|Libreville|f|267668
CG|République du Congo|Brazzaville|f|342000
CV|Cap-Vert|Praia|f|4033
NA|Namibie|Windhoek|f|825615
ZW|Zimbabwe|Harare|f|390757
PK|Pakistan|Islamabad|a|881912
BD|Bangladesh|Dacca|a|147570
AF|Afghanistan|Kaboul|a|652230
ID|Indonésie|Jakarta|a|1904569
MY|Malaisie|Kuala Lumpur|a|330803
SG|Singapour|Singapour|a|710
TH|Thaïlande|Bangkok|a|513120
VN|Viêt Nam|Hanoï|a|331212
KH|Cambodge|Phnom Penh|a|181035
LA|Laos|Vientiane|a|236800
PH|Philippines|Manille|a|342353
KP|Corée du Nord|Pyongyang|a|120538
MN|Mongolie|Oulan-Bator|a|1564110
NP|Népal|Katmandou|a|147181
KZ|Kazakhstan|Astana|a|2724900
UZ|Ouzbékistan|Tachkent|a|447400
AZ|Azerbaïdjan|Bakou|a|86600
GE|Géorgie|Tbilissi|a|69700
AM|Arménie|Erevan|a|29743
MV|Maldives|Malé|a|300
NZ|Nouvelle-Zélande|Wellington|o|270467
CO|Colombie|Bogota|m|1141748
PE|Pérou|Lima|m|1285216
CL|Chili|Santiago|m|756102
VE|Venezuela|Caracas|m|916445
EC|Équateur|Quito|m|276841
UY|Uruguay|Montevideo|m|181034
PY|Paraguay|Asuncion|m|406752
CU|Cuba|La Havane|m|109884
HT|Haïti|Port-au-Prince|m|27750
DO|République dominicaine|Saint-Domingue|m|48671
JM|Jamaïque|Kingston|m|10991
PA|Panama|Panama|m|75417
CR|Costa Rica|San José|m|51100
GT|Guatemala|Guatemala|m|108889`.split("\n").map(l => { const [c, n, k, r, s] = l.split("|"); return {c, n, k, r, s:+s}; });
// Villes à deviner : nom | pays | indice dur | indice moyen | indice facile
window.VILLES_J = `Istanbul|Turquie|Une ville posée sur deux continents.|Elle s'est appelée Byzance, puis Constantinople.|La Mosquée bleue et Sainte-Sophie s'y font face.
Alger|Algérie|On la surnomme la Blanche.|Sa vieille ville s'appelle la Casbah.|Capitale du plus grand pays d'Afrique.
Paris|France|Son plus vieux pont s'appelle le Pont Neuf.|Un fleuve la coupe en rive gauche et rive droite.|La tour Eiffel.
Rome|Italie|Un tout petit État est enfermé dedans.|On y jette une pièce dans une fontaine.|Le Colisée.
Le Caire|Égypte|Son nom arabe veut dire la Victorieuse.|Elle est au bord du Nil.|Les pyramides de Gizeh sont juste à côté.
Venise|Italie|Pas de voitures dans son centre.|Bâtie sur plus de cent îlots.|On s'y déplace en gondole.
New York|États-Unis|Elle a appartenu aux Hollandais.|Cinq arrondissements, dont Brooklyn et le Bronx.|La statue de la Liberté.
Londres|Royaume-Uni|Un grand incendie l'a ravagée en 1666.|Le premier métro du monde y a ouvert.|Big Ben.
Tokyo|Japon|Elle s'appelait Edo.|C'est l'une des plus grandes agglomérations du monde.|Le quartier de Shibuya et son carrefour géant.
Marrakech|Maroc|On l'appelle la ville ocre.|Sa grande place s'appelle Jemaa el-Fna.|Au pied de l'Atlas marocain.
Grenade|Espagne|Dernier royaume musulman d'Espagne, tombé en 1492.|La Sierra Nevada est derrière elle.|Le palais de l'Alhambra.
Cordoue|Espagne|Au 10e siècle, l'une des plus grandes villes d'Europe.|Averroès y est né.|Sa mosquée est devenue cathédrale.
Barcelone|Espagne|Capitale de la Catalogne.|L'architecte Gaudí l'a marquée.|La Sagrada Família.
Berlin|Allemagne|Un mur l'a coupée en deux pendant 28 ans.|La porte de Brandebourg.|Capitale de l'Allemagne.
Athènes|Grèce|Socrate y a vécu.|Les premiers Jeux olympiques modernes, en 1896.|L'Acropole.
Dakar|Sénégal|Sur la presqu'île du Cap-Vert.|L'île de Gorée est en face.|Capitale du Sénégal.
Bagdad|Irak|Fondée en 762, dessinée en cercle.|La Maison de la sagesse y réunissait les savants.|Au bord du Tigre.
Damas|Syrie|Une des plus vieilles villes toujours habitées.|Capitale des Omeyyades.|Capitale de la Syrie.
Samarcande|Ouzbékistan|Étape majeure de la route de la soie.|Tamerlan en a fait sa capitale.|Sa place s'appelle le Régistan.
Tombouctou|Mali|Aux portes du Sahara.|Célèbre pour ses manuscrits anciens.|Ville du Mali. On cite son nom pour dire « très loin ».
Dubaï|Émirats arabes unis|Un petit port de pêcheurs de perles il y a cent ans.|Une île en forme de palmier.|La tour la plus haute du monde, le Burj Khalifa.
Rio de Janeiro|Brésil|Son nom veut dire Rivière de janvier.|Copacabana est sa plage.|Elle a été capitale du Brésil avant Brasilia.
Sydney|Australie|Beaucoup la prennent pour la capitale.|Son pont est surnommé le cintre.|Son opéra ressemble à des voiles.
Amsterdam|Pays-Bas|Ses canaux en demi-cercles datent surtout du 17e siècle.|Plus de vélos que d'habitants.|La maison d'Anne Frank.
Lisbonne|Portugal|Détruite par un tremblement de terre en 1755.|Sept collines et des tramways jaunes.|Capitale du Portugal.
Marseille|France|Fondée par des Grecs il y a 2 600 ans.|Le château d'If est au large.|Le Vieux-Port.
Lyon|France|Capitale des Gaules sous les Romains.|Des passages cachés, les traboules.|Entre Rhône et Saône.
Strasbourg|France|Elle a changé de pays quatre fois entre 1870 et 1945.|Le Parlement européen y siège.|Capitale de l'Alsace.
Bordeaux|France|On la surnomme la Belle Endormie.|Sa place des Quinconces est immense.|Sur la Garonne, près de l'Atlantique.
Oran|Algérie|Camus y a placé son roman La Peste.|Le raï y a grandi.|Deuxième ville d'Algérie.
Tizi Ouzou|Algérie|Son nom veut dire le col des genêts.|Le massif du Djurdjura se dresse au sud.|Grande ville de Kabylie.
Constantine|Algérie|Elle porte le nom d'un empereur romain.|Bâtie sur un rocher, au-dessus d'un ravin.|La ville des ponts, en Algérie.
Tunis|Tunisie|Carthage est à côté.|Sa mosquée Zitouna est célèbre.|Capitale de la Tunisie.
Moscou|Russie|Napoléon y est entré en 1812, elle brûlait.|Son métro ressemble à un palais.|La place Rouge et le Kremlin.
Pékin|Chine|Son nom veut dire capitale du Nord.|On y vivait dans des ruelles, les hutongs.|La Cité interdite.
Mexico|Mexique|Construite sur un ancien lac.|Les Aztèques l'appelaient Tenochtitlan.|Elle a presque le même nom que son pays.
Genève|Suisse|La Croix-Rouge y est née.|Son jet d'eau monte à 140 mètres.|Au bord du lac Léman.
Bruxelles|Belgique|Une statue en bronze y est habillée de costumes.|L'Atomium.|La Commission européenne y travaille.
Hiroshima|Japon|Son dôme en ruine a été gardé exprès.|Une ville entièrement reconstruite.|La première bombe atomique, le 6 août 1945.
Le Cap|Afrique du Sud|Une montagne plate la domine.|Mandela a été enfermé sur une île en face.|Près du cap de Bonne-Espérance.`.split("\n").map(l => l.split("|"));
// Vrai ou faux : [phrase, vrai ?, explication]
window.VF = [
["On voit la Grande Muraille de Chine à l'œil nu depuis la Lune.",0,"De la Lune, on ne distingue aucune construction."],
["L'eau bout à une température plus basse en haute montagne.",1,"La pression y est plus faible. Au sommet de l'Everest, vers 70 °C."],
["Les autruches mettent la tête dans le sable quand elles ont peur.",0,"Elles s'aplatissent ou s'enfuient. De loin, la tête semble disparaître."],
["Un éclair ne frappe jamais deux fois au même endroit.",0,"Les hautes tours sont touchées plusieurs fois par an."],
["La tour Eiffel grandit un peu en été.",1,"Le métal se dilate avec la chaleur : quelques centimètres, parfois plus de 10."],
["Napoléon était très petit pour son époque.",0,"Il mesurait environ 1,68 m, plutôt dans la moyenne des Français d'alors."],
["Le Sahara est le plus grand désert du monde.",0,"Le plus grand est l'Antarctique : un désert, c'est un endroit où il tombe très peu d'eau."],
["Les chauves-souris sont aveugles.",0,"Elles voient. Beaucoup s'orientent en plus avec l'écho de leurs cris."],
["La Russie touche la mer Baltique et l'océan Pacifique.",1,"Elle s'étend sur 11 fuseaux horaires."],
["Le verre est un liquide qui coule très lentement.",0,"C'est un solide sans ordre régulier. Les vieilles vitres épaisses en bas ont été fabriquées ainsi."],
["Une année-lumière mesure une distance.",1,"C'est le trajet de la lumière en un an : environ 9 500 milliards de km."],
["Le sang est bleu dans les veines.",0,"Il est toujours rouge. C'est la peau qui filtre la couleur."],
["Le miel peut se garder des années sans pourrir.",1,"Très peu d'eau et un milieu acide : les microbes n'y poussent pas."],
["Le mot « algèbre » vient de l'arabe.",1,"D'al-jabr, dans un livre d'Al-Khwârizmî, vers l'an 820."],
["Se faire craquer les doigts donne de l'arthrose.",0,"Les études n'ont pas trouvé de lien. Le bruit vient d'une bulle de gaz."],
["Le cœur d'une crevette est dans sa tête.",1,"Plus exactement dans la partie avant, où tête et thorax sont soudés en un seul bloc."],
["Les Vikings portaient des casques à cornes.",0,"L'image vient surtout des costumes d'opéra du 19e siècle."],
["La Terre est plus proche du Soleil en janvier qu'en juillet.",1,"Les saisons viennent de l'inclinaison de la Terre, pas de la distance."],
["Il y a plus d'étoiles que de grains de sable, c'est prouvé.",0,"Ce sont deux estimations très floues. Personne n'a compté."],
["Le chat retombe souvent sur ses pattes grâce à un réflexe.",1,"Il tourne l'avant puis l'arrière du corps. Une chute peut quand même le blesser."],
["Boire de l'eau très froide fait maigrir.",0,"L'effet est minuscule."],
["Une banane est un peu radioactive.",1,"Elle contient du potassium, dont une part infime est radioactive. Sans aucun danger."],
["Le français est parlé sur cinq continents.",1,"Il y a plus de 300 millions de francophones, dont beaucoup en Afrique."],
["Un nombre premier est toujours impair.",0,"2 est premier, et c'est le seul nombre premier pair."],
["En France, un vendeur en ligne doit rembourser si tu te rétractes sous 14 jours, dans la plupart des cas.",1,"Il y a des exceptions : produit sur mesure, périssable, fichier numérique déjà ouvert."],
["Le soleil est jaune.",0,"Vu de l'espace, il est blanc. L'air de la Terre le jaunit."],
["On perd la plus grande partie de sa chaleur par la tête.",0,"La tête en perd à peu près selon sa surface : autour de 10 %."],
["Les plantes respirent aussi, la nuit comme le jour.",1,"Elles consomment de l'oxygène en continu. Le jour, elles en produisent plus."],
["Le mont Blanc est entièrement en France, tout le monde est d'accord.",0,"La France et l'Italie ne tracent pas la frontière au même endroit au sommet."],
["La Joconde a été volée en 1911.",1,"Par un vitrier italien qui avait travaillé au Louvre. Elle a été retrouvée deux ans après."]];
// Proverbes : [début, bonne fin, mauvaise, mauvaise, mauvaise, sens]
window.PROV = [
["Qui vole un œuf…","vole un bœuf","casse la poule","aura faim demain","paie deux fois","Les petites fautes préparent les grandes."],
["Petit à petit…","l'oiseau fait son nid","l'eau remplit le puits","le bois devient feu","la route s'allonge","La régularité construit tout."],
["Il ne faut pas vendre la peau de l'ours…","avant de l'avoir tué","en plein hiver","à son voisin","sans la peser","Ne compte pas sur un gain que tu n'as pas."],
["Pierre qui roule…","n'amasse pas mousse","finit en bas","casse les vitres","trouve sa place","À changer tout le temps, on ne construit rien."],
["Tout ce qui brille…","n'est pas or","coûte cher","attire les voleurs","finit par ternir","Méfie-toi de l'apparence."],
["Rien ne sert de courir…","il faut partir à point","la route est longue","quand on est seul","sans chaussures","Commencer à temps vaut mieux que se presser."],
["À cœur vaillant…","rien d'impossible","peu de repos","long chemin","grande récompense","Le courage ouvre des portes."],
["Les paroles s'envolent…","les écrits restent","les gestes blessent","le vent se lève","l'oreille oublie","Pour un accord important, mets-le par écrit."],
["Qui sème le vent…","récolte la tempête","perd son grain","attend la pluie","dort dehors","Provoquer finit par te revenir."],
["Mieux vaut prévenir…","que guérir","que courir","que mentir","que punir","Un petit effort avant évite un gros après."],
["L'habit…","ne fait pas le moine","fait la fête","cache le trou","coûte un bras","On ne juge pas quelqu'un à ses vêtements."],
["C'est en forgeant…","qu'on devient forgeron","qu'on se brûle","qu'on gagne son pain","qu'on use le marteau","On apprend en faisant."],
["Après la pluie…","le beau temps","la boue","les escargots","le froid","Un moment dur finit par passer."],
["Loin des yeux…","loin du cœur","près des larmes","long à revenir","vite oublié","L'amitié se nourrit de nouvelles."],
["On ne fait pas d'omelette…","sans casser des œufs","avec des regrets","sans feu","pour une personne","Tout projet a un coût."],
["Quand on veut…","on peut","on court","on attend","on paie","La volonté aide beaucoup, même si elle ne fait pas tout."],
["La nuit…","porte conseil","tous dorment","fait peur","allonge le jour","Attends demain pour une décision importante."],
["Un tiens vaut mieux…","que deux tu l'auras","qu'un long discours","que trois amis","qu'une promesse d'or","Le sûr vaut plus que le peut-être."],
["Chose promise…","chose due","chose oubliée","chose faite","chose rare","Tenir parole, c'est ta réputation."],
["Au royaume des aveugles…","les borgnes sont rois","la nuit est longue","tout est noir","le guide est riche","En savoir un peu plus que les autres suffit parfois."]];
// Énigmes : [question, bonne réponse, 3 mauvaises, explication]
window.ENIG = [
["Plus j'en enlève, plus il est grand. Qu'est-ce que c'est ?","Un trou","Une montagne","Un oignon","Une dette","On pense à ajouter, alors qu'il faut retirer."],
["Je suis à toi, mais les autres s'en servent plus que toi.","Ton prénom","Ton téléphone","Ton ombre","Ta maison","On le donne aux autres pour qu'ils l'utilisent."],
["Un homme pousse sa voiture jusqu'à un hôtel et perd toute sa fortune. Pourquoi ?","Il joue à un jeu de société","Il s'est fait voler","Il a parié","La voiture est en or","L'énoncé te fait imaginer une vraie voiture."],
["Tu fais une course et tu dépasses le deuxième. Tu es à quelle place ?","Deuxième","Premier","Troisième","Ça dépend","Tu prends sa place, pas celle du premier."],
["Combien de mois ont 28 jours ?","Tous","Un seul","Deux","Aucun","Ils ont tous au moins 28 jours."],
["Une batte et une balle coûtent 1,10 €. La batte coûte 1 € de plus que la balle. Prix de la balle ?","5 centimes","10 centimes","1 €","15 centimes","0,05 + 1,05 = 1,10. La réponse « 10 » vient trop vite."],
["5 machines font 5 pièces en 5 minutes. 100 machines font 100 pièces en…","5 minutes","100 minutes","20 minutes","1 minute","Une machine fait une pièce en 5 minutes."],
["Des nénuphars doublent chaque jour et couvrent le lac en 48 jours. La moitié du lac, c'est au jour…","47","24","46","12","La veille de la fin, il en reste la moitié."],
["Le père de Paul a 5 fils : Lala, Lélé, Lili, Lolo et…","Paul","Lulu","Lyly","Léo","La réponse est dans la question."],
["Qu'est-ce qui disparaît dès qu'on prononce son nom ?","Le silence","Un secret","Une promesse","Un vase","Dire « silence », c'est déjà faire du bruit."],
["Je monte et je descends sans bouger.","Un escalier","Un ascenseur","Un ballon","La mer","C'est celui qui l'utilise qui bouge."],
["Qu'est-ce qui pèse le plus lourd : 1 kg de plumes ou 1 kg de fer ?","Pareil","Le fer","Les plumes","Ça dépend du vent","Un kilo reste un kilo. Le volume trompe."],
["Un médecin te donne 3 cachets, un toutes les demi-heures. Ça dure combien de temps ?","1 heure","1 h 30","2 heures","30 minutes","Le premier est pris tout de suite."],
["Quel mot est toujours mal écrit dans le dictionnaire ?","Mal","Orthographe","Erreur","Faux","Le mot « mal » s'écrit m-a-l."],
["Il a des villes sans maisons, des forêts sans arbres et des mers sans eau.","Une carte","Un rêve","Un désert","Un livre","Une carte montre les choses sans les contenir."]];
// Arnaque ou normal : [message, arnaque ?, l'indice]
window.ARN = [
["SMS : « Votre colis est bloqué. Réglez 1,99 € de frais ici : colis-suivi-fr.info »",1,"Petit montant et adresse bizarre : le but est ta carte bancaire. Va toi-même sur le site du transporteur."],
["Ta banque t'écrit dans son application : « Votre relevé de novembre est disponible. »",0,"Aucun lien, aucune urgence, rien à donner. Tu vérifies dans l'appli."],
["Appel : « Service fraude de votre banque. Donnez-moi le code reçu pour bloquer le paiement. »",1,"Une banque ne demande jamais un code. Raccroche et rappelle le numéro au dos de ta carte."],
["« Placez 250 €, gagnez 3 000 € par mois, garanti, recommandé par une célébrité. »",1,"Garanti et élevé en même temps : ça n'existe pas."],
["Un ami t'écrit d'un nouveau numéro : « Coucou, j'ai cassé mon téléphone, tu peux me faire un virement ? »",1,"Appelle-le sur son ancien numéro ou pose une question que lui seul connaît."],
["Un acheteur te propose de payer en main propre, dans un lieu public, après avoir vu l'objet.",0,"C'est une façon saine de faire. Vérifie juste les billets ou l'arrivée du paiement."],
["Un acheteur veut payer plus cher que ton prix et te demande de renvoyer la différence.",1,"Le premier paiement sera annulé, et ta « différence » perdue."],
["Location : « Je suis à l'étranger, envoyez la caution et je vous poste les clés. »",1,"On ne paie jamais un logement sans l'avoir visité."],
["Mail des impôts : « Un nouveau message vous attend dans votre espace. » Tu tapes toi-même impots.gouv.fr.",0,"Le bon réflexe : ne pas cliquer, taper l'adresse soi-même."],
["« Félicitations, vous avez gagné un téléphone ! Répondez dans les 10 minutes. »",1,"Tu n'as pas joué, et l'urgence empêche de réfléchir."],
["Une offre d'emploi demande 80 € pour « frais de dossier » avant l'entretien.",1,"Un employeur te paie, pas l'inverse."],
["Un site affiche un compte à rebours : « Plus que 2 minutes ! » et il repart à zéro quand tu recharges.",1,"C'est une fausse urgence, interdite. Un vrai prix sera encore là demain."],
["Un proche te demande un service, tu l'appelles et il confirme de vive voix.",0,"Vérifier par un autre moyen, c'est la meilleure protection."],
["QR code collé par-dessus un autre sur une borne de parking.",1,"Un autocollant ajouté peut mener à un faux paiement. Passe par l'appli officielle."],
["Une vidéo d'un homme politique te conseille une crypto, sa bouche bouge un peu bizarrement.",1,"Une IA peut imiter une voix et un visage. Cherche l'info ailleurs."],
["Ton école ou ton travail te donne un document à signer et te laisse le temps de le lire.",0,"Du temps et des questions possibles : bon signe. Garde une copie."]];
// Chercher l'intrus : [4 mots, l'intrus d'abord, pourquoi]
window.INTRUS = [
["Tomate","Carotte","Radis","Navet","Les trois autres sont des racines. La tomate est un fruit."],["Dauphin","Requin","Thon","Saumon","Le dauphin est un mammifère, les autres sont des poissons."],["Sydney","Canberra","Ottawa","Brasilia","Sydney n'est pas une capitale."],["Araignée","Fourmi","Abeille","Mouche","L'araignée a 8 pattes, un insecte en a 6."],["9","7","11","13","9 = 3 × 3, il n'est pas premier."],["Lune","Mars","Vénus","Saturne","La Lune est un satellite, les autres des planètes."],["Molière","Hugo","Zola","Flaubert","Molière est du 17e siècle, les autres du 19e."],["Or","Bronze","Laiton","Acier","L'or est un élément pur, les autres sont des alliages."],["Nil","Himalaya","Alpes","Andes","Le Nil est un fleuve."],["Dette","Salaire","Loyer reçu","Bourse d'études","La dette te coûte, les autres t'apportent."],["Opinion","Mesure","Date","Distance","Une opinion ne se vérifie pas."],["Champignon","Chêne","Rose","Blé","Le champignon n'est pas une plante."],["Bitcoin","Euro","Dollar","Yen","Aucun État ni aucune banque centrale ne garantit le bitcoin."],["Autriche","Australie","Fidji","Nouvelle-Zélande","L'Autriche est en Europe."],["Virus","Bactérie","Levure","Amibe","Le virus n'est pas une cellule."],["Vite","Courir","Manger","Dormir","« Vite » est un adverbe, les autres des verbes."]];
// Estimer : [question, bonne réponse, 3 mauvaises, explication]
window.ESTI = [
["Combien de personnes vivent sur Terre ?","Environ 8 milliards","Environ 5 milliards","Environ 12 milliards","Environ 3 milliards","Le cap des 8 milliards a été passé fin 2022."],["Distance de la Terre à la Lune ?","384 000 km","38 000 km","3,8 millions de km","150 millions de km","150 millions, c'est la distance au Soleil."],["Combien d'os a un adulte ?","206","106","306","412","Un bébé en a plus : certains se soudent en grandissant."],["1 million de secondes, ça fait…","11 jours et demi","1 jour","3 mois","2 ans","Et 1 milliard de secondes, presque 32 ans."],["Hauteur du mont Everest ?","8 849 m","6 849 m","10 849 m","4 849 m","4 800 et quelques, c'est le mont Blanc."],["Part de l'eau de la Terre qui est douce ?","Environ 2,5 %","Environ 25 %","Environ 50 %","Environ 10 %","Et la plus grande partie est gelée."],["1 € par jour mis de côté pendant 10 ans ?","3 650 €","1 200 €","365 €","36 500 €","Sans compter les intérêts. Petit et régulier devient gros."],["Vitesse de la lumière ?","300 000 km par seconde","300 000 km par heure","3 000 km par seconde","30 000 km par seconde","Elle ferait 7 fois et demie le tour de la Terre en une seconde."],["Combien de mots dans un petit dictionnaire de poche ?","Environ 40 000","Environ 4 000","Environ 400 000","Environ 4 millions","Et on en utilise quelques milliers tous les jours."],["Combien de communes en France ?","Environ 35 000","Environ 3 500","Environ 100 000","Environ 10 000","C'est un record en Europe."],["Combien de litres d'eau dans une douche de 5 minutes ?","Environ 60","Environ 6","Environ 300","Environ 600","À 12 litres par minute environ."],["2 heures d'écran par jour, ça fait par an…","30 jours entiers","5 jours entiers","10 jours entiers","60 jours entiers","730 heures. Un mois complet, nuits comprises."],["Âge de la Terre ?","4,5 milliards d'années","450 millions d'années","45 millions d'années","45 milliards d'années","L'Univers a environ 13,8 milliards d'années."],["Un prêt de 1 000 € à 20 % par an, remboursé en une fois après un an ?","1 200 €","1 020 €","1 000 €","1 100 €","20 % de 1 000, c'est 200 € donnés à la banque."]];
// Le mot en 6 essais : 5 lettres, sans accent
window.CINQ = "AVION BALAI BARBE BLANC BOIRE BRUIT CALME CARTE CHAMP CHANT CHAUD CHIEN CORDE COURS CRAIE CRANE DANSE DROIT ECOLE ECRAN ENVOI EPICE FLEUR FORCE FRUIT GARDE GENRE GLACE GRAIN GRAND HERBE HIVER HOMME HOTEL IMAGE JAUNE JOUER LAMPE LARGE LEVER LIVRE LOURD LUNDI MAINS MARCHE METRO MONDE NEIGE NUAGE OCEAN OMBRE OUTIL PAIRE PATTE PAUSE PEINE PIANO PLAGE PLUIE PLUME POIDS POMME PORTE POULE RADIO REINE REPAS RICHE RONDE ROUGE ROUTE SABLE SAVON SIGNE SOUPE STYLE SUCRE TABLE TERRE TIGRE TITRE TRAIN USINE VERRE VILLE VITRE VIVRE VOILE ZEBRE".split(" ").filter(m => m.length === 5);
// Fais deviner : [mot, interdits]
window.TABOU = "Pluie|eau,ciel,nuage,parapluie;École|élève,professeur,classe,apprendre;Dentiste|dents,bouche,carie,docteur;Pyramide|Égypte,triangle,pharaon,désert;Internet|réseau,site,ordinateur,wifi;Démocratie|vote,peuple,président,élection;Volcan|lave,montagne,éruption,feu;Anniversaire|gâteau,âge,bougie,cadeau;Bibliothèque|livre,lire,emprunter,silence;Inflation|prix,argent,augmenter,cher;Boulanger|pain,four,farine,croissant;Ramadan|jeûne,mois,manger,islam;Football|ballon,but,pied,équipe;Miroir|reflet,visage,verre,regarder;Hôpital|malade,médecin,lit,soigner;Voyage|partir,valise,avion,vacances;Mémoire|souvenir,oublier,cerveau,retenir;Gravité|tomber,Newton,poids,Terre;Avocat|tribunal,défendre,fruit,juge;Impôts|payer,État,argent,taxe;Désert|sable,chaud,Sahara,chameau;Musique|son,chanter,instrument,écouter;Patience|attendre,calme,temps,long;Google|chercher,internet,site,moteur;Couscous|semoule,légumes,plat,Maghreb;Robot|machine,humain,intelligence,métal;Amitié|ami,copain,confiance,aimer;Photographie|image,appareil,photo,cliché;Justice|juge,tribunal,loi,droit;Marathon|courir,42,kilomètres,course".split(";").map(x => { const [m, i] = x.split("|"); return [m, i.split(",")]; });
// Mots à citer : [consigne, ce qu'il faut savoir]
window.CITE = [["des villes","v"],["des métiers","w"],["des prénoms","n"],["des animaux","w"],["des pays","p"],["des aliments","w"],["des objets de la maison","w"],["des verbes","w"],["des qualités","w"],["des sports","w"]];
