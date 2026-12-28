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
 {cycle:'Cycle moyen',matieres:[{nom:'Monde contemporain',file:null,chapitres:[],qcmBank:true,source:'Banque complète de culture générale et connaissance du monde — questions réunies pour la préparation à l’admissibilité du cycle moyen.'}]}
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
 const tabs=el('div',undefined,'adm-tabs');['Cours original','Cours du professeur','Exercices','Traitement IA'].forEach((t,i)=>{const b=el('button',t);b.type='button';b.dataset.tab=['cours','video','exercices','ia'][i];b.onclick=()=>setTab(b.dataset.tab);tabs.append(b)});
 const content=el('div');content.id='admTabContent';workspace.append(tabs,content);
 let current=null,activeTab='cours',stopVideoPlayback=()=>{if('speechSynthesis'in window)speechSynthesis.cancel()};
 function showSubjects(){subjects.replaceChildren();const group=ADMISSIBILITE.find(x=>x.cycle===cycleSel.value);group.matieres.forEach(m=>{const b=el('button');b.type='button';b.className='adm-subject';b.append(el('strong',m.nom),el('small',m.source));b.onclick=()=>openSubject(m);subjects.append(b)})}
 function setTab(tab){stopVideoPlayback();activeTab=tab;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));renderTab()}
 function openSubject(m){current=m;workspace.classList.remove('hidden');setTab('cours');workspace.scrollIntoView({behavior:'smooth',block:'start'})}
 function renderTab(){content.replaceChildren();if(!current)return;
  if(activeTab==='cours'){
   content.append(el('h3',current.nom),el('p',current.source,'muted'));
   if(current.qcmBank){
    content.append(el('p','Cette matière reprend l’ensemble de la banque « Culture générale et connaissance du monde » : histoire, géographie, institutions, environnement, sciences, économie et monde contemporain. Les explications détaillées accompagnent chaque réponse.','muted'));
    const launch=el('button','Commencer le QCM de 40 questions — Monde contemporain','primary');launch.type='button';launch.onclick=()=>start('Monde contemporain');content.append(launch);
    return;
   }
   if(!current.file){content.append(el('p','Le document correspondant n’a pas encore été fourni. Aucun cours n’est inventé.','muted'));return}
   const viewer=lecteurPDF('Cours original — '+current.nom),file=current.file;
   const show=page=>{viewer.montrer(file,page);viewer.element.scrollIntoView({behavior:'smooth',block:'nearest'})};
   const list=el('div',undefined,'chapter-list');current.chapitres.forEach(([name,page])=>{const b=el('button',name);b.type='button';b.onclick=()=>show(page);list.append(b)});
   const full=el('button','Ouvrir le support complet (PDF)','primary');full.type='button';full.onclick=()=>show(1);
   content.append(el('p','Navigation par chapitre : le numéro indique la page du PDF source.'),list,full,viewer.element);
  } else if(activeTab==='video'){
   content.append(el('h3','Cours du professeur — '+current.nom),el('p','Le cours est présenté paragraphe par paragraphe à partir du support original. Le texte est synchronisé avec la narration vocale et les passages du cours sont conservés. Ce lecteur est une leçon audiovisuelle interactive ; il ne constitue pas encore un fichier vidéo MP4 filmé ou animé.','muted'));
   const lessons=VIDEO_LESSONS.filter(x=>x.file===current.file);
   if(!lessons.length){content.append(el('p','Aucune leçon vidéo n’est encore disponible pour cette matière.','muted'));return}
   const chooser=el('select');chooser.setAttribute('aria-label','Choisir un chapitre vidéo');
   lessons.forEach((l,i)=>{const o=el('option',`${i+1}. ${l.title} — environ ${Math.max(1,Math.round(l.words/105))} min`);o.value=String(i);chooser.append(o)});
   const player=el('section',undefined,'video-lesson-player');
   const title=el('h4',lessons[0].title),meta=el('p',`${lessons[0].words} mots · environ ${Math.max(1,Math.round(lessons[0].words/105))} min`,'muted');
   const pedagogy=el('div',undefined,'video-pedagogy');
   const screen=el('div',undefined,'video-caption');screen.setAttribute('aria-live','polite');
   const slideHeading=el('div',undefined,'video-slide-heading');
   const readingLabel=el('div','Phrase lue par le professeur :','video-reading-label');
   const slideText=el('div',undefined,'video-slide-text');
   screen.append(slideHeading,readingLabel,slideText);
   const voiceLabel=el('label','Voix du professeur — masculine si disponible');
   const voiceChooser=el('select');voiceChooser.setAttribute('aria-label','Choisir la voix masculine du professeur');voiceLabel.append(voiceChooser);
   const count=el('p','Écran 1 / 1','muted');
   const progress=el('progress');progress.max=100;progress.value=0;progress.className='video-progress';
   const controls=el('div',undefined,'video-controls');
   const prev=el('button','← Précédent'),play=el('button','▶ Commencer le cours'),pause=el('button','Ⅱ Pause'),next=el('button','Suivant →'),stop=el('button','■ Arrêter');
   [prev,play,pause,next,stop].forEach(b=>{b.type='button'});play.className='primary';
   controls.append(prev,play,pause,next,stop);
   const status=el('p','Prêt à commencer. Active le son de ton appareil.','muted');
   const pdf=el('a','Consulter le chapitre dans le cours original');pdf.href=current.file+'#page='+lessons[0].page+'&view=FitH';pdf.target='_blank';pdf.rel='noopener noreferrer';pdf.className='adm-link';
   player.append(title,meta,pedagogy,voiceLabel,screen,count,progress,controls,status,pdf);content.append(chooser,player);
   let slides=[],idx=0,playing=false,voix=0,availableVoices=[];
   const malePattern=/male|masculin|homme|thomas|henri|paul|daniel|nicolas|antoine|claude|lucas|mathieu/i;
   function refreshVoices(){
    if(!('speechSynthesis'in window))return;
    const prior=voiceChooser.value;availableVoices=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith('fr'));
    voiceChooser.replaceChildren();const auto=el('option','Automatique — voix masculine grave si disponible');auto.value='auto';voiceChooser.append(auto);
    availableVoices.forEach((v,i)=>{const o=el('option',v.name+' ('+v.lang+')');o.value=String(i);voiceChooser.append(o)});
    if(prior&&[...voiceChooser.options].some(o=>o.value===prior))voiceChooser.value=prior;else voiceChooser.value='auto';
   }
   if('speechSynthesis'in window){refreshVoices();speechSynthesis.onvoiceschanged=refreshVoices}
   stopVideoPlayback=()=>{voix++;playing=false;if('speechSynthesis'in window)speechSynthesis.cancel()};
   function splitSlides(text){
    // Le support est découpé par paragraphes et titres, jamais au milieu d'une section.
    const propre=(text||'').split(/\n\s*EXPLICATION DU PROFESSEUR[\s—-]*/i)[0]
      .replace(/\r/g,'').replace(/[ \t]+\n/g,'\n')
      .replace(/\s+(?=(?:I{1,3}|IV|V|VI|VII|VIII|IX|X)\s*[-.)—:]\s+[A-ZÀ-Ü])/g,'\n\n')
      .replace(/\n(?=(?:I{1,3}|IV|V|VI|VII|VIII|IX|X{1,2})\s*[-.)—:]\s+[A-ZÀ-Ü])/g,'\n\n');
    const blocs=propre.split(/\n\s*\n+/).map(x=>x.trim()).filter(Boolean),out=[];
    blocs.forEach(bloc=>{
      const mots=bloc.split(/\s+/);
      if(mots.length<=145){out.push(bloc);return}
      // Les très longs paragraphes sont divisés aux fins de phrases, sans mélanger les paragraphes voisins.
      const phrases=bloc.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[bloc];let buf=[],n=0;
      phrases.forEach(ph=>{const w=ph.trim().split(/\s+/).length;if(n+w>115&&buf.length){out.push(buf.join(' ').trim());buf=[];n=0}buf.push(ph.trim());n+=w});
      if(buf.length)out.push(buf.join(' ').trim());
    });
    return out.length?out:[propre];
   }
   function decouperPhrases(text,file,blocs){
    if(blocs){
      let titre='';const unites=[];
      blocs.forEach(b=>{
        if(b.h){titre=b.h;unites.push({titre,texte:b.h,estTitre:true});return}
        const protege=b.p.replace(/(^|[\s(])(M|MM|Dr|Me|Pr|art|cf|p|[A-Z]|[IVX]{1,5}|\d{1,2})\./g,'$1$2\u0001');
        (protege.match(/.*?(?:[.!?…]+[»”]?(?=\s|$)|;(?=\s|$)|$)/g)||[]).forEach(p=>{const x=p.replace(/\u0001/g,'.').trim();if(/[A-Za-zÀ-ÿ0-9]/.test(x))unites.push({titre,texte:x})});
      });
      return unites;
    }
    let t=(text||'').split(/\n\s*EXPLICATION DU PROFESSEUR[\s—-]*/i)[0].replace(/\s+/g,' ').trim();
    // Repère les titres du support, les plus longs d'abord pour éviter les recoupements.
    const zones=[];
    [...((typeof TITRES_COURS!=='undefined'&&TITRES_COURS[file])||[])].sort((a,b)=>b.length-a.length).forEach(titre=>{
      const motif=titre.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s*');
      const re=new RegExp(motif,'g');let m;
      while((m=re.exec(t))){
        const debut=m.index,fin=debut+m[0].length,avant=t.slice(0,debut).trimEnd(),apres=t.slice(fin).trimStart();
        const marque=/^(?:CHAPITRE|SECTION|SOUS|PARAG|PARG|[IVX]{1,5}\s*[-.):—]|[A-H]\s*[-.)]|\d{1,2}\s*[-.)])/i.test(titre);
        const capitales=titre===titre.toUpperCase();
        const borne=!avant||/[.!?:;»]$/.test(avant)||zones.some(z=>t.slice(z[1],debut).trim()==='')||marque||capitales;
        const suite=!apres||/^[A-ZÀ-ÜŒ«•\-–\d]/.test(apres);
        if(borne&&suite&&!zones.some(z=>debut<z[1]&&fin>z[0]))zones.push([debut,fin]);
      }
    });
    zones.sort((a,b)=>a[0]-b[0]);
    const unites=[];let titre='',pos=0;
    const ajouter=bloc=>{
      // Les points des abréviations et des numéros ne terminent pas une phrase.
      const protege=bloc.replace(/(^|[\s(])(M|MM|Dr|Me|Pr|art|Art|cf|p|[A-Z]|[IVX]{1,5}|\d{1,2})\./g,'$1$2\u0001').replace(/([IVX\d])-\./g,'$1-\u0001');
      (protege.match(/.*?(?:[.!?…]+[»”)]?(?=\s|$)|;(?=\s|$)|$)/g)||[]).forEach(p=>{const x=p.replace(/\u0001/g,'.').trim();if(/[A-Za-zÀ-ÿ0-9]/.test(x))unites.push({titre,texte:x})});
    };
    zones.forEach(([a,b])=>{ajouter(t.slice(pos,a));titre=t.slice(a,b).trim();unites.push({titre,texte:titre,estTitre:true});pos=b});
    ajouter(t.slice(pos));
    return unites;
   }
   function loadLesson(i){voix++;if('speechSynthesis'in window)speechSynthesis.cancel();playing=false;idx=0;const l=lessons[i];slides=decouperPhrases(l.text,current.file,l.blocs);title.textContent=l.title;meta.textContent=`${l.words} mots · environ ${Math.max(5,Math.round(l.words/105))} min · pages ${l.page} à ${l.pageEnd||l.page} du support`;
    pedagogy.replaceChildren();
    const sourceParagraphs=splitSlides(l.text);
    const headings=slides.filter(u=>u.estTitre).map(u=>u.texte);
    const examples=sourceParagraphs.filter(p=>/\b(exemple|illustration|cas pratique|à titre d’exemple|notamment)\b/i.test(p));
    if(headings.length){pedagogy.append(el('h5','Plan du support original'));const plan=el('ol',undefined,'video-plan');headings.forEach(h=>plan.append(el('li',h)));pedagogy.append(plan)}
    if(examples.length){pedagogy.append(el('h5','Exemples réellement présents dans le cours'));examples.slice(0,4).forEach(p=>{const ex=el('blockquote',p,'video-example');pedagogy.append(ex)})}
    if(!headings.length&&!examples.length)pedagogy.append(el('p','Cette partie est présentée selon les paragraphes du document original. Aucun plan ou exemple supplémentaire n’est inventé.','muted'));
    pdf.href=current.file+'#page='+l.page+'&view=FitH';showSlide();status.textContent='Leçon chargée. Appuie sur « Lire le cours » pour suivre les explications du professeur.'}
   function showSlide(){
    const u=slides[idx],avant=slides[idx-1],apres=slides[idx+1];
    slideHeading.textContent=u?u.titre:'';
    slideHeading.hidden=!u||!u.titre;
    slideHeading.classList.toggle('en-lecture',!!(u&&u.estTitre));
    readingLabel.textContent=u&&u.estTitre?'Titre lu par le professeur':'Phrase lue par le professeur';
    const ligne=(x,c)=>el('p',x,c);
    slideText.replaceChildren();
    if(avant&&!avant.estTitre)slideText.append(ligne(avant.texte,'video-phrase-voisine'));
    if(!u)slideText.append(ligne('Leçon terminée.','video-phrase-active'));
    else if(!u.estTitre)slideText.append(ligne(u.texte,'video-phrase-active'));
    if(apres&&!apres.estTitre)slideText.append(ligne(apres.texte,'video-phrase-voisine'));
    count.textContent=`Phrase ${Math.min(idx+1,slides.length)} / ${slides.length}`;
    progress.value=slides.length?Math.round((idx/slides.length)*100):0;
   }
   function textePourLaVoix(t){const unites={'I':'un','II':'deux','III':'trois','IV':'quatre','V':'cinq','VI':'six','VII':'sept','VIII':'huit','IX':'neuf','X':'dix','XI':'onze','XII':'douze'};return t.split('\n').map(l=>{let m=l.match(/^(\s*)(CHAPITRE|SECTION|SOUS-SECTION|PARAGRAPHE|PARAG|PARG)\s+([IVXLCDM]+)(\s*[-–—:.)]\s*.*)$/i);if(m){const n=unites[m[3].toUpperCase()]||m[3];const mot=/^CHAPITRE$/i.test(m[2])?'Chapitre':/^SECTION$/i.test(m[2])?'Section':/^SOUS-SECTION$/i.test(m[2])?'Sous-section':'Grand';return m[1]+mot+' '+n+m[4].replace(/^\s*[-–—:.)]\s*/,'. ')}m=l.match(/^(\s*)([IVXLCDM]{1,12})\s*[-–—.]\s*(\d+(?:[-.]\d+)*)(?:\s*[-–—.]\s*)(.*)$/);if(m){const n=unites[m[2].toUpperCase()]||m[2],parts=m[3].split(/[-.]/).map(x=>unites[x]||x);return m[1]+'Grand '+n+', '+parts.map((x,i)=>(i?'sous-point ':'point ')+x).join(', ')+'. '+m[4]}m=l.match(/^(\s*)([IVXLCDM]{1,12})\s*[-–—:]\s*(.+)$/);if(m){const n=unites[m[2].toUpperCase()]||m[2];return m[1]+'Grand '+n+'. '+m[3]}return l}).join('\n').replace(/\b(I{1,3}|IV|V?I{0,3}|IX|X)\s*:/g,(x,r)=>'grand '+(unites[r]||r)+ ' :')};
   function speak(){if(!('speechSynthesis'in window)){status.textContent='La synthèse vocale n’est pas disponible sur cet appareil. Le texte reste consultable à l’écran.';return}if(idx>=slides.length){playing=false;status.textContent='Cours terminé. Relis les idées essentielles puis passe aux exercices.';progress.value=100;return}showSlide();const u=new SpeechSynthesisUtterance(textePourLaVoix(slides[idx].texte));u.lang='fr-FR';u.rate=0.91;u.pitch=0.72;const voices=speechSynthesis.getVoices().filter(x=>x.lang&&x.lang.toLowerCase().startsWith('fr'));let v=null;if(voiceChooser.value!=='auto'&&availableVoices[Number(voiceChooser.value)])v=availableVoices[Number(voiceChooser.value)];else v=voices.find(x=>malePattern.test(x.name))||voices.find(x=>/fr-fr/i.test(x.lang))||voices[0];if(v)u.voice=v;const moi=++voix;u.onend=()=>{if(playing&&moi===voix){idx++;speak()}};u.onerror=()=>{if(moi!==voix)return;playing=false;status.textContent='Lecture audio interrompue. Tu peux reprendre ou lire le texte affiché.'};speechSynthesis.speak(u);status.textContent='Voix : '+(v?v.name:'voix française du système')+'.'}
   play.onclick=()=>{if(!slides.length)return;if(!('speechSynthesis'in window)){status.textContent='La synthèse vocale n’est pas disponible sur cet appareil. Le texte reste consultable à l’écran.';return}voix++;speechSynthesis.cancel();speechSynthesis.resume();if(idx>=slides.length)idx=0;playing=true;speak()};
   pause.onclick=()=>{if('speechSynthesis'in window){voix++;speechSynthesis.cancel();playing=false;status.textContent='Lecture en pause. « Commencer le cours » reprend à cette phrase.'}};
   stop.onclick=()=>{voix++;if('speechSynthesis'in window)speechSynthesis.cancel();playing=false;idx=0;showSlide();status.textContent='Lecture arrêtée.'};
   next.onclick=()=>{voix++;const wasPlaying=playing;playing=false;if('speechSynthesis'in window)speechSynthesis.cancel();idx=Math.min(idx+1,slides.length-1);showSlide();if(wasPlaying){playing=true;speak()}};
   prev.onclick=()=>{voix++;if('speechSynthesis'in window)speechSynthesis.cancel();idx=Math.max(0,idx-1);showSlide();if(playing)speak()};
   voiceChooser.onchange=()=>{if(playing){voix++;speechSynthesis.cancel();speak()}};
   chooser.onchange=()=>loadLesson(Number(chooser.value));loadLesson(0);
   // Questions du candidat : recherche de passages dans les cours fournis, puis réponse lue à voix haute.
   const qa=el('section',undefined,'course-question-box');qa.style.cssText='margin-top:18px;padding:16px;border:1px solid var(--line);border-radius:14px;background:#f7f9fc';
   qa.append(el('h4','Pose ta question au professeur'),el('p','La réponse est extraite des paragraphes du cours disponibles, puis présentée à l’écran avec narration vocale. Il s’agit d’une réponse audio-visuelle dans le lecteur, pas encore d’un fichier MP4 généré.','muted'));
   const ask=el('textarea');ask.rows=3;ask.placeholder='Ex. : Quelle est la différence entre la déconcentration et la décentralisation ?';
   const answerBtn=el('button','Rechercher la réponse dans le cours');answerBtn.type='button';answerBtn.className='primary';
   const answerScreen=el('div',undefined,'video-caption');answerScreen.setAttribute('aria-live','polite');
   const answerVoice=el('button','▶ Écouter la réponse du professeur');answerVoice.type='button';
   const answerStatus=el('p','La réponse sera fondée sur les passages retrouvés dans les supports.','muted');
   qa.append(el('label','Ta question'),ask,answerBtn,answerScreen,answerVoice,answerStatus);content.append(qa);
   let answerText='';
   function normalizeWords(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]{3,}/g)||[]}
   answerBtn.onclick=()=>{
    const query=ask.value.trim();if(query.length<5){answerStatus.textContent='Écris une question plus précise.';return}
    const stop=new Set('quelle quels quelles quel comment pourquoi dans pour avec est sont les des une cette cela peut doit faire entre'.split(' '));
    const terms=[...new Set(normalizeWords(query).filter(w=>!stop.has(w)))];
    const corpus=lessons.flatMap(l=>splitSlides(l.text).map((paragraph)=>({paragraph,title:l.title,file:l.file,page:l.page})));
    const ranked=corpus.map(x=>{const ws=normalizeWords(x.paragraph);const hits=terms.filter(t=>ws.includes(t)||ws.some(w=>w.startsWith(t))).length;return {...x,hits}}).filter(x=>x.hits>0).sort((a,b)=>b.hits-a.hits).slice(0,4);
    if(!ranked.length){answerText='Je ne retrouve pas de passage suffisamment proche dans les supports actuellement chargés. Reformule ta question avec les mots-clés du chapitre ou consulte le cours original.';answerStatus.textContent='Aucun passage correspondant trouvé dans les supports.'}
    else {answerText='Voici les passages du cours qui répondent le mieux à ta question.\n\n'+ranked.map((x,i)=>'Passage '+(i+1)+' — '+x.title+' (page '+x.page+') :\n'+x.paragraph).join('\n\n');answerStatus.textContent='Réponse extraite de '+ranked.length+' passage(s) des supports. Vérifie les références dans le PDF original.'}
    answerScreen.textContent=answerText;
   };
   answerVoice.onclick=()=>{if(!answerText){answerStatus.textContent='Pose d’abord une question et lance la recherche.';return}if(!('speechSynthesis'in window)){answerStatus.textContent='La voix n’est pas disponible sur cet appareil.';return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(textePourLaVoix(answerText));u.lang='fr-FR';u.rate=.9;u.pitch=.78;const vv=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith('fr'));const chosen=vv.find(v=>malePattern.test(v.name))||vv.find(v=>/fr-fr/i.test(v.lang))||vv[0];if(chosen)u.voice=chosen;u.onstart=()=>answerStatus.textContent='Le professeur présente la réponse à partir du cours.';u.onend=()=>answerStatus.textContent='Fin de la réponse du professeur.';speechSynthesis.speak(u)};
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
   const aiLessons=VIDEO_LESSONS.filter(x=>x.file===current.file);const lessonSelect=el('select');lessonSelect.setAttribute('aria-label','Chapitre de référence pour le traitement IA');if(aiLessons.length){aiLessons.forEach((l,i)=>{const o=el('option',l.title+' — pages '+l.page+' à '+(l.pageEnd||l.page));o.value=String(i);lessonSelect.append(o)})}else{const o=el('option','Aucun cours découpé disponible pour cette matière');o.value='';lessonSelect.append(o);lessonSelect.disabled=true;}
   const out=el('textarea');out.id='admPrompt';out.rows=8;out.readOnly=true;out.placeholder='La consigne IA apparaîtra ici.';
   const make=el('button','Générer la consigne IA');make.type='button';make.className='primary';make.onclick=()=>{const task=rubric.value;const selectedCourse=aiLessons[Number(lessonSelect.value)]||null;const coursSource=selectedCourse?selectedCourse.text.split(/\n\s*EXPLICATION DU PROFESSEUR[\s—-]*/i)[0].slice(0,22000):'';
   const methode=current.nom==='Sujet d’ordre général (SOG)'?'MÉTHODE SOG : analyser précisément les termes et les limites du sujet ; dégager une problématique ; construire un plan démonstratif cohérent en deux ou trois parties ; annoncer les idées directrices ; argumenter chaque sous-partie avec faits vérifiables, exemples ivoiriens, africains et internationaux ; assurer transitions et conclusion répondant à la problématique.':current.nom==='PECOS'?'MÉTHODE PECOS / DISSERTATION ÉCONOMIQUE : définir les notions économiques ; délimiter le sujet dans le temps et l’espace ; formuler une problématique ; construire un plan économique logique ; mobiliser mécanismes, données, politiques publiques et exemples ; distinguer faits, causalités et opinions.':/Résumé|contraction|Note de synthèse/i.test(current.nom)?'MÉTHODOLOGIE DU RÉSUMÉ / DE LA NOTE : identifier la consigne et le destinataire ; lire intégralement le corpus ; dégager la thèse et les idées essentielles ; hiérarchiser ; reformuler sans commentaire ni ajout ; respecter le volume demandé et vérifier fidélité, cohérence et neutralité. Pour la note, organiser les informations utiles à la décision sans opinion personnelle.':/Droit administratif|Droit constitutionnel/i.test(current.nom)?'MÉTHODE JURIDIQUE : qualifier les faits ou la question ; identifier les règles applicables dans le support et les textes en vigueur ; formuler le problème de droit ; exposer la règle ; appliquer précisément la règle aux faits ; conclure. Distinguer le droit positif ivoirien des comparaisons étrangères.':'Méthode : définir les notions, problématiser, structurer, justifier chaque idée et illustrer par des exemples vérifiables.';
   const prompt=`Tu es un enseignant spécialisé dans la préparation au concours de l’ENA de Côte d’Ivoire. Matière : ${current.nom}. Cycle : ${cycleSel.value}. Support pédagogique : ${current.source}.\nType de traitement : ${task}.\n\nMÉTHODOLOGIE OBLIGATOIRE :\n${methode}\n\nCHAPITRE CHOISI : ${selectedCourse?selectedCourse.title+' (pages '+selectedCourse.page+' à '+(selectedCourse.pageEnd||selectedCourse.page)+')':'non disponible'}\n\nCOURS DE RÉFÉRENCE FOURNI :\n${coursSource||'Aucun extrait de cours embarqué pour cette matière. Demande le chapitre précis au candidat et signale cette limite.'}\n\nÉNONCÉ :\n${q.value||'(non renseigné)'}\n\nTRAVAIL DU CANDIDAT :\n${a.value||'(non renseigné)'}\n\nConsignes impératives : commence par exploiter le cours de référence et indique les notions/pages utiles lorsqu’elles sont disponibles. Pour compléter les connaissances, effectue une recherche Internet actuelle et vérifiable, surtout pour les sujets SOG et PECOS : privilégie les sources institutionnelles, statistiques officielles, textes juridiques et organismes reconnus ; donne les liens, dates et références ; ne fabrique aucune citation, donnée ou jurisprudence. Sépare clairement « contenu du cours », « apports de la recherche extérieure » et « analyse ». Pour le droit administratif et constitutionnel, applique la méthode juridique au droit ivoirien en vigueur, cite les textes et décisions seulement après vérification. Pour le résumé et la note de synthèse, applique d’abord la méthodologie, puis réalise le travail sans ajout d’idées extérieures au corpus. Explique chaque étape, corrige les erreurs, justifie les choix et termine par une réponse modèle pédagogique.`;out.value=prompt;out.focus();out.select()};
   const copy=el('button','Copier la consigne');copy.type='button';copy.onclick=async()=>{if(!out.value){make.click()}try{await navigator.clipboard.writeText(out.value);copy.textContent='Consigne copiée ✓'}catch(e){out.focus();out.select();copy.textContent='Sélectionne et copie le texte'}};
   const open=el('a','Ouvrir ChatGPT');open.href='https://chatgpt.com/';open.target='_blank';open.rel='noopener noreferrer';open.className='adm-link';
   content.append(el('label','Type d’accompagnement'),rubric,el('label','Chapitre du cours à utiliser comme référence'),lessonSelect,el('label','Énoncé'),q,el('label','Réponse du candidat'),a,make,copy,out,open,el('p','Limite technique : cette version est une PWA statique. Elle prépare et transmet la consigne, mais ne possède pas de connexion API privée permettant de recevoir automatiquement la réponse de l’IA dans l’application. Une passerelle serveur sécurisée sera nécessaire pour une correction IA intégrée.','muted'));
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
 // Veille distincte consacrée aux concours d'entrée à l'ENA : priorité aux sources officielles.
 const concoursBox=el('section',undefined,'ena-concours-news');concoursBox.style.cssText='margin-top:22px;padding:15px;border:1px solid var(--line);border-radius:14px;background:#f7f9fc';
 concoursBox.append(el('h3','Actualité du concours de l’ENA'),el('p','Suivi des avis, communiqués, calendriers, inscriptions, convocations, résultats et épreuves des concours directs et professionnels. Les informations officielles priment sur les reprises de presse.','muted'));
 const concoursLinks=el('div',undefined,'row');const official=el('a','Communiqués officiels de l’ENA');official.href='https://www.ena.ci/actualite?men=communique';official.target='_blank';official.rel='noopener noreferrer';official.className='adm-link';const home=el('a','Site officiel de l’ENA');home.href='https://www.ena.ci/';home.target='_blank';home.rel='noopener noreferrer';home.className='adm-link';concoursLinks.append(official,home);concoursBox.append(concoursLinks);
 const concoursRefresh=el('button','Actualiser l’actualité du concours');concoursRefresh.type='button';concoursRefresh.className='primary';const concoursStamp=el('small','');concoursStamp.className='muted';const concoursNews=el('div',undefined,'news-list');concoursNews.setAttribute('aria-live','polite');concoursBox.append(concoursRefresh,concoursStamp,concoursNews);veille.append(concoursBox);
 let concoursRequest=0;async function loadConcoursNews(){const n=++concoursRequest;concoursRefresh.disabled=true;concoursRefresh.textContent='Recherche…';concoursNews.replaceChildren(el('p','Recherche des dernières informations sur les concours ENA…','muted'));try{const q='("concours ENA" OR "concours d’entrée à l’ENA" OR "concours d entree a l ENA" OR "Ecole nationale d’administration") AND ("Côte d’Ivoire" OR ivoirien OR Abidjan)';const url='https://api.gdeltproject.org/api/v2/doc/doc?'+new URLSearchParams({query:q,mode:'ArtList',format:'json',sort:'DateDesc',maxrecords:'25',timespan:'30d'});const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(n!==concoursRequest)return;const rows=(d.articles||[]).filter(a=>/^https?:/.test(a.url)&&a.title&&/ena|administration|concours|candidat|inscription|admissib|admission|convocation|résultat/i.test(a.title+' '+(a.source||'')+' '+(a.domain||'')));concoursNews.replaceChildren();if(!rows.length)concoursNews.append(el('p','Aucun article récent suffisamment pertinent trouvé. Consulte directement les communiqués officiels ci-dessus.','muted'));rows.slice(0,15).forEach(a=>{const card=el('article',undefined,'news-card');const link=el('a',a.title);link.href=a.url;link.target='_blank';link.rel='noopener noreferrer';card.append(link,el('small',`${a.domain||a.source||'Source média'} · ${dateGdelt(a.seendate)}`,'muted'));concoursNews.append(card)});concoursStamp.textContent='Dernière vérification : '+new Date().toLocaleString('fr-FR')+' · Articles des 30 derniers jours.'}catch(e){if(n===concoursRequest)concoursNews.replaceChildren(el('p','La recherche en ligne est momentanément indisponible. Les liens vers les communiqués officiels restent accessibles.','muted'))}finally{if(n===concoursRequest){concoursRefresh.disabled=false;concoursRefresh.textContent='Actualiser l’actualité du concours'}}}
 concoursRefresh.onclick=loadConcoursNews;loadConcoursNews();setInterval(()=>{if(navigator.onLine)loadConcoursNews()},30*60*1000);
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
