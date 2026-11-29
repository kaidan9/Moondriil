/* Bamanankan (Bambara) — premier niveau de traduction de l'interface Moondriil.
   Les noms propres, titres de jeux et termes techniques restent inchangés. */
(() => {
  const ui = {
    chooseLanguage: 'Kan sugandi',
    home: 'So', library: 'Jɛw ka lajɛli', projects: 'Pɔrɔzɛw', donate: 'Dɛmɛ',
    brand: 'JƐW KA ARCHIVE', special: 'KUNNAFONI JƐLEN', available: 'SISAN BƐ SE KA LƐN',
    heroText: 'Vice City bɛ i makɔnɔ. Don Jason ni Lucia ka diɲɛ la, neon fitiniw, tile ka gɛlɛn ni Leonida ka siraw kɔnɔ.',
    pcProject: 'PƆRƆZƐ PC KAMA', exploreGta: 'GTA VI lajɛ', viewProjects: 'Pɔrɔzɛw lajɛ',
    edition: 'MOONDRIIL DILAN', discover: 'PƆRƆZƐW LƐN', specialLocation: 'MOONDRIIL DILAN JƐLEN',
    projectsEyebrow: 'GTA VI KA DIƝƐ, JƐ KA KAN',
    projectsTitle: 'Pɔrɔzɛ tan. <em>Kanuya kelen.</em>',
    projectsIntro: 'Aw ye pɔrɔzɛ minnu bɛ GTA VI, a ka baarakɛminɛnw ni PC kan a lajɛli fɛ, olu lajɛ.',
    active: 'BAARA KƐRA', out: 'BAARA TƐ', independent: 'PƆRƆZƐ YƐRƐMA',
    communityGame: 'JAMA · JƐW', cyberNetwork: 'CYBERLEEK NETWORK',
    warning: 'HALI', cyberWarning: 'Sitɛ in bɛ wari sara fɛnw ni kriptomɔnɛ ka kuntigiw jira. Moondriil ma se ka o tiɲɛya lajɛ. I ka fɛn o fɛn san wala a lajɛ, a ɲɛfɔlɔ kɔrɔ.',
    visitSite: 'SITƐ LƐN', visitCyber: 'CyberLeek lajɛ', experimental: 'KƐKƐLA BAARA',
    xboxWindows: 'XBOX SERIES · WINDOWS', xcl: 'XSEMU · XCL', know: 'A fɔlɔ dɔn',
    officialSite: 'SITƐ TIƝƐN', visitZortos: 'Zortos.me lajɛ',
    communityTracking: 'JAMA KA ƝƐFƆ', portEmuPc: 'PORTAGE · ÉMULATION · PC', portwatchMini: 'PORTWATCH VI',
    followProgress: 'ƝƐFƆ KƆLƆSIRA', explorePortwatch: 'PortWatch VI lajɛ',
    openSource: 'OPEN SOURCE', recompilation: 'RECOMPILATION · PC',
    projectState: 'PƆRƆZƐ KA FƆLƆ', githubRepo: 'GITHUB KA DOSIYE',
    linkStatus: 'LIEN KA KƐCƐ', projectSelection: 'MOONDRIIL ✦ PƆRƆZƐ YƐRƐMAW',
    authorResponsibility: 'PƆRƆZƐ KULU TƐ A TIGI WƐRƐ LA',
    legalWarningLabel: 'HALIYA',
    legalWarningTitle: 'Téléchargement ni installation: mɔgɔ kelen-kelen bɛ a la',
    legalWarningText: 'Moondriil tɛ ficheriw minnu bɛ sitɛ wɛrɛw la, olu mara walima olu fara. Sitɛ in bɛ lienw ni kunnafoniw dɔrɔn di walasa mɔgɔw ka se ka pɔrɔzɛw ni fɛnw sɔrɔ, minnu dɔw tɛ wari sara. Fɛn o fɛn lajɛli, téléchargement ni installation bɛ kɛ mɔgɔ min b’a kɛ ka kan. Moondriil tɛ virus, logiciel malveillant, données tununi walima fɛn jugu minnu bɛ se ka bɔ o fɛnw la, olu la.',
    beyondGta: 'GTA VI KƆFƐ', homeLibraryTitle: 'Moondriil <em>ka archive.</em>',
    homeLibraryText: 'Jɛw ka lajɛli ye ne yɛrɛ ka fɛn ye. A bɛ jɛw, studios ni baarakɛlaw labɛn walasa ka olu sɔrɔ nɔgɔya la.',
    completeCollection: 'JƐW BƐƐ', exploreLibrary: 'Jɛw ka lajɛli lajɛ', browseUniverse: 'DIƝƐW KƆNƆ TAAMA',
    strategy: 'Strateji', action: 'Kɛwalew ni taama', rpg: 'RPG', simulation: 'Simulation', narrative: 'Tariku', other: 'Wɛrɛw',
    gamesListed: 'JƐW MINNU BƐ ARCHIVE KƆNƆ', listed: 'JƐW SƐBƐNNIN', studios: 'STUDIOS NI ÉDITEURS', universes: 'DIƝƐW KA ƝINI',
    catalog: 'JƐW KA LAAJƐLI', libraryTitle: 'Jɛw ka lajɛli',
    searchPlaceholder: 'Tɔgɔ, diɲɛ, studio, genre…', clearSearch: 'Ɲini dogo',
    alpha: 'Tɔgɔw ka lajɛli', dateSort: 'Bɔ wagati', studioSort: 'Studio',
    browseCategory: 'GENREW KƆNƆ ƝINI', categoryHint: 'Genre dɔ sugandi walasa ka jɛw lajɛ',
    all: 'BƐƐ', favorites: 'Ne ka fɛnw', rolePlaying: 'Jɛw ka rôle · RPG',
    simulationManagement: 'Simulation ni ɲɛnabɔli', narrativeAdventure: 'Tariku ni taama',
    selectedWorks: 'jɛw ninnu kɔnɔ', noResults: 'Fɛn dɔ ma sɔrɔ',
    noResultsHint: 'Ɲini wɛrɛ wala genre wɛrɛ lajɛ.', reset: 'Filɛli segin',
    beyondGames: 'JƐW KƆFƐ', exploreTitle: 'Dilan <br/><em>ka baaraw.</em>',
    exploreText: 'Jɛ kulu kelen-kelen bɛ studio, hakili ni waati kɛ. Aw ye mɔgɔ minnu bɛ diɲɛw dilan, olu dɔn.',
    collection: 'LAJƐLI', studiosPublishers: 'Studios ni éditeurs',
    studioText: 'Jɛ minnu bɛ i ka diɲɛw dilan, olu dilankɛlaw ni éditeurw dɔn.',
    browseStudios: 'Studios lajɛ', spirit: 'MOONDRIIL KA HAKILI',
    aboutTitle: 'Catalogue kelen, diɲɛ caman.',
    aboutText: 'Moondriil ye jɛw ka lajɛli ye. A bɛ jɛw mara, olu kunnafoniw sɛbɛn ani ka olu segin sɔrɔ.',
    projectWord: 'Pɔrɔzɛ', footerProjects: 'GRAND THEFT AUTO VI · PƆRƆZƐ YƐRƐMAW',
    supportSites: '♡ Sitɛ fila dɛmɛ', backTop: 'Sanfɛ segin ↑',
    resultSuffix: 'ninnu kɔnɔ', videoGame: 'JƐ VIDEO', clear: 'Ɲini dogo', cover: 'Ja min bɛ',
    addFavorite: 'A fara ne ka fɛnw kan', removeFavorite: 'A bɔ ne ka fɛnw la',
    availableSection: 'MIN BƐ SƆRƆ',
    availabilityNote: 'Lieni bɛ platform sitɛw la. Jɛ min bɛ sɔrɔ, o lajɛ platform kelen-kelen ka catalogue kɔnɔ.',
    openSite: 'Sitɛ dayɛlɛ', collectionSheet: 'JƐ KA FƐRƐ', unknownDate: 'Bɔ wagati tɛ dɔn',
    visualSource: 'Ja ka bɔyɔrɔ lajɛ', findWallpaper: 'Google Images kɔnɔ wallpaper ɲini',
    otherImages: 'Ja wɛrɛw', collectionVisual: 'Lajɛli ka ja',
    oneWork: 'JƐ KELEN · DIƝƐ KELEN', storyUniverse: 'TARIKU · DIƝƐ · KƐWALI',
    descriptionTitle: '<em>Taama</em> kɔnɔ', noDescription: 'Fɔlɔfɔli dɔ tɛ yen.',
    technicalSheet: 'JƐ KA FƐRƐ', releaseDate: 'BƆ WAGATI', studio: 'STUDIO',
    creation: 'DILAN', development: 'DILAN KƐWALI', platforms: 'PLATFORMS',
    editions: 'ÉDITIONS', sales: 'SAN', price: 'SARA', notProvided: 'A ma di',
    chronicles: 'MOONDRIIL · JƐW KA TARIKU', preserved: 'MOONDRIIL KA ARCHIVE KƆNƆ',
    creators: '✦ DILANKƐLAW',
    studiosInCatalog: 'studios ni éditeurs bɛ catalogue kɔnɔ. Tɔgɔ dɔ sugandi walasa ka a ka jɛw sɔrɔ.',
    unavailableCatalog: 'Archive ma se ka dayɛlɛ: catalogue ma sɔrɔ.',
    ariaHome: 'Moondriil, so', ariaCollection: 'Jɛ ka fɔlɔfɔli',
    switchToEnglish: 'English kan na'
  };

  const about = {
    nav: 'Ne ka kuma', eyebrow: 'NE KA JƐW KUNNAFONI', profileKicker: 'JƐW KƐLƐ',
    profileCaption: 'Jɛw kanuya bɛ ne bolo, denmisɛnna waati la', aboutStamp: 'NE KUNNAFONI',
    genreStrategy: '◈ STRATEJI', genreManagement: '⌂ ƝƐNABƆLI',
    genreAdventure: '✧ TAAMA', genreRpg: '◇ RPG',
    title: 'Jɛw ye ne ka kanuya ye, denmisɛnna waati la.',
    intro: 'Ne tɔgɔ ye Kaidan ye. Ne ka san 24 ye. Jɛw bɛ ne ka ɲɛnamaya kɔnɔ, ne denmisɛnna waati la. Ne bɛ fɛ ka taama, dugu ni jamana kura sigi, fɛnnafolo ɲɛnabɔ ani ka ne yɛrɛ ka tariku kɛ.',
    aliasLabel: 'JƐW KƆNƆ TƆGƆ', ageLabel: 'SAN', ageValue: 'san 24',
    favoriteLabel: 'JƐ KANUYAN', favoriteValue: 'The Elder Scrolls V: Skyrim',
    pinterestLabel: 'Ne ka Pinterest', pinterestHint: 'Ne ka yeli ni ne ka hakiliw', emailLabel: 'IMƐL',
    storyEyebrow: 'NE FƆLƆ KA SƐBƐN', storyTitle: 'Kanuya in daminɛna fɔlɔ.',
    storyText: 'Ne tun ka san duuru, ne tun bɛ Grand Theft Auto: San Andreas ni Medieval II: Total War kɛ. O waati kɔfɛ, ne ma jɛw kanuya bila. Ne bɛ fɛ ka yɔrɔw lajɛ, ka jɔyɔrɔw sigi, ka hakili kɛ ani ka taama belebelew kɛ.',
    interestsEyebrow: 'NE BƐ MUN FƐ', interestsTitle: 'Ɲɛnabɔli, strateji ani taama.',
    interestsText: 'Ne ka fɛ ka jɛw kɛ minnu bɛ ɲɛnabɔli, strateji ani taama jira. Ne bɛ fɛ ka dugu sigi ani ka a ɲɛnabɔ, wa ka diɲɛ kura dɔn ani ka tariku kɔlɔsi.',
    favoriteEyebrow: 'JƐ MIN BƐ NE KAN', favoriteTitle: 'Skyrim, ne ka diɲɛ kanuyan.',
    favoriteText: 'The Elder Scrolls V: Skyrim ye jɛ min bɛ ne ka ɲɛnamaya kɔnɔ yɔrɔ jɛlen ye. O ye ne ka jɛ kanuyan ye. Ne bɛ fɛ ka segin a la, ka diɲɛjanw lajɛ ani ka taama kɛ.',
    libraryEyebrow: 'NE KA JƐW', libraryTitle: 'Diɲɛ minnu la ne tun donna.',
    libraryIntro: 'Jɛw dɔw minnu ye ne ka taama kɔnɔ, ka bila ka ɲɛnabɔli jɛw ni taama belebelew lajɛ.',
    groupRpg: 'RPG ni diɲɛ janw', groupAdventure: 'Kɛwalew ni taama',
    groupStrategy: 'Strateji ni ɲɛnabɔli', groupSimulation: 'Simulation ni ɲɛnamaya',
    groupPokemon: 'Pokémon ka diɲɛ', footer: 'KAIDAN · JƐW KƐLƐ DENMISƐNNA WAATI LA · MOONDRIIL'
  };

  const support = {
    eyebrow: 'DƐMƐLI YƐRƐMA', title: 'Pɔrɔzɛ fila, kanuya kelen.',
    intro: 'Moondriil ni LYS ye ne yɛrɛ ka pɔrɔzɛ fila ye, ne bɛ olu dilan ni kanuya ye. Ninnu bɛ lienw di walasa aw ka ne ka pɔrɔzɛ wɛrɛ dɔn, ani ni aw b’a fɛ, ka olu dɛmɛ.',
    lysKicker: 'NE KA PƆRƆZƐ WƐRƐ', lysTitle: 'LYS dɔn',
    lysText: 'Encyclopédie yɛrɛma min bɛ tariku, politika ni dɔnniya kan. Jamanatigiw, dynasties, kɛwalew ni kunnafoni wɛrɛw lajɛ.',
    lysAction: 'LYS sitɛ lajɛ', tipeeeKicker: 'PƆRƆZƐ FILA DƐMƐ',
    tipeeeTitle: 'Ne dɛmɛ Tipeee la',
    tipeeeText: 'I ka dɛmɛ bɛ ne dɛmɛ waati, baarakɛminɛnw ni yɛlɛmani minnu ne bɛ kɛ Moondriil ni LYS la. Dɛmɛ dɔɔnin bɛɛ nafolo ye.',
    tipeeeAction: 'Tipeee lajɛ',
    thanks: 'Aw ni ce ka na, ka lajɛ ani ka dɛmɛ. O bɛ ne dɛmɛ walasa ne ka pɔrɔzɛ yɛrɛma fila ka taa ɲɛ.'
  };

  const music = {
    dock: 'DONKILI', kicker: 'MOONDRIIL · DONKILI', title: 'Sitɛ in ka donkili',
    loop: 'A BƐ SEGİN KƐ · MINITI 19 KAN', volume: 'Donkili ka fanga',
    play: 'Donkili daminɛ', pause: 'A bila', close: 'Donkili player datugu',
    open: 'Donkili player dayɛlɛ', foot: 'MOONDRIIL · SITƐ KA DONKILI',
    repeat: 'A BƐ SEGİN KƐ',
    gesture: 'Navigateur ma sɔn autoplay ma. Sitɛ in kan klikɛ walima ka keyboard ka butɔn dɔ digi walasa donkili ka daminɛ.',
    playing: 'Donkili bɛ taa ɲɛ, a bɛna segin daminɛ la.',
    paused: 'Donkili bɛ bila.',
    error: 'Audio file ma se ka kɛ. Sitɛ in lajɛ kokura ani ka a kɛ kokura.'
  };

  window.MOONDRIIL_I18N = window.MOONDRIIL_I18N || {};
  window.MOONDRIIL_I18N.bm = Object.assign(window.MOONDRIIL_I18N.bm || {}, ui);
  window.MOONDRIIL_ABOUT_I18N = window.MOONDRIIL_ABOUT_I18N || {};
  window.MOONDRIIL_ABOUT_I18N.bm = about;
  window.MOONDRIIL_SUPPORT_I18N = window.MOONDRIIL_SUPPORT_I18N || {};
  window.MOONDRIIL_SUPPORT_I18N.bm = support;
  window.MOONDRIIL_MUSIC_I18N = window.MOONDRIIL_MUSIC_I18N || {};
  window.MOONDRIIL_MUSIC_I18N.bm = music;
  window.MOONDRIIL_LANGUAGE_SUBTITLES = window.MOONDRIIL_LANGUAGE_SUBTITLES || {};
  window.MOONDRIIL_LANGUAGE_SUBTITLES.bm = 'Moondriil ka kan sugandi.';
})();
