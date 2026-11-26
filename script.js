let games={},favorites=new Set(readFavorites()),filter='all',query='',sort='alpha',list=false;
function readFavorites(){try{return JSON.parse(localStorage.getItem('moondriil-favorites')||'[]')}catch(e){return []}}
const $=s=>document.querySelector(s),grid=$('#gameGrid');
const genre=g=>{
 let x=(g.genre||'').toLowerCase();
 if(/stratégie|strategy|rts|gestion|grand strategy|4x|tactique|construction/.test(x))return'strategy';
 if(/rpg|jeu de rôle/.test(x))return'rpg';
 if(/simulation|sandbox|gestion/.test(x))return'simulation';
 if(/aventure narrative|narratif/.test(x))return'narrative';
 if(/action|aventure|infiltration|plateforme|monde ouvert/.test(x))return'action';
 return'other';
};
const year=g=>+(String(g.date||'').match(/\b(?:19|20)\d{2}\b/)||[0])[0];
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function favSave(){try{localStorage.setItem('moondriil-favorites',JSON.stringify([...favorites]))}catch(e){}$('.fav-count').textContent=favorites.size}
function render(){
 let a=Object.entries(games).filter(([n,g])=>
  (filter==='all'||(filter==='favorites'?favorites.has(n):genre(g)===filter)) &&
  [n,g.license,g.studio,g.creator,g.genre,g.date,g.description].join(' ').toLowerCase().includes(query)
 );
 if(sort==='alpha')a.sort((x,y)=>x[0].localeCompare(y[0],'fr'));
 if(sort==='date')a.sort((x,y)=>year(y[1])-year(x[1]));
 if(sort==='studio')a.sort((x,y)=>(x[1].studio||'').localeCompare(y[1].studio||''));
 $('#resultLabel').textContent=a.length+' jeu'+(a.length>1?'x':'')+' dans la sélection';
 $('#allCount').textContent=Object.keys(games).length;
 $('#emptyState').hidden=!!a.length;grid.hidden=!a.length;grid.classList.toggle('list',list);
 grid.innerHTML=a.map(([n,g],i)=>`<article class="game-card" data-name="${esc(n)}" tabindex="0"><div class="cover-wrap"><img loading="lazy" src="${esc(g.image)}" alt="Jaquette de ${esc(n)}"><span class="card-index">${String(i+1).padStart(2,'0')}</span><button class="heart ${favorites.has(n)?'saved':''}" data-fav="${esc(n)}" aria-label="Ajouter ${esc(n)} aux favoris">${favorites.has(n)?'♥':'♡'}</button><span class="card-category">${esc(g.genre||'JEU VIDÉO')}</span></div><div class="card-meta"><h3>${esc(n)}</h3><p>${esc(g.studio||g.license)}</p><span class="year">${esc(g.date)}</span></div></article>`).join('');
}
function openLibrary(category='all'){
 const section=$('#bibliotheque');
 if(!section)return;
 section.hidden=false;
 filter=category;
 query='';
 $('#searchInput').value='';
 $('#clearSearch').hidden=true;
 document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===category));
 document.querySelectorAll('.quick-category').forEach(b=>b.classList.toggle('is-current',b.dataset.homeFilter===category));
 render();
 section.scrollIntoView({behavior:'smooth',block:'start'});
}
function renderAvailability(g){
 const providers=[
  {name:'AnkerGames',url:'https://ankergames.net?utm_source=chatgpt.com',logo:'assets/site-logos/ankergames.png'},
  {name:'SteamUnlocked',url:'https://steamunlocked.org?utm_source=chatgpt.com',logo:'assets/site-logos/steamunlocked.png'},
  {name:'FileCR',url:'https://filecr.com/home/?utm_source=chatgpt.com',logo:'assets/site-logos/filecr.png'}
 ];
 const cards=providers.map(({name,url,logo})=>
  `<a class="availability-card is-linked" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir ${name} dans un nouvel onglet"><img class="availability-logo" src="${logo}" alt="" loading="lazy"><span class="availability-copy"><span class="availability-provider">${name}</span><span class="availability-status">Ouvrir le site <b>↗</b></span></span></a>`
 ).join('');
 return `<section class="detail-availability"><div class="detail-section-label"><span>03</span><b>DISPONIBLE</b><i></i></div><p class="availability-note">Accès aux sites des plateformes. La présence de chaque jeu doit être vérifiée directement sur leur catalogue.</p><div class="availability-grid">${cards}</div></section>`;
}
function openGame(n){
 let g=games[n];if(!g)return;
 const googleLink=g.wallpaperSearch||('https://www.google.com/search?tbm=isch&q='+encodeURIComponent(n+' game scenery wallpaper 4K'));
 const sourceLink=g.wallpaperSource||googleLink;
 const sourceText=g.wallpaperSource?'Ouvrir la source du visuel':'Trouver un fond sur Google Images';
 const details=[
  ['DATE DE SORTIE',g.date,'◷'],
  ['STUDIO',g.studio,'✧'],
  ['CRÉATION',g.creator,'✦'],
  ['DÉVELOPPEMENT',g.development,'⌁'],
  ['PLATEFORMES',g.support,'▣'],
  ['ÉDITIONS',g.remasters,'◇'],
  ['VENTES',g.sales,'↗'],
  ['PRIX',g.price,'¤']
 ];
 $('#modalContent').innerHTML=`
 <div class="detail-page">
  <section class="detail-hero">
   <img class="detail-backdrop" id="detailBackdrop" alt="" aria-hidden="true">
   <div class="detail-shade"></div>
   <div class="detail-topline"><span>✦ MOONDRIIL ARCHIVES</span><span>FICHE DE COLLECTION</span></div>
   <div class="detail-hero-main">
    <img class="detail-cover" src="${esc(g.image)}" alt="Jaquette de ${esc(n)}">
    <div class="detail-titleblock">
     <div class="detail-kicker">${esc(g.license||'JEU VIDÉO')}</div>
     <h2>${esc(n)}</h2>
     <div class="detail-subline"><span>${esc(g.genre||'')}</span><i></i><span>${esc(g.date||'Date inconnue')}</span></div>
     <div class="detail-image-links">
      <a class="detail-source" href="${esc(sourceLink)}" target="_blank" rel="noopener noreferrer">${sourceText} <b>↗</b></a>
      <a class="detail-google" href="${esc(googleLink)}" target="_blank" rel="noopener noreferrer">Autres images <b>↗</b></a>
     </div>
     <small class="detail-credit">${esc(g.wallpaperCredit||'Visuel de la collection')}</small>
    </div>
   </div>
   <div class="detail-hero-bottom"><span>UNE ŒUVRE · UN UNIVERS</span><span>✧</span></div>
  </section>
  <section class="detail-content">
   <section class="detail-description beam-hover" tabindex="0" aria-label="Description du jeu">
    <div class="description-overline"><span class="description-number">01</span><span class="description-category">LE RÉCIT · L'UNIVERS · L'EXPÉRIENCE</span><span class="description-star">✦</span></div>
    <div class="description-title-wrap">
     <span class="description-ornament">❝</span>
     <h3 class="description-title">Au cœur de <em>l'aventure</em></h3>
    </div>
    <p class="description-text">${esc(g.description||'Aucune description disponible pour le moment.')}</p>
    <div class="description-signature"><span></span><small>MOONDRIIL · CHRONIQUES VIDÉOLUDIQUES</small><span></span></div>
   </section>
   <div class="detail-data">
    <div class="detail-section-label"><span>02</span><b>FICHE TECHNIQUE</b><i></i></div>
    <div class="detail-grid">${details.map(([label,value,icon])=>`<div class="detail-tile"><span class="tile-icon">${icon}</span><div><small>${label}</small><strong>${esc(value||'Non renseigné')}</strong></div></div>`).join('')}</div>
   </div>
   ${renderAvailability(g)}
   <div class="detail-bottom-actions">
    <div><span class="detail-bottom-mark">✦</span><span>CONSERVÉ DANS LES ARCHIVES MOONDRIIL</span></div>
    <button class="modal-fav" id="modalFav">${favorites.has(n)?'♥  Retirer des favoris':'♡  Ajouter aux favoris'}</button>
   </div>
  </section>
 </div>`;
 const backdrop=$('#detailBackdrop');
 backdrop.src=g.wallpaper||g.image;
 backdrop.onerror=()=>{backdrop.onerror=null;backdrop.src=g.image};
 $('#modalFav').onclick=()=>{toggle(n);openGame(n)};
 $('#modal').hidden=false;document.body.style.overflow='hidden';
}function close(){ $('#modal').hidden=true;document.body.style.overflow=''}function toggle(n){favorites.has(n)?favorites.delete(n):favorites.add(n);favSave();render()}function init(){try{games=window.MOONDRIIL_GAMES||{};if(!Object.keys(games).length)throw new Error('Catalogue vide');let studios=new Set(Object.values(games).map(g=>g.studio).filter(Boolean));$('#totalGames').textContent=Object.keys(games).length;const homeGameCount=$('#homeGameCount');if(homeGameCount)homeGameCount.textContent=Object.keys(games).length;$('#studioCount').textContent=studios.size;$('#genreCount').textContent=new Set(Object.values(games).map(genre)).size;favSave();render()}catch(e){grid.innerHTML='<p>Impossible de charger les archives : le catalogue intégré est indisponible.</p>';console.error(e)}}grid.onclick=e=>{let b=e.target.closest('[data-fav]');if(b){e.stopPropagation();toggle(b.dataset.fav);return}let c=e.target.closest('[data-name]');if(c)openGame(c.dataset.name)};grid.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.name)openGame(e.target.dataset.name)};document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;document.querySelectorAll('.quick-category').forEach(x=>x.classList.toggle('is-current',x.dataset.homeFilter===filter));render()});document.querySelectorAll('[data-home-filter]').forEach(b=>b.onclick=()=>openLibrary(b.dataset.homeFilter));document.querySelectorAll('[data-open-library]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openLibrary('all')}));$('#searchInput').oninput=e=>{query=e.target.value.toLowerCase().trim();$('#clearSearch').hidden=!e.target.value;render()};$('#clearSearch').onclick=()=>{$('#searchInput').value='';query='';$('#clearSearch').hidden=true;render();$('#searchInput').focus()};$('#sortSelect').onchange=e=>{sort=e.target.value;render()};$('#gridView').onclick=()=>{list=false;$('#gridView').classList.add('selected');$('#listView').classList.remove('selected');render()};$('#listView').onclick=()=>{list=true;$('#listView').classList.add('selected');$('#gridView').classList.remove('selected');render()};$('#favoritesShortcut').onclick=()=>openLibrary('favorites');$('#resetFilters').onclick=()=>{filter='all';query='';$('#searchInput').value='';$('#clearSearch').hidden=true;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));document.querySelectorAll('.quick-category').forEach(x=>x.classList.toggle('is-current',x.dataset.homeFilter==='all'));render()};$('#closeModal').onclick=close;$('#modal').onclick=e=>{if(e.target.id==='modal')close()};document.onkeydown=e=>{if(e.key==='Escape')close();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchInput').focus()}};$('#studioExplore').onclick=()=>{let names=[...new Set(Object.values(games).map(g=>g.studio).filter(Boolean))].sort();$('#modalContent').innerHTML=`<div class="studio-list"><div class="eyebrow">✦ LES CRÉATEURS</div><h2>Studios & éditeurs</h2><p>${names.length} studios et éditeurs présents dans le catalogue. Sélectionnez un nom pour retrouver leurs jeux.</p><div class="studio-chips">${names.map(n=>`<button data-studio="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`;$('#modal').hidden=false;document.body.style.overflow='hidden';document.querySelectorAll('[data-studio]').forEach(b=>b.onclick=()=>{close();filter='all';query=b.dataset.studio.toLowerCase();$('#searchInput').value=b.dataset.studio;$('#clearSearch').hidden=false;render();$('#bibliotheque').scrollIntoView({behavior:'smooth'})})};init();
const featuredGameButton = $('#featuredGame');
if (featuredGameButton) featuredGameButton.onclick = () => openGame('Grand Theft Auto VI');
