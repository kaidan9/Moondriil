/*
 * MOONDRIIL PERSONAL SPOTIFY PLAYER
 * OAuth Authorization Code + PKCE, Spotify Web Playback SDK, per-visitor session.
 * No client secret and no Spotify token are sent to the Moondriil server.
 */
(function () {
  'use strict';

  const CONFIG = window.MOONDRIIL_SPOTIFY_CONFIG || {};
  const AUTH_ENDPOINT = 'https://accounts.spotify.com/authorize';
  const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
  const API_BASE = 'https://api.spotify.com/v1';
  const SESSION_TOKEN_KEY = 'moondriil_spotify_session_v1';
  const VERIFIER_KEY = 'moondriil_spotify_pkce_verifier';
  const STATE_KEY = 'moondriil_spotify_oauth_state';

  const translations = {
    fr: {
      dock:'MUSIQUE', kicker:'MOONDRIIL · MUSIC', title:'Ton espace Spotify', closeLabel:'Fermer',
      loginTitle:'Ta musique. Ton compte. Ton Moondriil.',
      loginText:'Connecte-toi avec ton propre compte Spotify pour retrouver tes playlists et écouter ta musique directement ici.',
      connect:'Se connecter avec Spotify', privacy:'Connexion sécurisée Spotify · Aucun mot de passe n’est partagé avec Moondriil.',
      configure:'Configuration requise : ajoute le Client ID de ton application Spotify dans spotify-config.js.',
      connecting:'Connexion à Spotify…', loading:'Chargement de ton espace musical…',
      connected:'COMPTE CONNECTÉ', logout:'Déconnexion', playlists:'TES PLAYLISTS',
      noPlaylists:'Aucune playlist disponible sur ce compte.', playlistCount:'{count} titres',
      playPlaylist:'Écouter', nowPlaying:'EN COURS DE LECTURE', nothingPlaying:'Aucun morceau en lecture',
      previous:'Morceau précédent', play:'Lecture', pause:'Pause', next:'Morceau suivant',
      volume:'Volume', deviceReady:'Lecteur Moondriil prêt', deviceConnecting:'Préparation du lecteur…',
      premium:'Spotify Premium est nécessaire pour écouter depuis le lecteur intégré.',
      notAllowed:'Ce compte Spotify n’est pas autorisé à utiliser cette application. En mode développement, le propriétaire doit l’ajouter à la liste des utilisateurs autorisés.',
      authError:'La connexion Spotify a échoué. Réessaie.', accessDenied:'Connexion annulée.',
      apiError:'Spotify n’a pas pu renvoyer les informations demandées. Vérifie les autorisations de l’application.',
      sdkError:'Le lecteur Spotify n’a pas pu démarrer. Vérifie la connexion et les extensions du navigateur.',
      sessionExpired:'Ta session Spotify a expiré. Reconnecte-toi.', openSpotify:'Ouvrir Spotify',
      setupHint:'Le lecteur personnel utilise la connexion officielle Spotify et nécessite une configuration développeur.',
      playlistLoading:'Chargement des playlists…', startHint:'Choisis une playlist pour commencer à écouter.',
      playError:'Impossible de lancer cette playlist. Vérifie ton abonnement Premium et réessaie.',
      trackUnknown:'Morceau inconnu', artistUnknown:'Artiste inconnu',
      setupShort:'SPOTIFY · CONNEXION PERSONNELLE', likedTracks:'TES TITRES FAVORIS', noLikedTracks:'Aucun titre favori sur ce compte.', account:'Compte Spotify'
    },
    en: {
      dock:'MUSIC', kicker:'MOONDRIIL · MUSIC', title:'Your Spotify space', closeLabel:'Close',
      loginTitle:'Your music. Your account. Your Moondriil.',
      loginText:'Connect with your own Spotify account to find your playlists and listen to your music here.',
      connect:'Connect with Spotify', privacy:'Secure Spotify sign-in · Your password is never shared with Moondriil.',
      configure:'Setup required: add your Spotify app Client ID in spotify-config.js.',
      connecting:'Connecting to Spotify…', loading:'Loading your music space…', connected:'ACCOUNT CONNECTED',
      logout:'Log out', playlists:'YOUR PLAYLISTS', noPlaylists:'No playlists are available on this account.',
      playlistCount:'{count} tracks', playPlaylist:'Play', nowPlaying:'NOW PLAYING',
      nothingPlaying:'Nothing is playing', previous:'Previous track', play:'Play', pause:'Pause', next:'Next track',
      volume:'Volume', deviceReady:'Moondriil player ready', deviceConnecting:'Preparing player…',
      premium:'Spotify Premium is required to listen through the embedded player.',
      notAllowed:'This Spotify account is not authorized to use this app. In Development Mode, the owner must add it to the allowed users list.',
      authError:'Spotify sign-in failed. Please try again.', accessDenied:'Sign-in cancelled.',
      apiError:'Spotify could not return the requested information. Check the app permissions.',
      sdkError:'The Spotify player could not start. Check your connection and browser extensions.',
      sessionExpired:'Your Spotify session expired. Please sign in again.', openSpotify:'Open Spotify',
      setupHint:'The personal player uses official Spotify sign-in and requires developer setup.',
      playlistLoading:'Loading playlists…', startHint:'Choose a playlist to start listening.',
      playError:'Could not start this playlist. Check your Premium subscription and try again.',
      trackUnknown:'Unknown track', artistUnknown:'Unknown artist', setupShort:'SPOTIFY · PERSONAL SIGN-IN', likedTracks:'YOUR LIKED SONGS', noLikedTracks:'No liked songs are available on this account.', account:'Spotify account'
    },
    ko: {
      dock:'음악', kicker:'MOONDRIIL · MUSIC', title:'나만의 Spotify 공간', closeLabel:'닫기',
      loginTitle:'나의 음악, 나의 계정, 나의 Moondriil.',
      loginText:'Spotify 계정으로 로그인해 나의 플레이리스트를 불러오고 여기에서 음악을 들어보세요.',
      connect:'Spotify로 로그인', privacy:'Spotify 보안 로그인 · 비밀번호는 Moondriil과 공유되지 않습니다.',
      configure:'설정 필요: spotify-config.js에 Spotify 앱 Client ID를 추가하세요.',
      connecting:'Spotify에 연결 중…', loading:'음악 공간을 불러오는 중…', connected:'계정 연결됨', logout:'로그아웃',
      playlists:'내 플레이리스트', noPlaylists:'이 계정에서 플레이리스트를 찾을 수 없습니다.', playlistCount:'트랙 {count}개',
      playPlaylist:'재생', nowPlaying:'현재 재생 중', nothingPlaying:'재생 중인 곡이 없습니다.',
      previous:'이전 곡', play:'재생', pause:'일시정지', next:'다음 곡', volume:'볼륨',
      deviceReady:'Moondriil 플레이어 준비 완료', deviceConnecting:'플레이어 준비 중…',
      premium:'내장 플레이어로 음악을 들으려면 Spotify Premium이 필요합니다.',
      notAllowed:'이 Spotify 계정은 앱 사용 권한이 없습니다. 개발자 모드에서는 앱 소유자가 허용 목록에 추가해야 합니다.',
      authError:'Spotify 로그인에 실패했습니다. 다시 시도하세요.', accessDenied:'로그인이 취소되었습니다.',
      apiError:'Spotify에서 정보를 가져오지 못했습니다. 앱 권한을 확인하세요.', sdkError:'Spotify 플레이어를 시작할 수 없습니다. 연결과 브라우저 확장 프로그램을 확인하세요.',
      sessionExpired:'Spotify 세션이 만료되었습니다. 다시 로그인하세요.', openSpotify:'Spotify 열기',
      setupHint:'개인 플레이어는 공식 Spotify 로그인을 사용하며 개발자 설정이 필요합니다.',
      playlistLoading:'플레이리스트 불러오는 중…', startHint:'플레이리스트를 선택해 음악을 시작하세요.',
      playError:'플레이리스트를 재생할 수 없습니다. Premium 구독을 확인하고 다시 시도하세요.',
      trackUnknown:'알 수 없는 곡', artistUnknown:'알 수 없는 아티스트', setupShort:'SPOTIFY · 개인 로그인', likedTracks:'좋아요 표시한 곡', noLikedTracks:'이 계정에 좋아요 표시한 곡이 없습니다.', account:'Spotify 계정'
    },
    ja: {
      dock:'音楽', kicker:'MOONDRIIL · MUSIC', title:'あなた専用のSpotify', closeLabel:'閉じる',
      loginTitle:'あなたの音楽、あなたのアカウント、あなたのMoondriil。',
      loginText:'自分のSpotifyアカウントでログインして、プレイリストを表示し、このサイトで音楽を聴けます。',
      connect:'Spotifyでログイン', privacy:'Spotifyの安全なログイン · パスワードがMoondriilに共有されることはありません。',
      configure:'設定が必要です：spotify-config.jsにSpotifyアプリのClient IDを追加してください。',
      connecting:'Spotifyに接続中…', loading:'音楽スペースを読み込み中…', connected:'アカウント接続済み', logout:'ログアウト',
      playlists:'あなたのプレイリスト', noPlaylists:'このアカウントにプレイリストはありません。', playlistCount:'{count}曲',
      playPlaylist:'再生', nowPlaying:'再生中', nothingPlaying:'再生中の曲はありません', previous:'前の曲',
      play:'再生', pause:'一時停止', next:'次の曲', volume:'音量', deviceReady:'Moondriilプレーヤーの準備完了',
      deviceConnecting:'プレーヤーを準備中…', premium:'埋め込みプレーヤーで聴くにはSpotify Premiumが必要です。',
      notAllowed:'このSpotifyアカウントはアプリの利用を許可されていません。開発モードでは所有者が許可リストに追加する必要があります。',
      authError:'Spotifyへのログインに失敗しました。もう一度お試しください。', accessDenied:'ログインがキャンセルされました。',
      apiError:'Spotifyから情報を取得できませんでした。アプリの権限を確認してください。',
      sdkError:'Spotifyプレーヤーを起動できません。接続とブラウザー拡張機能を確認してください。',
      sessionExpired:'Spotifyセッションの有効期限が切れました。再ログインしてください。', openSpotify:'Spotifyを開く',
      setupHint:'個人用プレーヤーはSpotify公式ログインを使用し、開発者設定が必要です。',
      playlistLoading:'プレイリストを読み込み中…', startHint:'プレイリストを選択して再生を開始してください。',
      playError:'このプレイリストを再生できません。Premium契約を確認して再試行してください。',
      trackUnknown:'不明な曲', artistUnknown:'不明なアーティスト', setupShort:'SPOTIFY · 個人ログイン', likedTracks:'お気に入りの曲', noLikedTracks:'お気に入りの曲はありません。', account:'Spotifyアカウント'
    },
    ru: {
      dock:'МУЗЫКА', kicker:'MOONDRIIL · MUSIC', title:'Твой Spotify', closeLabel:'Закрыть',
      loginTitle:'Твоя музыка. Твой аккаунт. Твой Moondriil.',
      loginText:'Войди в свой аккаунт Spotify, чтобы увидеть свои плейлисты и слушать музыку прямо здесь.',
      connect:'Войти через Spotify', privacy:'Безопасный вход Spotify · Пароль не передаётся Moondriil.',
      configure:'Требуется настройка: добавь Client ID приложения Spotify в spotify-config.js.',
      connecting:'Подключение к Spotify…', loading:'Загружаем твою музыку…', connected:'АККАУНТ ПОДКЛЮЧЁН', logout:'Выйти',
      playlists:'ТВОИ ПЛЕЙЛИСТЫ', noPlaylists:'В этом аккаунте нет доступных плейлистов.', playlistCount:'{count} треков',
      playPlaylist:'Слушать', nowPlaying:'СЕЙЧАС ИГРАЕТ', nothingPlaying:'Ничего не воспроизводится', previous:'Предыдущий трек',
      play:'Воспроизвести', pause:'Пауза', next:'Следующий трек', volume:'Громкость', deviceReady:'Плеер Moondriil готов',
      deviceConnecting:'Подготовка плеера…', premium:'Для прослушивания во встроенном плеере требуется Spotify Premium.',
      notAllowed:'Этому аккаунту Spotify не разрешено использовать приложение. В режиме разработки владелец должен добавить его в список пользователей.',
      authError:'Не удалось войти в Spotify. Попробуй ещё раз.', accessDenied:'Вход отменён.',
      apiError:'Spotify не удалось получить запрошенные данные. Проверь разрешения приложения.',
      sdkError:'Не удалось запустить плеер Spotify. Проверь подключение и расширения браузера.',
      sessionExpired:'Срок действия сессии Spotify истёк. Войди снова.', openSpotify:'Открыть Spotify',
      setupHint:'Персональный плеер использует официальный вход Spotify и требует настройки разработчика.',
      playlistLoading:'Загрузка плейлистов…', startHint:'Выбери плейлист, чтобы начать слушать.',
      playError:'Не удалось запустить плейлист. Проверь подписку Premium и попробуй снова.',
      trackUnknown:'Неизвестный трек', artistUnknown:'Неизвестный исполнитель', setupShort:'SPOTIFY · ЛИЧНЫЙ ВХОД', likedTracks:'ТВОИ ЛЮБИМЫЕ ТРЕКИ', noLikedTracks:'В этом аккаунте нет сохранённых треков.', account:'Аккаунт Spotify'
    },
    zh: {
      dock:'音乐', kicker:'MOONDRIIL · MUSIC', title:'你的 Spotify 空间', closeLabel:'关闭',
      loginTitle:'你的音乐、你的账号、你的 Moondriil。',
      loginText:'使用你自己的 Spotify 账号登录，在这里查看播放列表并收听音乐。',
      connect:'使用 Spotify 登录', privacy:'Spotify 安全登录 · Moondriil 不会接收你的密码。',
      configure:'需要设置：请在 spotify-config.js 中填写 Spotify 应用的 Client ID。',
      connecting:'正在连接 Spotify…', loading:'正在加载你的音乐空间…', connected:'账号已连接', logout:'退出登录',
      playlists:'你的播放列表', noPlaylists:'此账号没有可用的播放列表。', playlistCount:'{count} 首歌曲',
      playPlaylist:'播放', nowPlaying:'正在播放', nothingPlaying:'当前没有播放歌曲', previous:'上一首', play:'播放', pause:'暂停',
      next:'下一首', volume:'音量', deviceReady:'Moondriil 播放器已就绪', deviceConnecting:'正在准备播放器…',
      premium:'使用内置播放器收听音乐需要 Spotify Premium。',
      notAllowed:'此 Spotify 账号无权使用该应用。开发模式下，所有者必须将账号添加到允许列表。',
      authError:'Spotify 登录失败，请重试。', accessDenied:'已取消登录。',
      apiError:'Spotify 无法返回所需信息。请检查应用权限。', sdkError:'无法启动 Spotify 播放器。请检查网络连接和浏览器扩展。',
      sessionExpired:'Spotify 会话已过期，请重新登录。', openSpotify:'打开 Spotify',
      setupHint:'个人播放器使用 Spotify 官方登录，需要完成开发者配置。',
      playlistLoading:'正在加载播放列表…', startHint:'选择一个播放列表即可开始收听。',
      playError:'无法播放此列表。请检查 Premium 订阅后重试。',
      trackUnknown:'未知歌曲', artistUnknown:'未知艺人', setupShort:'SPOTIFY · 个人登录', likedTracks:'你喜欢的歌曲', noLikedTracks:'此账号没有已收藏的歌曲。', account:'Spotify 账号'
    },
    no: {
      dock:'MUSIKK', kicker:'MOONDRIIL · MUSIC', title:'Din Spotify', closeLabel:'Lukk',
      loginTitle:'Din musikk. Din konto. Din Moondriil.',
      loginText:'Logg inn med din egen Spotify-konto for å finne spillelistene dine og høre på musikken her.',
      connect:'Logg inn med Spotify', privacy:'Sikker Spotify-innlogging · Passordet ditt deles aldri med Moondriil.',
      configure:'Oppsett kreves: legg til Spotify-appens Client ID i spotify-config.js.',
      connecting:'Kobler til Spotify…', loading:'Laster musikkrommet ditt…', connected:'KONTO TILKOBLET', logout:'Logg ut',
      playlists:'SPILLELISTENE DINE', noPlaylists:'Ingen spillelister er tilgjengelige på denne kontoen.', playlistCount:'{count} spor',
      playPlaylist:'Spill av', nowPlaying:'SPILLES NÅ', nothingPlaying:'Ingenting spilles av', previous:'Forrige spor',
      play:'Spill av', pause:'Pause', next:'Neste spor', volume:'Volum', deviceReady:'Moondriil-spilleren er klar',
      deviceConnecting:'Gjør klar spilleren…', premium:'Spotify Premium kreves for å lytte gjennom den innebygde spilleren.',
      notAllowed:'Denne Spotify-kontoen har ikke tilgang til appen. I utviklermodus må eieren legge den til i listen over tillatte brukere.',
      authError:'Kunne ikke logge inn på Spotify. Prøv igjen.', accessDenied:'Innlogging avbrutt.',
      apiError:'Spotify kunne ikke hente informasjonen. Kontroller appens tillatelser.',
      sdkError:'Spotify-spilleren kunne ikke starte. Kontroller tilkoblingen og nettleserutvidelser.',
      sessionExpired:'Spotify-økten er utløpt. Logg inn på nytt.', openSpotify:'Åpne Spotify',
      setupHint:'Den personlige spilleren bruker offisiell Spotify-innlogging og krever utvikleroppsett.',
      playlistLoading:'Laster spillelister…', startHint:'Velg en spilleliste for å begynne å lytte.',
      playError:'Kunne ikke spille av denne spillelisten. Kontroller Premium-abonnementet og prøv igjen.',
      trackUnknown:'Ukjent spor', artistUnknown:'Ukjent artist', setupShort:'SPOTIFY · PERSONLIG INNLOGGING', likedTracks:'LIKER-MERKEDE SPOR', noLikedTracks:'Ingen likte spor er tilgjengelige på denne kontoen.', account:'Spotify-konto'
    },
    ar: {
      dock:'موسيقى', kicker:'MOONDRIIL · MUSIC', title:'مساحتك على Spotify', closeLabel:'إغلاق',
      loginTitle:'موسيقاك. حسابك. Moondriil الخاص بك.',
      loginText:'سجّل الدخول إلى حساب Spotify الخاص بك لعرض قوائم التشغيل والاستماع إلى موسيقاك من هنا.',
      connect:'تسجيل الدخول باستخدام Spotify', privacy:'تسجيل دخول آمن عبر Spotify · لن تتم مشاركة كلمة مرورك مع Moondriil.',
      configure:'يلزم الإعداد: أضف Client ID لتطبيق Spotify في ملف spotify-config.js.',
      connecting:'جارٍ الاتصال بـ Spotify…', loading:'جارٍ تحميل مساحتك الموسيقية…', connected:'الحساب متصل', logout:'تسجيل الخروج',
      playlists:'قوائم التشغيل الخاصة بك', noPlaylists:'لا توجد قوائم تشغيل متاحة في هذا الحساب.', playlistCount:'{count} مقطعًا',
      playPlaylist:'تشغيل', nowPlaying:'قيد التشغيل الآن', nothingPlaying:'لا يوجد مقطع قيد التشغيل', previous:'المقطع السابق',
      play:'تشغيل', pause:'إيقاف مؤقت', next:'المقطع التالي', volume:'مستوى الصوت', deviceReady:'مشغل Moondriil جاهز',
      deviceConnecting:'جارٍ تجهيز المشغل…', premium:'يلزم اشتراك Spotify Premium للاستماع عبر المشغل المدمج.',
      notAllowed:'هذا الحساب غير مصرح له باستخدام التطبيق. في وضع التطوير، يجب على المالك إضافته إلى قائمة المستخدمين المسموح لهم.',
      authError:'تعذر تسجيل الدخول إلى Spotify. حاول مرة أخرى.', accessDenied:'تم إلغاء تسجيل الدخول.',
      apiError:'تعذر على Spotify إرجاع المعلومات المطلوبة. تحقق من أذونات التطبيق.',
      sdkError:'تعذر تشغيل مشغل Spotify. تحقق من الاتصال وإضافات المتصفح.',
      sessionExpired:'انتهت جلسة Spotify. يرجى تسجيل الدخول مجددًا.', openSpotify:'فتح Spotify',
      setupHint:'يستخدم المشغل الشخصي تسجيل الدخول الرسمي من Spotify ويتطلب إعداد المطور.',
      playlistLoading:'جارٍ تحميل قوائم التشغيل…', startHint:'اختر قائمة تشغيل لبدء الاستماع.',
      playError:'تعذر تشغيل قائمة التشغيل. تحقق من اشتراك Premium وحاول مرة أخرى.',
      trackUnknown:'مقطع غير معروف', artistUnknown:'فنان غير معروف', setupShort:'SPOTIFY · تسجيل دخول شخصي', likedTracks:'المقاطع التي أعجبتك', noLikedTracks:'لا توجد مقاطع محفوظة في هذا الحساب.', account:'حساب Spotify'
    }
  };

  let player = null;
  let deviceId = null;
  let profile = null;
  let playlists = [];
  let likedTracks = [];
  let selectedTrackId = null;
  let currentState = null;
  let statusKey = 'setupHint';
  let statusExtra = '';
  let sdkPromise = null;
  let progressTimer = null;
  let selectedPlaylistId = null;

  const $ = (id) => document.getElementById(id);
  const lang = () => (document.documentElement.lang || 'fr').toLowerCase().split('-')[0];
  const t = (key, vars) => {
    const dict = translations[lang()] || translations.fr;
    let value = dict[key] || translations.fr[key] || key;
    if (vars) Object.keys(vars).forEach((name) => { value = value.replaceAll('{' + name + '}', String(vars[name])); });
    return value;
  };

  function setStatus(key, extra) {
    statusKey = key;
    statusExtra = extra || '';
    const node = $('spotifyStatus');
    if (node) {
      node.textContent = t(key) + (statusExtra ? ' ' + statusExtra : '');
      node.dataset.state = ['authError','accessDenied','apiError','sdkError','premium','notAllowed','playError','sessionExpired'].includes(key) ? 'error' : 'info';
    }
  }

  function applySpotifyLanguage() {
    document.querySelectorAll('[data-spotify-i18n]').forEach((element) => {
      const key = element.dataset.spotifyI18n;
      if (key) element.textContent = t(key);
    });
    const toggle = $('spotifyDockToggle');
    const close = $('spotifyPanelClose');
    const panel = $('moondriilSpotifyPanel');
    if (toggle) toggle.setAttribute('aria-label', t('title'));
    if (close) close.setAttribute('aria-label', t('closePanel') || '×');
    if (panel) panel.setAttribute('aria-label', t('title'));
    const status = $('spotifyStatus');
    if (status) {
      status.textContent = t(statusKey) + (statusExtra ? ' ' + statusExtra : '');
    }
    if ($('spotifyPlaylistList')) renderPlaylists();
    if ($('spotifyLikedList')) renderLikedTracks();
    if (currentState) renderPlayback(currentState);
  }
  window.applySpotifyLanguage = applySpotifyLanguage;

  function randomString(length) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
    const values = new Uint8Array(length);
    crypto.getRandomValues(values);
    return Array.from(values, (value) => alphabet[value % alphabet.length]).join('');
  }

  function base64Url(buffer) {
    let binary = '';
    new Uint8Array(buffer).forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  }

  async function createChallenge(verifier) {
    const data = new TextEncoder().encode(verifier);
    return base64Url(await crypto.subtle.digest('SHA-256', data));
  }

  function getTokenInfo() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_TOKEN_KEY) || 'null'); }
    catch (_) { return null; }
  }

  function saveTokenInfo(info) {
    sessionStorage.setItem(SESSION_TOKEN_KEY, JSON.stringify(info));
  }

  function clearAuth() {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    sessionStorage.removeItem(VERIFIER_KEY);
    sessionStorage.removeItem(STATE_KEY);
  }

  async function startLogin() {
    if (!CONFIG.clientId || CONFIG.clientId === 'YOUR_SPOTIFY_CLIENT_ID') {
      setStatus('configure');
      return;
    }
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      setStatus('authError', 'HTTPS est nécessaire.');
      return;
    }
    try {
      const verifier = randomString(64);
      const state = randomString(32);
      const challenge = await createChallenge(verifier);
      sessionStorage.setItem(VERIFIER_KEY, verifier);
      sessionStorage.setItem(STATE_KEY, state);
      const params = new URLSearchParams({
        client_id: CONFIG.clientId,
        response_type: 'code',
        redirect_uri: CONFIG.redirectUri || (location.origin + location.pathname),
        scope: (CONFIG.scopes || []).join(' '),
        state,
        code_challenge_method: 'S256',
        code_challenge: challenge
      });
      location.assign(AUTH_ENDPOINT + '?' + params.toString());
    } catch (error) {
      console.error('[Moondriil Spotify] PKCE setup failed:', error);
      setStatus('authError');
    }
  }

  async function exchangeCode(code) {
    const verifier = sessionStorage.getItem(VERIFIER_KEY);
    if (!verifier) throw new Error('Missing PKCE verifier');
    const body = new URLSearchParams({
      client_id: CONFIG.clientId,
      grant_type: 'authorization_code',
      code,
      redirect_uri: CONFIG.redirectUri || (location.origin + location.pathname),
      code_verifier: verifier
    });
    const response = await fetch(TOKEN_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error_description || payload.error || 'Token exchange failed');
    saveTokenInfo({ access_token: payload.access_token, refresh_token: payload.refresh_token, expires_at: Date.now() + (payload.expires_in * 1000) - 60000 });
    sessionStorage.removeItem(VERIFIER_KEY);
    sessionStorage.removeItem(STATE_KEY);
  }

  async function refreshAccessToken(tokenInfo) {
    if (!tokenInfo || !tokenInfo.refresh_token) throw new Error('Missing refresh token');
    const body = new URLSearchParams({
      client_id: CONFIG.clientId,
      grant_type: 'refresh_token',
      refresh_token: tokenInfo.refresh_token
    });
    const response = await fetch(TOKEN_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error_description || payload.error || 'Token refresh failed');
    const next = {
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || tokenInfo.refresh_token,
      expires_at: Date.now() + (payload.expires_in * 1000) - 60000
    };
    saveTokenInfo(next);
    return next.access_token;
  }

  async function getAccessToken(forceRefresh) {
    let info = getTokenInfo();
    if (!info) throw new Error('No Spotify session');
    if (!forceRefresh && info.access_token && info.expires_at > Date.now()) return info.access_token;
    return refreshAccessToken(info);
  }

  async function spotifyApi(path, options, retry) {
    const token = await getAccessToken(false);
    const response = await fetch(API_BASE + path, Object.assign({}, options || {}, {
      headers: Object.assign({ Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, (options && options.headers) || {})
    }));
    if (response.status === 401 && !retry) {
      await getAccessToken(true);
      return spotifyApi(path, options, true);
    }
    if (!response.ok) {
      let detail = '';
      try { const json = await response.json(); detail = json.error && (json.error.message || json.error); } catch (_) {}
      const error = new Error(detail || ('Spotify API error ' + response.status));
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return null;
    const contentType = response.headers.get('content-type') || '';
    return contentType.includes('application/json') ? response.json() : null;
  }

  function loadSdk() {
    if (window.Spotify && window.Spotify.Player) return Promise.resolve();
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Spotify SDK load timeout')), 15000);
      window.onSpotifyWebPlaybackSDKReady = () => { clearTimeout(timeout); resolve(); };
      const existing = document.querySelector('script[data-spotify-sdk]');
      if (existing) return;
      const script = document.createElement('script');
      script.src = 'https://sdk.scdn.co/spotify-player.js';
      script.async = true;
      script.dataset.spotifySdk = 'true';
      script.onerror = () => { clearTimeout(timeout); reject(new Error('Spotify SDK failed to load')); };
      document.head.appendChild(script);
    });
    return sdkPromise;
  }

  function setView(connected) {
    const auth = $('spotifyAuthView');
    const content = $('spotifyConnectedView');
    if (auth) auth.hidden = connected;
    if (content) content.hidden = !connected;
  }

  function initials(name) {
    return String(name || 'S').trim().split(/\s+/).slice(0, 2).map((part) => part[0] || '').join('').toUpperCase() || 'S';
  }

  function renderProfile() {
    if (!profile) return;
    const name = $('spotifyUserName');
    if (name) name.textContent = profile.display_name || profile.id || t('account');
    const avatar = $('spotifyUserAvatar');
    if (avatar) {
      const photo = profile.images && profile.images[0] && profile.images[0].url;
      if (photo) {
        avatar.src = photo;
        avatar.hidden = false;
        const fallback = $('spotifyAvatarFallback');
        if (fallback) fallback.hidden = true;
      } else {
        avatar.removeAttribute('src');
        avatar.hidden = true;
        const fallback = $('spotifyAvatarFallback');
        if (fallback) { fallback.textContent = initials(profile.display_name || profile.id); fallback.hidden = false; }
      }
    }
  }

  function renderPlaylists() {
    const host = $('spotifyPlaylistList');
    if (!host) return;
    host.replaceChildren();
    if (!playlists.length) {
      const empty = document.createElement('p');
      empty.className = 'spotify-list-empty';
      empty.textContent = t('noPlaylists');
      host.appendChild(empty);
      return;
    }
    playlists.forEach((playlist) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'spotify-playlist-card' + (selectedPlaylistId === playlist.id ? ' is-selected' : '');
      button.setAttribute('aria-label', t('playPlaylist') + ' ' + (playlist.name || ''));
      const image = document.createElement('img');
      image.className = 'spotify-playlist-cover';
      image.alt = '';
      image.loading = 'lazy';
      if (playlist.images && playlist.images[0] && playlist.images[0].url) image.src = playlist.images[0].url;
      else image.classList.add('is-empty');
      const copy = document.createElement('span');
      copy.className = 'spotify-playlist-copy';
      const title = document.createElement('strong');
      title.textContent = playlist.name || 'Spotify';
      const count = document.createElement('small');
      const itemCount = playlist.items && playlist.items.total != null ? playlist.items.total : (playlist.tracks && playlist.tracks.total) || 0;
      count.textContent = t('playlistCount', { count: itemCount });
      copy.append(title, count);
      const play = document.createElement('span');
      play.className = 'spotify-playlist-play';
      play.setAttribute('aria-hidden', 'true');
      play.textContent = '▶';
      button.append(image, copy, play);
      button.addEventListener('click', () => playPlaylist(playlist));
      host.appendChild(button);
    });
  }

  function renderLikedTracks() {
    const host = $('spotifyLikedList');
    if (!host) return;
    host.replaceChildren();
    if (!likedTracks.length) {
      const empty = document.createElement('p');
      empty.className = 'spotify-list-empty';
      empty.textContent = t('noLikedTracks');
      host.appendChild(empty);
      return;
    }
    likedTracks.forEach((track) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'spotify-playlist-card spotify-liked-card' + (selectedTrackId === track.id ? ' is-selected' : '');
      button.setAttribute('aria-label', t('play') + ' ' + (track.name || ''));
      const image = document.createElement('img');
      image.className = 'spotify-playlist-cover';
      image.alt = '';
      image.loading = 'lazy';
      const albumImage = track.album && track.album.images && track.album.images[0];
      if (albumImage && albumImage.url) image.src = albumImage.url;
      else image.classList.add('is-empty');
      const copy = document.createElement('span');
      copy.className = 'spotify-playlist-copy';
      const title = document.createElement('strong');
      title.textContent = track.name || t('trackUnknown');
      const artist = document.createElement('small');
      artist.textContent = (track.artists || []).map((item) => item.name).join(', ') || t('artistUnknown');
      copy.append(title, artist);
      const play = document.createElement('span');
      play.className = 'spotify-playlist-play';
      play.setAttribute('aria-hidden', 'true');
      play.textContent = '▶';
      button.append(image, copy, play);
      button.addEventListener('click', () => playTrack(track));
      host.appendChild(button);
    });
  }

  async function playTrack(track) {
    if (!deviceId) { setStatus('deviceConnecting'); return; }
    selectedTrackId = track.id;
    selectedPlaylistId = null;
    renderLikedTracks();
    renderPlaylists();
    try {
      await spotifyApi('/me/player/play?device_id=' + encodeURIComponent(deviceId), {
        method: 'PUT', body: JSON.stringify({ uris: [track.uri] })
      });
      setStatus('deviceReady');
    } catch (error) {
      console.error('[Moondriil Spotify] Track playback failed:', error);
      setStatus(error.status === 403 ? 'premium' : 'playError');
    }
  }

  async function loadUserSpace() {
    setStatus('loading');
    const [userResult, playlistResult, likedResult] = await Promise.all([
      spotifyApi('/me'),
      spotifyApi('/me/playlists?limit=50'),
      spotifyApi('/me/tracks?limit=50').catch((error) => { console.warn('[Moondriil Spotify] Liked tracks unavailable:', error); return { items: [] }; })
    ]);
    profile = userResult;
    playlists = (playlistResult && playlistResult.items) || [];
    likedTracks = (likedResult && likedResult.items ? likedResult.items.map((item) => item.track).filter(Boolean) : []);
    renderProfile();
    renderPlaylists();
    renderLikedTracks();
    setView(true);
    setStatus('deviceConnecting');
    await initializePlayer();
  }

  async function initializePlayer() {
    await loadSdk();
    if (player) return;
    player = new window.Spotify.Player({
      name: 'Moondriil · Spotify Player',
      volume: 0.62,
      getOAuthToken: async (callback) => {
        try { callback(await getAccessToken(false)); }
        catch (error) { console.error('[Moondriil Spotify] Token error:', error); setStatus('sessionExpired'); }
      }
    });
    player.addListener('initialization_error', ({ message }) => { console.warn(message); setStatus('sdkError'); });
    player.addListener('authentication_error', ({ message }) => { console.warn(message); setStatus('sessionExpired'); });
    player.addListener('account_error', ({ message }) => { console.warn(message); setStatus('premium'); });
    player.addListener('playback_error', ({ message }) => { console.warn(message); setStatus('playError'); });
    player.addListener('ready', ({ device_id }) => {
      deviceId = device_id;
      setStatus('deviceReady');
      refreshPlaybackState();
    });
    player.addListener('not_ready', () => { deviceId = null; setStatus('deviceConnecting'); });
    player.addListener('player_state_changed', (state) => {
      currentState = state;
      renderPlayback(state);
    });
    player.addListener('autoplay_failed', () => { setStatus('deviceReady', ''); });
    const connected = await player.connect();
    if (!connected) throw new Error('Spotify player connection failed');
  }

  async function refreshPlaybackState() {
    if (!player) return;
    try {
      currentState = await player.getCurrentState();
      renderPlayback(currentState);
    } catch (error) { console.warn('[Moondriil Spotify] Playback state unavailable:', error); }
  }

  async function playPlaylist(playlist) {
    if (!deviceId) {
      setStatus('deviceConnecting');
      return;
    }
    selectedPlaylistId = playlist.id;
    selectedTrackId = null;
    renderPlaylists();
    renderLikedTracks();
    try {
      await spotifyApi('/me/player/play?device_id=' + encodeURIComponent(deviceId), {
        method: 'PUT', body: JSON.stringify({ context_uri: playlist.uri })
      });
      setStatus('deviceReady');
    } catch (error) {
      console.error('[Moondriil Spotify] Playlist playback failed:', error);
      setStatus(error.status === 403 ? 'premium' : 'playError');
    }
  }

  function formatTime(ms) {
    const total = Math.max(0, Math.floor((ms || 0) / 1000));
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  function renderPlayback(state) {
    const title = $('spotifyTrackName');
    const artists = $('spotifyTrackArtist');
    const cover = $('spotifyTrackCover');
    const playButton = $('spotifyPlayPause');
    const progress = $('spotifyProgress');
    const elapsed = $('spotifyElapsed');
    const duration = $('spotifyDuration');
    const playing = !!(state && !state.paused);
    if (title) title.textContent = state && state.track_window && state.track_window.current_track ? state.track_window.current_track.name : t('nothingPlaying');
    if (artists) artists.textContent = state && state.track_window && state.track_window.current_track ? state.track_window.current_track.artists.map((artist) => artist.name).join(', ') : t('startHint');
    if (cover) {
      const images = state && state.track_window && state.track_window.current_track && state.track_window.current_track.album && state.track_window.current_track.album.images;
      const imageUrl = images && images[0] && images[0].url;
      if (imageUrl) { cover.src = imageUrl; cover.hidden = false; }
      else { cover.removeAttribute('src'); cover.hidden = true; }
    }
    if (playButton) {
      playButton.textContent = playing ? 'Ⅱ' : '▶';
      playButton.setAttribute('aria-label', playing ? t('pause') : t('play'));
      playButton.title = playing ? t('pause') : t('play');
    }
    const trackDuration = state && state.duration ? state.duration : 0;
    const trackPosition = state && state.position ? state.position : 0;
    if (progress && document.activeElement !== progress) {
      progress.max = String(trackDuration || 1);
      progress.value = String(Math.min(trackPosition, trackDuration || 1));
    }
    if (elapsed) elapsed.textContent = formatTime(trackPosition);
    if (duration) duration.textContent = formatTime(trackDuration);
    if (progressTimer) clearInterval(progressTimer);
    if (playing && trackDuration) {
      progressTimer = setInterval(() => {
        if (!currentState || currentState.paused) return;
        currentState.position = Math.min((currentState.position || 0) + 1000, currentState.duration || trackDuration);
        const p = $('spotifyProgress');
        const e = $('spotifyElapsed');
        if (p && document.activeElement !== p) p.value = String(currentState.position);
        if (e) e.textContent = formatTime(currentState.position);
      }, 1000);
    }
  }

  async function processCallback() {
    const url = new URL(location.href);
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');
    if (!code && !error) return false;
    const returnedState = url.searchParams.get('state');
    const savedState = sessionStorage.getItem(STATE_KEY);
    history.replaceState({}, document.title, location.pathname + location.hash);
    if (error === 'access_denied') { setStatus('accessDenied'); clearAuth(); return true; }
    if (!code || !returnedState || returnedState !== savedState) { setStatus('authError'); clearAuth(); return true; }
    try {
      await exchangeCode(code);
      return true;
    } catch (exchangeError) {
      console.error('[Moondriil Spotify] Authorization callback failed:', exchangeError);
      setStatus('authError');
      clearAuth();
      return true;
    }
  }

  function handleApiError(error) {
    console.error('[Moondriil Spotify]', error);
    if (error && error.status === 403) setStatus('notAllowed');
    else if (error && error.status === 401) { clearAuth(); setStatus('sessionExpired'); }
    else setStatus('apiError');
  }

  async function logout() {
    if (player) {
      try { await player.disconnect(); } catch (_) {}
    }
    player = null;
    deviceId = null;
    profile = null;
    playlists = [];
    likedTracks = [];
    currentState = null;
    selectedPlaylistId = null;
    selectedTrackId = null;
    if (progressTimer) clearInterval(progressTimer);
    clearAuth();
    setView(false);
    renderPlayback(null);
    setStatus('setupHint');
  }

  function bindControls() {
    const login = $('spotifyLoginButton');
    const logoutButton = $('spotifyLogoutButton');
    const toggle = $('spotifyDockToggle');
    const panel = $('moondriilSpotifyPanel');
    const close = $('spotifyPanelClose');
    const playPause = $('spotifyPlayPause');
    const previous = $('spotifyPrevious');
    const next = $('spotifyNext');
    const progress = $('spotifyProgress');
    const volume = $('spotifyVolume');
    if (login) login.addEventListener('click', startLogin);
    if (logoutButton) logoutButton.addEventListener('click', logout);
    if (playPause) playPause.addEventListener('click', async () => {
      if (!player) return;
      try { await player.togglePlay(); } catch (error) { setStatus('playError'); }
    });
    if (previous) previous.addEventListener('click', async () => { if (player) try { await player.previousTrack(); } catch (_) { setStatus('playError'); } });
    if (next) next.addEventListener('click', async () => { if (player) try { await player.nextTrack(); } catch (_) { setStatus('playError'); } });
    if (progress) progress.addEventListener('change', async () => { if (player) try { await player.seek(Number(progress.value)); } catch (_) { setStatus('playError'); } });
    if (volume) volume.addEventListener('input', async () => { if (player) try { await player.setVolume(Number(volume.value)); } catch (_) {} });
    if (toggle && panel) {
      const setOpen = (open) => {
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (open && close) close.focus({ preventScroll: true });
        else if (!open) toggle.focus({ preventScroll: true });
      };
      toggle.addEventListener('click', () => setOpen(panel.hidden));
      if (close) close.addEventListener('click', () => setOpen(false));
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !panel.hidden) setOpen(false); });
    }
  }

  async function init() {
    bindControls();
    applySpotifyLanguage();
    if (!CONFIG.clientId || CONFIG.clientId === 'YOUR_SPOTIFY_CLIENT_ID') setStatus('configure');
    const hadCallback = await processCallback();
    const token = getTokenInfo();
    if (token) {
      try { await loadUserSpace(); }
      catch (error) {
        if (error && error.status === 403) handleApiError(error);
        else if (String(error && error.message).includes('refresh')) { clearAuth(); setStatus('sessionExpired'); }
        else handleApiError(error);
        setView(false);
      }
    } else if (!hadCallback && CONFIG.clientId) {
      setStatus('setupHint');
    }
    applySpotifyLanguage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
