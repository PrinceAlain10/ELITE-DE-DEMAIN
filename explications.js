// Explications détaillées : réponse, justification, puis règle à retenir
const TEMPS={'présent':'Présent : action actuelle ou habituelle. Verbes en -er : -e, -es, -e, -ons, -ez, -ent. Verbes comme finir : -is, -is, -it, -issons, -issez, -issent.',
'imparfait':'Imparfait : action passée qui dure ou se répète. Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient, sur le radical du présent avec « nous » (être : ét-).',
'futur':'Futur simple : action à venir. Terminaisons : -ai, -as, -a, -ons, -ez, -ont, souvent ajoutées à l’infinitif (irréguliers : être → ser-, avoir → aur-, aller → ir-).',
'passé composé':'Passé composé : auxiliaire avoir ou être au présent + participe passé. Avec être (aller, venir…), le participe s’accorde avec le sujet.',
'conditionnel':'Conditionnel présent : radical du futur + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).'};
const HOMO=[[/^(a|à)$/,'« a » est le verbe avoir (on peut dire « avait ») ; « à » est une préposition.'],[/^(est|et)$/,'« est » est le verbe être (on peut dire « était ») ; « et » veut dire « et puis ».'],[/^(ont|on)$/,'« ont » est le verbe avoir (« avaient ») ; « on » est un pronom (« il »).'],[/^(son|sont)$/,'« sont » est le verbe être (« étaient ») ; « son » indique la possession (« le sien »).'],[/^(ou|où)$/,'« ou » signifie « ou bien » ; « où » indique le lieu ou le moment.'],[/^(ces|ses|c’est|s’est|c'est|s'est)$/,'« ces » montre ; « ses » indique la possession ; « c’est » signifie « cela est » ; « s’est » précède le participe d’un verbe pronominal.'],[/^(ce|se)$/,'« se » accompagne un verbe pronominal ; « ce » montre ou signifie « cela ».'],[/^(la|là|l’a|l'a)$/,'« la » est un article ou un pronom ; « là » indique le lieu ; « l’a » = le/la + verbe avoir (« l’avait »).'],[/^(peu|peux|peut)$/,'« peu » = pas beaucoup ; « peux, peut » = verbe pouvoir (« pouvait »).']];
const ANG={'Temps verbaux (tenses)':'Cherchez le repère de temps. every day → présent simple ; now, at the moment → be + -ing ; yesterday, ago → prétérit ; since, for → present perfect ; by next year → will have + participe passé.',
'Modaux, conditionnels, passif et discours rapporté':'Après un modal : base verbale. Conditionnels : if + présent → will ; if + prétérit → would ; if + had + participe → would have. Passif : be + participe passé. Discours rapporté au passé : le temps recule d’un cran.',
'Prépositions et verbes à particule':'La préposition dépend souvent du verbe ou de l’adjectif : apprenez le bloc entier. Temps : at + heure, on + jour, in + mois ou année. Une particule peut changer le sens du verbe.',
'Articles, pronoms, quantificateurs et comparatifs':'a/an : nom comptable non précisé ; the : nom précis. much/little : indénombrable ; many/few : pluriel. Comparatif : -er than ou more … than ; superlatif : the -est ou the most.',
'Vocabulaire : synonymes et antonymes':'Repérez d’abord si l’on demande un sens proche (synonym) ou contraire (opposite, antonym), puis retenez les mots par paires, dans une phrase.',
'Formation des mots, faux amis et erreurs fréquentes':'Suffixes : -tion, -ness, -ment forment des noms ; -ful, -less, -able des adjectifs ; -ly des adverbes. Méfiez-vous des faux amis : actually = en fait, library = bibliothèque.',
'Verbes irréguliers, pluriels et orthographe':'Apprenez les verbes irréguliers en trois formes (go, went, gone). Pluriels : -y après consonne → -ies ; certains sont irréguliers (child → children).'};
function expliquer(q){
 const [matiere,,enonce,opts,k,base,theme]=q,rep=String(opts[k]).replace(/<[^>]*>/g,'').trim();
 const tete=rep?`✅ Bonne réponse : ${rep}.`:'✅ La bonne réponse est la figure indiquée.';
 let regle='';
 if(matiere==='Anglais')regle=ANG[theme]||'';
 else if(matiere==='Figures logiques'){
  if(/différente|déformée/.test(enonce))regle='Comparez les figures une à une : forme, nombre et longueur des côtés, angles, orientation, remplissage. Une simple rotation ne change pas la forme ; éliminez les figures identiques entre elles.';
  else if(/symétrie/.test(enonce))regle='Un axe de symétrie partage la figure en deux moitiés qui se superposent par pliage. Testez la verticale, l’horizontale puis les diagonales. Un polygone régulier à n côtés a n axes.';
  else if(/fraction/.test(enonce))regle='Comptez le total des parts égales (dénominateur), puis les parts colorées (numérateur), et simplifiez.';
  else if(/quart de tour/.test(enonce))regle='Cycle des quarts de tour : haut → droite → bas → gauche dans le sens des aiguilles d’une montre. Vérifiez le sens sur les deux premières étapes.';
  else if(/côté/.test(enonce))regle='Suivez le contour et comptez chaque segment une seule fois : triangle 3, carré 4, pentagone 5, hexagone 6.';
  else if(/Combien/.test(enonce))regle='Comptez par rangées ou par types pour ne rien oublier, puis, pour une suite, mesurez l’écart d’une case à la suivante.';
  else if(/nom/.test(enonce))regle='Observez le nombre de côtés, puis leurs longueurs et les angles. Choisissez le nom le plus précis : un carré est aussi un rectangle et un losange.';
  else regle='Examinez séparément chaque caractéristique (forme, orientation, nombre, remplissage), ligne par ligne puis colonne par colonne.';
 }else if(matiere==='Culture générale et connaissance du monde'){
  const repNorm=rep.toLocaleLowerCase('fr-FR');
  const t=String(theme||'').toLocaleLowerCase('fr-FR');
  let domaine='Ce repère appartient à la culture générale : il faut associer précisément le fait demandé à sa réponse.';
  if(/côte d’ivoire|ivoir|afrique/.test(t))domaine='Ce repère concerne l’histoire, les institutions, la géographie ou les réalités africaines et ivoiriennes. Pour répondre correctement, il faut replacer le fait dans son contexte national ou régional et ne pas le confondre avec un événement ou une institution d’un autre pays.';
  else if(/onu|organisation|institution|droit/.test(t))domaine='La question porte sur le rôle ou la compétence d’une institution. La bonne méthode consiste à associer chaque organisation à sa mission précise, à son domaine d’intervention et, lorsque cela est demandé, à son cadre géographique.';
  else if(/guerre|histoire|préhistoire|europe|asie|amérique|états-unis/.test(t))domaine='La question vérifie un repère historique. Il faut mémoriser ensemble l’événement, sa date et ses acteurs, puis le situer dans la période historique correspondante.';
  else if(/géographie|agriculture|environnement|océanie|peuples/.test(t))domaine='La question vérifie un repère géographique ou environnemental. Il faut relier le lieu, le phénomène et la caractéristique demandée, en distinguant les régions et les pays qui peuvent être facilement confondus.';
  else if(/science|médecine|technologie|numérique/.test(t))domaine='La question vérifie une connaissance scientifique ou technique. Il faut associer correctement la découverte, l’invention ou le concept à son auteur, à son fonctionnement ou à son domaine d’application.';
  else if(/philosophie|penseur/.test(t))domaine='La question porte sur l’histoire des idées. Il faut relier chaque auteur à son œuvre, à sa thèse ou au courant auquel il est associé, sans attribuer une œuvre à un autre penseur.';
  else if(/éducation/.test(t))domaine='La question concerne le système éducatif et ses institutions. Il faut distinguer les diplômes, les établissements de formation et leurs missions.';
  const demande=enonce.replace(/#|\s*\?\s*$/g,'').replace(/\s+/g,' ').trim();
  regle=`Repère évalué : « ${demande} ». La réponse attendue est « ${rep} ». ${domaine} Apprends ce fait avec son thème : cela permet de le retrouver et de l’utiliser dans une question de concours ou dans une dissertation.`;
 }else if(matiere==='Mathématiques'||matiere==='Logique'){
  if(!base||base.length<35)regle=`Pour justifier la réponse, reprends les données de l’énoncé, identifie l’opération ou la règle logique applicable, puis vérifie que le résultat obtenu correspond exactement à « ${rep} ».`;
 }else if(matiere==='Français'){
  if(theme==='Conjugaison'){const t=Object.keys(TEMPS).find(x=>enonce.includes(x));regle='1. Repérez le sujet. 2. Repérez le verbe et le temps. 3. Choisissez la terminaison de cette personne.\n'+(TEMPS[t]||'')}
  else if(theme==='Homophones'){const h=HOMO.find(x=>x[0].test(rep));regle=h?h[1]+' Faites toujours le test de remplacement.':'Remplacez le mot par une autre forme pour identifier sa nature.'}
  else if(/synonyme/.test(enonce))regle='Un synonyme a un sens proche. Test : remplacez le mot par la réponse dans une phrase ; le sens doit rester le même.';
  else if(/contraire/.test(enonce))regle='Un antonyme exprime l’idée opposée et garde la même nature grammaticale.';
  else if(/genre/.test(enonce))regle=`Placez « un » ou « une » devant le mot : on dit « ${rep==='féminin'?'une':'un'} ${(enonce.match(/«\s*([^»]+?)\s*»/)||[])[1]||''} ».`;
  else if(/pluriel/.test(enonce))regle='Cas général : on ajoute s. Noms en -al : souvent -aux (sauf bal, carnaval, festival). Noms en -au, -eau, -eu : souvent x. Noms en -ou : s, sauf bijou, caillou, chou, genou, hibou, joujou, pou (x).';
  else if(/féminin/.test(enonce))regle='Cas général : on ajoute e. Autres modèles : -er → -ère, -eux → -euse, -f → -ve, -teur → -trice ou -teuse ; certains sont irréguliers (beau → belle).';
  else if(theme==='Accords et pluriels')regle='Avec être, le participe passé s’accorde en genre et en nombre avec le sujet : e au féminin, s au pluriel.';
  else if(theme==='Orthographe')regle='Découpez le mot en syllabes, épelez-le, puis rapprochez-le d’un mot de la même famille. Écrivez-le plusieurs fois de mémoire.';
  else if(theme==='Nature des mots')regle='Un nom désigne un être, une chose ou une idée et accepte un article ; un verbe se conjugue ; un adjectif qualifie un nom ; un adverbe est invariable.';
 }
 const just=base&&!/^(Méthode :|Observez ce qui)/.test(base)&&!(matiere==='Culture générale et connaissance du monde'&&/^✅?\s*Bonne réponse\s*:/i.test(base))?`\n\n💡 Pourquoi : ${base}`:'';
 return tete+just+(regle?`\n\n📘 À retenir : ${regle}`:'');
}
