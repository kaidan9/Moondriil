/* Compense la largeur éventuelle de la barre verticale pour les sections pleine largeur. */
(() => {
  const updateViewportGutter = () => {
    const halfGutter = Math.max(0, (window.innerWidth - document.documentElement.clientWidth) / 2);
    document.documentElement.style.setProperty('--scrollbar-gutter-half', `${halfGutter}px`);
  };
  updateViewportGutter();
  window.addEventListener('resize', updateViewportGutter, { passive: true });
})();

const SUPPORTED_LANGUAGES = ['fr','en','ko','ja','ru','zh','no','ar','pl','cs','it','el','tr','gcf','hi','pt','vi','ga','gd','cy','bm'];
const LOCALE_TAGS = {fr:'fr-FR',en:'en-GB',ko:'ko-KR',ja:'ja-JP',ru:'ru-RU',zh:'zh-CN',no:'nb-NO',ar:'ar',pl:'pl-PL',cs:'cs-CZ',it:'it-IT',el:'el-GR',tr:'tr-TR',gcf:'fr-FR',hi:'hi-IN',pt:'pt-PT',vi:'vi-VN',ga:'ga-IE',gd:'gd-GB',cy:'cy-GB',bm:'bm-ML'};
let games = {};
let favorites = new Set(readFavorites());
let filter = 'all', query = '', sort = 'alpha', list = false;
let language = readLanguage();
let activeGame = null;
let modalMode = null;
let visitCounterValue = null;

function readFavorites() {
  try { return JSON.parse(localStorage.getItem('moondriil-favorites') || '[]'); }
  catch (e) { return []; }
}
function readLanguage() {
  try { const saved = localStorage.getItem('moondriil-language'); return SUPPORTED_LANGUAGES.includes(saved) ? saved : 'fr'; }
  catch (e) { return 'fr'; }
}
const $ = s => document.querySelector(s);
const grid = $('#gameGrid');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isEnglish = () => language === 'en';

const ui = {
  fr: {
    home:'Accueil', library:'Bibliothèque', projects:'Projets', donate:'Don', chooseLanguage:'Choisir la langue',
    brand:'ARCHIVES VIDÉOLUDIQUES', special:'DOSSIER SPÉCIAL', available:'DISPONIBLE MAINTENANT',
    heroText:'Vice City vous attend. Plongez dans l’univers de Jason et Lucia, entre néons, soleil brûlant et secrets de Leonida.',
    pcProject:'PROJET POUR PC',
    exploreGta:'Explorer GTA VI', viewProjects:'Voir les projets', edition:'L’ÉDITION MOONDRIIL', discover:'DÉCOUVRIR LES PROJETS',
    specialLocation:'UNE ÉDITION SPÉCIALE MOONDRIIL', projectsEyebrow:'L’UNIVERS DE GTA VI, AU-DELÀ DU JEU',
    projectsTitle:'Dix projets. <em>Une même passion.</em>',
    projectsIntro:'Découvrez dix initiatives indépendantes autour de GTA VI, de ses outils et de son éventuel partage sur PC.',
    active:'ACTIF', out:'OUT', independent:'PROJET INDÉPENDANT', communityGame:'COMMUNAUTÉ · JEU VIDÉO', cyberNetwork:'CYBERLEEK NETWORK',
    cyberDesc:'Une initiative communautaire qui prend position contre certaines pratiques de l’industrie du jeu vidéo. Son site publie également des annonces concernant des builds GTA VI pour PC.',
    warning:'Point de vigilance', cyberWarning:'Le site affiche des offres payantes et un système de contact lié aux cryptomonnaies. Leur authenticité n’est pas vérifiée par Moondriil ; vérifie toute offre avant paiement ou téléchargement.',
    visitSite:'EXPLORER LE SITE', visitCyber:'Visiter CyberLeek', experimental:'OUTIL EXPÉRIMENTAL', xboxWindows:'XBOX SERIES · WINDOWS', xcl:'XSEMU · XCL',
    xsemuDesc:'Un outil expérimental qui cherche à lancer sous Windows des titres Xbox Series X|S (GDK), grâce à la couche de compatibilité XCL et à la traduction graphique vers Direct3D 12.',
    know:'À savoir', xsemuNote:'Le dépôt prévient que le logiciel reste expérimental : plantages, fonctions manquantes et erreurs de rendu sont possibles. Aucune compatibilité spécifique avec GTA VI n’est garantie.',
    officialSite:'SITE OFFICIEL', visitZortos:'Visiter Zortos.me', communityTracking:'SUIVI COMMUNAUTAIRE', portEmuPc:'PORTAGE · ÉMULATION · PC', portwatchMini:'PORTWATCH VI',
    portDesc:'Un tableau de suivi qui recense et compare les tentatives de recompilation, d’émulation ou de portage de GTA VI vers PC. Les projets publics sont classés selon leur progression, des premières bases jusqu’à une version jouable.',
    portNote:'PortWatch indique actuellement que GTA VI ne tourne pas encore sur PC. Les builds privés sont présentés séparément, sans classement public.',
    followProgress:'SUIVRE LES AVANCÉES', explorePortwatch:'Explorer PortWatch VI', openSource:'OPEN SOURCE', recompilation:'RECOMPILATION · PC', leonidaMini:'LEONIDA RECOMP',
    leonidaDesc:'Un projet open source qui vise à recompiler GTA VI pour une exécution native sur PC, à partir de sa propre copie du jeu.',
    projectState:'État du projet', leonidaNote:'Le site précisait que le jeu ne démarrait pas encore et ne proposait pas d’installateur ni de téléchargement prêt à jouer.',
    victoryType:'RECOMPILATION STATIQUE', victoryKicker:'GTA VI · WINDOWS', victoryMini:'DIRECT3D 12 · XBOX SERIES', victoryDesc:'VIctory cherche à exécuter nativement sous Windows la version Xbox Series X|S de GTA VI, en conservant le code x86-64 du jeu et en recréant les services système et graphiques nécessaires.', victoryNote:'Le jeu démarre, affiche ses menus et atteint le prologue. Au 25 novembre 2026, le monde tourne autour de 1 image/s : le projet ne se considère pas encore jouable.',
    xclType:'COUCHE DE COMPATIBILITÉ', xclKicker:'XBOX SERIES · WINDOWS', xclMini:'GDK · DXIL · RDNA2', xclDesc:'Une couche de compatibilité qui vise à exécuter sous Windows des jeux Xbox Series X|S (GDK). Elle réimplémente les bibliothèques système de la console et traduit les shaders RDNA2 vers HLSL/DXIL, sans émulation CPU.', xclNote:'Le dépôt documente plusieurs jeux Xbox et des essais sur un titre récent, sans nommer explicitement GTA VI dans son tableau de compatibilité. Sa compatibilité avec GTA VI reste donc à confirmer.',
    anyxboxxType:'ÉMULATION EXPÉRIMENTALE', anyxboxxKicker:'GTA VI · WINDOWS', anyxboxxMini:'XBOX SERIES X · FORK VICTORY', anyxboxxDesc:'Un prototype d’émulateur Xbox Series X spécialisé sur GTA VI. Il s’appuie sur une branche de VIctory et développe les fonctions système, le runtime GDK et la traduction graphique nécessaires au jeu.', anyxboxxNote:'Le README mesure environ 14 FPS dans le monde sur RTX 4070 SUPER (25 novembre 2026). Des éléments graphiques manquent encore et le ray tracing est désactivé ; le jeu n’est pas considéré comme jouable.',
    leonidaLegacyType:'RECOMPILATION STATIQUE', leonidaLegacyKicker:'GTA VI · WINDOWS', leonidaLegacyMini:'VULKAN · SPIR-V', leonidaLegacyDesc:'Une continuation communautaire de Project Leonida qui vise à recompiler statiquement la version Xbox de GTA VI pour Windows, avec traduction des shaders RDNA2 vers SPIR-V et Vulkan.', leonidaLegacyNote:'Projet encore précoce : les 26 503 shaders sont traduits, mais le jeu ne démarre pas encore. Le runtime et la couche D3D12 vers Vulkan restent en développement.',
    tuxboxType:'COUCHE DE COMPATIBILITÉ', tuxboxKicker:'LINUX · WINDOWS', tuxboxMini:'PROTON · DIRECT3D 12', tuxboxDesc:'Une couche de compatibilité native-first pour les jeux Xbox Series X|S sur Linux et Windows. Sous Linux, GTA VI atteint l’introduction de l’histoire, mais le projet reste expérimental.', tuxboxNote:'Le README indique qu’aucun jeu commercial n’est encore jouable et que la première cinématique de GTA VI ne s’affiche pas encore.',
    fiveStarType:'PRÉ-PORTAGE PC', fiveStarKicker:'GTA VI · WINDOWS', fiveStarMini:'C# · .NET 10 · D3D12', fiveStarDesc:'Un projet de pré-portage natif de GTA VI depuis la version Xbox Series vers Windows. Il prépare les formats, le chargement du jeu, le traitement des archives et la traduction des shaders.', fiveStarNote:'Le jeu ne tourne pas encore. Le dépôt rapporte le démarrage de l’exécutable, les écrans de première configuration et les menus, mais le chargement du monde reste bloqué.',
    githubRepo:'DÉPÔT GITHUB', openVictory:'Voir VIctory sur GitHub', openXcl:'Voir XCL sur GitHub', openAnyXboxX:'Voir AnyXboxX sur GitHub', openLeonidaLegacy:'Voir Leonida Legacy sur GitHub', openTuxBox:'Voir TuxBox sur GitHub', openFiveStar:'Voir Five Star Recomp sur GitHub',
    linkStatus:'STATUT DU LIEN', projectSelection:'MOONDRIIL ✦ SÉLECTION DE PROJETS INDÉPENDANTS',
    authorResponsibility:'LES INITIATIVES RESTENT SOUS LA RESPONSABILITÉ DE LEURS AUTEURS',
    legalWarningLabel:'AVERTISSEMENT',
    legalWarningTitle:'Téléchargements et installations : responsabilité de chacun',
    legalWarningText:'Moondriil n’héberge ni ne distribue les fichiers proposés par les sites tiers. Le site fournit uniquement des liens ou des indications permettant d’accéder à des projets et à des contenus éventuellement gratuits. Toute consultation, tout téléchargement et toute installation s’effectuent sous votre entière responsabilité. Moondriil ne saurait être tenu responsable des virus, logiciels malveillants, pertes de données ou dommages pouvant résulter de ces contenus.',
    beyondGta:'AU-DELÀ DE GTA VI', homeLibraryTitle:'Les archives <em>Moondriil.</em>',
    homeLibraryText:'Une collection personnelle de jeux vidéo, classés et documentés pour retrouver facilement les univers, les studios et les œuvres qui comptent.',
    completeCollection:'COLLECTION COMPLÈTE', exploreLibrary:'Explorer la bibliothèque', browseUniverse:'PARCOURIR PAR UNIVERS',
    strategy:'Stratégie', action:'Action & aventure', rpg:'RPG', simulation:'Simulation', narrative:'Narratif', other:'Autres',
    gamesListed:'JEUX RÉPERTORIÉS DANS LES ARCHIVES', listed:'JEUX RÉPERTORIÉS', studios:'STUDIOS & ÉDITEURS', universes:'UNIVERS À DÉCOUVRIR',
    catalog:'LE CATALOGUE', libraryTitle:'La bibliothèque', searchPlaceholder:'Titre, univers, studio, genre…', clearSearch:'Effacer la recherche',
    alpha:'Ordre alphabétique', dateSort:'Date de sortie', studioSort:'Studio', browseCategory:'PARCOURIR PAR CATÉGORIE',
    categoryHint:'Choisissez un univers pour affiner la collection', all:'Tout', favorites:'Favoris', rolePlaying:'Jeux de rôle · RPG',
    simulationManagement:'Simulation & gestion', narrativeAdventure:'Aventure narrative', selectedWorks:'œuvres dans la sélection',
    noResults:'Aucun résultat dans ces archives', noResultsHint:'Essayez un autre terme ou une autre catégorie.', reset:'Réinitialiser les filtres',
    beyondGames:'AU-DELÀ DES JEUX', exploreTitle:'Les coulisses<br/><em>de la création.</em>',
    exploreText:'Un jeu est aussi le fruit d’un studio, d’une vision et d’une époque. Explorez les acteurs qui façonnent ces mondes.',
    collection:'COLLECTION', studiosPublishers:'Studios & éditeurs', studioText:'Retrouvez les créateurs et les maisons derrière vos univers favoris.',
    browseStudios:'Parcourir les studios', spirit:'L’ESPRIT MOONDRIIL', aboutTitle:'Un catalogue, mille horizons.',
    aboutText:'Moondriil est une collection personnelle consacrée au patrimoine vidéoludique. Un espace pour classer, documenter et retrouver les jeux qui marquent notre imaginaire.',
    projectWord:'Projet', footerProjects:'GRAND THEFT AUTO VI · PROJETS INDÉPENDANTS', supportSites:'♡ Soutenir les deux sites', backTop:'Retour en haut ↑',
    resultSuffix:'dans la sélection', videoGame:'JEU VIDÉO',
    clear:'Effacer la recherche', cover:'Jaquette de', addFavorite:'Ajouter aux favoris', removeFavorite:'Retirer des favoris',
    availableSection:'DISPONIBLE', availabilityNote:'Accès aux sites des plateformes. La présence de chaque jeu doit être vérifiée directement sur leur catalogue.',
    openSite:'Ouvrir le site', collectionSheet:'FICHE DE COLLECTION', unknownDate:'Date inconnue', visualSource:'Ouvrir la source du visuel',
    findWallpaper:'Trouver un fond sur Google Images', otherImages:'Autres images', collectionVisual:'Visuel de la collection',
    oneWork:'UNE ŒUVRE · UN UNIVERS', storyUniverse:'LE RÉCIT · L’UNIVERS · L’EXPÉRIENCE',
    descriptionTitle:'Au cœur de <em>l’aventure</em>', noDescription:'Aucune description disponible pour le moment.',
    technicalSheet:'FICHE TECHNIQUE', releaseDate:'DATE DE SORTIE', studio:'STUDIO', creation:'CRÉATION', development:'DÉVELOPPEMENT',
    platforms:'PLATEFORMES', editions:'ÉDITIONS', sales:'VENTES', price:'PRIX', notProvided:'Non renseigné',
    chronicles:'MOONDRIIL · CHRONIQUES VIDÉOLUDIQUES', preserved:'CONSERVÉ DANS LES ARCHIVES MOONDRIIL',
    creators:'✦ LES CRÉATEURS', studiosInCatalog:'studios et éditeurs présents dans le catalogue. Sélectionnez un nom pour retrouver leurs jeux.',
    unavailableCatalog:'Impossible de charger les archives : le catalogue intégré est indisponible.',
    ariaHome:'Moondriil, accueil', ariaCollection:'Description du jeu', switchToEnglish:'Switch to English'
  },
  en: {
    home:'Home', library:'Library', projects:'Projects', donate:'Donate', chooseLanguage:'Choose language',
    brand:'VIDEO GAME ARCHIVES', special:'SPECIAL FEATURE', available:'AVAILABLE NOW',
    heroText:'Vice City is waiting. Step into Jason and Lucia’s world, where neon lights, blazing sunshine and Leonida’s secrets collide.',
    pcProject:'PC PROJECT',
    exploreGta:'Explore GTA VI', viewProjects:'Explore projects', edition:'THE MOONDRIIL EDITION', discover:'DISCOVER THE PROJECTS',
    specialLocation:'A MOONDRIIL SPECIAL EDITION', projectsEyebrow:'THE WORLD OF GTA VI, BEYOND THE GAME',
    projectsTitle:'Ten projects. <em>One shared passion.</em>',
    projectsIntro:'Explore ten independent initiatives around GTA VI, its tools and possible PC availability.',
    active:'ACTIVE', out:'OUT', independent:'INDEPENDENT PROJECT', communityGame:'COMMUNITY · VIDEO GAMES', cyberNetwork:'CYBERLEEK NETWORK',
    cyberDesc:'A community initiative that takes a stand against certain practices in the video game industry. Its website also publishes announcements about GTA VI PC builds.',
    warning:'PLEASE NOTE', cyberWarning:'The website lists paid offers and a cryptocurrency-related contact system. Moondriil has not verified their authenticity; check every offer carefully before paying or downloading anything.',
    visitSite:'EXPLORE THE WEBSITE', visitCyber:'Visit CyberLeek', experimental:'EXPERIMENTAL TOOL', xboxWindows:'XBOX SERIES · WINDOWS', xcl:'XSEMU · XCL',
    xsemuDesc:'An experimental tool aiming to run Xbox Series X|S (GDK) titles on Windows through the XCL compatibility layer and graphics translation to Direct3D 12.',
    know:'GOOD TO KNOW', xsemuNote:'The repository warns that the software is still experimental: crashes, missing features and rendering errors may occur. No specific compatibility with GTA VI is guaranteed.',
    officialSite:'OFFICIAL WEBSITE', visitZortos:'Visit Zortos.me', communityTracking:'COMMUNITY TRACKING', portEmuPc:'PORTING · EMULATION · PC', portwatchMini:'PORTWATCH VI',
    portDesc:'A tracking dashboard that lists and compares GTA VI recompilation, emulation and PC-porting attempts. Public projects are ranked by progress, from early groundwork to a playable build.',
    portNote:'PortWatch currently indicates that GTA VI does not run on PC yet. Private builds are shown separately and are not included in the public ranking.',
    followProgress:'TRACK PROGRESS', explorePortwatch:'Explore PortWatch VI', openSource:'OPEN SOURCE', recompilation:'RECOMPILATION · PC', leonidaMini:'LEONIDA RECOMP',
    leonidaDesc:'An open-source project aiming to recompile GTA VI for native execution on PC, using the user’s own copy of the game.',
    projectState:'PROJECT STATUS', leonidaNote:'The website stated that the game did not start yet and offered neither an installer nor a ready-to-play download.',
    victoryType:'STATIC RECOMPILATION', victoryKicker:'GTA VI · WINDOWS', victoryMini:'DIRECT3D 12 · XBOX SERIES', victoryDesc:'VIctory aims to run the Xbox Series X|S version of GTA VI natively on Windows, keeping the game’s x86-64 code and rebuilding the required system and graphics services.', victoryNote:'The game boots, displays its menus and reaches the prologue. As of November 25, 2026, the world runs at around 1 frame per second; the project is not considered playable yet.',
    xclType:'COMPATIBILITY LAYER', xclKicker:'XBOX SERIES · WINDOWS', xclMini:'GDK · DXIL · RDNA2', xclDesc:'A compatibility layer designed to run Xbox Series X|S (GDK) games on Windows. It reimplements the console’s system libraries and translates RDNA2 shaders to HLSL/DXIL, without CPU emulation.', xclNote:'The repository documents several Xbox games and tests on a recent title, but does not explicitly name GTA VI in its compatibility table. Specific GTA VI compatibility therefore remains unconfirmed.',
    anyxboxxType:'EXPERIMENTAL EMULATION', anyxboxxKicker:'GTA VI · WINDOWS', anyxboxxMini:'XBOX SERIES X · VICTORY FORK', anyxboxxDesc:'An Xbox Series X emulator prototype focused on GTA VI. It builds on a VIctory branch and develops the system functions, GDK runtime and graphics translation required by the game.', anyxboxxNote:'The README reports around 14 FPS in the open world on an RTX 4070 SUPER (November 25, 2026). Some graphics are still missing and ray tracing is disabled; the game is not considered playable.',
    leonidaLegacyType:'STATIC RECOMPILATION', leonidaLegacyKicker:'GTA VI · WINDOWS', leonidaLegacyMini:'VULKAN · SPIR-V', leonidaLegacyDesc:'A community-driven continuation of Project Leonida that aims to statically recompile the Xbox version of GTA VI for Windows, translating RDNA2 shaders to SPIR-V and Vulkan.', leonidaLegacyNote:'Still an early project: all 26,503 shaders are translated, but the game does not boot yet. The runtime and D3D12-to-Vulkan layer remain in development.',
    tuxboxType:'COMPATIBILITY LAYER', tuxboxKicker:'LINUX · WINDOWS', tuxboxMini:'PROTON · DIRECT3D 12', tuxboxDesc:'A native-first compatibility layer for Xbox Series X|S games on Linux and Windows. On Linux, GTA VI reaches the story introduction, but the project remains experimental.', tuxboxNote:'The README says no retail game is playable yet, and GTA VI’s first cutscene is not displayed so far.',
    fiveStarType:'PC PORT PRE-WORK', fiveStarKicker:'GTA VI · WINDOWS', fiveStarMini:'C# · .NET 10 · D3D12', fiveStarDesc:'A pre-port project aiming to run the Xbox Series version of GTA VI natively on Windows. It prepares file formats, game loading, archive handling and shader translation.', fiveStarNote:'The game does not run yet. The repository reports that the executable starts and displays first-run screens and menus, but loading into the world is still blocked.',
    githubRepo:'GITHUB REPOSITORY', openVictory:'View VIctory on GitHub', openXcl:'View XCL on GitHub', openAnyXboxX:'View AnyXboxX on GitHub', openLeonidaLegacy:'View Leonida Legacy on GitHub', openTuxBox:'View TuxBox on GitHub', openFiveStar:'View Five Star Recomp on GitHub',
    linkStatus:'LINK STATUS', projectSelection:'MOONDRIIL ✦ INDEPENDENT PROJECT SELECTION',
    authorResponsibility:'EACH INITIATIVE REMAINS THE RESPONSIBILITY OF ITS AUTHORS',
    legalWarningLabel:'DISCLAIMER',
    legalWarningTitle:'Downloads and installations: each visitor is responsible',
    legalWarningText:'Moondriil does not host or distribute files provided by third-party websites. This site only provides links or pointers to projects and content that may be available for free. Visiting, downloading and installing any linked content is entirely your responsibility. Moondriil cannot be held responsible for viruses, malware, data loss or damage that may result from such content.',
    beyondGta:'BEYOND GTA VI', homeLibraryTitle:'The <em>Moondriil</em> archives.',
    homeLibraryText:'A personal video game collection, carefully catalogued and documented to help you rediscover the worlds, studios and works that matter.',
    completeCollection:'FULL COLLECTION', exploreLibrary:'Explore the library', browseUniverse:'BROWSE BY UNIVERSE',
    strategy:'Strategy', action:'Action & adventure', rpg:'RPG', simulation:'Simulation', narrative:'Narrative', other:'Other',
    gamesListed:'GAMES CATALOGUED IN THE ARCHIVES', listed:'CATALOGUED GAMES', studios:'STUDIOS & PUBLISHERS', universes:'WORLDS TO DISCOVER',
    catalog:'THE CATALOGUE', libraryTitle:'The library', searchPlaceholder:'Title, universe, studio, genre…', clearSearch:'Clear search',
    alpha:'Alphabetical order', dateSort:'Release date', studioSort:'Studio', browseCategory:'BROWSE BY CATEGORY',
    categoryHint:'Choose a universe to narrow down the collection', all:'All', favorites:'Favorites', rolePlaying:'Role-playing · RPG',
    simulationManagement:'Simulation & management', narrativeAdventure:'Narrative adventure', selectedWorks:'titles in this selection',
    noResults:'No results in these archives', noResultsHint:'Try another search term or category.', reset:'Reset filters',
    beyondGames:'BEYOND THE GAMES', exploreTitle:'Behind the scenes<br/><em>of creation.</em>',
    exploreText:'Every game is also the work of a studio, a vision and an era. Meet the people and teams shaping these worlds.',
    collection:'COLLECTION', studiosPublishers:'Studios & publishers', studioText:'Meet the creators and publishers behind your favourite worlds.',
    browseStudios:'Browse studios', spirit:'THE MOONDRIIL SPIRIT', aboutTitle:'One catalogue, endless horizons.',
    aboutText:'Moondriil is a personal collection dedicated to video game heritage: a place to catalogue, document and revisit the games that shape our imagination.',
    projectWord:'Project', footerProjects:'GRAND THEFT AUTO VI · INDEPENDENT PROJECTS', supportSites:'♡ Support both websites', backTop:'Back to top ↑',
    resultSuffix:'in this selection', videoGame:'VIDEO GAME',
    clear:'Clear search', cover:'Cover art for', addFavorite:'Add to favorites', removeFavorite:'Remove from favorites',
    availableSection:'AVAILABILITY', availabilityNote:'Links to platform websites. Check each platform’s catalogue directly to confirm whether a game is available.',
    openSite:'Visit website', collectionSheet:'COLLECTION PROFILE', unknownDate:'Unknown release date', visualSource:'Open image source',
    findWallpaper:'Find wallpaper on Google Images', otherImages:'More images', collectionVisual:'Collection artwork',
    oneWork:'ONE GAME · ONE WORLD', storyUniverse:'STORY · WORLD · EXPERIENCE',
    descriptionTitle:'At the heart of <em>the adventure</em>', noDescription:'No description is available yet.',
    technicalSheet:'GAME DETAILS', releaseDate:'RELEASE DATE', studio:'STUDIO', creation:'CREATED BY', development:'DEVELOPMENT',
    platforms:'PLATFORMS', editions:'EDITIONS', sales:'SALES', price:'PRICE', notProvided:'Not provided',
    chronicles:'MOONDRIIL · VIDEO GAME CHRONICLES', preserved:'PRESERVED IN THE MOONDRIIL ARCHIVES',
    creators:'✦ THE CREATORS', studiosInCatalog:'studios and publishers are featured in the catalogue. Select a name to find their games.',
    unavailableCatalog:'Unable to load the archives: the built-in catalogue is unavailable.',
    ariaHome:'Moondriil, home', ariaCollection:'Game description', switchToEnglish:'Passer en français'
  }
};
const t = key => (window.MOONDRIIL_I18N && window.MOONDRIIL_I18N[language] && window.MOONDRIIL_I18N[language][key]) || (ui[language] && ui[language][key]) || (ui.en && ui.en[key]) || key;

const LANGUAGE_OPTIONS = [
  {code:'fr',flagSrc:'assets/flags/fr.png',short:'FR',name:'Français'},
  {code:'en',flagSrc:'assets/flags/en.png',short:'EN',name:'English'},
  {code:'ko',flagSrc:'assets/flags/ko.png',short:'KO',name:'한국어'},
  {code:'ja',flagSrc:'assets/flags/ja.png',short:'JA',name:'日本語'},
  {code:'ru',flagSrc:'assets/flags/ru.png',short:'RU',name:'Русский'},
  {code:'zh',flagSrc:'assets/flags/zh.png',short:'ZH',name:'中文'},
  {code:'no',flagSrc:'assets/flags/no.png',short:'NO',name:'Norsk'},
  {code:'ar',flagSrc:'assets/flags/ar.png',short:'AR',name:'العربية'},
  {code:'pl',flagSrc:'assets/flags/pl.png',short:'PL',name:'Polski'},
  {code:'cs',flagSrc:'assets/flags/cs.png',short:'CS',name:'Čeština'},
  {code:'it',flagSrc:'assets/flags/it.png',short:'IT',name:'Italiano'},
  {code:'el',flagSrc:'assets/flags/el.png',short:'EL',name:'Ελληνικά'},
  {code:'tr',flagSrc:'assets/flags/tr.png',short:'TR',name:'Türkçe'},
  {code:'gcf',flagSrc:'assets/flags/gcf.png',short:'GCF',name:'Kréyòl Gwadloup'},
  {code:'hi',flagSrc:'assets/flags/hi.png',short:'HI',name:'हिन्दी'},
  {code:'pt',flagSrc:'assets/flags/pt.png',short:'PT',name:'Português'},
  {code:'vi',flagSrc:'assets/flags/vi.png',short:'VI',name:'Tiếng Việt'},
  {code:'ga',flagSrc:'assets/flags/ga.png',short:'GA',name:'Gaeilge'},
  {code:'gd',flagSrc:'assets/flags/gd.png',short:'GD',name:'Gàidhlig'},
  {code:'cy',flagSrc:'assets/flags/cy.png',short:'CY',name:'Cymraeg'},
  {code:'bm',flagSrc:'assets/flags/bm.png',short:'BM',name:'Bamanankan'}
];
function syncLanguageButton() {
  const button = $('#languageToggle');
  const option = LANGUAGE_OPTIONS.find(item => item.code === language) || LANGUAGE_OPTIONS[0];
  if (!button) return;
  button.innerHTML = `<span class="language-current-flag" aria-hidden="true"><img src="${option.flagSrc}" alt=""></span><span class="language-current-label">${option.short}</span><span class="language-current-chevron" aria-hidden="true">⌄</span>`;
  button.setAttribute('aria-label', `${t('chooseLanguage')}: ${option.name}`);
  button.setAttribute('title', `${t('chooseLanguage')}: ${option.name}`);
}
function openLanguagePicker() {
  const subtitle = ({
    fr:'Choisissez la langue d’affichage de Moondriil.', en:'Choose the display language for Moondriil.',
    ko:'Moondriil에서 사용할 언어를 선택하세요.', ja:'Moondriilの表示言語を選択してください。',
    ru:'Выберите язык интерфейса Moondriil.', zh:'选择 Moondriil 的显示语言。',
    no:'Velg visningsspråk for Moondriil.', ar:'اختر لغة عرض موقع Moondriil.',
    pl:'Wybierz język wyświetlania Moondriil.', cs:'Vyberte jazyk zobrazení Moondriil.',
    it:'Scegli la lingua di visualizzazione di Moondriil.', el:'Επιλέξτε τη γλώσσα εμφάνισης του Moondriil.',
    tr:'Moondriil görüntüleme dilini seçin.', gcf:'Chwazi lang pou afiché Moondriil.', hi:'Moondriil की प्रदर्शन भाषा चुनें।'
  })[language] || (window.MOONDRIIL_LANGUAGE_SUBTITLES && window.MOONDRIIL_LANGUAGE_SUBTITLES[language]) || 'Choose the display language.';
  modalMode = 'languages';
  activeGame = null;
  $('#modalContent').innerHTML = `
    <section class="language-dialog" dir="${language==='ar'?'rtl':'ltr'}">
      <div class="language-dialog-kicker">✦ MOONDRIIL · LANGUES</div>
      <h2>${esc(t('chooseLanguage'))}</h2>
      <p>${esc(subtitle)}</p>
      <div class="language-options-grid">
        ${LANGUAGE_OPTIONS.map(item => `<button type="button" class="language-option ${item.code===language?'is-selected':''}" data-language-choice="${item.code}" aria-pressed="${item.code===language?'true':'false'}"><span class="language-option-flag" aria-hidden="true"><img src="${item.flagSrc}" alt="" loading="lazy"></span><span class="language-option-copy"><strong>${esc(item.name)}</strong><small>${item.short}</small></span>${item.code===language?'<i aria-hidden="true">✓</i>':''}</button>`).join('')}
      </div>
      <div class="language-dialog-foot"><span>${({fr:'21 LANGUES',en:'21 LANGUAGES',ko:'21개 언어',ja:'21言語',ru:'21 ЯЗЫКОВ',zh:'21 种语言',no:'21 SPRÅK',ar:'21 لغة',pl:'21 JĘZYKÓW',cs:'21 JAZYKŮ',it:'21 LINGUE',el:'21 ΓΛΩΣΣΕΣ',tr:'21 DİL',gcf:'21 LANG',hi:'21 भाषाएँ',pt:'21 IDIOMAS',vi:'21 NGÔN NGỮ',ga:'21 TEANGA',gd:'21 CÀNAN',cy:'21 IAITH',bm:'KANW 21'})[language] || '21 LANGUAGES'}</span><span>MOONDRIIL ✦ KAIDAN</span></div>
    </section>`;
  $('#modal').hidden = false;
  $('#languageToggle').setAttribute('aria-expanded','true');
  document.body.style.overflow = 'hidden';
  document.querySelectorAll('[data-language-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const next = button.dataset.languageChoice;
      close();
      setLanguage(next);
    });
  });
  const selected = document.querySelector('[data-language-choice="'+language+'"]');
  if (selected) selected.focus({preventScroll:true});
}

const genreTranslations = [
  ['AVENTURE NARRATIVE','NARRATIVE ADVENTURE'],['SIMULATION DE VIE','LIFE SIMULATION'],['JAPON MÉDIÉVAL','MEDIEVAL JAPAN'],
  ['CHINE ANCIENNE','ANCIENT CHINA'],['ACTION-RPG','ACTION RPG'],['TOUR PAR TOUR','TURN-BASED'],['MONDE OUVERT','OPEN WORLD'],
  ['ISOMÉTRIQUE','ISOMETRIC'],['NAPOLÉONIEN','NAPOLEONIC'],['HISTORIQUE','HISTORICAL'],['PIRATERIE','PIRACY'],
  ['MULTIJOUEUR ASYMÉTRIQUE','ASYMMETRIC MULTIPLAYER'],['CONSTRUCTION DE VILLES','CITY BUILDING'],['HORREUR','HORROR'],['SURVIE','SURVIVAL'],['GESTION','MANAGEMENT'],['INFILTRATION','STEALTH'],['POLICIER','CRIME'],['CONSTRUCTION','BUILDING'],['ANTIQUITÉ','ANTIQUITY'],
  ['MÉDIÉVALE','MEDIEVAL'],['MÉDIÉVAL','MEDIEVAL'],['STRATÉGIE','STRATEGY'],['AVENTURE','ADVENTURE'],['TACTIQUE','TACTICAL'],
  ['SIMULATION','SIMULATION'],['MYTHOLOGIE','MYTHOLOGY'],['FANTASY','FANTASY'],['WESTERN','WESTERN'],['ACTION','ACTION'],['RPG','RPG'],['RTS','RTS'],['SANDBOX','SANDBOX']
];
const remasterTranslations = {
  'Pas de remastérisation majeure ; éditions Definitive Edition.':'No major remaster; Definitive Edition releases are available.',
  'Age of Empires II: Definitive Edition (2019).':'Age of Empires II: Definitive Edition (2019).',
  'Age of Mythology: Extended Edition (2014) puis Retold (2024).':'Age of Mythology: Extended Edition (2014), followed by Retold (2024).',
  'Versions remasterisées incluses dans certaines compilations ; pas de remake officiel du jeu original.':'Remastered versions are included in selected compilations; there is no official remake of the original game.',
  'Remasterisé en 2016/2017 dans The Ezio Collection.':'Remastered in 2016/2017 as part of The Ezio Collection.',
  'Assassin’s Creed III Remastered (2019).':'Assassin’s Creed III Remastered (2019).',
  'Versions améliorées sur génération suivante ; pas de remaster autonome officiel à ce jour.':'Enhanced versions are available on newer hardware; no standalone official remaster has been released to date.',
  'Remasterisé dans The Ezio Collection.':'Remastered as part of The Ezio Collection.',
  'Pas de remastérisation.':'No remaster.',
  'Pas de remastérisation ; version améliorée sur consoles récentes.':'No remaster; an enhanced version is available on recent consoles.',
  'Baldur’s Gate: Enhanced Edition (2012).':'Baldur’s Gate: Enhanced Edition (2012).',
  'Extensions et rééditions ; pas de remastérisation moderne majeure.':'Expansions and re-releases; no major modern remaster.',
  'Pas de remastérisation majeure.':'No major remaster.',
  'Remake/relecture moderne du premier Cossacks.':'A modern remake/reimagining of the first Cossacks.',
  'Pas de remastérisation ; Enhanced Edition annoncée comme mise à jour pour les possesseurs.':'No remaster; an Enhanced Edition has been announced as a free update for existing owners.',
  'Cyberpunk 2077: Ultimate Edition intègre l’extension Phantom Liberty ; pas de remastérisation.':'Cyberpunk 2077: Ultimate Edition includes the Phantom Liberty expansion; no remaster.',
  'Dark Souls Remastered (2018).':'Dark Souls Remastered (2018).',
  'Scholar of the First Sin (2015), version enrichie.':'Scholar of the First Sin (2015), an expanded edition.',
  'Shadow of the Erdtree est une extension majeure ; pas de remastérisation.':'Shadow of the Erdtree is a major expansion; there is no remaster.',
  'Pas de remastérisation ; nombreuses extensions et versions majeures.':'No remaster; numerous expansions and major editions are available.',
  'Pas de remastérisation officielle autonome.':'No standalone official remaster.',
  'The Definitive Edition (2021) propose une version remasterisée.':'The Definitive Edition (2021) offers a remastered version.',
  'Pas de remastérisation officielle.':'No official remaster.',
  'Versions Expanded & Enhanced / nouvelle génération.':'Expanded & Enhanced / next-generation versions.',
  'Première sortie du jeu ; aucune remastérisation annoncée.':'Original release; no remaster has been announced.',
  'Life Is Strange Remastered (2022).':'Life Is Strange Remastered (2022).',
  'Included in Life Is Strange Remastered Collection as a remastered version.':'Included as a remastered version in the Life Is Strange Remastered Collection.',
  'Pas de remastérisation ; développement en accès anticipé.':'No remaster; currently in early access.',
  'Version 2023 pour PS4/Switch et port PC en 2024.':'2023 version for PS4/Switch, with a PC port in 2024.',
  'Rome: Total War Remastered (2021).':'Rome: Total War Remastered (2021).',
  'Rééditions et compilations ; pas de remastérisation moderne complète.':'Re-releases and compilations; no complete modern remaster.',
  'Pas de remastérisation ; version 64-bit et mises à jour continues.':'No remaster; a 64-bit version and ongoing updates are available.',
  'Sleeping Dogs: Definitive Edition (2014).':'Sleeping Dogs: Definitive Edition (2014).',
  'The Elder Scrolls IV: Oblivion Remastered (2025), remastérisation complète.':'The Elder Scrolls IV: Oblivion Remastered (2025), a full remaster.',
  'Skyrim Special Edition et Anniversary Edition ; améliorations modernes.':'Skyrim Special Edition and Anniversary Edition; modern enhancements.',
  'Pas de remastérisation ; premier jeu du studio.':'No remaster; the studio’s first game.',
  'Medieval II: Total War Kingdoms ; pas de remastérisation.':'Medieval II: Total War Kingdoms; no remaster.',
  'Projet / visuel ; date et statut officiel à confirmer.':'Project / artwork; release date and official status to be confirmed.',
  'Shogun 2 est une suite moderne ; pas de remastérisation officielle.':'Shogun 2 is a later sequel; no official remaster.',
  'Enhanced Edition (2008).':'Enhanced Edition (2008).',
  'Enhanced Edition (2012).':'Enhanced Edition (2012).',
  'Version next-gen / Complete Edition (2022).':'Next-gen version / Complete Edition (2022).',
  'Aucune remastérisation ; prochain épisode annoncé.':'No remaster; the next instalment has been announced.',
  'Baldur’s Gate II: Enhanced Edition (2013).':'Baldur’s Gate II: Enhanced Edition (2013).'
};
const monthTranslations = {janvier:'January',février:'February',mars:'March',avril:'April',mai:'May',juin:'June',juillet:'July',août:'August',septembre:'September',octobre:'October',novembre:'November',décembre:'December'};
const titleTranslations = {'Les Sims':'The Sims','Les Sims 2':'The Sims 2','Les Sims 3':'The Sims 3','Les Sims 4':'The Sims 4','Les Sims Médiéval':'The Sims Medieval','Pokémon Lune':'Pokémon Moon','Pokémon Diamant':'Pokémon Diamond','Pokémon Bouclier':'Pokémon Shield','Pokémon Émeraude':'Pokémon Emerald','Pokémon Rouge et Bleu':'Pokémon Red and Blue','Pokémon Jaune':'Pokémon Yellow','Pokémon Or et Argent':'Pokémon Gold and Silver','Pokémon Cristal':'Pokémon Crystal','Pokémon Rubis et Saphir':'Pokémon Ruby and Sapphire','Pokémon Rouge Feu et Vert Feuille':'Pokémon FireRed and LeafGreen','Pokémon Perle':'Pokémon Pearl','Pokémon Platine':'Pokémon Platinum','Pokémon Or HeartGold et Argent SoulSilver':'Pokémon HeartGold and SoulSilver','Pokémon Noir et Blanc':'Pokémon Black and White','Pokémon Noir 2 et Blanc 2':'Pokémon Black 2 and White 2','Pokémon X et Y':'Pokémon X and Y','Pokémon Rubis Oméga et Saphir Alpha':'Pokémon Omega Ruby and Alpha Sapphire','Pokémon Soleil':'Pokémon Sun','Pokémon Ultra-Soleil et Ultra-Lune':'Pokémon Ultra Sun and Ultra Moon','Pokémon Let’s Go, Pikachu! et Let’s Go, Évoli!':"Pokémon Let's Go, Pikachu! and Let's Go, Eevee!",'Pokémon Épée':'Pokémon Sword','Pokémon Diamant Étincelant et Perle Scintillante':'Pokémon Brilliant Diamond and Shining Pearl','Pokémon Légendes : Arceus':'Pokémon Legends: Arceus','Pokémon Écarlate et Violet':'Pokémon Scarlet and Violet','Pokémon Légendes : Z-A':'Pokémon Legends: Z-A'};

function translateGenre(value) {
  let out = value || '';
  for (const [fr,en] of genreTranslations) out = out.replace(new RegExp(fr.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'), en);
  return out;
}
function translateDate(value) {
  if (!value) return '';
  if (value === 'À déterminer') return 'To be announced';
  if (value === 'À confirmer') return 'To be confirmed';
  let out = value.replace(/\(accès anticipé\)/gi, '(early access)');
  for (const [fr,en] of Object.entries(monthTranslations)) out = out.replace(new RegExp(fr,'gi'),en);
  return out;
}
function gameTitle(name) { return language !== 'fr' ? (titleTranslations[name] || name) : name; }
function localizedGame(name, source) {
  if (language === 'fr') return {...source, displayName:name};
  if (language !== 'en') return localizedStructuredGame(name, source);
  const g = {...source, displayName:gameTitle(name)};
  g.genre = translateGenre(source.genre || '');
  g.date = translateDate(source.date || '');
  g.license = (source.license || '').replace('Donjons & Dragons','Dungeons & Dragons');
  g.development = (source.development || '').replace('En développement','In development');
  g.support = (source.support || '').replace('Plateformes à confirmer','Platforms to be confirmed').replace('consoles modernes via ports','modern consoles via ports');
  g.remasters = remasterTranslations[source.remasters] || source.remasters || 'Not provided';
  if (source.price === 'Variable selon l’édition et la plateforme') g.price = 'Varies by edition and platform';
  if (source.sales === 'Chiffre officiel non communiqué') g.sales = 'Official figure not disclosed';
  if (source.sales === 'Plus de 200 millions (chiffres publiés par Take-Two)') g.sales = 'More than 200 million (figures published by Take-Two)';
  if (source.sales === 'Plus de 60 millions (au 28 mai 2025)') g.sales = 'More than 60 million (as of May 28, 2025)';
  const credits = {
    'Jaquette de la collection Moondriil':'Cover art from the Moondriil collection',
    'Visuel de la collection Moondriil':'Artwork from the Moondriil collection',
    'Steam · capture du jeu':'Steam · in-game screenshot',
    'Softpedia · capture de carte':'Softpedia · map screenshot',
    'Steam · capture de carte':'Steam · map screenshot',
    'Fond d’écran Elden Ring · recherche Google Images':'Elden Ring wallpaper · Google Images search',
    'PC Gamer · capture du jeu':'PC Gamer · in-game screenshot',
    'Shacknews · capture du jeu':'Shacknews · in-game screenshot',
    'Gaming City · capture du jeu':'Gaming City · in-game screenshot'
  };
  g.wallpaperCredit = credits[source.wallpaperCredit] || source.wallpaperCredit;
  if (name === 'Grand Theft Auto VI') {
    g.description = 'Grand Theft Auto VI takes place in Vice City, at the heart of the fictional state of Leonida. The story follows Jason and Lucia: after a heist goes wrong, the two find themselves caught up in a vast criminal conspiracy and must rely on each other. This new open-world adventure explores an outsized, contemporary version of Florida, from major cities and coastal highways to the landscapes of Leonida.';
  } else if (name === 'Baldur’s Gate II: Shadows of Amn') {
    g.description = 'Baldur’s Gate II: Shadows of Amn is an isometric role-playing game set in the Forgotten Realms. Developed by BioWare, it continues the story of the first Baldur’s Gate, focusing on exploration, dialogue, player choice and real-time-with-pause combat. The game follows its protagonist’s quest in and around Athkatla, with a strong emphasis on companions and their personal stories. Released in 2000, it became one of the major computer RPG classics and received a major expansion, Throne of Bhaal. An Enhanced Edition, developed by Beamdog, was released in 2013 with technical improvements, additional content and support for modern platforms.';
  } else {
    const title = g.displayName;
    const genreTerms = (g.genre || 'video game').toLowerCase().split(' · ');
    const genrePhrase = genreTerms.length < 2 ? genreTerms[0] : `${genreTerms.slice(0,-1).join(', ')} and ${genreTerms[genreTerms.length-1]}`;
    const article = /^(action|adventure|rpg|open|isometric)/i.test(genreTerms[0]) ? 'an' : 'a';
    const franchise = g.license || title;
    const studio = g.studio && g.studio !== '—' ? g.studio : 'not yet confirmed';
    const timeline = g.development && g.development !== '—' ? g.development : 'not yet confirmed';
    const released = g.date || 'not yet announced';
    const platforms = g.support || 'not yet confirmed';
    const editions = g.remasters || 'No remaster information available.';
    g.description = `${title} is ${article} ${genrePhrase} game from the ${franchise} franchise. It was developed by ${studio} during ${timeline}. Its design reflects the core mechanics and production choices associated with this series or project, with particular attention to its era, setting and gameplay identity. It was released on ${released} and supports ${platforms}. Enhanced and remastered editions are listed separately: ${editions}`;
  }
  return g;
}

const GENRE_TERMS = {
  ko:{'MULTIJOUEUR ASYMÉTRIQUE':'비대칭 멀티플레이어','CONSTRUCTION DE VILLES':'도시 건설','HORREUR':'공포','SURVIE':'생존','GESTION':'관리','AVENTURE NARRATIVE':'내러티브 어드벤처','SIMULATION DE VIE':'생활 시뮬레이션','JAPON MÉDIÉVAL':'중세 일본','CHINE ANCIENNE':'고대 중국','ACTION-RPG':'액션 RPG','TOUR PAR TOUR':'턴제','MONDE OUVERT':'오픈 월드','ISOMÉTRIQUE':'아이소메트릭','NAPOLÉONIEN':'나폴레옹 시대','HISTORIQUE':'역사','PIRATERIE':'해적','INFILTRATION':'잠입','POLICIER':'범죄','CONSTRUCTION':'건설','ANTIQUITÉ':'고대','MÉDIÉVALE':'중세','MÉDIÉVAL':'중세','STRATÉGIE':'전략','AVENTURE':'어드벤처','TACTIQUE':'전술','SIMULATION':'시뮬레이션','MYTHOLOGIE':'신화','ACTION':'액션'},
  ja:{'MULTIJOUEUR ASYMÉTRIQUE':'非対称マルチプレイヤー','CONSTRUCTION DE VILLES':'都市建設','HORREUR':'ホラー','SURVIE':'サバイバル','GESTION':'運営','AVENTURE NARRATIVE':'ナラティブアドベンチャー','SIMULATION DE VIE':'ライフシミュレーション','JAPON MÉDIÉVAL':'中世日本','CHINE ANCIENNE':'古代中国','ACTION-RPG':'アクションRPG','TOUR PAR TOUR':'ターン制','MONDE OUVERT':'オープンワールド','ISOMÉTRIQUE':'アイソメトリック','NAPOLÉONIEN':'ナポレオン時代','HISTORIQUE':'歴史','PIRATERIE':'海賊','INFILTRATION':'ステルス','POLICIER':'犯罪','CONSTRUCTION':'建設','ANTIQUITÉ':'古代','MÉDIÉVALE':'中世','MÉDIÉVAL':'中世','STRATÉGIE':'ストラテジー','AVENTURE':'アドベンチャー','TACTIQUE':'タクティカル','SIMULATION':'シミュレーション','MYTHOLOGIE':'神話','ACTION':'アクション'},
  ru:{'MULTIJOUEUR ASYMÉTRIQUE':'АСИММЕТРИЧНЫЙ МУЛЬТИПЛЕЕР','CONSTRUCTION DE VILLES':'ГРАДОСТРОИТЕЛЬСТВО','HORREUR':'УЖАСЫ','SURVIE':'ВЫЖИВАНИЕ','GESTION':'УПРАВЛЕНИЕ','AVENTURE NARRATIVE':'НАРРАТИВНОЕ ПРИКЛЮЧЕНИЕ','SIMULATION DE VIE':'СИМУЛЯТОР ЖИЗНИ','JAPON MÉDIÉVAL':'СРЕДНЕВЕКОВАЯ ЯПОНИЯ','CHINE ANCIENNE':'ДРЕВНИЙ КИТАЙ','ACTION-RPG':'ACTION RPG','TOUR PAR TOUR':'ПОШАГОВАЯ','MONDE OUVERT':'ОТКРЫТЫЙ МИР','ISOMÉTRIQUE':'ИЗОМЕТРИЯ','NAPOLÉONIEN':'НАПОЛЕОНОВСКАЯ ЭПОХА','HISTORIQUE':'ИСТОРИЧЕСКАЯ','PIRATERIE':'ПИРАТСТВО','INFILTRATION':'СКРЫТНОСТЬ','POLICIER':'КРИМИНАЛ','CONSTRUCTION':'СТРОИТЕЛЬСТВО','ANTIQUITÉ':'АНТИЧНОСТЬ','MÉDIÉVALE':'СРЕДНЕВЕКОВАЯ','MÉDIÉVAL':'СРЕДНЕВЕКОВЫЙ','STRATÉGIE':'СТРАТЕГИЯ','AVENTURE':'ПРИКЛЮЧЕНИЕ','TACTIQUE':'ТАКТИЧЕСКАЯ','SIMULATION':'СИМУЛЯЦИЯ','MYTHOLOGIE':'МИФОЛОГИЯ','ACTION':'ЭКШЕН'},
  zh:{'MULTIJOUEUR ASYMÉTRIQUE':'非对称多人游戏','CONSTRUCTION DE VILLES':'城市建设','HORREUR':'恐怖','SURVIE':'生存','GESTION':'管理','AVENTURE NARRATIVE':'叙事冒险','SIMULATION DE VIE':'生活模拟','JAPON MÉDIÉVAL':'中世纪日本','CHINE ANCIENNE':'古代中国','ACTION-RPG':'动作角色扮演','TOUR PAR TOUR':'回合制','MONDE OUVERT':'开放世界','ISOMÉTRIQUE':'等距视角','NAPOLÉONIEN':'拿破仑时代','HISTORIQUE':'历史','PIRATERIE':'海盗','INFILTRATION':'潜行','POLICIER':'犯罪','CONSTRUCTION':'建造','ANTIQUITÉ':'古代','MÉDIÉVALE':'中世纪','MÉDIÉVAL':'中世纪','STRATÉGIE':'策略','AVENTURE':'冒险','TACTIQUE':'战术','SIMULATION':'模拟','MYTHOLOGIE':'神话','ACTION':'动作'},
  no:{'MULTIJOUEUR ASYMÉTRIQUE':'ASYMMETRISK FLERSPILLER','CONSTRUCTION DE VILLES':'BYBYGGING','HORREUR':'SKREKK','SURVIE':'OVERLEVELSE','GESTION':'FORVALTNING','AVENTURE NARRATIVE':'FORTELLENDE EVENTYR','SIMULATION DE VIE':'LIVSSIMULERING','JAPON MÉDIÉVAL':'MIDDELALDERSK JAPAN','CHINE ANCIENNE':'OLDTIDENS KINA','ACTION-RPG':'ACTION-RPG','TOUR PAR TOUR':'TURBASERT','MONDE OUVERT':'ÅPEN VERDEN','ISOMÉTRIQUE':'ISOMETRISK','NAPOLÉONIEN':'NAPOLEONSK','HISTORIQUE':'HISTORISK','PIRATERIE':'PIRATVIRKSOMHET','INFILTRATION':'SNIKE','POLICIER':'KRIMINAL','CONSTRUCTION':'BYGGING','ANTIQUITÉ':'ANTIKKEN','MÉDIÉVALE':'MIDDELALDERSK','MÉDIÉVAL':'MIDDELALDERSK','STRATÉGIE':'STRATEGI','AVENTURE':'EVENTYR','TACTIQUE':'TAKTISK','SIMULATION':'SIMULERING','MYTHOLOGIE':'MYTOLOGI','ACTION':'ACTION'},
  ar:{'MULTIJOUEUR ASYMÉTRIQUE':'لعب جماعي غير متكافئ','CONSTRUCTION DE VILLES':'بناء المدن','HORREUR':'رعب','SURVIE':'بقاء','GESTION':'إدارة','AVENTURE NARRATIVE':'مغامرة قصصية','SIMULATION DE VIE':'محاكاة الحياة','JAPON MÉDIÉVAL':'اليابان في العصور الوسطى','CHINE ANCIENNE':'الصين القديمة','ACTION-RPG':'أكشن وتقمص أدوار','TOUR PAR TOUR':'تناوب الأدوار','MONDE OUVERT':'عالم مفتوح','ISOMÉTRIQUE':'منظور متساوي القياس','NAPOLÉONIEN':'عصر نابليون','HISTORIQUE':'تاريخي','PIRATERIE':'قرصنة','INFILTRATION':'تسلل','POLICIER':'جريمة','CONSTRUCTION':'بناء','ANTIQUITÉ':'العصور القديمة','MÉDIÉVALE':'العصور الوسطى','MÉDIÉVAL':'العصور الوسطى','STRATÉGIE':'استراتيجية','AVENTURE':'مغامرة','TACTIQUE':'تكتيكي','SIMULATION':'محاكاة','MYTHOLOGIE':'أساطير','ACTION':'أكشن'},
  pl:{'MULTIJOUEUR ASYMÉTRIQUE':'ASYMETRYCZNY MULTIPLAYER','CONSTRUCTION DE VILLES':'BUDOWANIE MIAST','HORREUR':'HORROR','SURVIE':'PRZETRWANIE','GESTION':'ZARZĄDZANIE','AVENTURE NARRATIVE':'PRZYGODA NARRACYJNA','SIMULATION DE VIE':'SYMULACJA ŻYCIA','JAPON MÉDIÉVAL':'ŚREDNIOWIECZNA JAPONIA','CHINE ANCIENNE':'STAROŻYTNE CHINY','ACTION-RPG':'AKCJA RPG','TOUR PAR TOUR':'TUROWA','MONDE OUVERT':'OTWARTY ŚWIAT','ISOMÉTRIQUE':'IZOMETRYCZNA','NAPOLÉONIEN':'EPOKA NAPOLEOŃSKA','HISTORIQUE':'HISTORYCZNA','PIRATERIE':'PIRACTWO','INFILTRATION':'SKRADANKA','POLICIER':'KRYMINALNA','CONSTRUCTION':'BUDOWANIE','ANTIQUITÉ':'STAROŻYTNOŚĆ','MÉDIÉVALE':'ŚREDNIOWIECZNA','MÉDIÉVAL':'ŚREDNIOWIECZNY','STRATÉGIE':'STRATEGIA','AVENTURE':'PRZYGODA','TACTIQUE':'TAKTYCZNA','SIMULATION':'SYMULACJA','MYTHOLOGIE':'MITOLOGIA','ACTION':'AKCJA'},
  cs:{'MULTIJOUEUR ASYMÉTRIQUE':'ASYMETRICKÝ MULTIPLAYER','CONSTRUCTION DE VILLES':'BUDOVÁNÍ MĚST','HORREUR':'HOROR','SURVIE':'PŘEŽITÍ','GESTION':'SPRÁVA','AVENTURE NARRATIVE':'NARATIVNÍ DOBRODRUŽSTVÍ','SIMULATION DE VIE':'SIMULACE ŽIVOTA','JAPON MÉDIÉVAL':'STŘEDOVĚKÉ JAPONSKO','CHINE ANCIENNE':'STAROVĚKÁ ČÍNA','ACTION-RPG':'AKČNÍ RPG','TOUR PAR TOUR':'TAHOVÁ','MONDE OUVERT':'OTEVŘENÝ SVĚT','ISOMÉTRIQUE':'IZOMETRICKÁ','NAPOLÉONIEN':'NAPOLEONSKÁ','HISTORIQUE':'HISTORICKÁ','PIRATERIE':'PIRÁTSTVÍ','INFILTRATION':'PLÍŽENÍ','POLICIER':'KRIMI','CONSTRUCTION':'BUDOVÁNÍ','ANTIQUITÉ':'STAROVĚK','MÉDIÉVALE':'STŘEDOVĚKÁ','MÉDIÉVAL':'STŘEDOVĚKÝ','STRATÉGIE':'STRATEGIE','AVENTURE':'DOBRODRUŽSTVÍ','TACTIQUE':'TAKTICKÁ','SIMULATION':'SIMULACE','MYTHOLOGIE':'MYTOLOGIE','ACTION':'AKCE'},
  it:{'MULTIJOUEUR ASYMÉTRIQUE':'MULTIGIOCATORE ASIMMETRICO','CONSTRUCTION DE VILLES':'COSTRUZIONE DI CITTÀ','HORREUR':'HORROR','SURVIE':'SOPRAVVIVENZA','GESTION':'GESTIONE','AVENTURE NARRATIVE':'AVVENTURA NARRATIVA','SIMULATION DE VIE':'SIMULAZIONE DI VITA','JAPON MÉDIÉVAL':'GIAPPONE MEDIEVALE','CHINE ANCIENNE':'CINA ANTICA','ACTION-RPG':'ACTION RPG','TOUR PAR TOUR':'A TURNI','MONDE OUVERT':'MONDO APERTO','ISOMÉTRIQUE':'ISOMETRICO','NAPOLÉONIEN':'NAPOLEONICO','HISTORIQUE':'STORICO','PIRATERIE':'PIRATERIA','INFILTRATION':'INFILTRAZIONE','POLICIER':'POLIZIESCO','CONSTRUCTION':'COSTRUZIONE','ANTIQUITÉ':'ANTICHITÀ','MÉDIÉVALE':'MEDIEVALE','MÉDIÉVAL':'MEDIEVALE','STRATÉGIE':'STRATEGIA','AVENTURE':'AVVENTURA','TACTIQUE':'TATTICA','SIMULATION':'SIMULAZIONE','MYTHOLOGIE':'MITOLOGIA','ACTION':'AZIONE'},
  el:{'MULTIJOUEUR ASYMÉTRIQUE':'ΑΣΥΜΜΕΤΡΟ ΠΟΛΛΑΠΛΩΝ ΠΑΙΚΤΩΝ','CONSTRUCTION DE VILLES':'ΟΙΚΟΔΟΜΗΣΗ ΠΟΛΕΩΝ','HORREUR':'ΤΡΟΜΟΥ','SURVIE':'ΕΠΙΒΙΩΣΗ','GESTION':'ΔΙΑΧΕΙΡΙΣΗ','AVENTURE NARRATIVE':'ΑΦΗΓΗΜΑΤΙΚΗ ΠΕΡΙΠΕΤΕΙΑ','SIMULATION DE VIE':'ΠΡΟΣΟΜΟΙΩΣΗ ΖΩΗΣ','JAPON MÉDIÉVAL':'ΜΕΣΑΙΩΝΙΚΗ ΙΑΠΩΝΙΑ','CHINE ANCIENNE':'ΑΡΧΑΙΑ ΚΙΝΑ','ACTION-RPG':'ACTION RPG','TOUR PAR TOUR':'ΒΑΣΕΙ ΣΕΙΡΑΣ','MONDE OUVERT':'ΑΝΟΙΧΤΟΣ ΚΟΣΜΟΣ','ISOMÉTRIQUE':'ΙΣΟΜΕΤΡΙΚΟ','NAPOLÉONIEN':'ΝΑΠΟΛΕΟΝΤΕΙΑ ΕΠΟΧΗ','HISTORIQUE':'ΙΣΤΟΡΙΚΟ','PIRATERIE':'ΠΕΙΡΑΤΕΙΑ','INFILTRATION':'ΜΥΣΤΙΚΗ ΔΡΑΣΗ','POLICIER':'ΑΣΤΥΝΟΜΙΚΟ','CONSTRUCTION':'ΟΙΚΟΔΟΜΗΣΗ','ANTIQUITÉ':'ΑΡΧΑΙΟΤΗΤΑ','MÉDIÉVALE':'ΜΕΣΑΙΩΝΙΚΗ','MÉDIÉVAL':'ΜΕΣΑΙΩΝΙΚΟ','STRATÉGIE':'ΣΤΡΑΤΗΓΙΚΗ','AVENTURE':'ΠΕΡΙΠΕΤΕΙΑ','TACTIQUE':'ΤΑΚΤΙΚΗ','SIMULATION':'ΠΡΟΣΟΜΟΙΩΣΗ','MYTHOLOGIE':'ΜΥΘΟΛΟΓΙΑ','ACTION':'ΔΡΑΣΗ'},
  tr:{'MULTIJOUEUR ASYMÉTRIQUE':'ASİMETRİK ÇOK OYUNCULU','CONSTRUCTION DE VILLES':'ŞEHİR KURMA','HORREUR':'KORKU','SURVIE':'HAYATTA KALMA','GESTION':'YÖNETİM','AVENTURE NARRATIVE':'ANLATIMLI MACERA','SIMULATION DE VIE':'YAŞAM SİMÜLASYONU','JAPON MÉDIÉVAL':'ORTA ÇAĞ JAPONYA','CHINE ANCIENNE':'ANTİK ÇİN','ACTION-RPG':'AKSİYON RPG','TOUR PAR TOUR':'SIRA TABANLI','MONDE OUVERT':'AÇIK DÜNYA','ISOMÉTRIQUE':'İZOMETRİK','NAPOLÉONIEN':'NAPOLYON DÖNEMİ','HISTORIQUE':'TARİHÎ','PIRATERIE':'KORSANLIK','INFILTRATION':'GİZLİLİK','POLICIER':'SUÇ','CONSTRUCTION':'İNŞA','ANTIQUITÉ':'ANTİK ÇAĞ','MÉDIÉVALE':'ORTA ÇAĞ','MÉDIÉVAL':'ORTA ÇAĞ','STRATÉGIE':'STRATEJİ','AVENTURE':'MACERA','TACTIQUE':'TAKTİK','SIMULATION':'SİMÜLASYON','MYTHOLOGIE':'MİTOLOJİ','ACTION':'AKSİYON'},
  gcf:{'MULTIJOUEUR ASYMÉTRIQUE':'JWÉ ANPILÉ ASIMÉTRIK','CONSTRUCTION DE VILLES':'KONSTRIKSYON VIL','HORREUR':'LÉPÈ','SURVIE':'SIVIV','GESTION':'JESYON','AVENTURE NARRATIVE':'AVANTI NARATIF','SIMULATION DE VIE':'SIMILASYON LAVI','JAPON MÉDIÉVAL':'JAPON AN MOUVWAN LÉPÒK','CHINE ANCIENNE':'LACHIN ANSYEN','ACTION-RPG':'AKSYON RPG','TOUR PAR TOUR':'TOU PA TOU','MONDE OUVERT':'MOND OUVÈ','ISOMÉTRIQUE':'IZOMÉTRIK','NAPOLÉONIEN':'LÉPOK NAPOLÉON','HISTORIQUE':'ISTORIK','PIRATERIE':'PIRATRI','INFILTRATION':'AN KACHÈT','POLICIER':'POLISYÉ','CONSTRUCTION':'KONSTRIKSYON','ANTIQUITÉ':'LANTIKITÉ','MÉDIÉVALE':'MOUVWAN LÉPÒK','MÉDIÉVAL':'MOUVWAN LÉPÒK','STRATÉGIE':'STRATEJI','AVENTURE':'AVANTI','TACTIQUE':'TAKTIK','SIMULATION':'SIMILASYON','MYTHOLOGIE':'MITOLOJI','ACTION':'AKSYON'},
  hi:{'MULTIJOUEUR ASYMÉTRIQUE':'असममित मल्टीप्लेयर','CONSTRUCTION DE VILLES':'शहर निर्माण','HORREUR':'हॉरर','SURVIE':'सर्वाइवल','GESTION':'प्रबंधन','AVENTURE NARRATIVE':'कथात्मक रोमांच','SIMULATION DE VIE':'जीवन सिमुलेशन','JAPON MÉDIÉVAL':'मध्यकालीन जापान','CHINE ANCIENNE':'प्राचीन चीन','ACTION-RPG':'एक्शन RPG','TOUR PAR TOUR':'बारी-आधारित','MONDE OUVERT':'खुली दुनिया','ISOMÉTRIQUE':'आइसोमेट्रिक','NAPOLÉONIEN':'नेपोलियन युग','HISTORIQUE':'ऐतिहासिक','PIRATERIE':'समुद्री डकैती','INFILTRATION':'चुपके से आगे बढ़ना','POLICIER':'अपराध','CONSTRUCTION':'निर्माण','ANTIQUITÉ':'प्राचीन काल','MÉDIÉVALE':'मध्यकालीन','MÉDIÉVAL':'मध्यकालीन','STRATÉGIE':'रणनीति','AVENTURE':'रोमांच','TACTIQUE':'रणनीतिक','SIMULATION':'सिमुलेशन','MYTHOLOGIE':'पौराणिक कथा','ACTION':'एक्शन'},
  pt:{'MULTIJOUEUR ASYMÉTRIQUE':'MULTIJOGADOR ASSIMÉTRICO','CONSTRUCTION DE VILLES':'CONSTRUÇÃO DE CIDADES','HORREUR':'TERROR','SURVIE':'SOBREVIVÊNCIA','GESTION':'GESTÃO','AVENTURE NARRATIVE':'AVENTURA NARRATIVA','SIMULATION DE VIE':'SIMULAÇÃO DE VIDA','JAPON MÉDIÉVAL':'JAPÃO MEDIEVAL','CHINE ANCIENNE':'CHINA ANTIGA','ACTION-RPG':'ACTION RPG','TOUR PAR TOUR':'POR TURNOS','MONDE OUVERT':'MUNDO ABERTO','ISOMÉTRIQUE':'ISOMÉTRICO','NAPOLÉONIEN':'NAPOLEÓNICO','HISTORIQUE':'HISTÓRICO','PIRATERIE':'PIRATARIA','INFILTRATION':'FURTIVIDADE','POLICIER':'CRIME','CONSTRUCTION':'CONSTRUÇÃO','ANTIQUITÉ':'ANTIGUIDADE','MÉDIÉVALE':'MEDIEVAL','MÉDIÉVAL':'MEDIEVAL','STRATÉGIE':'ESTRATÉGIA','AVENTURE':'AVENTURA','TACTIQUE':'TÁTICO','SIMULATION':'SIMULAÇÃO','MYTHOLOGIE':'MITOLOGIA','ACTION':'AÇÃO'},
  vi:{'MULTIJOUEUR ASYMÉTRIQUE':'NHIỀU NGƯỜI CHƠI BẤT ĐỐI XỨNG','CONSTRUCTION DE VILLES':'XÂY DỰNG THÀNH PHỐ','HORREUR':'KINH DỊ','SURVIE':'SINH TỒN','GESTION':'QUẢN LÝ','AVENTURE NARRATIVE':'PHIÊU LƯU THEO CỐT TRUYỆN','SIMULATION DE VIE':'MÔ PHỎNG CUỘC SỐNG','JAPON MÉDIÉVAL':'NHẬT BẢN THỜI TRUNG CỔ','CHINE ANCIENNE':'TRUNG HOA CỔ ĐẠI','ACTION-RPG':'NHẬP VAI HÀNH ĐỘNG','TOUR PAR TOUR':'THEO LƯỢT','MONDE OUVERT':'THẾ GIỚI MỞ','ISOMÉTRIQUE':'GÓC NHÌN ĐẲNG PHỐI','NAPOLÉONIEN':'THỜI KỲ NAPOLÉON','HISTORIQUE':'LỊCH SỬ','PIRATERIE':'CƯỚP BIỂN','INFILTRATION':'LÉN LÚT','POLICIER':'HÌNH SỰ','CONSTRUCTION':'XÂY DỰNG','ANTIQUITÉ':'CỔ ĐẠI','MÉDIÉVALE':'TRUNG CỔ','MÉDIÉVAL':'TRUNG CỔ','STRATÉGIE':'CHIẾN LƯỢC','AVENTURE':'PHIÊU LƯU','TACTIQUE':'CHIẾN THUẬT','SIMULATION':'MÔ PHỎNG','MYTHOLOGIE':'THẦN THOẠI','ACTION':'HÀNH ĐỘNG'},
  ga:{'MULTIJOUEUR ASYMÉTRIQUE':'IL-IMREOIR NEAMHSHIMÉADRACH','CONSTRUCTION DE VILLES':'TÓGÁIL CATHRACHA','HORREUR':'UAFÁS','SURVIE':'MARTHANAS','GESTION':'BAINISTÍOCHT','AVENTURE NARRATIVE':'EACHTRA INSINTE','SIMULATION DE VIE':'INSAMHLADH SAOIL','JAPON MÉDIÉVAL':'AN tSEAPÁIN MHEÁNAOISEACH','CHINE ANCIENNE':'AN tSÍN ÁRSA','ACTION-RPG':'RPG GNÍOMHAÍOCHTA','TOUR PAR TOUR':'BUNAITHE AR SHEALANNA','MONDE OUVERT':'DOMHAN OSCAILTE','ISOMÉTRIQUE':'ISEAMÉADRACH','NAPOLÉONIEN':'RÉ NAPOLÉON','HISTORIQUE':'STAIRIÚIL','PIRATERIE':'PÍORÁIDEACHT','INFILTRATION':'INSÍOTHLÚ','POLICIER':'COIRIÚIL','CONSTRUCTION':'TÓGÁIL','ANTIQUITÉ':'SEANIARSMAÍ','MÉDIÉVALE':'MEÁNAOISEACH','MÉDIÉVAL':'MEÁNAOISEACH','STRATÉGIE':'STRAITÉIS','AVENTURE':'EACHTRA','TACTIQUE':'OIRBHEARTAÍOCHT','SIMULATION':'INSAMHLÁDH','MYTHOLOGIE':'MIOTASEOLAÍOCHT','ACTION':'GNÍOMH'},
  gd:{'MULTIJOUEUR ASYMÉTRIQUE':'IOMA-CHLUICHE NEO-CHOTHROMACH','CONSTRUCTION DE VILLES':'TOGAIL BHAILTE','HORREUR':'UABHAS','SURVIE':'MAIRSINN','GESTION':'STIÙIREADH','AVENTURE NARRATIVE':'DÀN-THURAS AITHRISEACH','SIMULATION DE VIE':'SAMHLACHADH BEATHA','JAPON MÉDIÉVAL':'IAPAN NAM MEADHAN-AOISEAN','CHINE ANCIENNE':'SÌONA ÀRSAIDH','ACTION-RPG':'RPG GNÌOMH','TOUR PAR TOUR':'STÈIDHICHTE AIR CUAIRTEAN','MONDE OUVERT':'SAOGHAL FOSGAILTE','ISOMÉTRIQUE':'ISOIMEATRACH','NAPOLÉONIEN':'LINN NAPOLEON','HISTORIQUE':'EACHDRAIDHEIL','PIRATERIE':'SPÙINNEADAIREACHD','INFILTRATION':'SÀTHADH','POLICIER':'EUCOIR','CONSTRUCTION':'TOGAIL','ANTIQUITÉ':'ÀRSAIDHEACHD','MÉDIÉVALE':'MEADHAN-AOISEIL','MÉDIÉVAL':'MEADHAN-AOISEIL','STRATÉGIE':'RO-INNLEACHD','AVENTURE':'DÀN-THURAS','TACTIQUE':'INNLEACHDACH','SIMULATION':'SAMHLACHADH','MYTHOLOGIE':'MIOTAS-EÒLAS','ACTION':'GNÌOMH'},
  cy:{'MULTIJOUEUR ASYMÉTRIQUE':'AML-CHWARAEWR ANGHYMESUR','CONSTRUCTION DE VILLES':'ADEILADU DINASOEDD','HORREUR':'ARSWYD','SURVIE':'GOROESI','GESTION':'RHEOLI','AVENTURE NARRATIVE':'ANTUR NARATIF','SIMULATION DE VIE':'EFELYCHU BYWYD','JAPON MÉDIÉVAL':'JAPAN YR OESOEDD CANOL','CHINE ANCIENNE':'CHINA HYNAFOL','ACTION-RPG':'RPG GWEITHREDU','TOUR PAR TOUR':'SEILIEDIG AR DROEON','MONDE OUVERT':'BYD AGORED','ISOMÉTRIQUE':'ISOMETRIG','NAPOLÉONIEN':'CYFNOD NAPOLEON','HISTORIQUE':'HANESYDDOL','PIRATERIE':'MÔR-LADRAD','INFILTRATION':'LLECHWRAIDD','POLICIER':'TROSEDD','CONSTRUCTION':'ADEILADU','ANTIQUITÉ':'HYNAFIAETH','MÉDIÉVALE':'CANOL OESOL','MÉDIÉVAL':'CANOL OESOL','STRATÉGIE':'STRATEGAETH','AVENTURE':'ANTUR','TACTIQUE':'TACTEGOL','SIMULATION':'EFELYCHU','MYTHOLOGIE':'MYTHOLEG','ACTION':'GWEITHREDU'}
};
const FRENCH_MONTH_NUMBERS = {janvier:1,février:2,mars:3,avril:4,mai:5,juin:6,juillet:7,août:8,septembre:9,octobre:10,novembre:11,décembre:12};
function localizedGameDate(value) {
  if (!value) return '';
  if (value === 'À déterminer') return t('unknownDate');
  if (value === 'À confirmer') return ({no:'Må bekreftes',ru:'Требует подтверждения',zh:'待确认',ja:'要確認',ko:'확인 예정',pl:'Do potwierdzenia',cs:'Bude potvrzeno',it:'Da confermare',el:'Προς επιβεβαίωση',tr:'Doğrulanacak',gcf:'Poko konfirmé',hi:'पुष्टि होना बाकी है',pt:'A confirmar',vi:'Chưa xác nhận',ga:'Le deimhniú',gd:'Ri dhearbhadh',cy:'I’w gadarnhau'})[language] || 'غير مؤكد';
  const match = String(value).match(/^(\d{1,2})\s+([\p{L}]+)\s+(\d{4})/u);
  if (!match) return String(value).replace(/\(accès anticipé\)/i, `(${t('earlyAccess')})`);
  const month = FRENCH_MONTH_NUMBERS[match[2].toLowerCase()];
  if (!month) return value;
  const date = new Date(Number(match[3]), month - 1, Number(match[1]), 12);
  return new Intl.DateTimeFormat(LOCALE_TAGS[language] || 'en-US', {day:'numeric', month:'long', year:'numeric'}).format(date);
}
function localizedStructuredGame(name, source) {
  const locale = language;
  let genreText = source.genre || '';
  const terms = GENRE_TERMS[locale] || {};
  Object.keys(terms).sort((a,b)=>b.length-a.length).forEach(fr => {
    genreText = genreText.replace(new RegExp(fr.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'), terms[fr]);
  });
  const date = localizedGameDate(source.date || '');
  const platforms = String(source.support || '').split(';').map(x=>x.trim()).filter(Boolean).map(x=>x.toLowerCase()==='consoles'?t('platformConsoles'):x==='Plateformes à confirmer'?t('platformsToConfirm'):x).join('; ');
  const remasters = remasterTranslations[source.remasters] || (language === 'fr' ? source.remasters : t('noRemaster')) || t('noRemaster');
  const template = t('descriptionTemplate');
  const description = String(template).replace(/\{(name|license|genre|creator|development|date|platforms)\}/g, (_, key) => ({
    name:gameTitle(name), license:source.license || name, genre:genreText.toLowerCase(), creator:source.creator || t('unknownCreator'),
    development:source.development === 'En développement' ? t('inDevelopment') : (source.development || ''), date, platforms
  })[key]);
  const gtaDescriptions = {
    ko:'Grand Theft Auto VI는 가상의 레오니다 주 중심부에 있는 바이스 시티를 배경으로 합니다. 이야기는 강도 사건이 잘못된 뒤 거대한 범죄 음모에 휘말린 제이슨과 루시아를 따라가며, 두 사람은 서로에게 의지해야 합니다. 이 오픈 월드 모험은 대도시와 해안 고속도로부터 레오니다의 자연 풍경까지 현대 플로리다를 확장해 그려냅니다.',
    ja:'Grand Theft Auto VIの舞台は、架空のレオニダ州の中心にあるバイスシティです。物語は、強盗計画の失敗をきっかけに巨大な犯罪の陰謀へ巻き込まれるジェイソンとルシアを描きます。二人は互いを頼りながら、都市や海岸沿いの道路、レオニダの風景へと広がる現代フロリダ風のオープンワールドを進んでいきます。',
    ru:'Действие Grand Theft Auto VI происходит в Вайс-Сити, в центре вымышленного штата Леонида. Сюжет рассказывает о Джейсоне и Люсии: после неудачного ограбления они оказываются втянуты в масштабный преступный заговор и вынуждены полагаться друг на друга. Это приключение в открытом мире показывает необычную современную версию Флориды — от крупных городов и прибрежных трасс до природных ландшафтов Леониды.',
    zh:'《Grand Theft Auto VI》的故事发生在虚构的莱奥尼达州中心地带——罪恶都市。杰森与露西亚在一次抢劫行动失败后卷入一场庞大的犯罪阴谋，两人必须彼此依靠。这款开放世界冒险游戏描绘了一个规模宏大的现代佛罗里达风貌，从繁华城市和海岸公路到莱奥尼达的自然景观。',
    no:'Grand Theft Auto VI foregår i Vice City, midt i den fiktive delstaten Leonida. Historien følger Jason og Lucia. Etter et ran som går galt, blir de dratt inn i en omfattende kriminell konspirasjon og må stole på hverandre. Dette åpne eventyret utforsker en overdådig, moderne versjon av Florida, fra storbyer og kystveier til landskapene i Leonida.',
    ar:'تدور أحداث Grand Theft Auto VI في فايس سيتي، في قلب ولاية ليونيدا الخيالية. تتبع القصة جايسون ولوسيا؛ فبعد فشل عملية سطو يجد الاثنان نفسيهما متورطين في مؤامرة إجرامية واسعة، ويصبح عليهما الاعتماد على بعضهما. تقدم مغامرة العالم المفتوح نسخة معاصرة واسعة من فلوريدا، من المدن الكبرى والطرق الساحلية إلى مناظر ليونيدا الطبيعية.'
  };
  if (name === 'Grand Theft Auto VI' && gtaDescriptions[locale]) return { ...source, displayName:gameTitle(name), date, genre:genreText, license:source.license || name, development:source.development, support:platforms, remasters, description:gtaDescriptions[locale], price:t('priceVariable'), sales:t('salesUnknown') };
  return {
    ...source, displayName:gameTitle(name), date, genre:genreText,
    license:source.license || name, development:source.development === 'En développement' ? t('inDevelopment') : (source.development || ''),
    support:platforms, remasters, description,
    price:t('priceVariable'), sales:t('salesUnknown')
  };
}

const genre = g => {
  const x = (g.genre || '').toLowerCase();
  if (/stratégie|strategy|rts|gestion|grand strategy|4x|tactique|construction/.test(x)) return 'strategy';
  if (/rpg|jeu de rôle/.test(x)) return 'rpg';
  if (/simulation|sandbox|gestion/.test(x)) return 'simulation';
  if (/aventure narrative|narratif/.test(x)) return 'narrative';
  if (/action|aventure|infiltration|plateforme|monde ouvert/.test(x)) return 'action';
  return 'other';
};
const year = g => +(String(g.date || '').match(/\b(?:19|20)\d{2}\b/) || [0])[0];
function formatResultCount(count) {
  if (language==='fr') return `${count} jeu${count>1?'x':''} dans la sélection`;
  if (language==='en') return `${count} ${count===1?'title':'titles'} in this selection`;
  if (language==='ko') return `${count}개 작품이 선택되어 있습니다`;
  if (language==='ja') return `${count}件の作品`;
  if (language==='ru') { const mod10=count%10, mod100=count%100; const noun=(mod10===1 && mod100!==11)?'игра':(mod10>=2 && mod10<=4 && !(mod100>=12 && mod100<=14))?'игры':'игр'; return `${count} ${noun} в подборке`; }
  if (language==='zh') return `已选择 ${count} 个作品`;
  if (language==='no') return `${count} spill i utvalget`;
  if (language !== 'ar') return `${count} ${t('selectedWorks')}`;
  return `${count} لعبة في المجموعة`;
}

function favSave() {
  try { localStorage.setItem('moondriil-favorites', JSON.stringify([...favorites])); } catch (e) {}
  const count = $('.fav-count');
  if (count) count.textContent = favorites.size;
}

function render() {
  let a = Object.entries(games).filter(([name,g]) => {
    const localized = localizedGame(name,g);
    const matchesFilter = filter === 'all' || (filter === 'favorites' ? favorites.has(name) : genre(g) === filter);
    const searchable = [name,localized.displayName,g.license,g.studio,g.creator,localized.genre,localized.date,localized.description,g.description].join(' ').toLowerCase();
    return matchesFilter && searchable.includes(query);
  });
  if (sort === 'alpha') a.sort((x,y) => gameTitle(x[0]).localeCompare(gameTitle(y[0]), language));
  if (sort === 'date') a.sort((x,y) => year(y[1])-year(x[1]));
  if (sort === 'studio') a.sort((x,y) => (x[1].studio || '').localeCompare(y[1].studio || ''));
  $('#resultLabel').textContent = formatResultCount(a.length);
  $('#allCount').textContent = Object.keys(games).length;
  $('#emptyState').hidden = !!a.length;
  grid.hidden = !a.length;
  grid.classList.toggle('list',list);
  grid.innerHTML = a.map(([name,source],i) => {
    const g = localizedGame(name,source), title = g.displayName;
    return `<article class="game-card" data-name="${esc(name)}" tabindex="0"><div class="cover-wrap"><img loading="lazy" src="${esc(g.image)}" alt="${esc(t('cover'))} ${esc(title)}"><span class="card-index">${String(i+1).padStart(2,'0')}</span><button class="heart ${favorites.has(name)?'saved':''}" data-fav="${esc(name)}" aria-label="${esc(favorites.has(name)?t('removeFavorite'):t('addFavorite'))} ${esc(title)}">${favorites.has(name)?'♥':'♡'}</button><span class="card-category">${esc(g.genre||t('videoGame'))}</span></div><div class="card-meta"><h3>${esc(title)}</h3><p>${esc(g.studio||g.license)}</p><span class="year">${esc(g.date)}</span></div></article>`;
  }).join('');
}

function openLibrary(category='all') {
  const section = $('#bibliotheque');
  if (!section) return;
  section.hidden = false;
  filter = category;
  query = '';
  $('#searchInput').value = '';
  $('#clearSearch').hidden = true;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active',b.dataset.filter===category));
  document.querySelectorAll('.quick-category').forEach(b => b.classList.toggle('is-current',b.dataset.homeFilter===category));
  render();
  section.scrollIntoView({behavior:'smooth',block:'start'});
}

const MOONDRIIL_EMULATORS = {
  mesen: {name:'Mesen CE', systems:'NES · SNES · Game Boy', url:'https://github.com/nesdev-org/MesenCE', mark:'MESEN'},
  mgba: {name:'mGBA', systems:'Game Boy Advance', url:'https://mgba.io/', mark:'GBA'},
  project64: {name:'Project64', systems:'Nintendo 64', url:'https://www.pj64-emu.com/', mark:'N64'},
  dolphin: {name:'Dolphin', systems:'GameCube · Wii', url:'https://dolphin-emu.org/', mark:'DOLPHIN'},
  melonds: {name:'melonDS', systems:'Nintendo DS', url:'https://melonds.kuribo64.net/', mark:'DS'},
  azahar: {name:'Azahar', systems:'Nintendo 3DS', url:'https://www.azahar-emu.org/', mark:'3DS'},
  cemu: {name:'Cemu', systems:'Wii U', url:'https://cemu.info/', mark:'WII U'},
  eden: {name:'Eden', systems:'Nintendo Switch', url:'https://eden-emu.dev/', mark:'SWITCH'},
  eglantine: {name:'Eglantine', systems:'Nintendo Switch 2 · expérimental', url:'https://eglantine-emu.org/', mark:'SWITCH 2'}
};

/* Correspondance fondée sur la plateforme Nintendo d'origine ou sur l'édition console identifiée. */
const MOONDRIIL_GAME_EMULATORS = {
  'Pokémon Bouclier':['eden'],
  'Pokémon Cristal':['mesen'],
  'Pokémon Diamant':['melonds'],
  'Pokémon Diamant Étincelant et Perle Scintillante':['eden'],
  'Pokémon Jaune':['mesen'],
  'Pokémon Let’s Go, Pikachu! et Let’s Go, Évoli!':['eden'],
  'Pokémon Lune':['azahar'],
  'Pokémon Légendes : Arceus':['eden'],
  'Pokémon Légendes : Z-A':['eden','eglantine'],
  'Pokémon Noir 2 et Blanc 2':['melonds'],
  'Pokémon Noir et Blanc':['melonds'],
  'Pokémon Or et Argent':['mesen'],
  'Pokémon Or HeartGold et Argent SoulSilver':['melonds'],
  'Pokémon Perle':['melonds'],
  'Pokémon Platine':['melonds'],
  'Pokémon Rouge et Bleu':['mesen'],
  'Pokémon Rouge Feu et Vert Feuille':['mgba'],
  'Pokémon Rubis et Saphir':['mgba'],
  'Pokémon Rubis Oméga et Saphir Alpha':['azahar'],
  'Pokémon Soleil':['azahar'],
  'Pokémon Ultra-Soleil et Ultra-Lune':['azahar'],
  'Pokémon X et Y':['azahar'],
  'Pokémon Écarlate et Violet':['eden'],
  'Pokémon Émeraude':['mgba'],
  'Pokémon Épée':['eden'],
  'The Legend of Zelda':['mesen'],
  'The Legend of Zelda: A Link Between Worlds':['azahar'],
  'The Legend of Zelda: A Link to the Past':['mesen'],
  'The Legend of Zelda: A Link to the Past & Four Swords':['mgba'],
  'The Legend of Zelda: Breath of the Wild':['cemu','eden','eglantine'],
  'The Legend of Zelda: Echoes of Wisdom':['eden'],
  'The Legend of Zelda: Four Swords Adventures':['dolphin'],
  "The Legend of Zelda: Link's Awakening":['mesen'],
  "The Legend of Zelda: Link's Awakening (2019)":['eden'],
  'The Legend of Zelda: Majora’s Mask':['project64'],
  'The Legend of Zelda: Majora’s Mask 3D':['azahar'],
  'The Legend of Zelda: Ocarina of Time':['project64'],
  'The Legend of Zelda: Ocarina of Time 3D':['azahar'],
  'The Legend of Zelda: Oracle of Ages':['mesen'],
  'The Legend of Zelda: Oracle of Seasons':['mesen'],
  'The Legend of Zelda: Phantom Hourglass':['melonds'],
  'The Legend of Zelda: Skyward Sword':['dolphin'],
  'The Legend of Zelda: Skyward Sword HD':['eden'],
  'The Legend of Zelda: Spirit Tracks':['melonds'],
  'The Legend of Zelda: Tears of the Kingdom':['eden','eglantine'],
  'The Legend of Zelda: The Minish Cap':['mgba'],
  'The Legend of Zelda: The Wind Waker':['dolphin','cemu'],
  'The Legend of Zelda: Tri Force Heroes':['azahar'],
  'The Legend of Zelda: Twilight Princess':['dolphin','cemu'],
  'Zelda II: The Adventure of Link':['mesen']
};

function renderAvailability(gameName, gameSource) {
  const support = String(gameSource?.support || '');
  const isComputerRelease = /\bPC\b|macOS|Linux/i.test(support);
  let cards = '';
  let isEmulatorSection = false;

  if (isComputerRelease) {
    // Liens déjà présents dans cette version : conservés sans changement pour les jeux PC.
    const providers = [
      {name:'AnkerGames',url:'https://ankergames.net?utm_source=chatgpt.com',logo:'assets/site-logos/ankergames.png'},
      {name:'SteamUnlocked',url:'https://steamunlocked.org?utm_source=chatgpt.com',logo:'assets/site-logos/steamunlocked.png'},
      {name:'FileCR',url:'https://filecr.com/home/?utm_source=chatgpt.com',logo:'assets/site-logos/filecr.png'}
    ];
    cards = providers.map(({name,url,logo}) =>
      `<a class="availability-card is-linked" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('openSite'))}: ${name}"><img class="availability-logo" src="${logo}" alt="" loading="lazy"><span class="availability-copy"><span class="availability-provider">${name}</span><span class="availability-status">${esc(t('openSite'))} <b>↗</b></span></span></a>`
    ).join('');
  } else {
    const emulatorIds = MOONDRIIL_GAME_EMULATORS[gameName] || [];
    if (!emulatorIds.length) return '';
    isEmulatorSection = true;
    cards = emulatorIds.map(id => {
      const emulator = MOONDRIIL_EMULATORS[id];
      if (!emulator) return '';
      return `<a class="availability-card is-linked emulator-availability-card" href="${emulator.url}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t('openSite'))}: ${esc(emulator.name)} (${esc(emulator.systems)})"><span class="availability-emulator-mark" aria-hidden="true">🎮</span><span class="availability-copy"><span class="availability-provider">${esc(emulator.name)}</span><span class="availability-platform">${esc(emulator.systems)}</span><span class="availability-status">${esc(t('openSite'))} <b>↗</b></span></span></a>`;
    }).join('');
  }
  if (!cards) return '';
  return `<section class="detail-availability"><div class="detail-section-label"><span>03</span><b>${esc(t('availableSection'))}</b><i></i></div>${isEmulatorSection ? '' : `<p class="availability-note">${esc(t('availabilityNote'))}</p>`}<div class="availability-grid${isEmulatorSection?' is-emulator-grid':''}">${cards}</div></section>`;
}

function openGame(name) {
  const source = games[name];
  if (!source) return;
  activeGame = name;
  modalMode = 'game';
  const g = localizedGame(name,source);
  const displayName = g.displayName;
  const details = [
    [t('releaseDate'),g.date,'◷'],[t('studio'),g.studio,'✧'],[t('creation'),g.creator,'✦'],[t('development'),g.development,'⌁'],
    [t('platforms'),g.support,'▣'],[t('editions'),g.remasters,'◇'],[t('sales'),g.sales,'↗'],[t('price'),g.price,'¤']
  ];
  $('#modalContent').innerHTML = `
  <div class="detail-page">
   <section class="detail-hero">
    <img class="detail-backdrop" id="detailBackdrop" alt="" aria-hidden="true"><div class="detail-shade"></div>
    <div class="detail-topline"><span>✦ MOONDRIIL ARCHIVES</span><span>${esc(t('collectionSheet'))}</span></div>
    <div class="detail-hero-main"><img class="detail-cover" src="${esc(g.image)}" alt="${esc(t('cover'))} ${esc(displayName)}"><div class="detail-titleblock">
     <div class="detail-kicker">${esc(g.license||t('videoGame'))}</div><h2>${esc(displayName)}</h2>
     <div class="detail-subline"><span>${esc(g.genre||'')}</span><i></i><span>${esc(g.date||t('unknownDate'))}</span></div>
    </div></div><div class="detail-hero-bottom"><span>${esc(t('oneWork'))}</span><span>✧</span></div>
   </section>
   <section class="detail-content">
    <section class="detail-description beam-hover" tabindex="0" aria-label="${esc(t('ariaCollection'))}">
     <div class="description-overline"><span class="description-number">01</span><span class="description-category">${esc(t('storyUniverse'))}</span><span class="description-star">✦</span></div>
     <div class="description-title-wrap"><span class="description-ornament">❝</span><h3 class="description-title">${t('descriptionTitle')}</h3></div>
     <p class="description-text">${esc(g.description||t('noDescription'))}</p>
     <div class="description-signature"><span></span><small>${esc(t('chronicles'))}</small><span></span></div>
    </section>
    <div class="detail-data"><div class="detail-section-label"><span>02</span><b>${esc(t('technicalSheet'))}</b><i></i></div>
     <div class="detail-grid">${details.map(([label,value,icon])=>`<div class="detail-tile"><span class="tile-icon">${icon}</span><div><small>${esc(label)}</small><strong>${esc(value||t('notProvided'))}</strong></div></div>`).join('')}</div>
    </div>
    ${renderAvailability(name,source)}
    <div class="detail-bottom-actions"><div><span class="detail-bottom-mark">✦</span><span>${esc(t('preserved'))}</span></div><button class="modal-fav" id="modalFav">${favorites.has(name)?'♥  '+esc(t('removeFavorite')):'♡  '+esc(t('addFavorite'))}</button></div>
   </section>
  </div>`;
  const backdrop = $('#detailBackdrop');
  backdrop.src = g.wallpaper || g.image;
  backdrop.onerror = () => { backdrop.onerror=null; backdrop.src=g.image; };
  $('#modalFav').onclick = () => { toggle(name); openGame(name); };
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function openStudioModal() {
  modalMode = 'studios';
  activeGame = null;
  const names = [...new Set(Object.values(games).map(g=>g.studio).filter(Boolean))].sort((a,b)=>a.localeCompare(b,language));
  $('#modalContent').innerHTML = `<div class="studio-list"><div class="eyebrow">${esc(t('creators'))}</div><h2>${esc(t('studiosPublishers'))}</h2><p>${names.length} ${esc(t('studiosInCatalog'))}</p><div class="studio-chips">${names.map(n=>`<button data-studio="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
  document.querySelectorAll('[data-studio]').forEach(b => b.onclick = () => {
    close(); filter='all'; query=b.dataset.studio.toLowerCase(); $('#searchInput').value=b.dataset.studio; $('#clearSearch').hidden=false; render(); $('#bibliotheque').scrollIntoView({behavior:'smooth'});
  });
}
function openSupportModal() {
  const copy = (window.MOONDRIIL_SUPPORT_I18N && window.MOONDRIIL_SUPPORT_I18N[language]) ||
    (window.MOONDRIIL_SUPPORT_I18N && window.MOONDRIIL_SUPPORT_I18N.fr);
  if (!copy) return;
  modalMode = 'support';
  activeGame = null;
  $('#modalContent').innerHTML = `
    <section class="support-dialog" dir="${language === 'ar' ? 'rtl' : 'ltr'}">
      <div class="support-dialog-orbit" aria-hidden="true"></div>
      <div class="support-dialog-eyebrow"><i></i>${esc(copy.eyebrow)}</div>
      <h2>${esc(copy.title)}</h2>
      <p class="support-dialog-intro">${esc(copy.intro)}</p>
      <div class="support-dialog-grid">
        <a class="support-option support-option-lys" href="https://kaidan9.github.io/Lys/#accueil" target="_blank" rel="noopener noreferrer">
          <span class="support-option-icon support-lys-icon" aria-hidden="true">LYS</span>
          <span class="support-option-kicker">${esc(copy.lysKicker)}</span>
          <strong>${esc(copy.lysTitle)}</strong>
          <span class="support-option-description">${esc(copy.lysText)}</span>
          <span class="support-option-action">${esc(copy.lysAction)} <b aria-hidden="true">↗</b></span>
        </a>
        <a class="support-option support-option-tipeee" href="https://fr.tipeee.com/soutenir-lys" target="_blank" rel="noopener noreferrer">
          <span class="support-option-icon support-tipeee-icon" aria-hidden="true">♥</span>
          <span class="support-option-kicker">${esc(copy.tipeeeKicker)}</span>
          <strong>${esc(copy.tipeeeTitle)}</strong>
          <span class="support-option-description">${esc(copy.tipeeeText)}</span>
          <span class="support-option-action">${esc(copy.tipeeeAction)} <b aria-hidden="true">↗</b></span>
        </a>
      </div>
      <p class="support-dialog-thanks"><span aria-hidden="true">✦</span>${esc(copy.thanks)}</p>
      <div class="support-dialog-signature">MOONDRIIL <i>✦</i> LYS <span>·</span> KAIDAN</div>
    </section>`;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function close() { $('#modal').hidden=true; document.body.style.overflow=''; modalMode=null; activeGame=null; const languageButton=$('#languageToggle'); if(languageButton)languageButton.setAttribute('aria-expanded','false'); }
function toggle(name) { favorites.has(name) ? favorites.delete(name) : favorites.add(name); favSave(); render(); }

function setText(selector,value) { const el=$(selector); if(el) el.textContent=value; }
function setHTML(selector,value) { const el=$(selector); if(el) el.innerHTML=value; }
function applyAboutLanguage() {
  const copy = (window.MOONDRIIL_ABOUT_I18N && window.MOONDRIIL_ABOUT_I18N[language]) ||
    (window.MOONDRIIL_ABOUT_I18N && window.MOONDRIIL_ABOUT_I18N.fr);
  if (!copy) return;
  document.querySelectorAll('[data-about-i18n]').forEach(el => {
    const value = copy[el.dataset.aboutI18n];
    if (typeof value === 'string') el.textContent = value;
  });
  const aboutLink = $('.top-nav a[href="#apropos"]');
  if (aboutLink) aboutLink.textContent = copy.nav || 'About';
  const pinterestLink = $('.kaidan-pinterest-link');
  if (pinterestLink) pinterestLink.setAttribute('aria-label', `${copy.pinterestLabel || 'Pinterest'} ↗`);
}
function applyStaticLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  const seo = {
    fr:['Moondriil — GTA VI, projets et archives vidéoludiques','Moondriil — Un dossier consacré à Grand Theft Auto VI, aux projets indépendants et à une collection de jeux vidéo.'],
    en:['Moondriil — GTA VI, projects & video game archives','Moondriil — A feature dedicated to Grand Theft Auto VI, independent projects and a video game collection.'],
    ko:['Moondriil — GTA VI, 프로젝트 및 비디오 게임 아카이브','Moondriil — Grand Theft Auto VI, 독립 프로젝트 및 비디오 게임 컬렉션 아카이브.'],
    ja:['Moondriil — GTA VI、プロジェクト、ゲームアーカイブ','Moondriil — Grand Theft Auto VI、独立プロジェクト、ゲームコレクションの特集。'],
    ru:['Moondriil — GTA VI, проекты и архив видеоигр','Moondriil — материалы о Grand Theft Auto VI, независимых проектах и коллекции видеоигр.'],
    zh:['Moondriil — GTA VI、项目与电子游戏档案','Moondriil — 关于 Grand Theft Auto VI、独立项目和电子游戏收藏的专题。'],
    no:['Moondriil — GTA VI, prosjekter og spillarkiv','Moondriil — En samling om Grand Theft Auto VI, uavhengige prosjekter og videospill.'],
    ar:['Moondriil — GTA VI والمشاريع وأرشيف ألعاب الفيديو','Moondriil — ملف حول Grand Theft Auto VI والمشاريع المستقلة ومجموعة ألعاب الفيديو.'],
    pl:['Moondriil — GTA VI, projekty i archiwum gier wideo','Moondriil — specjalny dział o Grand Theft Auto VI, niezależnych projektach i kolekcji gier wideo.'],
    cs:['Moondriil — GTA VI, projekty a videoherní archiv','Moondriil — přehled Grand Theft Auto VI, nezávislých projektů a sbírky videoher.'],
    it:['Moondriil — GTA VI, progetti e archivio videoludico','Moondriil — uno speciale su Grand Theft Auto VI, progetti indipendenti e una collezione di videogiochi.'],
    el:['Moondriil — GTA VI, έργα και αρχείο βιντεοπαιχνιδιών','Moondriil — αφιέρωμα στο Grand Theft Auto VI, σε ανεξάρτητα έργα και σε μια συλλογή βιντεοπαιχνιδιών.'],
    tr:['Moondriil — GTA VI, projeler ve video oyunu arşivi','Moondriil — Grand Theft Auto VI, bağımsız projeler ve video oyunu koleksiyonu üzerine özel içerik.'],
    gcf:['Moondriil — GTA VI, pwojé é achiv jé vidéo','Moondriil — on dosyé asi Grand Theft Auto VI, pwojé endépandan é on koleksyon jé vidéo.'],
    hi:['Moondriil — GTA VI, प्रोजेक्ट और वीडियो गेम संग्रह','Moondriil — Grand Theft Auto VI, स्वतंत्र प्रोजेक्ट और वीडियो गेम संग्रह पर एक विशेष प्रस्तुति।'],
    pt:['Moondriil — GTA VI, projetos e arquivo de videojogos','Moondriil — Um espaço dedicado a Grand Theft Auto VI, projetos independentes e uma coleção de videojogos.'],
    vi:['Moondriil — GTA VI, dự án và kho trò chơi điện tử','Moondriil — Chuyên trang về Grand Theft Auto VI, các dự án độc lập và bộ sưu tập trò chơi điện tử.'],
    ga:['Moondriil — GTA VI, tionscadail agus cartlann cluichí','Moondriil — Ábhar faoi Grand Theft Auto VI, tionscadail neamhspleácha agus bailiúchán cluichí.'],
    gd:['Moondriil — GTA VI, pròiseactan agus tasglann gheamannan','Moondriil — Duilleag mu Grand Theft Auto VI, pròiseactan neo-eisimeileach agus cruinneachadh gheamannan.'],
    cy:['Moondriil — GTA VI, prosiectau ac archif gemau fideo','Moondriil — Tudalen am Grand Theft Auto VI, prosiectau annibynnol a chasgliad gemau fideo.'],
    bm:['Moondriil — GTA VI, pɔrɔzɛw ni jɛw ka archive','Moondriil — GTA VI, pɔrɔzɛw minnu bɛ kɛ kelen-kelen, ani jɛw ka lajɛli.']
  }[language] || ['Moondriil','Moondriil'];
  document.title = seo[0];
  const meta = document.querySelector('meta[name="description"]');
  if(meta) meta.content = seo[1];
  const brand = $('.brand'); if(brand) brand.setAttribute('aria-label',t('ariaHome'));
  const nav = $('.top-nav'); if(nav) nav.setAttribute('aria-label',t('mainNav'));
  const supportLink = $('.support-link'); if(supportLink) supportLink.setAttribute('aria-label',t('supportLabel'));
  const brandLogo = $('.brand-logo'); if(brandLogo) brandLogo.alt = 'Moondriil';
  const modalClose = $('#closeModal'); if(modalClose) modalClose.setAttribute('aria-label',t('close'));
  const scrollLink = $('.gta-scroll'); if(scrollLink) scrollLink.setAttribute('aria-label',t('discoverProjects'));
  const heroImage = $('.gta-feature-art'); if(heroImage) heroImage.alt = language==='fr'?'Jason et Lucia devant une voiture à Vice City':'Jason and Lucia in front of a car in Vice City';
  const projectAlt = ['CyberLeek','XSEmu','PortWatch VI','Leonida','VIctory','XCL','AnyXboxX','Leonida Legacy','TuxBox','Five Star Recomp'].map(name => `${t('projectWord')} ${name}`);
  document.querySelectorAll('.project-logo').forEach((img,i)=>{if(projectAlt[i])img.alt=projectAlt[i];});
  setText('.brand small',t('brand'));
  setText('.top-nav a[href="#accueil"]',t('home'));
  setText('.top-nav a[data-open-library]',t('library'));
  setText('.top-nav a[href="#projets"]',t('projects'));
  setHTML('.support-link','<span aria-hidden="true">♡</span> '+esc(t('donate')));
  syncLanguageButton();
  const visitCounter=$('#visitCounter');
  const visitLabel=$('#visitCounterLabel');
  if(visitLabel)visitLabel.textContent=t('visits');
  if(visitCounter){visitCounter.setAttribute('aria-label',t('visits'));visitCounter.setAttribute('title',`Moondriil — ${t('visits')}`);}
  const visitValue=$('#visitCount');
  if(visitValue && Number.isFinite(visitCounterValue))visitValue.textContent=new Intl.NumberFormat(LOCALE_TAGS[language] || 'fr-FR').format(visitCounterValue);
  setHTML('.gta-eyebrow','<i></i> '+esc(t('special'))+' <span>·</span> MOONDRIIL');
  setHTML('.gta-live','<i></i> '+esc(t('available')));
  setText('.gta-feature-content > p',t('heroText'));
  setText('.gta-platforms .gta-pc-project-label',t('pcProject'));
  setText('.gta-disclaimer-label',t('legalWarningLabel'));
  setText('.gta-disclaimer-title',t('legalWarningTitle'));
  setText('.gta-disclaimer-copy',t('legalWarningText'));
  setHTML('.gta-primary',esc(t('exploreGta'))+' <b>↗</b>');
  setHTML('.gta-hero-secondary',esc(t('viewProjects'))+' <span>↓</span>');
  setText('.gta-side-stamp > span',t('edition'));
  setText('.gta-feature-note span:last-child',t('specialLocation'));
  setText('.gta-scroll span',t('discover'));
  setHTML('.gta-projects-heading .eyebrow','<i></i> '+esc(t('projectsEyebrow')));
  setHTML('.gta-projects-heading h2',t('projectsTitle'));
  setText('.gta-projects-heading p',t('projectsIntro'));
  const projects=[
    {selector:'.cyberleek-card',index:t('independent'),kicker:t('communityGame'),mini:t('cyberNetwork'),title:`<h3>${esc(t('projectWord'))} <em>CyberLeek</em></h3>`,desc:t('cyberDesc'),noteTitle:t('warning'),note:t('cyberWarning'),linkLabel:t('visitSite'),link:t('visitCyber'),state:'active'},
    {selector:'.xsemu-card',index:t('experimental'),kicker:t('xboxWindows'),mini:t('xcl'),title:`<h3>${esc(t('projectWord'))} <em>XSEmu</em></h3>`,desc:t('xsemuDesc'),noteTitle:t('know'),note:t('xsemuNote'),linkLabel:t('officialSite'),link:t('visitZortos'),state:'active'},
    {selector:'.portwatch-card',index:t('communityTracking'),kicker:t('portEmuPc'),mini:t('portwatchMini'),title:`<h3>${esc(t('projectWord'))} <em>PortWatch VI</em></h3>`,desc:t('portDesc'),noteTitle:t('know'),note:t('portNote'),linkLabel:t('followProgress'),link:t('explorePortwatch'),state:'active'},
    {selector:'.leonida-card',index:t('openSource'),kicker:t('recompilation'),mini:t('leonidaMini'),title:`<h3>${esc(t('projectWord'))} <em>Leonida</em></h3>`,desc:t('leonidaDesc'),noteTitle:t('projectState'),note:t('leonidaNote'),linkLabel:t('linkStatus'),link:'Out',state:'out'},
    {selector:'.victory-card',index:t('victoryType'),kicker:t('victoryKicker'),mini:t('victoryMini'),title:`<h3>${esc(t('projectWord'))} <em>VIctory</em></h3>`,desc:t('victoryDesc'),noteTitle:t('projectState'),note:t('victoryNote'),linkLabel:t('githubRepo'),link:t('openVictory'),state:'active'},
    {selector:'.xcl-card',index:t('xclType'),kicker:t('xclKicker'),mini:t('xclMini'),title:`<h3>${esc(t('projectWord'))} <em>XCL</em></h3>`,desc:t('xclDesc'),noteTitle:t('know'),note:t('xclNote'),linkLabel:t('githubRepo'),link:t('openXcl'),state:'active'},
    {selector:'.anyxboxx-card',index:t('anyxboxxType'),kicker:t('anyxboxxKicker'),mini:t('anyxboxxMini'),title:`<h3>${esc(t('projectWord'))} <em>AnyXboxX</em></h3>`,desc:t('anyxboxxDesc'),noteTitle:t('projectState'),note:t('anyxboxxNote'),linkLabel:t('githubRepo'),link:t('openAnyXboxX'),state:'active'},
    {selector:'.leonida-legacy-card',index:t('leonidaLegacyType'),kicker:t('leonidaLegacyKicker'),mini:t('leonidaLegacyMini'),title:`<h3>${esc(t('projectWord'))} <em>Leonida Legacy</em></h3>`,desc:t('leonidaLegacyDesc'),noteTitle:t('projectState'),note:t('leonidaLegacyNote'),linkLabel:t('githubRepo'),link:t('openLeonidaLegacy'),state:'active'},
    {selector:'.tuxbox-card',index:t('tuxboxType'),kicker:t('tuxboxKicker'),mini:t('tuxboxMini'),title:`<h3>${esc(t('projectWord'))} <em>TuxBox</em></h3>`,desc:t('tuxboxDesc'),noteTitle:t('know'),note:t('tuxboxNote'),linkLabel:t('githubRepo'),link:t('openTuxBox'),state:'active'},
    {selector:'.five-star-card',index:t('fiveStarType'),kicker:t('fiveStarKicker'),mini:t('fiveStarMini'),title:`<h3>${esc(t('projectWord'))} <em>Five Star Recomp</em></h3>`,desc:t('fiveStarDesc'),noteTitle:t('projectState'),note:t('fiveStarNote'),linkLabel:t('githubRepo'),link:t('openFiveStar'),state:'active'}
  ];
  projects.forEach((p,i)=>{
    const card=$(p.selector); if(!card)return;
    const idx=card.querySelector('.project-index');
    if(idx) idx.innerHTML=`${String(i+1).padStart(2,'0')} <i>/</i> ${esc(p.index)}`;
    setText(p.selector+' .project-kicker',p.kicker); setText(p.selector+' .project-mini-label',p.mini);
    setHTML(p.selector+' .project-card-copy h3',p.title);
    const desc=card.querySelector('.project-card-copy > p:first-of-type'); if(desc)desc.textContent=p.desc;
    const noteTitle=card.querySelector('.project-card-copy .project-caution b, .project-card-copy .project-status b'); if(noteTitle)noteTitle.textContent=p.noteTitle;
    const note=card.querySelector('.project-card-copy .project-caution span, .project-card-copy .project-status span'); if(note)note.textContent=p.note;
    const badge=card.querySelector('.project-state-badge span'); if(badge)badge.textContent=p.state==='out'?t('out'):t('active');
    const badgeEl=card.querySelector('.project-state-badge'); if(badgeEl)badgeEl.setAttribute('aria-label',p.state==='out'?t('unavailableProject'):t('activeProject'));
    const visit=card.querySelector('.project-visit:not(.project-visit-out)');
    if(visit){const small=visit.querySelector('small'),strong=visit.querySelector('strong');if(small)small.textContent=p.linkLabel;if(strong)strong.textContent=p.link;}
  });
  setHTML('.leonida-card .project-visit-out','<span><small>'+esc(t('linkStatus'))+'</small><strong>Out</strong></span><b aria-hidden="true">—</b>');
  setText('.gta-projects-foot span:first-child',t('projectSelection'));
  setText('.gta-projects-foot span:last-child',t('authorResponsibility'));
  setHTML('.home-library-copy .eyebrow','<i></i> '+esc(t('beyondGta')));
  setHTML('.home-library-copy h2',t('homeLibraryTitle'));
  setText('.home-library-copy > p',t('homeLibraryText'));
  setText('.home-library-button small',t('completeCollection'));
  setText('.home-library-button strong',t('exploreLibrary'));
  setText('.home-library-label',t('browseUniverse'));
  const homeLabels={strategy:t('strategy'),action:t('action'),rpg:t('rpg'),simulation:t('simulation'),narrative:t('narrative'),other:t('other')};
  document.querySelectorAll('[data-home-filter]').forEach(b=>{b.textContent=homeLabels[b.dataset.homeFilter]||b.textContent;});
  setText('.home-library-count span',t('gamesListed'));
  const stats=$('.stats'); if(stats){stats.querySelectorAll('div span').forEach((el,i)=>{const vals=[t('listed'),t('studios'),t('universes')];if(i<3)el.textContent=vals[i];});}
  setHTML('.section-heading .eyebrow','<i></i> '+esc(t('catalog')));
  setText('.section-heading h2',t('libraryTitle'));
  $('#searchInput').placeholder=t('searchPlaceholder');
  $('#clearSearch').setAttribute('aria-label',t('clearSearch'));
  const sortOptions=$('#sortSelect'); if(sortOptions){sortOptions.options[0].text=t('alpha');sortOptions.options[1].text=t('dateSort');sortOptions.options[2].text=t('studioSort');}
  setText('.category-heading > span',t('browseCategory'));
  setText('.category-heading small',t('categoryHint'));
  const filterLabels={all:t('all'),favorites:t('favorites'),strategy:t('strategy'),action:t('action'),rpg:t('rolePlaying'),simulation:t('simulationManagement'),narrative:t('narrativeAdventure'),other:t('other')};
  document.querySelectorAll('.filter').forEach(b=>{
    const label=filterLabels[b.dataset.filter]; if(!label)return;
    const count=b.querySelector('span'); b.innerHTML=(b.dataset.filter==='all'?'✦ ':'')+esc(label)+(count?` <span id="allCount">${Object.keys(games).length}</span>`:'');
  });
  setText('.results-line span:last-child',t('resultCollection'));
  setText('#emptyState h3',t('noResults'));setText('#emptyState p',t('noResultsHint'));setText('#resetFilters',t('reset'));
  setHTML('.explore-intro .eyebrow','<i></i> '+esc(t('beyondGames')));
  setHTML('.explore-intro h2',t('exploreTitle'));setText('.explore-intro p',t('exploreText'));
  setText('.explore-card span',t('collection'));setText('.explore-card h3',t('studiosPublishers'));setText('.explore-card p',t('studioText'));
  setHTML('#studioExplore',esc(t('browseStudios'))+' <b>↗</b>');
  setText('.about .eyebrow',t('spirit'));setText('.about h2',t('aboutTitle'));setText('.about p',t('aboutText'));
  setText('.stats-note',t('statsNote'));
  $('#gridView').setAttribute('aria-label',t('gridView'));
  $('#listView').setAttribute('aria-label',t('listView'));
  setText('.gta-footer > span:nth-child(2)',t('footerProjects'));
  setText('.footer-support',t('supportSites'));setText('.gta-footer > a:last-child',t('backTop'));
  applyAboutLanguage();
  if (window.applySiteMusicLanguage) window.applySiteMusicLanguage();
}
function applyLanguage() {
  applyStaticLanguage();
  render();
  if(modalMode==='game' && activeGame) openGame(activeGame);
  else if(modalMode==='studios') openStudioModal();
  else if(modalMode==='support') openSupportModal();
}
function setLanguage(next) {
  if(next===language)return;
  language=next;
  try { localStorage.setItem('moondriil-language',language); } catch(e) {}
  applyLanguage();
}

function normalizeAboutGameName(value) {
  return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[’‘']/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function installAboutGameLinks() {
  const about = document.querySelector('.kaidan-about');
  if (!about) return;

  const aliases = {
    'the witcher iii': 'The Witcher 3: Wild Hunt',
    'baldur s gate iii': 'Baldur’s Gate 3',
    'red dead redemption ii': 'Red Dead Redemption 2',
    'assassin s creed unity': 'Assassin’s Creed Unity',
    'assassin s creed odyssey': 'Assassin’s Creed Odyssey',
    'anno 117': 'Anno 117: Pax Romana',
    'assassin s creed syndicate': 'Assassin’s Creed Syndicate',
    'assassin s creed valhalla': 'Assassin’s Creed Valhalla',
    'the sims 3': 'Les Sims 3',
    'the sims 4': 'Les Sims 4',
    'the sims medieval': 'Les Sims Médiéval',
    'gta san andreas': 'Grand Theft Auto: San Andreas'
  };
  const catalog = new Map(Object.keys(games).map(name => [normalizeAboutGameName(name), name]));
  const resolveGame = label => {
    const normalized = normalizeAboutGameName(label);
    const alias = aliases[normalized];
    if (alias && games[alias]) return alias;
    return catalog.get(normalized) || null;
  };

  about.querySelectorAll('.kaidan-game-chips span, .kaidan-memory-tags span').forEach(item => {
    const gameName = resolveGame(item.textContent);
    if (!gameName) return; // A game absent from the catalogue stays plain text.
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'kaidan-game-chip';
    button.dataset.aboutGame = gameName;
    button.textContent = item.textContent;
    item.replaceWith(button);
  });

  about.addEventListener('click', event => {
    const trigger = event.target.closest('[data-about-game]');
    if (!trigger || !about.contains(trigger)) return;
    const gameName = trigger.dataset.aboutGame;
    if (games[gameName]) {
      event.preventDefault();
      openGame(gameName);
    }
  });
}

function initVisitCounter() {
  const output = document.getElementById('visitCount');
  if (!output) return;

  // CounterAPI keeps this total remotely, so it survives site deployments and visitor sessions.
  // The namespace/key intentionally remain unchanged to preserve the existing public total.
  const namespace = 'moondriil-archives';
  const key = 'site-visits-total';
  const isLocalPreview = location.protocol === 'file:' ||
    location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  let attempt = 0;

  const renderValue = response => {
    const value = Number(response && response.value);
    if (!Number.isFinite(value) || value < 0) return false;
    visitCounterValue = value;
    output.textContent = new Intl.NumberFormat(LOCALE_TAGS[language] || 'fr-FR').format(value);
    output.setAttribute('data-loaded', 'true');
    output.title = 'Moondriil — total des visites enregistré à distance';
    return true;
  };

  const requestValue = (readOnly, onSuccess, onFailure) => {
    const callbackName = `__moondriilCounter_${Date.now()}_${++attempt}`;
    const request = document.createElement('script');
    let finished = false;
    const timeout = window.setTimeout(() => finish(false), 8500);
    const finish = (success, response) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      request.remove();
      try { delete window[callbackName]; }
      catch (e) { window[callbackName] = undefined; }
      if (success) onSuccess(response);
      else onFailure();
    };

    window[callbackName] = response => {
      if (renderValue(response)) finish(true, response);
      else finish(false);
    };
    request.async = true;
    const params = new URLSearchParams({ callback: callbackName });
    if (readOnly) params.set('readOnly', 'true');
    request.src = `https://counterapi.com/api/${encodeURIComponent(namespace)}/view/${encodeURIComponent(key)}?${params.toString()}`;
    request.onerror = () => finish(false);
    document.head.appendChild(request);
  };

  // On the deployed website, the first request adds one pageview.
  // Local ZIP previews never increment the public total.
  requestValue(isLocalPreview, () => {}, () => {
    // If the pageview response is blocked or times out, try to retrieve the stored total
    // without incrementing it a second time.
    requestValue(true, () => {}, () => {
      output.textContent = '—';
      output.removeAttribute('data-loaded');
      output.title = 'Compteur de visites momentanément indisponible';
    });
  });
}

function init() {
  try {
    games = window.MOONDRIIL_GAMES || {};
    if(!Object.keys(games).length) throw new Error('Empty catalogue');
    const studios = new Set(Object.values(games).map(g=>g.studio).filter(Boolean));
    $('#totalGames').textContent=Object.keys(games).length;
    const homeGameCount=$('#homeGameCount'); if(homeGameCount)homeGameCount.textContent=Object.keys(games).length;
    $('#studioCount').textContent=studios.size;
    $('#genreCount').textContent=new Set(Object.values(games).map(genre)).size;
    favSave(); applyStaticLanguage(); render(); installAboutGameLinks();
  } catch(e) {
    grid.innerHTML=`<p>${esc(t('unavailableCatalog'))}</p>`;
    console.error(e);
  }
  grid.onclick=e=>{
    const button=e.target.closest('[data-fav]');
    if(button){e.stopPropagation();toggle(button.dataset.fav);return;}
    const card=e.target.closest('[data-name]'); if(card)openGame(card.dataset.name);
  };
  grid.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.name)openGame(e.target.dataset.name);};
  document.querySelectorAll('.filter').forEach(button=>button.onclick=()=>{
    document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));
    button.classList.add('active');filter=button.dataset.filter;
    document.querySelectorAll('.quick-category').forEach(x=>x.classList.toggle('is-current',x.dataset.homeFilter===filter));
    render();
  });
  document.querySelectorAll('[data-home-filter]').forEach(button=>button.onclick=()=>openLibrary(button.dataset.homeFilter));
  document.querySelectorAll('[data-open-library]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openLibrary('all');}));
  $('#searchInput').oninput=e=>{query=e.target.value.toLowerCase().trim();$('#clearSearch').hidden=!e.target.value;render();};
  $('#clearSearch').onclick=()=>{$('#searchInput').value='';query='';$('#clearSearch').hidden=true;render();$('#searchInput').focus();};
  $('#sortSelect').onchange=e=>{sort=e.target.value;render();};
  $('#gridView').onclick=()=>{list=false;$('#gridView').classList.add('selected');$('#listView').classList.remove('selected');render();};
  $('#listView').onclick=()=>{list=true;$('#listView').classList.add('selected');$('#gridView').classList.remove('selected');render();};
  $('#favoritesShortcut').onclick=()=>openLibrary('favorites');
  $('#resetFilters').onclick=()=>{
    filter='all';query='';$('#searchInput').value='';$('#clearSearch').hidden=true;
    document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));
    document.querySelectorAll('.quick-category').forEach(x=>x.classList.toggle('is-current',x.dataset.homeFilter==='all'));
    render();
  };
  $('#closeModal').onclick=close;
  const supportTrigger = $('#openSupportModal');
  if (supportTrigger) supportTrigger.addEventListener('click', openSupportModal);
  document.querySelectorAll('[data-open-support]').forEach(button => button.addEventListener('click', openSupportModal));
  $('#modal').onclick=e=>{if(e.target.id==='modal')close();};
  document.onkeydown=e=>{
    if(e.key==='Escape')close();
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchInput').focus();}
  };
  $('#studioExplore').onclick=openStudioModal;
  const languageToggle=$('#languageToggle');
  if(languageToggle)languageToggle.addEventListener('click',openLanguagePicker);
  const featuredGameButton=$('#featuredGame');
  if(featuredGameButton)featuredGameButton.onclick=()=>openGame('Grand Theft Auto VI');
}
initVisitCounter();
init();
