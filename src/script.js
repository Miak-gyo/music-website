const songs = [
    { title: "aoi, koi, daidaiiro no hi", artist: "MFD", src: "songs/aooi.mp3", cover: "image/aoii.jpg" },
    { title: "Smells Like Teen Spirit", artist: "Nirvana", src: "songs/smell.mp3", cover: "image/smlt.jpg" },
    { title: "MODA", artist: "Nebrugg", src: "songs/nebru.mp3", cover: "image/nebrm.jpg" },
    { title: "Depois do Vitrine", artist: "Dj Tchouzen", src: "songs/vitri.mp3", cover: "image/dpdv.jpg" }
];

let currentSongIndex = 0;

const audioPlayer = document.getElementById("audioPlayer");
const cover = document.querySelector(".rodan .cover");
const title = document.querySelector(".rodan .song-title");
const artist = document.querySelector(".rodan .song-artist");

const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const volumeControl = document.getElementById("volumeControl");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const songItems = document.querySelectorAll(".sungs li");


function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.src;
    cover.src = song.cover;
    title.textContent = song.title;
    artist.textContent = song.artist;
}


function playSong() {
    audioPlayer.play();
    playPauseBtn.innerHTML = '<span class="material-icons">pause</span>';
}
function pauseSong() {
    audioPlayer.pause();
    playPauseBtn.innerHTML = '<span class="material-icons">play_arrow</span>';
}
playPauseBtn.addEventListener("click", () => {
    audioPlayer.paused ? playSong() : pauseSong();
});


prevBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
});
nextBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
});


volumeControl.addEventListener("input", () => {
    audioPlayer.volume = volumeControl.value;
});


audioPlayer.addEventListener("timeupdate", () => {
    progressBar.max = audioPlayer.duration || 0;
    progressBar.value = audioPlayer.currentTime || 0;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    durationEl.textContent = formatTime(audioPlayer.duration);
});
progressBar.addEventListener("input", () => {
    audioPlayer.currentTime = progressBar.value;
});
audioPlayer.addEventListener("ended", () => {
    nextBtn.click();
});


function formatTime(seconds){
    if(isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds/60);
    const s = Math.floor(seconds%60).toString().padStart(2,"0");
    return `${m}:${s}`;
}


songItems.forEach(item => {
    item.addEventListener("click", () => {
        currentSongIndex = parseInt(item.dataset.index);
        loadSong(currentSongIndex);
        playSong();
    });
});


loadSong(currentSongIndex);

const volumeSlider = document.getElementById('volumeControl');

volumeSlider.addEventListener('input', () => {
    volumeSlider.style.setProperty('--volume', volumeSlider.value * 100 + '%');
});

progressBar.addEventListener('input', () => {
    progressBar.style.setProperty('--progress', progressBar.value + '%'); });

audioPlayer.addEventListener('loadedmetadata', () => {
    progressBar.max = Math.floor(audioPlayer.duration); 
    durationEl.textContent = formatTime(audioPlayer.duration);
});


audioPlayer.addEventListener('timeupdate', () => {
    progressBar.value = Math.floor(audioPlayer.currentTime);
    progressBar.style.setProperty('--progress', (audioPlayer.currentTime / audioPlayer.duration) * 100 + '%');
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
});


progressBar.addEventListener('input', () => {
    audioPlayer.currentTime = progressBar.value;
});


function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

let isDragging = false;

progressBar.addEventListener('mousedown', () => {
    isDragging = true;  
});

progressBar.addEventListener('mouseup', () => {
    isDragging = false;  
    audioPlayer.currentTime = progressBar.value; 
});

progressBar.addEventListener('input', () => {
    if (isDragging) {
        progressBar.style.setProperty('--progress', (progressBar.value / audioPlayer.duration) * 100 + '%');
        currentTimeEl.textContent = formatTime(progressBar.value);
    }
});

audioPlayer.addEventListener('timeupdate', () => {
    if (!isDragging) {  
        progressBar.value = Math.floor(audioPlayer.currentTime);
        progressBar.style.setProperty('--progress', (audioPlayer.currentTime / audioPlayer.duration) * 100 + '%');
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
});