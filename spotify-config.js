/*
 * CONFIGURATION SPOTIFY MOONDRIIL
 * Application Spotify Kaidan / Moondriil.
 * OAuth Authorization Code + PKCE : aucun Client Secret côté navigateur.
 * La Redirect URI doit être identique à celle inscrite dans le Spotify Developer Dashboard.
 */
window.MOONDRIIL_SPOTIFY_CONFIG = {
  clientId: 'ec758ec914ca40a6bd568c8f44b5467b',
  redirectUri: 'https://kaidan9.github.io/Moondriil/',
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
