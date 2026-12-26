/* ELITE DE DEMAIN v16 — espace admissibilité */
const ADMISSIBILITE = [
 {cycle:'Cycle supérieur',matieres:[
  {nom:'Droit administratif',file:'droit-administratif-ENA-2026.pdf',pages:78,chapitres:[['Introduction générale',2],['Chapitre I — L’organisation administrative',4],['Chapitre II — Le principe de légalité administrative',19],['Chapitre III — Les missions de l’administration',32],['Chapitre IV — Les actes administratifs',40],['Chapitre V — Le recours pour excès de pouvoir',51],['Chapitre VI — La responsabilité administrative',62]],exercices:18,source:'Support de cours ENA 2026 — cycles moyen supérieur et supérieur.'},
  {nom:'Note de synthèse',file:'note-de-synthese-ENA-2026.pdf',pages:30,chapitres:[['Avant-propos et introduction',3],['Chapitre I — La nature de la note de synthèse',8],['Chapitre II — Le dossier',10],['Chapitre III — La méthodologie de l’épreuve',11]],exercices:28,source:'Support de cours ENA 2026 — document de préparation à la note de synthèse.'},
  {nom:'PECOS',file:'pecos-ENA-2026.pdf',pages:32,chapitres:[['Chapitre 1 — Qu’est-ce que la dissertation économique ?',4],['Chapitre 2 — Les différents types de sujets',9],['Chapitre 3 — Préparer son travail',14],['Chapitre 4 — La structure typographique du devoir',21]],exercices:null,source:'Support PECOS 2026 — cycles moyen supérieur et supérieur.'}
 ]},
 {cycle:'Cycle moyen supérieur',matieres:[
  {nom:'Droit constitutionnel',file:'droit-constitutionnel-ENA-2026.pdf',pages:67,chapitres:[['Introduction générale',4],['Chapitre 1 — L’État, cadre d’exercice du pouvoir politique',6],['Chapitre 2 — La Constitution, cadre juridique de l’État',16],['Chapitre 3 — Le fondement du pouvoir de l’État',29],['Chapitre 4 — L’aménagement constitutionnel du pouvoir',35]],exercices:64,exercicesLabel:'Méthodologie du cas pratique',source:'Support de cours ENA 2026/2027 — cycles moyen supérieur et supérieur.'},
  {nom:'Résumé et contraction de texte',file:'resume-contraction-texte-ENA-2026.pdf',pages:62,chapitres:[['Avant-propos',3],['I — Considérations pédagogiques',6],['II — Aspects théoriques',8],['III — Rappel méthodologique',22],['IV — Applications du résumé',28],['V — Conseils pratiques',54],['VI — Exercez-vous',55]],exercices:55,source:'Support de cours ENA 2026/2027 — cycle moyen supérieur.'},
  {nom:'PECOS',file:'pecos-ENA-2026.pdf',pages:32,chapitres:[['Chapitre 1 — Qu’est-ce que la dissertation économique ?',4],['Chapitre 2 — Les différents types de sujets',9],['Chapitre 3 — Préparer son travail',14],['Chapitre 4 — La structure typographique du devoir',21]],exercices:null,source:'Support PECOS 2026 — cycles moyen supérieur et supérieur.'}
 ]},
 {cycle:'Cycle moyen',matieres:[{nom:'Connaissance du monde contemporain',file:null,chapitres:[],source:'Support officiel non transmis dans cette version.'}]}
];
ADMISSIBILITE.forEach(c=>c.matieres.push({nom:'Sujet d’ordre général (SOG)',file:'sog-ENA-2027.pdf',pages:54,chapitres:[["Nature et spécificité de l’exercice", 6], ["Les exigences du SOG", 7], ["Les types de sujets et leurs plans", 11], ["L’approche du sujet", 20], ["Introduction, développement, conclusion", 23], ["Transitions et citations", 30], ["Charte graphique d’un devoir", 35], ["Organisation et gestion du temps", 38], ["Exercices d’application", 42], ["Exercices pour apprentissage", 50]],exercices:42,exercicesLabel:'Exercices corrigés et à traiter',source:'Support de cours ENA — concours 2027, unité pédagogique Français.'}));

(()=>{
 const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 const main=document.querySelector('main'),[parcours,matieres]=main.children,quiz=document.getElementById('quiz');
 const suivi=quiz.nextElementSibling,veille=suivi.nextElementSibling;
 parcours.querySelector('h2').textContent='Phase de présélection';
 parcours.append(el('p','Épreuves : Anglais · Culture générale · Français · Mathématiques · Logique et raisonnement visuel.'));
 const adm=el('section',undefined,'panel');adm.id='admissibiliteContent';
 adm.append(el('h2','Phase d’admissibilité — cours et entraînements'));
 adm.append(el('p','Choisis ton cycle, puis une matière et un chapitre. Les cours sont affichés dans leur document d’origine, sans réécriture.'));
 const cycleSel=el('select');cycleSel.id='admCycle';ADMISSIBILITE.forEach(x=>{const o=el('option',x.cycle);o.value=x.cycle;cycleSel.append(o)});
 const cycleLabel=el('label','Cycle de préparation');cycleLabel.append(cycleSel);adm.append(cycleLabel);
 const subjects=el('div',undefined,'adm-subjects');subjects.id='admSubjects';adm.append(subjects);
 const workspace=el('section',undefined,'adm-workspace hidden');workspace.id='admWorkspace';adm.append(workspace);
 const tabs=el('div',undefined,'adm-tabs');['Cours original','Cours vidéo + audio','Exercices','Traitement IA'].forEach((t,i)=>{const b=el('button',t);b.type='button';b.dataset.tab=['cours','video','exercices','ia'][i];b.onclick=()=>setTab(b.dataset.tab);tabs.append(b)});
 const content=el('div');content.id='admTabContent';workspace.append(tabs,content);
 let current=null,activeTab='cours',stopVideoPlayback=()=>{if('speechSynthesis'in window)speechSynthesis.cancel()};
 function showSubjects(){subjects.replaceChildren();const group=ADMISSIBILITE.find(x=>x.cycle===cycleSel.value);group.matieres.forEach(m=>{const b=el('button');b.type='button';b.className='adm-subject';b.append(el('strong',m.nom),el('small',m.source));b.onclick=()=>openSubject(m);subjects.append(b)})}
 function setTab(tab){stopVideoPlayback();activeTab=tab;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));renderTab()}
 function openSubject(m){current=m;workspace.classList.remove('hidden');setTab('cours');workspace.scrollIntoView({behavior:'smooth',block:'start'})}
 function renderTab(){content.replaceChildren();if(!current)return;
  if(activeTab==='cours'){
   content.append(el('h3',current.nom),el('p',current.source,'muted'));
   if(!current.file){content.append(el('p','Le document correspondant n’a pas encore été fourni. Aucun cours n’est inventé.','muted'));return}
   const viewer=lecteurPDF('Cours original — '+current.nom),file=current.file;
   const show=page=>{viewer.montrer(file,page);viewer.element.scrollIntoView({behavior:'smooth',block:'nearest'})};
   const list=el('div',undefined,'chapter-list');current.chapitres.forEach(([name,page])=>{const b=el('button',name);b.type='button';b.onclick=()=>show(page);list.append(b)});
   const full=el('button','Ouvrir le support complet (PDF)','primary');full.type='button';full.onclick=()=>show(1);
   content.append(el('p','Navigation par chapitre : le numéro indique la page du PDF source.'),list,full,viewer.element);
  } else if(activeTab==='video'){
   content.append(el('h3','Cours vidéo et audio — '+current.nom),el('p','Chaque leçon présente un extrait pédagogique fidèle au support officiel, découpé en écrans et lu à voix haute par la synthèse vocale française de ton appareil. La durée dépend du volume du chapitre et de la voix disponible.','muted'));
   const lessons=VIDEO_LESSONS.filter(x=>x.file===current.file);
   if(!lessons.length){content.append(el('p','Aucune leçon vidéo n’est encore disponible pour cette matière.','muted'));return}
   const chooser=el('select');chooser.setAttribute('aria-label','Choisir un chapitre vidéo');
   lessons.forEach((l,i)=>{const o=el('option',`${i+1}. ${l.title} — environ ${Math.max(1,Math.round(l.words/105))} min`);o.value=String(i);chooser.append(o)});
   const player=el('section',undefined,'video-lesson-player');
   const title=el('h4',lessons[0].title),meta=el('p',`${lessons[0].words} mots · durée indicative ${Math.max(1,Math.round(lessons[0].words/105))} min`,'muted');
   const screen=el('div',undefined,'video-caption');screen.setAttribute('aria-live','polite');
   const count=el('p','Écran 1 / 1','muted');
   const progress=el('progress');progress.max=100;progress.value=0;progress.className='video-progress';
   const controls=el('div',undefined,'video-controls');
   const prev=el('button','← Précédent'),play=el('button','▶ Lire le cours'),pause=el('button','Ⅱ Pause'),next=el('button','Suivant →'),stop=el('button','■ Arrêter');
   [prev,play,pause,next,stop].forEach(b=>{b.type='button'});play.className='primary';
   controls.append(prev,play,pause,next,stop);
   const status=el('p','Prêt à commencer. Active le son de ton appareil.','muted');
   const pdf=el('a','Consulter le chapitre dans le cours original');pdf.href=current.file+'#page='+lessons[0].page+'&view=FitH';pdf.target='_blank';pdf.rel='noopener noreferrer';pdf.className='adm-link';
   player.append(title,meta,screen,count,progress,controls,status,pdf);content.append(chooser,player);
   let slides=[],idx=0,playing=false,voix=0;stopVideoPlayback=()=>{voix++;playing=false;if('speechSynthesis'in window)speechSynthesis.cancel()};
   function splitSlides(text){const sentences=text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text];const out=[];let buf=[];let n=0;sentences.forEach(s=>{const w=s.trim().split(/\s+/).length;if(n+w>68&&buf.length){out.push(buf.join(' ').trim());buf=[];n=0}buf.push(s.trim());n+=w});if(buf.length)out.push(buf.join(' ').trim());return out}
   function loadLesson(i){voix++;if('speechSynthesis'in window)speechSynthesis.cancel();playing=false;idx=0;const l=lessons[i];slides=splitSlides(l.text);title.textContent=l.title;meta.textContent=`${l.words} mots · durée indicative ${Math.max(1,Math.round(l.words/105))} min · support original, page ${l.page}`;pdf.href=current.file+'#page='+l.page+'&view=FitH';showSlide();status.textContent='Leçon chargée. Appuie sur « Lire le cours » pour lancer la voix.'}
   function showSlide(){screen.textContent=slides[idx]||'Leçon terminée.';count.textContent=`Écran ${Math.min(idx+1,slides.length)} / ${slides.length}`;progress.value=slides.length?Math.round((idx/slides.length)*100):0;}
   function speak(){if(!('speechSynthesis'in window)){status.textContent='La synthèse vocale n’est pas disponible sur cet appareil. Le texte reste consultable à l’écran.';return}if(idx>=slides.length){playing=false;status.textContent='Cours terminé. Relis les idées essentielles puis passe aux exercices.';progress.value=100;return}showSlide();const u=new SpeechSynthesisUtterance(slides[idx]);u.lang='fr-FR';u.rate=0.88;u.pitch=1;const voices=speechSynthesis.getVoices();const v=voices.find(x=>x.lang&&x.lang.toLowerCase().startsWith('fr'));if(v)u.voice=v;const moi=++voix;u.onend=()=>{if(playing&&moi===voix){idx++;speak()}};u.onerror=()=>{if(moi!==voix)return;playing=false;status.textContent='Lecture audio interrompue. Tu peux reprendre ou lire le texte affiché.'};speechSynthesis.speak(u);status.textContent='Lecture audio en cours…'}
   play.onclick=()=>{if(!slides.length)return;if(!('speechSynthesis'in window)){status.textContent='La synthèse vocale n’est pas disponible sur cet appareil. Le texte reste consultable à l’écran.';return}voix++;speechSynthesis.cancel();speechSynthesis.resume();if(idx>=slides.length)idx=0;playing=true;speak()};
   pause.onclick=()=>{if('speechSynthesis'in window){voix++;speechSynthesis.cancel();playing=false;status.textContent='Lecture en pause. « Lire le cours » reprend à cet écran.'}};
   stop.onclick=()=>{voix++;if('speechSynthesis'in window)speechSynthesis.cancel();playing=false;idx=0;showSlide();status.textContent='Lecture arrêtée.'};
   next.onclick=()=>{voix++;const wasPlaying=playing;playing=false;if('speechSynthesis'in window)speechSynthesis.cancel();idx=Math.min(idx+1,slides.length-1);showSlide();if(wasPlaying){playing=true;speak()}};
   prev.onclick=()=>{voix++;if('speechSynthesis'in window)speechSynthesis.cancel();idx=Math.max(0,idx-1);showSlide();if(playing)speak()};
   chooser.onchange=()=>loadLesson(Number(chooser.value));loadLesson(0);
  } else if(activeTab==='exercices'){
   content.append(el('h3','Espace exercices — '+current.nom),el('p','Travaille d’abord sur le support original. Les exercices et applications du document restent accessibles aux pages indiquées ci-dessous.'));
   if(current.file&&current.exercices){const viewer=lecteurPDF('Exercices du support original'),file=current.file,page=current.exercices;const b=el('button',current.exercicesLabel||'Consulter les exercices du support original (PDF)','primary');b.type='button';b.onclick=()=>viewer.montrer(file,page);content.append(b,viewer.element)} else if(current.file){content.append(el('p','Ce support ne présente pas de partie d’exercices identifiée dans le sommaire. Utilise le champ de sujet ci-dessous pour créer un entraînement et le faire analyser.','muted'))}
   const note=el('p','Tu peux aussi saisir un sujet ou un exercice dans la zone ci-dessous pour obtenir une analyse structurée avec l’assistant IA.');content.append(note);
   const q=el('textarea');q.id='admExercise';q.placeholder='Colle ici l’énoncé exact de ton exercice ou de ton sujet…';q.rows=4;
   const ans=el('textarea');ans.id='admAnswer';ans.placeholder='Rédige ta réponse, ton plan ou ton raisonnement…';ans.rows=7;
   content.append(el('label','Énoncé de l’exercice'),q,el('label','Ta proposition de traitement'),ans);
   const go=el('button','Préparer le traitement IA');go.type='button';go.className='primary';go.onclick=()=>{setTab('ia');$('admExercise').value=q.value;$('admAnswer').value=ans.value};content.append(go);
  } else {
   content.append(el('h3','Assistant IA — analyse et correction'),el('p','L’assistant doit distinguer les éléments du cours original, les erreurs de raisonnement et les propositions d’amélioration. Le bouton prépare une consigne contextualisée à transmettre à ChatGPT.'));
   const q=el('textarea');q.id='admExercise';q.rows=4;q.placeholder='Énoncé exact de l’exercice…';
   const a=el('textarea');a.id='admAnswer';a.rows=7;a.placeholder='Ta réponse ou ton brouillon…';
   const rubric=el('select');[['corriger','Corriger et expliquer'],['plan','Construire un plan détaillé'],['dissertation','Traiter un sujet de dissertation'],['resume','Évaluer un résumé / une note de synthèse'],['methodo','Expliquer la méthode pas à pas']].forEach(([v,t])=>{const o=el('option',t);o.value=v;rubric.append(o)});
   const out=el('textarea');out.id='admPrompt';out.rows=8;out.readOnly=true;out.placeholder='La consigne IA apparaîtra ici.';
   const make=el('button','Générer la consigne IA');make.type='button';make.className='primary';make.onclick=()=>{const task=rubric.value;const prompt=`Tu es un formateur expérimenté préparant les candidats au concours de l’ENA de Côte d’Ivoire. Matière : ${current.nom}. Cycle : ${cycleSel.value}. Source pédagogique : ${current.source}.\nType de traitement : ${task}.\n\nÉNONCÉ :\n${q.value||'(non renseigné)'}\n\nTRAVAIL DU CANDIDAT :\n${a.value||'(non renseigné)'}\n\nConsignes : traite précisément l’exercice ; explique le raisonnement étape par étape ; relève les erreurs et justifie chaque correction ; propose une réponse modèle structurée ; distingue les informations du support de toute connaissance extérieure ; signale toute information juridique ou d’actualité à vérifier et ne fabrique aucune référence. Pour une dissertation/PECOS, propose problématique, plan argumenté, exemples ivoiriens récents et conclusion. Pour un résumé ou une note, respecte strictement les consignes de contraction et de neutralité.`;out.value=prompt;out.focus();out.select()};
   const copy=el('button','Copier la consigne');copy.type='button';copy.onclick=async()=>{if(!out.value){make.click()}try{await navigator.clipboard.writeText(out.value);copy.textContent='Consigne copiée ✓'}catch(e){out.focus();out.select();copy.textContent='Sélectionne et copie le texte'}};
   const open=el('a','Ouvrir ChatGPT');open.href='https://chatgpt.com/';open.target='_blank';open.rel='noopener noreferrer';open.className='adm-link';
   content.append(el('label','Type d’accompagnement'),rubric,el('label','Énoncé'),q,el('label','Réponse du candidat'),a,make,copy,out,open,el('p','Limite technique : cette version est une PWA statique. Elle prépare et transmet la consigne, mais ne possède pas de connexion API privée permettant de recevoir automatiquement la réponse de l’IA dans l’application. Une passerelle serveur sécurisée sera nécessaire pour une correction IA intégrée.','muted'));
  }
 }
 cycleSel.onchange=showSubjects;showSubjects();
 const oral=el('section',undefined,'panel');oral.append(el('h2','Professeur oral — entraînement vocal'),el('p','Un examinateur te pose des questions à partir des cours disponibles. Réponds au micro ou au clavier, puis consulte ton bilan et les notions à revoir.','muted'));
 const coach=el('div',undefined,'oral-coach');
 const coachLesson=el('select');coachLesson.setAttribute('aria-label','Choisir la matière et le chapitre');
 const eligible=VIDEO_LESSONS.filter(x=>x.text&&x.text.trim().length>100);
 eligible.forEach((l,i)=>{const o=el('option',`${l.file.split('/').pop().replace('.pdf','')} — ${l.title}`);o.value=String(i);coachLesson.append(o)});
 const question=el('div',undefined,'oral-question');question.setAttribute('aria-live','polite');question.textContent='Choisis un chapitre puis lance une question.';
 const answerBox=el('textarea');answerBox.rows=5;answerBox.placeholder='Ta réponse orale sera transcrite ici si le navigateur le permet. Tu peux aussi écrire ta réponse…';
 const controls=el('div',undefined,'oral-controls');const ask=el('button','🎓 Poser une question');ask.type='button';ask.className='primary';const listen=el('button','🎙 Répondre au micro');listen.type='button';const evaluate=el('button','Évaluer ma réponse');evaluate.type='button';const hear=el('button','🔊 Lire la question');hear.type='button';controls.append(ask,listen,evaluate,hear);
 const result=el('div',undefined,'oral-result');result.setAttribute('aria-live','polite');const oralStatus=el('p','Prêt. Autorise le microphone si tu souhaites répondre à voix haute.','muted');
 coach.append(el('label','Matière et chapitre'),coachLesson,question,controls,el('label','Ta réponse'),answerBox,oralStatus,result,el('p','Transparence : cette première version fonctionne sans serveur et sans clé API. La transcription dépend de la compatibilité du navigateur et de sa connexion. L’évaluation automatique est indicative (mots-clés et précision de la réponse), ce n’est pas encore une correction sémantique par une IA distante.','muted'));
 oral.append(coach);
 let oralCurrent=null,oralQuestion='',oralRecognition=null;
 function stopMic(){const r=oralRecognition;oralRecognition=null;if(r){r.onresult=r.onerror=r.onend=null;r.abort()}listen.textContent='🎙 Répondre au micro'}
 function selectedLesson(){return eligible[Number(coachLesson.value)||0]}
 function makeOralQuestion(){stopMic();oralCurrent=selectedLesson();if(!oralCurrent){question.textContent='Aucun cours disponible.';return}const clean=oralCurrent.text.replace(/\s+/g,' ').trim();const sentences=clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[clean];const useful=sentences.map(x=>x.trim()).filter(x=>x.split(/\s+/).length>=9&&x.split(/\s+/).length<=45);const triggers=useful.filter(x=>/\b(est|sont|désigne|consiste|constitue|objectif|méthode|caractère|principe|définition|rôle|mission|permet)\b/i.test(x));const seed=(triggers[0]||useful[0]||clean.slice(0,300));oralQuestion=`À partir du chapitre « ${oralCurrent.title} », explique clairement la notion suivante et illustre-la par un exemple pertinent : ${seed}`;question.textContent=oralQuestion;answerBox.value='';result.replaceChildren();oralStatus.textContent='Question prête. Prends quelques secondes pour organiser ta réponse.';speakOral(oralQuestion)}
 function speakOral(text){if(!('speechSynthesis'in window)){oralStatus.textContent='Synthèse vocale non disponible sur cet appareil.';return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';u.rate=.9;const v=speechSynthesis.getVoices().find(x=>x.lang&&x.lang.toLowerCase().startsWith('fr'));if(v)u.voice=v;speechSynthesis.speak(u)}
 ask.onclick=makeOralQuestion;hear.onclick=()=>speakOral(oralQuestion||'Choisis un chapitre puis lance une question.');
 listen.onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){oralStatus.textContent='La reconnaissance vocale n’est pas prise en charge ici. Tu peux saisir ta réponse au clavier.';return}
  if(oralRecognition){oralRecognition.stop();return}
  try{if('speechSynthesis'in window)speechSynthesis.cancel();const r=new SR(),avant=answerBox.value.trim();let erreur='';r.lang='fr-FR';r.interimResults=true;r.continuous=true;
  r.onstart=()=>oralStatus.textContent='Je t’écoute… touche « Arrêter le micro » quand tu as fini.';
  r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';answerBox.value=(avant+' '+t).trim()};
  r.onerror=e=>erreur=e.error||'erreur';
  r.onend=()=>{oralRecognition=null;listen.textContent='🎙 Répondre au micro';oralStatus.textContent=erreur?'Microphone : '+erreur+'. Tu peux répondre au clavier.':'Enregistrement terminé. Relis la transcription puis demande l’évaluation.'};
  r.start();oralRecognition=r;listen.textContent='⏹ Arrêter le micro'}catch(e){oralStatus.textContent='Impossible de démarrer le microphone. Vérifie les autorisations du navigateur.'}};
 evaluate.onclick=()=>{stopMic();const response=answerBox.value.trim();if(!oralQuestion){oralStatus.textContent='Lance d’abord une question.';return}if(response.length<25){result.textContent='Réponse trop courte pour être évaluée. Développe ta définition, ton explication et un exemple.';return}const stop=new Set('dans avec pour cette sont être avoir qui que quoi dont mais donc ainsi alors comme plus moins une des les du aux sur par est ses son leur leurs cette cet ces vous nous elle elles ils cela peut peut être'.split(' '));const words=t=>(t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)||[]).filter(w=>!stop.has(w));const expected=words(oralCurrent.text),given=new Set(words(response));const freq={};expected.forEach(w=>freq[w]=(freq[w]||0)+1);const key=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,35).map(x=>x[0]);const matched=key.filter(w=>given.has(w));const ratio=key.length?matched.length/key.length:0;const score=Math.min(20,Math.round((Math.min(1,response.split(/\s+/).length/110)*8+ratio*12)*10)/10);const missing=key.filter(w=>!given.has(w)).slice(0,8);result.replaceChildren(el('h4',`Bilan indicatif : ${score}/20`),el('p',score>=14?'Bonne base : ta réponse reprend plusieurs notions du chapitre.':score>=9?'Réponse partielle : approfondis les notions centrales et structure mieux ton propos.':'Réponse à reprendre : revois le chapitre puis reformule avec une définition et un exemple.'),el('p',`Notions du support retrouvées : ${matched.slice(0,12).join(', ')||'peu de termes clés détectés'}.`),el('p',`Notions à vérifier dans le cours : ${missing.join(', ')||'aucune notion manquante détectée par cet outil'}.`),el('p','Conseil de méthode : annonce une définition, développe deux idées organisées, puis donne un exemple concret. Vérifie toi-même la justesse du fond dans le PDF original.','muted'));oralStatus.textContent='Évaluation indicative terminée.'};
 if(eligible.length){coachLesson.value='0'}else{coachLesson.disabled=true;oralStatus.textContent='Aucun chapitre exploitable dans les cours vidéo actuels.'}
 suivi.before(adm,oral);
 // Actualités réelles via GDELT : actualisation automatique et liens vers les articles sources.
 veille.innerHTML='';veille.append(el('h2','Actualités ivoiriennes, africaines et internationales'),el('p','Articles récents datés et reliés à leurs médias d’origine. Une connexion Internet est nécessaire pour actualiser la veille.'));
 const newsControls=el('div',undefined,'news-controls'),region=el('select');[['ci','Côte d’Ivoire'],['af','Afrique'],['world','International']].forEach(([v,t])=>{const o=el('option',t);o.value=v;region.append(o)});const refresh=el('button','Actualiser');refresh.type='button';refresh.className='primary';const stamp=el('small','');stamp.className='muted';newsControls.append(region,refresh,stamp);const news=el('div',undefined,'news-list');news.id='eddNews';veille.append(newsControls,news);
 const queries={ci:'("Ivory Coast" OR Abidjan OR Yamoussoukro) sourcelang:french',af:'(Africa OR Afrique) sourcelang:french',world:'(diplomacy OR economy OR climate OR ONU) sourcelang:french'};
 const dateGdelt=d=>{const m=/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/.exec(d||'');return m?new Date(Date.UTC(m[1],m[2]-1,m[3],m[4],m[5],m[6])).toLocaleString('fr-FR'):'Date non fournie'};
 let demande=0;
 async function loadNews(){const moi=++demande;refresh.disabled=true;refresh.textContent='Chargement…';stamp.textContent='';news.replaceChildren(el('p','Recherche des dernières publications…','muted'));try{const u='https://api.gdeltproject.org/api/v2/doc/doc?'+new URLSearchParams({query:queries[region.value],mode:'ArtList',format:'json',sort:'DateDesc',maxrecords:'20',timespan:'7d'});const r=await fetch(u);if(!r.ok)throw Error();const data=await r.json();if(moi!==demande)return;const articles=(data.articles||[]).filter(x=>/^https?:/.test(x.url)&&x.title);news.replaceChildren();if(!articles.length)news.append(el('p','Aucun article trouvé sur cette période.','muted'));articles.forEach(x=>{const card=el('article',undefined,'news-card');const a=el('a',x.title);a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';card.append(a,el('small',`${x.domain||'Source média'} · ${dateGdelt(x.seendate)}`,'muted'));news.append(card)});stamp.textContent='Mis à jour : '+new Date().toLocaleString('fr-FR')}catch(e){if(moi===demande)news.replaceChildren(el('p','Impossible de récupérer la veille pour le moment (connexion, ou trop de demandes rapprochées). Patiente quelques secondes puis touche « Actualiser ».','muted'))}finally{if(moi===demande){refresh.disabled=false;refresh.textContent='Actualiser'}}}
 refresh.onclick=loadNews;region.onchange=loadNews;loadNews();setInterval(()=>{if(navigator.onLine)loadNews()},30*60*1000);
 // Onglets de phase : masquer le contenu de l'admissibilité quand on revient à la présélection.
 const nav=el('nav',undefined,'portails');nav.setAttribute('aria-label','Phases du concours');
 const P=[['preselection','1. Présélection',[parcours,matieres,suivi,veille]],['admissibilite','2. Admissibilité',[adm]],['orale','3. Phase orale',[oral]]];
 function ouvrir(id){if(!quiz.classList.contains('hidden'))document.getElementById('quit').click();P.forEach(([k,,blocs],n)=>{blocs.forEach(b=>b.style.display=k===id?'':'none');nav.children[n].setAttribute('aria-pressed',String(k===id))})}
 for(const [id,nom] of P){const b=el('button',nom);b.type='button';b.onclick=()=>{ouvrir(id);history.replaceState(null,'','#'+id)};nav.append(b)}main.prepend(nav);ouvrir(P.some(p=>'#'+p[0]===location.hash)?location.hash.slice(1):'preselection');
})();
