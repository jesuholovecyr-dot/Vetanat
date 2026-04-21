(function(){
const NAV=`<div id="progress-bar"></div>
<nav id="navbar"><div class="container nav-inner">
  <a href="index.html" class="nav-logo">🐾 VetAnat</a>
  <ul class="nav-links">
    <li><a href="index.html">Accueil</a></li>
    <li><a href="index.html#systemes">Systèmes</a></li>
    <li><a href="index.html#especes">Espèces</a></li>
    <li><a href="comparaisons.html">Comparaisons</a></li>
    <li><a href="savais-tu.html">Le savais-tu ?</a></li>
    <li><a href="quiz.html">Quiz</a></li>
    <li><a href="glossaire.html">Glossaire</a></li>
  </ul>
  <div class="nav-actions">
    <button class="btn-icon" id="btn-search" aria-label="Rechercher">🔍</button>
    <button class="btn-icon" id="btn-dark" aria-label="Mode sombre">🌙</button>
    <button class="btn-icon hamburger" id="hamburger" style="display:flex;flex-direction:column;gap:5px;padding:6px;width:38px;height:38px;align-items:center;justify-content:center;" aria-expanded="false">
      <span style="display:block;width:18px;height:2px;background:var(--text-primary);border-radius:2px;"></span>
      <span style="display:block;width:18px;height:2px;background:var(--text-primary);border-radius:2px;"></span>
      <span style="display:block;width:18px;height:2px;background:var(--text-primary);border-radius:2px;"></span>
    </button>
  </div>
</div></nav>
<div class="mobile-menu" id="mobile-menu">
  <a href="index.html">🏠 Accueil</a>
  <a href="digestif.html">🍃 Digestif</a><a href="respiratoire.html">🫁 Respiratoire</a>
  <a href="cardio.html">❤️ Cardiovasculaire</a><a href="nerveux.html">🧠 Nerveux</a>
  <a href="reproducteur.html">🔬 Reproducteur</a><a href="locomoteur.html">🦴 Locomoteur</a>
  <hr style="border-color:var(--border);margin:.5rem 0">
  <a href="chien.html">🐕 Chien</a><a href="chat.html">🐈 Chat</a><a href="bovin.html">🐄 Bovin</a>
  <a href="ovin.html">🐑 Ovin</a><a href="caprin.html">🐐 Caprin</a><a href="porcin.html">🐖 Porcin</a>
  <a href="volaille.html">🐔 Volaille</a>
  <hr style="border-color:var(--border);margin:.5rem 0">
  <a href="comparaisons.html">⚡ Comparaisons</a><a href="savais-tu.html">🧠 Le savais-tu ?</a>
  <a href="quiz.html">🎯 Quiz</a><a href="glossaire.html">📖 Glossaire</a>
</div>
<div class="search-overlay" id="search-overlay">
  <div class="search-box">
    <div class="search-input-wrap">
      <span>🔍</span>
      <input type="text" id="search-input" placeholder="Rechercher une espèce, un système…" autocomplete="off">
    </div>
    <div class="search-results" id="search-results"></div>
  </div>
</div>`;

const FOOTER=`<footer id="site-footer"><div class="container">
  <div class="footer-grid">
    <div><p style="font-family:var(--font-display);font-weight:800;font-size:1.2rem;color:#fff;margin-bottom:.8rem;">🐾 VetAnat</p>
      <p style="font-size:.88rem;color:rgba(255,255,255,.55);">Ressource pédagogique en anatomie comparée vétérinaire pour étudiants en médecine vétérinaire.</p></div>
    <div class="footer-col"><h5>Systèmes</h5><ul>
      <li><a href="digestif.html">Digestif</a></li><li><a href="respiratoire.html">Respiratoire</a></li>
      <li><a href="cardio.html">Cardiovasculaire</a></li><li><a href="nerveux.html">Nerveux</a></li>
      <li><a href="reproducteur.html">Reproducteur</a></li><li><a href="locomoteur.html">Locomoteur</a></li></ul></div>
    <div class="footer-col"><h5>Espèces</h5><ul>
      <li><a href="chien.html">Chien</a></li><li><a href="chat.html">Chat</a></li><li><a href="bovin.html">Bovin</a></li>
      <li><a href="ovin.html">Ovin</a></li><li><a href="caprin.html">Caprin</a></li>
      <li><a href="porcin.html">Porcin</a></li><li><a href="volaille.html">Volaille</a></li></ul></div>
    <div class="footer-col"><h5>Outils</h5><ul>
      <li><a href="comparaisons.html">Comparaisons</a></li><li><a href="savais-tu.html">Le savais-tu ?</a></li>
      <li><a href="quiz.html">Quiz</a></li><li><a href="glossaire.html">Glossaire</a></li></ul></div>
  </div>
  <div class="footer-bottom">
    <p>© 2025 VetAnat — Anatomie Comparée Vétérinaire. Document à visée pédagogique.</p>
    <p>Conçu pour les étudiants en <span style="color:var(--teal-300)">médecine vétérinaire</span></p>
  </div>
</div></footer>
<button id="back-top" aria-label="Retour en haut">↑</button>`;

document.body.insertAdjacentHTML('afterbegin',NAV);
document.body.insertAdjacentHTML('beforeend',FOOTER);

const IDX=[
  {t:'Chien',s:'Canis lupus familiaris',i:'🐕',u:'chien.html'},
  {t:'Chat',s:'Felis catus',i:'🐈',u:'chat.html'},
  {t:'Bovin',s:'Bos taurus',i:'🐄',u:'bovin.html'},
  {t:'Ovin',s:'Ovis aries',i:'🐑',u:'ovin.html'},
  {t:'Caprin',s:'Capra hircus',i:'🐐',u:'caprin.html'},
  {t:'Porcin',s:'Sus scrofa dom.',i:'🐖',u:'porcin.html'},
  {t:'Volaille',s:'Gallus gallus',i:'🐔',u:'volaille.html'},
  {t:'Digestif',s:'Système digestif comparé',i:'🍃',u:'digestif.html'},
  {t:'Respiratoire',s:'Système respiratoire',i:'🫁',u:'respiratoire.html'},
  {t:'Cardiovasculaire',s:'Cœur et vaisseaux',i:'❤️',u:'cardio.html'},
  {t:'Nerveux',s:'SNC, SNP, organes des sens',i:'🧠',u:'nerveux.html'},
  {t:'Reproducteur',s:'Reproduction comparée',i:'🔬',u:'reproducteur.html'},
  {t:'Locomoteur',s:'Squelette et muscles',i:'🦴',u:'locomoteur.html'},
  {t:'Quiz',s:'Testez vos connaissances',i:'🎯',u:'quiz.html'},
  {t:'Le savais-tu ?',s:'100+ anecdotes',i:'🧠',u:'savais-tu.html'},
  {t:'Glossaire',s:'Définitions anatomiques',i:'📖',u:'glossaire.html'},
  {t:'Comparaisons',s:'Tableaux interactifs',i:'⚡',u:'comparaisons.html'},
];

document.addEventListener('DOMContentLoaded',()=>{
  const root=document.documentElement;
  const saved=localStorage.getItem('theme')||'light';
  root.dataset.theme=saved;
  const db=document.getElementById('btn-dark');
  if(db)db.textContent=saved==='dark'?'☀️':'🌙';
  db?.addEventListener('click',()=>{
    const n=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=n;localStorage.setItem('theme',n);
    db.textContent=n==='dark'?'☀️':'🌙';
  });
  const nb=document.getElementById('navbar');
  const bt=document.getElementById('back-top');
  const pb=document.getElementById('progress-bar');
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    nb?.classList.toggle('scrolled',y>20);
    if(bt)bt.classList.toggle('visible',y>400);
    if(pb){const dh=document.documentElement.scrollHeight-window.innerHeight;pb.style.width=(y/dh*100)+'%';}
  },{passive:true});
  bt?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  document.getElementById('hamburger')?.addEventListener('click',()=>{
    document.getElementById('mobile-menu')?.classList.toggle('open');
  });
  document.querySelectorAll('#mobile-menu a').forEach(a=>a.addEventListener('click',()=>{
    document.getElementById('mobile-menu')?.classList.remove('open');
  }));
  // search
  const so=document.getElementById('search-overlay');
  const si=document.getElementById('search-input');
  const sr=document.getElementById('search-results');
  const openS=()=>{so?.classList.add('active');setTimeout(()=>si?.focus(),50);renderS('');};
  const closeS=()=>so?.classList.remove('active');
  document.getElementById('btn-search')?.addEventListener('click',openS);
  so?.addEventListener('click',e=>{if(e.target===so)closeS();});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();openS();}
    if(e.key==='Escape')closeS();
  });
  si?.addEventListener('input',()=>renderS(si.value));
  function renderS(q){
    const t=q.toLowerCase().trim();
    const hits=t?IDX.filter(r=>r.t.toLowerCase().includes(t)||r.s.toLowerCase().includes(t)):IDX.slice(0,8);
    sr.innerHTML=hits.map(r=>`<a href="${r.u}" class="search-result-item"><span class="res-icon">${r.i}</span><div><div class="res-title">${r.t}</div><div class="res-sub">${r.s}</div></div></a>`).join('')||'<div style="padding:1rem 1.25rem;color:var(--text-muted)">Aucun résultat.</div>';
  }
  // reveal
  const io=new IntersectionObserver(entries=>{
    entries.forEach((e,i)=>{
      if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*80);io.unobserve(e.target);}
    });
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  // active nav
  const cur=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('#navbar a,#mobile-menu a').forEach(a=>{
    if(a.getAttribute('href')===cur)a.classList.add('active');
  });
});
})();