const songName = document.getElementById('song-name');
const bandName = document.getElementById('band-name');
const cover = document.getElementById('cover');
const play = document.getElementById('play');
const song = document.getElementById('audio');
const progressBar = document.getElementById('progresso-atual');

let isPlaying = false;
let index = 0;
let isShuffle = false;
let isRepeat = false;

// Playlist
const playlist = [
  {
    songName: 'Coração Selvagem',
    artist: 'Belchior',
    file: 'coracao_selvagem'
  },
  {
    songName: 'Something In The Way',
    artist: 'Nirvana',
    file: 'Nirvana - Something In The Way'
  },
  {
    songName: 'The Great Gig In The Sky',
    artist: 'Pink Floyd',
    file: 'The Great Gig In The Sky'
  }
];

// Inicializa música
function initializeSong() {
  cover.src = `imag/${playlist[index].file}.webp`;
  song.src = `songs/${playlist[index].file}.mp3`;
  songName.innerText = playlist[index].songName;
  bandName.innerText = playlist[index].artist;
}

// Play / Pause
function playSong() {
  play.querySelector('.bi').classList.remove('bi-play-circle-fill');
  play.querySelector('.bi').classList.add('bi-pause-circle-fill');
  song.play();
  isPlaying = true;
}

function pauseSong() {
  play.querySelector('.bi').classList.add('bi-play-circle-fill');
  play.querySelector('.bi').classList.remove('bi-pause-circle-fill');
  song.pause();
  isPlaying = false;
}

function playPauseDecider() {
  if (isPlaying) pauseSong();
  else playSong();
}

// Próxima e anterior música
function nextSong() {
  if (isShuffle) {
    index = Math.floor(Math.random() * playlist.length);
  } else {
    index = (index + 1) % playlist.length;
  }
  initializeSong();
  playSong();
}

function prevSong() {
  index = (index - 1 + playlist.length) % playlist.length;
  initializeSong();
  playSong();
}

// Shuffle e Repeat
document.getElementById('1').addEventListener('click', () => {
  isShuffle = !isShuffle;
  alert(`Shuffle ${isShuffle ? 'ativado' : 'desativado'}`);
});

document.getElementById('5').addEventListener('click', () => {
  isRepeat = !isRepeat;
  alert(`Repeat ${isRepeat ? 'ativado' : 'desativado'}`);
});

// Atualiza barra de progresso
song.addEventListener('timeupdate', () => {
  const progressPercent = (song.currentTime / song.duration) * 100;
  progressBar.style.width = `${progressPercent}%`;
});

// Quando música termina
song.addEventListener('ended', () => {
  if (isRepeat) {
    playSong(); // repete a mesma música
  } else {
    nextSong(); // vai para próxima
  }
});

// Eventos dos botões
play.addEventListener('click', playPauseDecider);
document.getElementById('2').addEventListener('click', prevSong);
document.getElementById('4').addEventListener('click', nextSong);

// Inicializa primeira música
initializeSong();
