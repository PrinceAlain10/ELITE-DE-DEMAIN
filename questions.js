// Banques Mathématiques et Logique : générées de façon reproductible, réponses calculées
function genererQuestions(){
let g=12345;const r=(a,b)=>{g=(g*48271)%2147483647;return a+g%(b-a+1)};
const fr=n=>n.toLocaleString('fr-FR');
function choix(v,pas,u){const s=new Set([v]);while(s.size<4){const x=v+pas*r(-5,5);if(x>0)s.add(x)}return [...s].map(x=>fr(x)+u)}
const M=[
()=>{const p=r(1,19)*5,n=r(1,100)*20,v=p*n/100;return [1,`Combien représentent ${p} % de ${fr(n)} ?`,v,Math.max(1,Math.round(v/10)),'',`${fr(n)} × ${p} / 100 = ${fr(v)}.`]},
()=>{const a=r(2,60),b=r(2,60),m=r(Math.max(a,b),80),c=3*m-a-b;return [1,`Quelle est la moyenne de ${a}, ${b} et ${c} ?`,m,1,'',`(${a} + ${b} + ${c}) / 3 = ${m}.`]},
()=>{const n=r(5,500)*100,p=r(1,10)*5,h=r(0,1),v=n+(h?1:-1)*n*p/100;return [2,`Un article de ${fr(n)} F CFA ${h?'augmente':'baisse'} de ${p} %. Quel est son nouveau prix ?`,v,100,' F CFA',`${fr(n)} ${h?'+':'−'} ${fr(n*p/100)} = ${fr(v)} F CFA.`]},
()=>{const a=r(2,15),x=r(2,60),b=r(1,90),c=a*x+b;return [2,`Si ${a}x + ${b} = ${c}, que vaut x ?`,x,1,'',`${a}x = ${c-b}, donc x = ${x}.`]},
()=>{const a=r(2,12),u=r(3,60)*25,b=r(13,40);return [3,`${a} cahiers identiques coûtent ${fr(a*u)} F CFA. Combien coûtent ${b} cahiers ?`,b*u,u,' F CFA',`Un cahier coûte ${fr(u)} F CFA ; ${b} × ${fr(u)} = ${fr(b*u)} F CFA.`]}
];
const L=[
()=>{const a=r(1,200),d=r(2,30),t=[0,1,2,3].map(k=>a+k*d);return [1,`Complète : ${t.join(', ')}, …`,a+4*d,1,'',`On ajoute ${d} à chaque terme.`]},
()=>{const a=r(150,900),d=r(2,30),t=[0,1,2,3].map(k=>a-k*d);return [1,`Complète : ${t.join(', ')}, …`,a-4*d,1,'',`On retire ${d} à chaque terme.`]},
()=>{const a=r(1,60),q=r(2,5),t=[0,1,2,3].map(k=>a*q**k);return [2,`Complète : ${t.join(', ')}, …`,a*q**4,a,'',`On multiplie par ${q} à chaque étape.`]},
()=>{const a=r(1,100),d=r(1,12),i=r(1,9),t=[a];for(let k=0;k<4;k++)t.push(t[k]+d+k*i);const v=t[4]+d+4*i;return [3,`Complète : ${t.join(', ')}, …`,v,1,'',`Les écarts augmentent de ${i} à chaque étape.`]},
()=>{const a=r(1,50),b=r(60,120),x=r(2,9),y=r(2,9);return [3,`Complète la suite alternée : ${a}, ${b}, ${a+x}, ${b+y}, ${a+2*x}, ${b+2*y}, …`,a+3*x,1,'',`Deux suites sont entremêlées ; la première avance de ${x}.`]}
];
const out=[],vu=new Set();
for(const [s,T] of [['Mathématiques',M],['Logique',L]]){let n=0,k=0;while(n<1000){const [niv,t,v,pas,u,ex]=T[k++%T.length]();if(vu.has(t))continue;vu.add(t);out.push([s,niv,t,choix(v,pas,u),0,ex]);n++}}
return out}
