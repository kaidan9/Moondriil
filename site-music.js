/* Lecteur audio local Moondriil : un seul MP3, volume doux et boucle continue. */
(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const audio = $('#moondriilSiteAudio');
  const widget = $('#moondriilMusicWidget');
  const panel = $('#moondriilMusicPanel');
  const dock = $('#musicDockToggle');
  const close = $('#musicPanelClose');
  const playPause = $('#musicPlayPause');
  const playSymbol = $('#musicPlaySymbol');
  const playLabel = $('#musicPlayLabel');
  const volume = $('#musicVolume');
  const volumeValue = $('#musicVolumeValue');
  const status = $('#musicStatus');
  const dockLabel = $('#musicDockLabel');
  if (!audio || !widget || !dock || !panel) return;

  const I18N = {
    fr:{dock:'MUSIQUE',kicker:'MOONDRIIL · AMBIANCE SONORE',title:'La musique du site',loop:'LECTURE EN BOUCLE · ENV. 19 MIN',volume:'Volume',play:'Écouter',pause:'Mettre en pause',close:'Fermer le lecteur musical',open:'Ouvrir le lecteur musical',foot:'MOONDRIIL · BANDE-SON DU SITE',repeat:'RÉPÉTITION ACTIVÉE',gesture:'La lecture automatique est bloquée par le navigateur. Cliquez ou appuyez sur une touche pour démarrer la musique.',playing:'La musique est en cours de lecture et se répétera automatiquement.',paused:'Musique en pause.',error:'Le fichier audio n’a pas pu être lu. Rechargez la page pour réessayer.'},
    en:{dock:'MUSIC',kicker:'MOONDRIIL · SOUNDTRACK',title:'Site soundtrack',loop:'LOOP PLAYBACK · ABOUT 19 MIN',volume:'Volume',play:'Play music',pause:'Pause music',close:'Close music player',open:'Open music player',foot:'MOONDRIIL · SITE SOUNDTRACK',repeat:'REPEAT ENABLED',gesture:'Autoplay was blocked by the browser. Click or press a key to start the music.',playing:'Music is playing and will repeat automatically.',paused:'Music paused.',error:'The audio file could not be played. Reload the page and try again.'},
    ko:{dock:'음악',kicker:'MOONDRIIL · 사운드트랙',title:'사이트 배경 음악',loop:'반복 재생 · 약 19분',volume:'음량',play:'음악 재생',pause:'일시정지',close:'음악 플레이어 닫기',open:'음악 플레이어 열기',foot:'MOONDRIIL · 사이트 사운드트랙',repeat:'반복 재생 켜짐',gesture:'브라우저가 자동 재생을 차단했습니다. 클릭하거나 키를 눌러 음악을 시작하세요.',playing:'음악이 재생 중이며 자동으로 반복됩니다.',paused:'음악이 일시정지되었습니다.',error:'오디오 파일을 재생할 수 없습니다. 페이지를 새로고침한 뒤 다시 시도하세요.'},
    ja:{dock:'音楽',kicker:'MOONDRIIL · サウンドトラック',title:'サイトのBGM',loop:'ループ再生 · 約19分',volume:'音量',play:'音楽を再生',pause:'一時停止',close:'音楽プレーヤーを閉じる',open:'音楽プレーヤーを開く',foot:'MOONDRIIL · サイトサウンドトラック',repeat:'リピート再生オン',gesture:'ブラウザーが自動再生をブロックしました。クリックまたはキーを押して音楽を開始してください。',playing:'音楽を再生中です。自動的に繰り返します。',paused:'音楽を一時停止しました。',error:'音声ファイルを再生できません。ページを再読み込みして再試行してください。'},
    ru:{dock:'МУЗЫКА',kicker:'MOONDRIIL · САУНДТРЕК',title:'Музыка сайта',loop:'ПОВТОР · ОКОЛО 19 МИН',volume:'Громкость',play:'Включить музыку',pause:'Пауза',close:'Закрыть музыкальный плеер',open:'Открыть музыкальный плеер',foot:'MOONDRIIL · МУЗЫКА САЙТА',repeat:'ПОВТОР ВКЛЮЧЁН',gesture:'Браузер заблокировал автовоспроизведение. Нажмите или коснитесь страницы, чтобы включить музыку.',playing:'Музыка играет и будет автоматически повторяться.',paused:'Музыка на паузе.',error:'Не удалось воспроизвести аудиофайл. Перезагрузите страницу и попробуйте снова.'},
    zh:{dock:'音乐',kicker:'MOONDRIIL · 网站配乐',title:'网站背景音乐',loop:'循环播放 · 约19分钟',volume:'音量',play:'播放音乐',pause:'暂停音乐',close:'关闭音乐播放器',open:'打开音乐播放器',foot:'MOONDRIIL · 网站配乐',repeat:'已开启循环播放',gesture:'浏览器阻止了自动播放。请点击页面或按下任意键开始播放音乐。',playing:'音乐正在播放，并会自动循环。',paused:'音乐已暂停。',error:'无法播放音频文件。请刷新页面后重试。'},
    no:{dock:'MUSIKK',kicker:'MOONDRIIL · LYDSPOR',title:'Musikken på nettstedet',loop:'GJENTAKENDE AVSPILLING · CA. 19 MIN',volume:'Volum',play:'Spill musikk',pause:'Sett på pause',close:'Lukk musikkspilleren',open:'Åpne musikkspilleren',foot:'MOONDRIIL · NETTSTEDMUSIKK',repeat:'GJENTAKELSE AKTIVERT',gesture:'Nettleseren blokkerte automatisk avspilling. Klikk eller trykk på en tast for å starte musikken.',playing:'Musikken spilles av og gjentas automatisk.',paused:'Musikken er satt på pause.',error:'Lydfilen kunne ikke spilles av. Last inn siden på nytt og prøv igjen.'},
    ar:{dock:'موسيقى',kicker:'MOONDRIIL · الموسيقى التصويرية',title:'موسيقى الموقع',loop:'تشغيل متكرر · نحو 19 دقيقة',volume:'مستوى الصوت',play:'تشغيل الموسيقى',pause:'إيقاف مؤقت',close:'إغلاق مشغل الموسيقى',open:'فتح مشغل الموسيقى',foot:'MOONDRIIL · موسيقى الموقع',repeat:'التكرار مفعّل',gesture:'منع المتصفح التشغيل التلقائي. انقر على الصفحة أو اضغط على مفتاح لبدء الموسيقى.',playing:'الموسيقى قيد التشغيل وستتكرر تلقائياً.',paused:'الموسيقى متوقفة مؤقتاً.',error:'تعذّر تشغيل الملف الصوتي. أعد تحميل الصفحة وحاول مرة أخرى.'}
  };

  let statusKey = 'gesture';
  let firstGestureHandled = false;
  const currentCopy = () => I18N[document.documentElement.lang] || (window.MOONDRIIL_MUSIC_I18N && window.MOONDRIIL_MUSIC_I18N[document.documentElement.lang]) || I18N.fr;
  const text = (selector, value) => { const el = $(selector); if (el) el.textContent = value; };

  function updateStatus(key) {
    statusKey = key;
    if (status) {
      status.textContent = currentCopy()[key] || I18N.fr[key];
      status.dataset.state = key === 'error' ? 'error' : key;
    }
  }
  function updatePlaybackUI() {
    const playing = !audio.paused && !audio.ended;
    widget.classList.toggle('is-playing', playing);
    if (playSymbol) playSymbol.textContent = playing ? 'Ⅱ' : '▶';
    if (playLabel) playLabel.textContent = playing ? currentCopy().pause : currentCopy().play;
    if (playPause) playPause.setAttribute('aria-label', playing ? currentCopy().pause : currentCopy().play);
    if (playing) updateStatus('playing');
    else if (!audio.ended && statusKey === 'playing') updateStatus('paused');
  }
  function applySiteMusicLanguage() {
    const copy = currentCopy();
    if (dockLabel) dockLabel.textContent = copy.dock;
    text('[data-music-i18n="kicker"]', copy.kicker);
    text('[data-music-i18n="title"]', copy.title);
    text('[data-music-i18n="loop"]', copy.loop);
    text('[data-music-i18n="volume"]', copy.volume);
    text('[data-music-i18n="foot"]', copy.foot);
    text('[data-music-i18n="repeat"]', copy.repeat);
    if (dock) dock.setAttribute('aria-label', copy.open);
    if (close) close.setAttribute('aria-label', copy.close);
    if (volumeValue && volume) volumeValue.textContent = `${Math.round(Number(volume.value) * 100)} %`;
    if (playLabel) playLabel.textContent = audio.paused ? copy.play : copy.pause;
    if (playPause) playPause.setAttribute('aria-label', audio.paused ? copy.play : copy.pause);
    if (status) status.textContent = copy[statusKey] || copy.gesture;
  }
  window.applySiteMusicLanguage = applySiteMusicLanguage;

  function startPlayback() {
    audio.loop = true;
    audio.volume = volume ? Number(volume.value) : 0.05;
    const attempt = audio.play();
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(() => updatePlaybackUI()).catch((error) => {
        updatePlaybackUI();
        updateStatus(error && error.name === 'NotAllowedError' ? 'gesture' : 'error');
      });
    }
  }
  function onFirstGesture() {
    if (firstGestureHandled) return;
    firstGestureHandled = true;
    document.removeEventListener('pointerdown', onFirstGesture, true);
    document.removeEventListener('keydown', onFirstGesture, true);
    if (audio.paused) startPlayback();
  }

  audio.loop = true;
  audio.volume = 0.05;
  if (volume) {
    volume.value = '0.05';
    volume.addEventListener('input', () => {
      audio.volume = Number(volume.value);
      if (volumeValue) volumeValue.textContent = `${Math.round(audio.volume * 100)} %`;
    });
  }
  audio.addEventListener('play', updatePlaybackUI);
  audio.addEventListener('pause', updatePlaybackUI);
  audio.addEventListener('error', () => updateStatus('error'));

  if (dock) dock.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    dock.setAttribute('aria-expanded', String(open));
    if (open && audio.paused) startPlayback();
    if (open && close) close.focus({preventScroll:true});
    if (!open) dock.focus({preventScroll:true});
  });
  if (close) close.addEventListener('click', () => {
    panel.hidden = true;
    dock.setAttribute('aria-expanded', 'false');
    dock.focus({preventScroll:true});
  });
  if (playPause) playPause.addEventListener('click', () => {
    if (audio.paused) startPlayback();
    else audio.pause();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      panel.hidden = true;
      dock.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('pointerdown', onFirstGesture, true);
  document.addEventListener('keydown', onFirstGesture, true);
  applySiteMusicLanguage();
  // Attempt autoplay; if the browser blocks it, the first user interaction starts playback.
  startPlayback();
})();
