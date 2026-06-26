let completedMemories = new Set();
const bgm = document.getElementById("bgm");
const muteBtn = document.getElementById("mute-btn");
const muteIcon = document.getElementById("mute-icon");

let musicStarted = false;
let isMuted = false;

// 🎵 MUSIC START
function startMusicOnce(){
    if(!musicStarted){
        bgm.volume = 0.5;
        bgm.play();
        musicStarted = true;
    }
}

// 🗺 MEMORY SWITCH
function unlockMemory(id){

    startMusicOnce();

    document.querySelectorAll(".memory").forEach(memory => {
        memory.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
    completedMemories.add(id);

if(completedMemories.size >= 6){

    document.getElementById("final-reward")
        .style.display = "block";

}
}
document.querySelectorAll(".photo-reveal").forEach(section => {

    const cover = section.querySelector(".memory-cover");

    if(!cover) return;

    const photos = section.querySelectorAll(".photo-card");
    const completion = section.querySelector(".completion");

    let current = 0;

    cover.addEventListener("click", () => {

        if(current < photos.length){
            photos[current].classList.add("show");
            current++;
        }

        if(current === photos.length && completion){
            completion.classList.add("show");
        }

    });

});
muteBtn.addEventListener("click", () => {

    isMuted = !isMuted;

    if(isMuted){
        bgm.muted = true;
        muteIcon.src = "music/sound-off.png";
    } else {
        bgm.muted = false;
        muteIcon.src = "music/sound-on.png";
    }

});
setTimeout(() => {

    const hint =
        document.getElementById("mute-hint");

    if(hint){
        hint.style.opacity = "0";
    }

}, 5000);

function showCredits(){

    document.getElementById("credits-screen")
        .style.display = "block";

}