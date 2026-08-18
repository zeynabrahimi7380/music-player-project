const songs = [
    {
        title : "mizane bad",
        artist : "meysam ebrahimi",
        src : "./music/Meysam Ebrahimi - Mizane Baad (1).mp3",
        cover : "./image/400x400.jpgsadeghloo.jpg"
    },
    {
        title : "fere mohat",
        artist : "masoud sadegloo",
        src : "./music/Masoud Sadeghloo  - Fere Moohat (Maket).mp3",
        cover : "./image/400x400.jpgsadeghloo.jpg"
    },
    {
        title : "cheraghoni",
        artist : "hamid askari",
        src : "./music/Hamid Askari - Cheraghoni.mp3",
        cover : "./image/hamid.images.jpg"
    },
    {
        title : "gorgo mish",
        artist : "majid razavi",
        src : "./music/Majid Razavi - Gorgo Mish.mp3",
        cover : "./image/majid razaviiiimages.jpg"
    },
]



const audio = new Audio();
const playBtn = document.getElementById("play")
const prevBtn = document.getElementById("prev")
const nextBtn = document.getElementById("next")
const progress = document.getElementById("progress")
const progressContainer = document.getElementById("progressContainer")
const title = document.getElementById("title")
const artist = document.getElementById("artist")
const cover = document.getElementById("cover")
const currentTimeEl = document.getElementById("current-time")
const durationEl = document.getElementById("duration")
const shuffleBtn = document.getElementById("shuffle")
const repeatBtn = document.getElementById("repeat")
const volumeSlider = document.getElementById("volume")
const playlistEl = document.getElementById("play-list")

let currentIndex = 0;
let isPlaying = false;
let isShaffle = false;
let isRepeat = false;

function loadSong (Index){
    const song = songs[Index];
    audio.src = song.src;
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover 

   document.querySelectorAll("#playlist li").forEach(li => li.classList.remove("active")) 
   playlistEl.children[Index].classList.add("active")

   localStorage.setItem("lastsong", Index)

}
function playsong(){
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
    cover.classList.add("playing")
}
function pausesong(){
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    cover.classList.remove("playing");
}
playBtn.addEventListener("click" , ()=> {
    isPlaying ? pausesong() : playsong();
})

prevBtn.addEventListener("click" , ()=> {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    playsong();
})
nextBtn.addEventListener("click" , ()=> {
    if (isShaffle) {
        currentIndex = Math.floor(Math.random() * songs.length)
    }else{
        currentIndex = (currentIndex + 1) % songs.length
    }
    loadSong(currentIndex)
    playsong()
})

audio.addEventListener("timeupdate" , ()=> {
    const {currentTime , duration} = audio;
    const precent = (currentTime / duration) * 100;
    progress.style.width = precent + "%";

    currentTimeEl.textContent = formatTime(currentTime)
    durationEl.textContent = formatTime(duration)
})
function formatTime(time){
    if(isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return`${minutes}:${seconds}`;
}
progressContainer.addEventListener("click" , (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
})

audio.addEventListener("ended" , () => {
    if(isRepeat) {
        playsong()
    } else{
        nextBtn.click()
    }
        
    })
    shuffleBtn.addEventListener("click" , () => {
        isShaffle = !isShaffle;
        shuffleBtn.style.color = isShaffle ? "#1db954" : "white";
  });

  repeatBtn.addEventListener("click" , () => {
    isRepeat = !isRepeat;
    repeatBtn.style.color = isRepeat ? "#1db954" : "white";
  })

  volumeSlider.addEventListener("input" , (e)=> {
    audio.volume = e.target.value;
  })

  function createPlayList(){
    songs.forEach((song , index) => {
        const li = document.createElement("li");
        li.textContent = song.title +  " - " + song.artist;
        li.addEventListener("click" , ()=> {
            currentIndex = index;
            loadSong(index);
            playsong()
        })
        playlistEl.appendChild(li)
    })
  }
  window.addEventListener("load" , () => {
    const saved = localStorage.getItem("lastSong")
    if(saved) currentIndex = parseInt(saved);
    createPlayList();
    loadSong(currentIndex)
})

