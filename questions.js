// Banques Mathématiques et Logique : générées de façon reproductible, réponses calculées
function genererQuestions(){
let g=12345;const r=(a,b)=>{g=(g*48271)%2147483647;return a+g%(b-a+1)};
const fr=n=>n.toLocaleString('fr-FR');
function choix(v,pas,u){const s=new Set([v]);while(s.size<4){const x=v+pas*r(-5,5);if(x>0)s.add(x)}return [...s].map(x=>fr(x)+u)}
const M=[
()=>{const p=r(1,19)*5,n=r(1,100)*20,v=p*n/100;return [1,`Combien représentent ${p} % de ${fr(n)} ?`,v,Math.max(1,Math.round(v/10)),'',`Rappel : « ${p} % » signifie ${p} pour 100.\nÉtape 1 : 1 % de ${fr(n)} = ${fr(n)} ÷ 100 = ${fr(n/100)}.\nÉtape 2 : ${p} % = ${p} × ${fr(n/100)} = ${fr(v)}.\nPiège : ne pas diviser le nombre par le taux.`]},
()=>{const a=r(2,60),b=r(2,60),m=r(Math.max(a,b),80),c=3*m-a-b;return [1,`Quelle est la moyenne de ${a}, ${b} et ${c} ?`,m,1,'',`Rappel : moyenne = somme des valeurs ÷ nombre de valeurs.\nÉtape 1 : ${a} + ${b} + ${c} = ${a+b+c}.\nÉtape 2 : ${a+b+c} ÷ 3 = ${m}.\nVérification : ${m} × 3 = ${a+b+c}.`]},
()=>{const n=r(5,500)*100,p=r(1,10)*5,h=r(0,1),v=n+(h?1:-1)*n*p/100;return [2,`Un article de ${fr(n)} F CFA ${h?'augmente':'baisse'} de ${p} %. Quel est son nouveau prix ?`,v,100,' F CFA',`Étape 1 : calculer la variation : ${fr(n)} × ${p} ÷ 100 = ${fr(n*p/100)} F CFA.\nÉtape 2 : c’est une ${h?'hausse, on ajoute':'baisse, on retranche'} : ${fr(n)} ${h?'+':'−'} ${fr(n*p/100)} = ${fr(v)} F CFA.\nMéthode rapide : ${fr(n)} × ${fr((100+(h?p:-p))/100)} = ${fr(v)}.`]},
()=>{const a=r(2,15),x=r(2,60),b=r(1,90),c=a*x+b;return [2,`Si ${a}x + ${b} = ${c}, que vaut x ?`,x,1,'',`But : isoler x.\nÉtape 1 : retirer ${b} des deux côtés : ${a}x = ${c} − ${b} = ${c-b}.\nÉtape 2 : diviser les deux côtés par ${a} : x = ${c-b} ÷ ${a} = ${x}.\nVérification : ${a} × ${x} + ${b} = ${c}.`]},
()=>{const a=r(2,12),u=r(3,60)*25,b=r(13,40);return [3,`${a} cahiers identiques coûtent ${fr(a*u)} F CFA. Combien coûtent ${b} cahiers ?`,b*u,u,' F CFA',`Les cahiers étant identiques, le prix est proportionnel à leur nombre (règle de trois).\nÉtape 1 : prix d’un cahier : ${fr(a*u)} ÷ ${a} = ${fr(u)} F CFA.\nÉtape 2 : prix de ${b} cahiers : ${b} × ${fr(u)} = ${fr(b*u)} F CFA.`]}
];
const L=[
()=>{const a=r(1,200),d=r(2,30),t=[0,1,2,3].map(k=>a+k*d);return [1,`Complète : ${t.join(', ')}, …`,a+4*d,1,'',`Méthode : comparer deux termes voisins.\n${t[1]} − ${t[0]} = ${d} ; ${t[2]} − ${t[1]} = ${d} ; ${t[3]} − ${t[2]} = ${d}.\nL’écart est constant (suite arithmétique).\nTerme suivant : ${t[3]} + ${d} = ${a+4*d}.`]},
()=>{const a=r(150,900),d=r(2,30),t=[0,1,2,3].map(k=>a-k*d);return [1,`Complète : ${t.join(', ')}, …`,a-4*d,1,'',`Méthode : comparer deux termes voisins.\nChaque terme vaut le précédent moins ${d} : ${t[0]} − ${d} = ${t[1]}, ${t[1]} − ${d} = ${t[2]}, ${t[2]} − ${d} = ${t[3]}.\nTerme suivant : ${t[3]} − ${d} = ${a-4*d}.`]},
()=>{const a=r(1,60),q=r(2,5),t=[0,1,2,3].map(k=>a*q**k);return [2,`Complète : ${t.join(', ')}, …`,a*q**4,a,'',`Les écarts ne sont pas constants : on teste les quotients.\n${t[1]} ÷ ${t[0]} = ${q} ; ${t[2]} ÷ ${t[1]} = ${q} ; ${t[3]} ÷ ${t[2]} = ${q}.\nC’est une suite géométrique.\nTerme suivant : ${t[3]} × ${q} = ${a*q**4}.`]},
()=>{const a=r(1,100),d=r(1,12),i=r(1,9),t=[a];for(let k=0;k<4;k++)t.push(t[k]+d+k*i);const v=t[4]+d+4*i;return [3,`Complète : ${t.join(', ')}, …`,v,1,'',`Étape 1 : calculer les écarts : ${[1,2,3,4].map(k=>t[k]-t[k-1]).join(', ')}.\nÉtape 2 : ces écarts augmentent de ${i} à chaque fois.\nÉtape 3 : écart suivant = ${d+3*i} + ${i} = ${d+4*i}.\nTerme suivant : ${t[4]} + ${d+4*i} = ${v}.`]},
()=>{const a=r(1,50),b=r(60,120),x=r(2,9),y=r(2,9);return [3,`Complète la suite alternée : ${a}, ${b}, ${a+x}, ${b+y}, ${a+2*x}, ${b+2*y}, …`,a+3*x,1,'',`La suite alterne deux séries : il faut lire un terme sur deux.\nRangs 1, 3, 5 : ${a}, ${a+x}, ${a+2*x} (on ajoute ${x}).\nRangs 2, 4, 6 : ${b}, ${b+y}, ${b+2*y} (on ajoute ${y}).\nLe terme cherché est au rang 7 (première série) : ${a+2*x} + ${x} = ${a+3*x}.`]}
];
const out=[],vu=new Set();
for(const [s,T] of [['Mathématiques',M],['Logique',L]]){let n=0,k=0;while(n<1000){const [niv,t,v,pas,u,ex]=T[k++%T.length]();if(vu.has(t))continue;vu.add(t);out.push([s,niv,t,choix(v,pas,u),0,ex]);n++}}
return out}
