console.log("Audiosphere Player Started");

//Global Variables
let currentSong = new Audio();
let play = document.getElementById("play");
let previous = document.getElementById("prev");
let next = document.getElementById("next");

let songs = [
    "song1.mp3",
    "song2.mp3",
    "song3.mp3"
];

//  Convert Seconds to MM:SS
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds)) return "0:00";

    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);

    if (sec < 10) sec = "0" + sec;
    return min + ":" + sec;
}

// Play Music Function (Merged)
function playMusic(track, pause = false) {

    currentSong.src = track;

    if (!pause) {
        currentSong.play();
        play.src = "pause.svg";
    }

    document.querySelector(".songinfo").innerText = track;
    document.querySelector(".songtime").innerText = "0:00 / 0:00";
}

//Load Songs Into Playlist
function loadSongs() {

    let songUL = document.querySelector(".songList ul");
    songUL.innerHTML = "";

    songs.forEach((song, index) => {
        songUL.innerHTML += `
        <li data-index="${index}">
            <img class="invert" width="34" src="music.svg">
            <div class="info">
                <div>${song}</div>
                <div>Audiosphere</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img class="invert" src="play.svg">
            </div>
        </li>`;
    });

    // Click Event on Song
    Array.from(songUL.getElementsByTagName("li")).forEach(li => {
        li.addEventListener("click", () => {
            let index = li.getAttribute("data-index");
            playMusic(songs[index]);
        });
    });
}

//Play / Pause Button
play.addEventListener("click", () => {

    if (currentSong.paused) {
        currentSong.play();
        play.src = "pause.svg";
    } else {
        currentSong.pause();
        play.src = "play.svg";
    }

});

//Previous Button
previous.addEventListener("click", () => {

    let index = songs.indexOf(currentSong.src.split("/").pop());

    if (index > 0) {
        playMusic(songs[index - 1]);
    }

});

//Next Button
next.addEventListener("click", () => {

    let index = songs.indexOf(currentSong.src.split("/").pop());

    if (index < songs.length - 1) {
        playMusic(songs[index + 1]);
    }

});

// Time Update
currentSong.addEventListener("timeupdate", () => {

    document.querySelector(".songtime").innerText =
        secondsToMinutesSeconds(currentSong.currentTime) +
        " / " +
        secondsToMinutesSeconds(currentSong.duration);

    if (!isNaN(currentSong.duration)) {
        document.querySelector(".circle").style.left =
            (currentSong.currentTime / currentSong.duration) * 100 + "%";
    }

});

// Seekbar
document.querySelector(".seekbar").addEventListener("click", e => {

    let percent = e.offsetX / e.target.clientWidth;
    currentSong.currentTime = percent * currentSong.duration;

});

//  Hamburger
document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
});

//  Close Button
document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-120%";
});

//  Initialize
loadSongs();
playMusic(songs[0], true);