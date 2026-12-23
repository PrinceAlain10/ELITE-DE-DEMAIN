// thème|question|bonne réponse|3 fausses|explication
const lire=(m,t)=>t.split('\n').map(l=>{const p=l.split('|');return [m,3,p[1],p.slice(2,6),0,`✅ Bonne réponse : ${p[2]}\n\n💡 ${p[6]}`,p[0]]});
const PIEGES=[...lire('Pièges Français',`Figures de style|« Cette obscure clarté » est…|un oxymore|une litote|une anaphore|une métonymie|L’oxymore unit dans un même groupe deux mots contraires. L’antithèse oppose deux idées sans les fondre.
Figures de style|« Boire un verre » est…|une métonymie|une métaphore|un oxymore|une gradation|La métonymie désigne une chose par une autre qui lui est liée : ici le contenant pour le contenu.
Figures de style|« Il nous a quittés » (il est mort) est…|un euphémisme|une hyperbole|un pléonasme|une antiphrase|L’euphémisme adoucit une réalité pénible.
Proverbes|Que signifie « Pierre qui roule n’amasse pas mousse » ?|changer sans cesse empêche de s’enrichir|voyager rend toujours riche|l’effort finit par payer|la prudence évite les chutes|La mousse représente les biens qu’accumule celui qui reste stable.
Proverbes|Complétez : « Qui trop embrasse… »|mal étreint|bien retient|trop perd|peu avance|À vouloir tout entreprendre, on ne réussit rien de bon.
Expressions figées|« Tirer les marrons du feu » signifie, à l’origine…|prendre des risques au profit d’un autre|profiter sans rien risquer|se mettre en colère|préparer un festin|Dans la fable, le chat se brûle et le singe mange. L’usage courant « tirer profit » inverse ce sens d’origine.
Expressions figées|« Tomber dans les pommes » signifie…|s’évanouir|se tromper|tomber amoureux|échouer|Une expression figée se comprend en bloc, et non mot à mot.
Grammaire|Choisissez la phrase correcte.|Après qu’il est parti, j’ai dormi.|Après qu’il soit parti, j’ai dormi.|Après qu’il serait parti, j’ai dormi.|Après qu’il parte, j’ai dormi.|« Après que » demande l’indicatif, car le fait est accompli. « Avant que » demande le subjonctif.
Grammaire|Les efforts qu’il a ___ (falloir).|fallu|fallus|fallue|fallues|Le participe passé d’un verbe impersonnel reste toujours invariable.
Grammaire|Elles se sont ___ (succéder).|succédé|succédées|succédés|succédée|On succède À quelqu’un : « se » est complément indirect, donc pas d’accord.
Orthographe|« Peu importe tes paroles » se dit…|quoi que tu dises|quoique tu dises|quoiqu’est-ce que tu dises|quoi-que tu dises|« Quoi que » = quelle que soit la chose que. « Quoique » = bien que.
Orthographe|Des robes ___ (adjectif « orange »).|orange|oranges|orangent|orangées de couleur|Un nom employé comme couleur reste invariable (orange, marron). Exceptions : rose, mauve, pourpre.
Vocabulaire|« Une inclination » désigne…|un penchant, un goût|une pente du terrain|une obligation|un refus|Paronymes : l’inclination est un penchant ; l’inclinaison est la position penchée.
Vocabulaire|« Il a ___ une amende. » (subir une peine)|encouru|accouru|concouru|recouru|Encourir = s’exposer à ; accourir = venir vite ; concourir = contribuer.
Solécismes|Quelle tournure est correcte ?|La voiture de mon père|La voiture à mon père|La voiture pour mon père (possession)|La voiture que son père à moi|Le solécisme est une faute de construction. La possession se marque par « de ».
Solécismes|Quelle phrase est correcte ?|C’est ce dont j’ai besoin.|C’est ce que j’ai besoin.|C’est qu’est-ce que j’ai besoin.|C’est ce à quoi j’ai besoin.|On a besoin DE quelque chose : le relatif est « dont ».
Barbarismes et incorrections|Quelle forme est correcte ?|vous contredisez|vous contredites|vous contredisiez à présent|vous contredissez|Le barbarisme est une forme qui n’existe pas. Seuls « dire » et « redire » font « dites ».
Barbarismes et incorrections|Lequel est un pléonasme ?|monter en haut|monter vite|descendre à pied|sortir tôt|Le pléonasme fautif répète une idée déjà contenue dans le mot.
Genre des mots|Quel est le genre de « pétale » ?|masculin|féminin|les deux au choix|neutre|On dit « un pétale ». De même : un tentacule, un haltère.
Genre des mots|Quel nom est féminin ?|ecchymose|apogée|armistice|tubercule|On dit « une ecchymose » ; les trois autres sont masculins.
Anglicismes|Quel terme français remplace « e-mail » ?|courriel|pourriel|infolettre|clavardage|« Courriel » est le terme recommandé ; « pourriel » désigne le courrier indésirable.
Anglicismes|« Réaliser » au sens de « comprendre » vient…|de l’anglais to realize|du latin de droit|du grec ancien|de l’italien|C’est un anglicisme de sens, aujourd’hui courant ; en style soigné, préférez « se rendre compte ».
Latinismes|« Sine qua non » signifie…|indispensable|facultatif|provisoire|à l’envers|Littéralement « sans laquelle non » : condition sans laquelle rien n’est possible.
Latinismes|« A fortiori » signifie…|à plus forte raison|par avance|au contraire|en dernier lieu|S’oppose à « a priori » (avant examen) et « a posteriori » (après expérience).
Racines et affixes|Dans « hydrographie », « hydro » vient…|du grec, eau|du latin, terre|du grec, air|de l’arabe, sel|Grec hudôr, eau ; graphein, écrire.
Racines et affixes|Dans « omnivore », « omni » et « vore » signifient…|tout et dévorer (latin)|un et voir (grec)|peu et vouloir (latin)|homme et vivre (grec)|Latin omnis, tout ; vorare, dévorer.
Racines et affixes|Le préfixe grec « poly- » correspond au latin…|multi-|uni-|semi-|sub-|Polygone et multiple : les deux préfixes signifient « plusieurs ».`),
...lire('Pièges Anglais',`Figures of speech|“The wind whispered” is…|personification|simile|hyperbole|irony|A human action is given to a thing. En français : personnification.
Proverbs|“A bird in the hand is worth two in the …”|bush|tree|sky|nest|Mieux vaut un bien certain que deux espérés : « un tiens vaut mieux que deux tu l’auras ».
Idioms|“To beat around the bush” means…|to avoid the main point|to work hard|to win easily|to get angry|Équivalent : « tourner autour du pot ».
Idioms|“Once in a blue moon” means…|very rarely|every night|at once|by mistake|Équivalent : « tous les trente-six du mois ».
Grammar|“Hardly ___ when it started to rain.”|had we left|we had left|did we left|we have left|Après hardly en tête de phrase, on inverse l’auxiliaire et le sujet.
Grammar|“I suggest that he ___ now.”|leave|leaves to|leaving|to leave|Subjonctif anglais : base verbale après suggest, insist, demand (ou “should leave”).
Spelling|Which spelling is correct?|accommodate|accomodate|acommodate|acomodate|Deux c et deux m.
Vocabulary|“The new rule will ___ everyone.”|affect|effect|infect of|afflict to|affect est en général un verbe (toucher) ; effect est en général un nom (résultat).
Common errors|Which sentence is correct?|He gave me some advice.|He gave me an advice.|He gave me some advices.|He gave me advices.|advice est indénombrable ; “a piece of advice” pour un conseil.
Common errors|Which sentence is correct?|I have lived here for five years.|I live here since five years.|I am living here since five years.|I lived here since five years.|Action commencée dans le passé et continue : present perfect ; for + durée, since + point de départ.
Gender|Which word is gender-neutral?|firefighter|fireman|policeman|chairman|L’anglais n’a pas de genre grammatical ; on préfère des noms de métier neutres.
False friends|“Currently” means…|at present|fluently|actually|quickly|Faux ami : currently = actuellement ; actually = en fait.
Latinisms|“e.g.” means…|for example|that is|and others|namely only|Latin exempli gratia. “i.e.” (id est) signifie « c’est-à-dire ».
Roots and affixes|In “misunderstand”, “mis-” means…|wrongly|again|before|against|Préfixe germanique : mal. re- = de nouveau, pre- = avant (latin).
Roots and affixes|“Benevolent” comes from Latin and means…|wishing well|speaking badly|living long|seeing far|Latin bene, bien ; volens, qui veut.`)];
