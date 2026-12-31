/* =========================================================
 *  EASY SONG SETTINGS — edit here instead of index.html
 * =========================================================
 * 1. Place your audio file right next to index.html
 *    and name it  song.mp3  (all lowercase, no spaces).
 * 2. Optional: change title / artist / cover art below.
 * 3. Redeploy this folder to Vercel.
 */
window.SONG_CONFIG = {
  // Audio filename sitting right next to index.html (supports .mp3, .m4a, .ogg, .wav)
  mp3File: 'song.mp3',

  // Title & artist shown in the Spotify-style player (English & Kannada)
  title: 'Madarangi (Instrumental)',
  titleKn: 'ಮದರಂಗಿ (ಮಿಲನ)',
  artist: 'Milana · Mano Murthy',
  artistKn: 'ಮಿಲನ · ಮನೋ ಮೂರ್ತಿ',

  // Optional custom album cover image filename next to index.html (e.g. 'cover.jpg')
  // Leave empty ('') to use the YouTube thumbnail / gold disc artwork.
  coverArt: '',

  // Fallback YouTube video ID used only if song.mp3 is not found
  youtubeId: 'w7eReCd3HtE',

  // Set to false to skip YouTube completely and fall back to built-in Mangala Melody
  useYouTubeFallback: true,

  // Set to true only if you intentionally deploy WITHOUT song.mp3 and want zero 404 console log
  suppressMp3Check: false
};
