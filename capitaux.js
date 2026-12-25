"use strict";
// Les 4 capitaux de Pierre Bourdieu. o : comment en avoir plus aujourd'hui. p : le piège. v : ce qu'on sait. f : défis de la semaine.
window.CAPITAUX = [
{id:"cul",d:"phi",n:"Culturel",r:"Ce que tu sais, ta façon de parler, tes livres, tes diplômes.",
 o:["10 pages par jour d'un livre facile, puis une phrase pour dire ce que tu as retenu.","La bibliothèque de ta ville : livres, films et presse, souvent pour rien ou presque.","Les musées nationaux : gratuits avant 26 ans si tu vis dans l'Union européenne. Plusieurs sont gratuits pour tous le 1er dimanche du mois.","Un cours en ligne gratuit suivi jusqu'au bout, plutôt que dix commencés."],
 p:"Regarder des vidéos donne l'impression d'apprendre. Si tu ne peux pas en parler le lendemain, il n'est rien resté.",
 v:"Chaque année d'études ajoute environ 1 à 5 points de QI. C'est le levier le mieux prouvé de l'appli.",s:["Ritchie et Tucker-Drob, 2018","https://pubmed.ncbi.nlm.nih.gov/29911926/"],
 l:[["article","FUN MOOC","Cours gratuits d'universités françaises","https://www.fun-mooc.fr/fr/",""],["podcast","France Culture","Émissions et podcasts gratuits","https://www.radiofrance.fr/franceculture",""]],
 f:["Va dans un musée ou une bibliothèque, et retiens une seule œuvre que tu pourras raconter.","Place dans une vraie conversation un mot appris ici.","Regarde un film d'avant 1980 et donne ton avis en 3 phrases à quelqu'un.","Lis 30 pages d'un livre cette semaine, téléphone dans une autre pièce."]},
{id:"soc",d:"esp",n:"Social",r:"Les gens sur qui tu peux compter, et à qui tu rends service.",
 o:["Entretiens les simples connaissances : anciens profs, collègues, voisins, amis d'amis. Un message court par semaine suffit.","Sur les réseaux, écris à une personne au lieu de faire défiler : une question précise sur ce qu'elle fait.","Rejoins un groupe qui se voit pour de vrai : sport, association, club de parole.","Rends service en premier, sans tenir les comptes."],
 p:"1 000 abonnés ne font pas un réseau. La question utile : combien de personnes te répondraient demain ?",
 v:"Sur LinkedIn, une expérience avec 20 millions de personnes montre que les connaissances aident plus à changer d'emploi que les amis proches.",s:["Rajkumar et ses collègues, Science, 2022","https://pubmed.ncbi.nlm.nih.gov/36107999/"],
 v2:"Aux États-Unis, les enfants modestes qui grandissent là où riches et pauvres sont amis gagnent plus une fois adultes. C'est un lien, pas une preuve de cause.",s2:["Chetty et ses collègues, Nature, 2022","https://pmc.ncbi.nlm.nih.gov/articles/PMC9352590/"],
 l:[["article","JeVeuxAider","Trouver une mission de bénévolat près de chez toi","https://www.jeveuxaider.gouv.fr/",""],["article","1 Jeune 1 Mentor","Être accompagné par un mentor","https://www.1jeune1mentor.fr/",""],["article","Toastmasters","Clubs pour apprendre à parler en public","https://www.toastmasters.org/find-a-club",""]],
 f:["Écris à quelqu'un que tu n'as pas vu depuis 6 mois, juste pour prendre des nouvelles.","Pose une vraie question à quelqu'un dont le métier t'intrigue.","Rends un service concret à une personne, sans rien demander.","Va à un événement où tu ne connais presque personne, et parle à deux inconnus."]},
{id:"eco",d:"eco",n:"Économique",r:"Ton argent, tes biens, et ce que tu sais faire contre un salaire.",
 o:["Augmente d'abord ce que tu sais faire : une compétence demandée rapporte plus longtemps qu'un bon plan.","Note tes dépenses pendant 30 jours. On ne corrige que ce qu'on voit.","Garde une réserve pour les coups durs avant de penser à placer.","Vérifie tes droits (aides, bourses, formation) sur le site officiel."],
 p:"Formations « deviens riche », gains garantis, crédits faciles : si c'est garanti et rapide, c'est toi le produit.",
 v:"Exemple : 3 € par jour évités, c'est 90 € par mois et 1 095 € par an. Une réserve commence comme ça.",
 l:[["article","La finance pour tous","Site pédagogique, sans rien à vendre","https://www.lafinancepourtous.com/",""],["article","Service-Public","Tes droits et tes démarches","https://www.service-public.gouv.fr/",""]],
 f:["Note toutes tes dépenses pendant 7 jours, même un café.","Annule un abonnement que tu n'utilises plus.","Cherche 5 offres d'un métier qui te plaît et note la compétence qui revient partout.","Explique à quelqu'un ce qu'est l'inflation, avec un exemple de prix."]},
{id:"sym",d:"art",n:"Symbolique",r:"Ta réputation : ce que les autres reconnaissent chez toi.",
 o:["Montre ton travail : un projet terminé qu'on peut voir vaut mieux qu'une longue liste de qualités.","Tiens tes petites promesses : l'heure, le message, le rendu.","Choisis un sujet et deviens la personne à qui on pose la question.","Relis ce que les gens voient quand ils cherchent ton nom en ligne."],
 p:"Se vanter ou acheter des abonnés donne l'effet inverse dès que quelqu'un vérifie.",
 v:"Pour Bourdieu, les trois autres capitaux deviennent symboliques quand les gens les reconnaissent. Je n'ai pas trouvé de chiffre solide pour le mesurer.",s:["Bourdieu, The Forms of Capital, 1986","https://web.stanford.edu/~eckert/PDF/Bourdieu1986.pdf"],l:[],
 f:["Termine une chose que tu as laissée à moitié, et montre-la à quelqu'un.","Tiens toutes tes heures de rendez-vous cette semaine.","Cherche ton nom en ligne et enlève ce que tu ne voudrais pas qu'un employeur voie.","Demande à deux proches : « Pour quoi viendrais-tu me demander de l'aide ? »"]}];
// Ce dont les gens se plaignent en ligne, et la réponse de l'appli.
window.BLOCAGES = [
["« J'oublie tout ce que je lis »","Tu écris une phrase après chaque lecture, puis les cartes reviennent au bon moment.","Babelio, forum de lecteurs, 2017","https://www.babelio.com/groupes/25/Discussion-generale/forums/25/Discussion-generale/14119/Joublie-tout-ce-que-je-lis-et-ca-me-decourage-a-l"],
["« Je regarde des documentaires et je ne retiens pas grand-chose »","3 questions avant, un résumé de mémoire après. Sans ces deux étapes, la vidéo glisse.","Jeuxvideo.com, 2018","https://www.jeuxvideo.com/forums/42-51-55659149-3-0-1-0-je-n-arrive-pas-a-me-concentrer-quand-je-lis.htm"],
["« Je n'arrive plus à lire concentré »","Commence par un livre facile et 10 pages, téléphone dans une autre pièce.","Ask MetaFilter","https://ask.metafilter.com/349808/teach-me-how-to-read-again"],
["« Je n'ai pas le temps, puis j'abandonne »","La version 5 minutes compte comme une journée faite. Rater un jour ne casse pas une habitude.","Sur les habitudes : Lally et ses collègues, 2010","https://doi.org/10.1002/ejsp.674"]];
