"use strict";
// Sources lues en direct par le téléphone. Aucun texte n'est copié sur ce site : seulement des titres, un court extrait fourni par le média et le lien.
window.MEDIAS = {fi:["franceinfo","service public, France"],rt:["RTBF","service public, Belgique"],lt:["Le Temps","quotidien, Suisse"],rc:["Radio-Canada","service public, Canada"],cn:["CNRS Le Journal","recherche publique, France"],ps:["Pour la Science","magazine, France"],ha:["HAL","articles déposés par les chercheurs"]};
window.FLUX = {
 rec:[["cn","https://lejournal.cnrs.fr/rss"],["ps","https://www.pourlascience.fr/rss.xml"]],
 une:[["fi","https://www.franceinfo.fr/titres.rss"],["rt","https://rss.rtbf.be/article/rss/highlight_rtbf_info.xml"],["lt","https://www.letemps.ch/articles.rss"],["rc","https://ici.radio-canada.ca/rss/4159"]],
 pol:[["fi","https://www.franceinfo.fr/politique.rss"]], mon:[["fi","https://www.franceinfo.fr/monde.rss"],["rt","https://rss.rtbf.be/article/rss/highlight_rtbf_info-monde.xml"],["lt","https://www.letemps.ch/monde.rss"],["rc","https://ici.radio-canada.ca/rss/96"]], eco:[["fi","https://www.franceinfo.fr/economie.rss"],["lt","https://www.letemps.ch/economie.rss"]],
 sci:[["fi","https://www.franceinfo.fr/sciences.rss"],["fi","https://www.franceinfo.fr/internet.rss"],["lt","https://www.letemps.ch/sciences.rss"],["rc","https://ici.radio-canada.ca/rss/4165"]], san:[["fi","https://www.franceinfo.fr/sante.rss"]], env:[["fi","https://www.franceinfo.fr/environnement.rss"]], cul:[["fi","https://www.franceinfo.fr/culture.rss"]]};
window.RUBRIQUES = [["pol","Politique"],["gue","Guerres"],["mon","Monde"],["eco","Économie"],["rec","Études récentes"],["sci","Sciences et tech"],["san","Santé"],["env","Climat"],["cul","Culture"]];
window.GUERRE = /guerre|frappe|missile|drone|bombard|arm[ée]e|militaire|soldat|cessez-le-feu|tr[êe]ve|offensive|otage|conflit|ukrain|gaza|isra[ëe]l|liban|soudan|houthi|y[ée]men|hezbollah|hamas|otan|nucl[ée]aire iran|djihad|milice|rebelle|coup d.[ée]tat/i;
