/*
 * CONFIGURATION SPOTIFY MOONDRIIL
 * 1. Crée une application sur https://developer.spotify.com/dashboard
 * 2. Copie son Client ID dans clientId ci-dessous.
 * 3. Ajoute la valeur exacte de redirectUri dans les Redirect URIs de l'application.
 * Aucun Client Secret ne doit être placé dans ce fichier.
 */
window.MOONDRIIL_SPOTIFY_CONFIG = {
  clientId: '',
  redirectUri: window.location.origin + window.location.pathname,
  scopes: [
    'streaming',
    'user-read-private',
    'user-read-playback-state',
    'user-modify-playback-state',
    'playlist-read-private',
    'playlist-read-collaborative',
    'user-library-read'
  ]
};
