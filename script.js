


function toggleMusic(btn) {
    const sound = document.getElementById("bg-music");

    if (sound.paused) {
            sound.play();
            btn.textContent = "Pause Music";
    } else {
        sound.pause();
        btn.textContent = "Play Music";
    }
}


function toggleArt(){
    const artBox = document.getElementById("art-box");
    artBox.classList.toggle("show");
}