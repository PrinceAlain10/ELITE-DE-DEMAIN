/* Lecteur PDF intégré (PDF.js) : fonctionne aussi sur Android, où un PDF ne s'affiche pas dans un cadre. */
if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.min.js';
const eddDocs={};
function lecteurPDF(titre){
 const el=(t,x,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;return n};
 const box=el('div','','lecteur hidden'),barre=el('div','','lecteur-barre'),prev=el('button','←'),next=el('button','→'),info=el('span','','muted'),lien=el('a','Ouvrir le PDF','adm-link'),canvas=el('canvas');
 prev.type=next.type='button';prev.setAttribute('aria-label','Page précédente');next.setAttribute('aria-label','Page suivante');info.setAttribute('aria-live','polite');
 canvas.setAttribute('role','img');lien.target='_blank';lien.rel='noopener';barre.append(prev,info,next,lien);box.append(barre,canvas);
 let doc=null,page=1,file='',jeton=0,tache=null;
 async function rendre(){const j=++jeton;if(tache)tache.cancel();
  info.textContent='Chargement…';lien.href=file+'#page='+page;prev.disabled=page<=1;next.disabled=page>=doc.numPages;
  const p=await doc.getPage(page);if(j!==jeton)return;
  const base=p.getViewport({scale:1}),largeur=box.clientWidth||600,dpr=Math.min(window.devicePixelRatio||1,2),v=p.getViewport({scale:largeur/base.width*dpr});
  canvas.width=v.width;canvas.height=v.height;canvas.setAttribute('aria-label',titre+', page '+page);
  tache=p.render({canvasContext:canvas.getContext('2d'),viewport:v});
  try{await tache.promise}catch(e){if(e.name==='RenderingCancelledException')return;throw e}
  if(j===jeton)info.textContent='Page '+page+' / '+doc.numPages}
 function echec(){info.textContent='Aperçu indisponible : utilise « Ouvrir le PDF ».';canvas.width=canvas.height=0}
 prev.onclick=()=>{page--;rendre().catch(echec)};next.onclick=()=>{page++;rendre().catch(echec)};
 async function montrer(f,n){const changement=f!==file;file=f;page=n;box.classList.remove('hidden');lien.href=f+'#page='+n;
  if(changement){doc=null}const j=++jeton;info.textContent='Chargement du document…';
  try{if(!eddDocs[f])eddDocs[f]=pdfjsLib.getDocument({url:f,isEvalSupported:false}).promise;const d=await eddDocs[f];if(j!==jeton)return;doc=d;page=Math.min(Math.max(1,n),d.numPages);await rendre()}
  catch(e){delete eddDocs[f];echec()}}
 return {element:box,montrer};
}
