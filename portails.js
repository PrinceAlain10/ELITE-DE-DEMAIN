// Trois portails. Pour ajouter un cours : COURS['cycle|matière']=`texte`
const COURS={};
const ADMISSIBILITE=[['Cycle supérieur',['Droit administratif','Note de synthèse','SOG','PECOS']],['Cycle moyen supérieur',['Droit constitutionnel','Résumé de texte','SOG','PECOS']],['Cycle moyen',['Connaissance du monde contemporain','SOG']]];
(()=>{
const el=(t,texte,c)=>{const e=document.createElement(t);if(texte)e.textContent=texte;if(c)e.className=c;return e};
const main=document.querySelector('main'),[parcours,matieres]=main.children,quiz=document.getElementById('quiz');
const suivi=quiz.nextElementSibling,veille=suivi.nextElementSibling;
parcours.querySelector('h2').textContent='Phase de présélection';
parcours.append(el('p','Épreuves : Anglais · Culture générale (Français et Culture générale) · Logique (Mathématiques, Logique, Figures).'));
const adm=el('div'),oral=el('section','','panel');
for(const [cycle,liste] of ADMISSIBILITE){const s=el('section','','panel');s.append(el('h2',cycle));
 for(const m of liste){const d=el('details','','cours'),t=COURS[cycle+'|'+m];d.append(el('summary',m),el('p',t||'Cours à venir.',t?'texte':'muted'));s.append(d)}adm.append(s)}
oral.append(el('h2','Phase orale'),el('p','Cours à venir.','muted'));
suivi.before(adm,oral);
const nav=el('nav','','portails');nav.setAttribute('aria-label','Phases du concours');
const P=[['preselection','1. Présélection',[parcours,matieres,suivi,veille]],['admissibilite','2. Admissibilité',[adm]],['orale','3. Phase orale',[oral]]];
function ouvrir(id){if(!quiz.classList.contains('hidden'))document.getElementById('quit').click();
 P.forEach(([k,,blocs],n)=>{blocs.forEach(b=>b.style.display=k===id?'':'none');nav.children[n].setAttribute('aria-pressed',k===id)})}
for(const [id,nom] of P){const b=el('button',nom);b.type='button';b.onclick=()=>{ouvrir(id);history.replaceState(null,'','#'+id)};nav.append(b)}
main.prepend(nav);
ouvrir(P.some(p=>'#'+p[0]===location.hash)?location.hash.slice(1):'preselection');
})();
