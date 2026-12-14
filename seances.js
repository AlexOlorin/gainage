"use strict";
/* =====================================================================
   Catalogue des séances au choix (chargé avant index.html, utilisé à l'exécution)
   Un élément de séance :
     'id'        un exercice, dosé selon ton palier dans son thème (ou le palier le plus proche qui le contient)
     '@theme'    tout le palier actuel d'un thème (progression, ex. tuck → L-sit)
     [id,n,v,r]  un exercice au dosage fixe (séries, valeur, repos)
   debut / corps / fin : échauffement, travail principal (réglé par la durée), retour au calme.
   ===================================================================== */
const CATS=[
  ['escalade','Escalade ciblée','Des mélanges pensés pour un geste précis sur le mur.'],
  ['force','Force et gainage','Construire la force de base, thème par thème.'],
  ['epaules','Épaules et dos','Prévenir les douleurs : omoplates stables, dos équilibré.'],
  ['mobilite','Mobilité et récup','Bouger mieux, préparer la grimpe ou récupérer après.'],
];
const ECHAUF_HAUT=[['poignets',1,30,5],['cercles',1,30,5],['chatvache',1,6,10]];
const SEANCES=[
  // ---- Escalade ciblée ----
  {id:'croises',cat:'escalade',nom:'Croisés et appuis sans pieds',
   travail:'Poussée sur un bras, anti-rotation, pied haut sans balan.',
   texte:'Pour les blocs où tu es en appui sur les deux bras sans pieds, que tu montes un pied puis charges un bras pour croiser. On renforce la poussée sur un seul bras, le gainage qui empêche le bassin de tourner, et la montée de genou contrôlée.',
   debut:ECHAUF_HAUT,corps:['protraction','archer','taps','genouX','elev'],fin:[['aiguille',1,5,5],['livre',1,30,0]]},
  {id:'piedsHauts',cat:'escalade',nom:'Pieds hauts',
   travail:'Compression et ouverture des hanches.',
   texte:'Pour poser un pied haut et loin sans t’aider des mains : lever la jambe activement (compression), ouvrir les hanches et pousser sur un pied en grand écart.',
   debut:[['chatvache',1,6,5],['n90',1,6,10]],corps:['@compression','cosaque','frog','fente']},
  {id:'reta',cat:'escalade',nom:'Rétablissements',
   travail:'Triceps, épaules basses et gainage en appui.',
   texte:'Pour sortir d’un bloc ou passer au-dessus d’une prise : pousser fort sur les bras en gardant les épaules loin des oreilles, sans que le bassin ne s’effondre.',
   debut:ECHAUF_HAUT,corps:['@poussee','elev','taps'],fin:[['porte',1,30,0]]},
  {id:'objLsit',cat:'escalade',nom:'Objectif L-sit',
   travail:'Appui sur les bras et compression des jambes.',
   texte:'Le L-sit combine tout ce qui sert dans les dévers et les talons-pointes : bras verrouillés, épaules basses, ventre et cuisses qui tiennent les jambes en l’air.',
   debut:ECHAUF_HAUT,corps:['@gainage','@compression'],fin:[['pince',1,40,0]]},
  // ---- Force et gainage ----
  {id:'gainageC',cat:'force',nom:'Gainage complet',
   travail:'Ventre, anti-rotation et compression.',
   texte:'Un tronc solide garde les pieds sur les prises dans les dévers et évite de partir en porte de grange. Ici on travaille le gainage de face, contre la rotation et en montée de jambe.',
   debut:ECHAUF_HAUT,corps:['@gainage','taps','genouX'],fin:[['pince',1,40,0]]},
  {id:'poussee',cat:'force',nom:'Poussée',
   travail:'Pompes, dips et stabilité des omoplates.',
   texte:'La grimpe tire beaucoup ; pousser rééquilibre les épaules et prépare les rétablissements et les appuis en opposition.',
   debut:ECHAUF_HAUT,corps:['@poussee','protraction'],fin:[['porte',1,30,0]]},
  {id:'jambesG',cat:'force',nom:'Jambes de grimpeur',
   travail:'Pousser sur une jambe, en flexion profonde.',
   texte:'Se relever sur un pied haut, rester en équilibre sur une jambe pliée : les jambes font le gros du travail quand elles sont fortes dans ces positions.',
   debut:[['chatvache',1,6,5],['n90',1,6,10]],corps:['@jambes','fente'],fin:[['pince',1,40,0]]},
  // ---- Épaules et dos ----
  {id:'omoplates',cat:'epaules',nom:'Omoplates solides',
   travail:'Dentelé, trapèzes moyen et bas.',
   texte:'Des omoplates bien plaquées et actives protègent l’épaule dans les gros mouvements. Charges légères, mouvements lents et contrôlés.',
   debut:[['cercles',1,30,10]],corps:['protraction','ytw','wallSlide','elev']},
  {id:'dosOmo',cat:'epaules',nom:'Dos entre les omoplates',
   travail:'Endurance des fixateurs et mobilité du haut du dos.',
   texte:'Pour la gêne entre la colonne et l’omoplate après les appuis forts : on renforce doucement les muscles qui stabilisent l’omoplate et on redonne de la rotation au haut du dos, pour qu’ils aient moins à compenser. Si la douleur est vive, te réveille la nuit ou s’accompagne de fourmillements, consulte.',
   debut:[['cercles',1,30,5],['chatvache',1,6,10]],corps:['ytw','protraction','wallSlide','aiguille'],fin:[['livre',1,30,5],['croise',1,30,0]]},
  {id:'equilibre',cat:'epaules',nom:'Équilibre poussée / traction',
   travail:'Contrer la posture voûtée du grimpeur.',
   texte:'À force de tirer, les épaules s’enroulent vers l’avant. On renforce l’arrière de l’épaule, on pousse un peu, et on étire les pectoraux.',
   debut:[['cercles',1,30,10]],corps:['@epaules','pompe']},
  // ---- Mobilité et récup ----
  {id:'hautDos',cat:'mobilite',nom:'Haut du dos et épaules',
   travail:'Rotation et ouverture du thorax, épaules libres.',
   texte:'Un haut du dos qui tourne bien laisse le buste pivoter vers la prise dans un croisé, au lieu de tout faire avec l’épaule.',
   corps:['chatvache','aiguille','livre','wallSlide','porte','croise']},
  {id:'hanchesM',cat:'mobilite',nom:'Hanches',
   travail:'Grenouille, 90/90 et arrière des cuisses.',
   texte:'Des hanches ouvertes collent le bassin au mur et permettent les pieds hauts, les lolottes et les crochets.',
   corps:['@hanches']},
  {id:'avantGrimpe',cat:'mobilite',nom:'Avant de grimper',
   travail:'Réveiller poignets, épaules, dos et hanches.',
   texte:'Un échauffement court avant la séance de grimpe, puis quelques voies faciles.',
   corps:[['poignets',1,30,5],['cercles',1,30,5],['chatvache',1,6,5],['aiguille',1,5,5],['n90',1,6,5],['fente',1,20,5],['cosaque',1,8,5],['elev',1,8,0]],fixe:true},
  {id:'recup',cat:'mobilite',nom:'Après la grimpe',
   travail:'Relâcher épaules, dos et hanches.',
   texte:'Retour au calme lent, en respirant longuement : on ouvre ce que la grimpe a refermé.',
   corps:['aiguille','livre','porte','croise','pince','papi']},
];
// Thèmes proposés pour la séance sur mesure (mobilite : haut du dos, sans palier)
const MESURE=[['gainage','Gainage · L-sit'],['compression','Compression'],['poussee','Poussée'],['jambes','Jambes'],
  ['epaules','Équilibre des épaules'],['hanches','Hanches et souplesse'],['mobilite','Mobilité du haut du dos']];
const DUREES=[['court','Court'],['normal','Normal'],['long','Long']];

/* ---------- Dosage d'un exercice seul ---------- */
function dose(id){
  const th=EXOS[id].th,L=PAL[th];
  if(L){const c=S.paliers[th].p;
    for(let d=0;d<L.length;d++)for(const i of [c+d,c-d]){const b=L[i]&&L[i].b.find(x=>x[0]===id);if(b)return b.slice(1)}}
  for(const L2 of [GRIMPE,ECHAUF,CALME]){const b=L2.find(x=>x[0]===id);if(b)return [Math.max(1,b[1]),b[2],Math.max(15,b[3])]}
  return EXOS[id].mode==='tenue'?[2,30,15]:[2,8,30]}

/* ---------- Composition d'une séance du catalogue ---------- */
function seanceCatalogue(cle,duree){
  const c=SEANCES.find(x=>x.id===cle),sec=[],themes=new Set();
  if(c.debut)sec.push({titre:'Échauffement',blocs:c.debut});
  let libres=[];
  const vider=()=>{if(libres.length)sec.push({titre:c.nom,blocs:libres,p:!c.fixe});libres=[]};
  for(const it of c.corps){
    if(Array.isArray(it)){libres.push(it);continue}
    if(it[0]==='@'){vider();const th=it.slice(1);themes.add(th);sec.push({titre:THEMES[th].nom,th,blocs:PAL[th][S.paliers[th].p].b,p:true});continue}
    const deja=sec.some(s=>s.blocs.some(b=>b[0]===it));if(deja)continue;
    if(PAL[EXOS[it].th])themes.add(EXOS[it].th);
    libres.push([it,...dose(it)])}
  vider();
  if(c.fin)sec.push({titre:'Retour au calme',blocs:c.fin});
  return finaliser({type:cle,titre:c.nom,sections:sec,themes:[...themes]},duree)}

function seanceMesure(duree){
  const sel=S.mesure.filter(k=>MESURE.some(m=>m[0]===k)),sec=[],themes=[];
  const force=sel.some(k=>['gainage','compression','poussee','jambes'].includes(k));
  if(force)sec.push({titre:'Échauffement',blocs:ECHAUF});
  for(const k of sel){
    if(k==='mobilite')sec.push({titre:'Mobilité du haut du dos',blocs:[['chatvache',1,6,10],['aiguille',2,5,10],['livre',1,30,10],['wallSlide',2,8,20]],p:true});
    else{themes.push(k);sec.push({titre:THEMES[k].nom,th:k,blocs:PAL[k][S.paliers[k].p].b,p:true})}}
  if(force&&!sel.includes('hanches')&&!sel.includes('mobilite'))sec.push({titre:'Retour au calme',blocs:CALME});
  return finaliser({type:'mesure',titre:'Séance sur mesure',sections:sec,themes},duree)}

// Une séance par clé : type du planning (fort, leger, grimpe), séance du catalogue, ou 'mesure'
function fabriquer(cle,duree=S.duree){
  if(cle==='mesure')return seanceMesure(duree);
  if(TYPES[cle])return seance(cle,duree);
  return seanceCatalogue(cle,duree)}
const infoSeance=cle=>SEANCES.find(x=>x.id===cle)||{
  fort:{nom:'Séance forte',travail:'Gainage, compression, puis poussée ou jambes.',texte:'La séance de force de ton programme : les thèmes de base à ton palier, en alternant poussée et jambes d’une séance à l’autre.'},
  leger:{nom:'Séance légère',travail:'Hanches, souplesse et équilibre des épaules.',texte:'Une séance douce pour les jours sans grosse fatigue : mobilité des hanches et épaules équilibrées.'},
  grimpe:{nom:'Échauffement grimpe',travail:'Réveiller tout le corps avant de grimper.',texte:'Un échauffement court avant la séance de grimpe.'},
  mesure:{nom:'Séance sur mesure',travail:'Les thèmes que tu choisis, à ton niveau.',texte:'Coche les thèmes à travailler : l’appli assemble la séance avec tes paliers.'}}[cle];

/* ---------- Écrans ---------- */
// Liste des exercices d'une séance (accueil et fiche)
function programmeHTML(s){
  return s.sections.map(sc=>`<div class="bloc"><h3>${sc.titre}${sc.th?`<small>${etiquette(sc.th)}</small>`:''}</h3>
    ${sc.blocs.map(([id,n,v])=>`<button class="exo" data-id="${id}"><span class="mini" data-m="${id}"></span><span class="nm">${EXOS[id].nom}</span><span class="dz">${dosage(id,n,v)}</span></button>`).join('')}</div>`).join('')}
function catalogueHTML(){
  const carte=c=>`<button class="seance-c" data-s="${c.id}"><span class="sc-nom">${c.nom}</span><span class="sc-tr">${c.travail}</span><span class="sc-min">≈ ${minutes(fabriquer(c.id).duree)} min</span></button>`;
  return `<section class="catalogue"><div class="eyebrow">Choisir une séance</div>
    ${CATS.map(([k,nom,desc])=>`<div class="cat"><h2>${nom}</h2><p class="note">${desc}</p><div class="cartes">${SEANCES.filter(c=>c.cat===k).map(carte).join('')}</div></div>`).join('')}
    <div class="cat"><h2>Sur mesure</h2><p class="note">Choisis tes thèmes, l’appli assemble la séance à ton niveau.</p>
      <div class="cartes"><button class="seance-c" data-s="mesure"><span class="sc-nom">Composer ma séance</span><span class="sc-tr">${S.mesure.map(k=>(MESURE.find(m=>m[0]===k)||[,''])[1]).filter(Boolean).join(' · ')||'Aucun thème choisi'}</span></button></div></div>
  </section>`}
function brancherCatalogue(A){A.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>ficheSeance(b.dataset.s))}

// Fiche d'une séance : ce qu'elle travaille, réglage de durée, programme, départ
function ficheSeance(cle){
  const i=infoSeance(cle),s=fabriquer(cle),fixe=(SEANCES.find(x=>x.id===cle)||{}).fixe||cle==='grimpe';
  const mesure=cle==='mesure'?`<div><h3>Thèmes</h3><div class="liste-menu">${MESURE.map(([k,t])=>`<div class="bascule"><span>${t}${PAL[k]?` <small>${etiquette(k)}</small>`:''}</span><button class="inter" role="switch" aria-checked="${S.mesure.includes(k)}" data-th="${k}" aria-label="${t}"></button></div>`).join('')}</div></div>`:'';
  feuille(`${entete(i.nom)}<div class="fiche">
    <div><h3>Ce que ça travaille</h3><p style="margin:0"><b>${i.travail}</b></p><p class="note" style="margin:6px 0 0">${i.texte}</p></div>
    ${mesure}
    ${fixe?'':`<div><h3>Durée</h3><div class="seg" id="duree">${DUREES.map(([k,t])=>`<button data-d="${k}" aria-pressed="${S.duree===k}">${t} · ${minutes(fabriquer(cle,k).duree)} min</button>`).join('')}</div></div>`}
    ${s.etapes.length?`<div class="prog">${programmeHTML(s)}</div><button class="go" id="fs-go">${ICO_PLAY}Commencer · ${minutes(s.duree)} min</button>`:'<p class="note">Choisis au moins un thème.</p>'}
  </div>`);
  const F=$('feuille-in');
  F.querySelectorAll('[data-m]').forEach(el=>miniature(el,el.dataset.m));
  F.querySelectorAll('.exo').forEach(b=>b.onclick=()=>ficheExo(b.dataset.id));
  F.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.duree=b.dataset.d;sauver();ficheSeance(cle)});
  F.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{const k=b.dataset.th;S.mesure=S.mesure.includes(k)?S.mesure.filter(x=>x!==k):[...S.mesure,k];sauver();accueil();ficheSeance(cle)});
  const go=$('fs-go');if(go)go.onclick=()=>lancer(cle)}
