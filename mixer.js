// Guitar
var guitar = document.getElementById("guitar");
var buttonPlayGuitar = document.getElementById("playGuitar");
var buttonPauseGuitar = document.getElementById("pauseGuitar");
var buttonVolUpGuitar = document.getElementById("volUpGuitar");
var buttonVolDownGuitar = document.getElementById("volDownGuitar");
var sliderGuitar = document.getElementById("volSliderGuitar");

buttonPlayGuitar.addEventListener("click", playGuitar);
buttonPauseGuitar.addEventListener("click", pauseGuitar);
buttonVolUpGuitar.addEventListener("click", volUpGuitar);
buttonVolDownGuitar.addEventListener("click", volDownGuitar);
sliderGuitar.addEventListener("input", moveSliderGuitar);

function playGuitar() {
    play("guitar.mp3");
    guitar.className = "playing";
}

function pauseGuitar() {
    pause("guitar.mp3");
    guitar.className = "paused";
}

function volUpGuitar() {
    volumeUp("guitar.mp3");
    sliderGuitar.value = getAudio("guitar.mp3").volume;
}

function volDownGuitar() {
    volumeDown("guitar.mp3");
    sliderGuitar.value = getAudio("guitar.mp3").volume;
}

function moveSliderGuitar() {
    getAudio("guitar.mp3").volume = sliderGuitar.value;
}

// Drum
var drum = document.getElementById("drum");
var buttonPlayDrum = document.getElementById("playDrum");
var buttonPauseDrum = document.getElementById("pauseDrum");
var buttonVolUpDrum = document.getElementById("volUpDrum");
var buttonVolDownDrum = document.getElementById("volDownDrum");
var sliderDrum = document.getElementById("volSliderDrum");

buttonPlayDrum.addEventListener("click", playDrum);
buttonPauseDrum.addEventListener("click", pauseDrum);
buttonVolUpDrum.addEventListener("click", volUpDrum);
buttonVolDownDrum.addEventListener("click", volDownDrum);
sliderDrum.addEventListener("input", moveSliderDrum);

function playDrum() {
    play("drum.mp3");
    drum.className = "playing";
}

function pauseDrum() {
    pause("drum.mp3");
    drum.className = "paused";
}

function volUpDrum() {
    volumeUp("drum.mp3");
    sliderDrum.value = getAudio("drum.mp3").volume;
}

function volDownDrum() {
    volumeDown("drum.mp3");
    sliderDrum.value = getAudio("drum.mp3").volume;
}

function moveSliderDrum() {
    getAudio("drum.mp3").volume = sliderDrum.value;
}

// Bass
var bass = document.getElementById("bass");
var buttonPlayBass = document.getElementById("playBass");
var buttonPauseBass = document.getElementById("pauseBass");
var buttonVolUpBass = document.getElementById("volUpBass");
var buttonVolDownBass = document.getElementById("volDownBass");
var sliderBass = document.getElementById("volSliderBass");

buttonPlayBass.addEventListener("click", playBass);
buttonPauseBass.addEventListener("click", pauseBass);
buttonVolUpBass.addEventListener("click", volUpBass);
buttonVolDownBass.addEventListener("click", volDownBass);
sliderBass.addEventListener("input", moveSliderBass);

function playBass() {
    play("bass.mp3");
    bass.className = "playing";
}

function pauseBass() {
    pause("bass.mp3");
    bass.className = "paused";
}

function volUpBass() {
    volumeUp("bass.mp3");
    sliderBass.value = getAudio("bass.mp3").volume;
}

function volDownBass() {
    volumeDown("bass.mp3");
    sliderBass.value = getAudio("bass.mp3").volume;
}

function moveSliderBass() {
    getAudio("bass.mp3").volume = sliderBass.value;
}

// Piano
var piano = document.getElementById("piano");
var buttonPlayPiano = document.getElementById("playPiano");
var buttonPausePiano = document.getElementById("pausePiano");
var buttonVolUpPiano = document.getElementById("volUpPiano");
var buttonVolDownPiano = document.getElementById("volDownPiano");
var sliderPiano = document.getElementById("volSliderPiano");

buttonPlayPiano.addEventListener("click", playPiano);
buttonPausePiano.addEventListener("click", pausePiano);
buttonVolUpPiano.addEventListener("click", volUpPiano);
buttonVolDownPiano.addEventListener("click", volDownPiano);
sliderPiano.addEventListener("input", moveSliderPiano);

function playPiano() {
    play("piano.mp3");
    piano.className = "playing";
}

function pausePiano() {
    pause("piano.mp3");
    piano.className = "paused";
}

function volUpPiano() {
    volumeUp("piano.mp3");
    sliderPiano.value = getAudio("piano.mp3").volume;
}

function volDownPiano() {
    volumeDown("piano.mp3");
    sliderPiano.value = getAudio("piano.mp3").volume;
}

function moveSliderPiano() {
    getAudio("piano.mp3").volume = sliderPiano.value;
}

// Saxophone
var saxophone = document.getElementById("saxophone");
var buttonPlaySaxophone = document.getElementById("playSaxophone");
var buttonPauseSaxophone = document.getElementById("pauseSaxophone");
var buttonVolUpSaxophone = document.getElementById("volUpSaxophone");
var buttonVolDownSaxophone = document.getElementById("volDownSaxophone");
var sliderSaxophone = document.getElementById("volSliderSaxophone");

buttonPlaySaxophone.addEventListener("click", playSaxophone);
buttonPauseSaxophone.addEventListener("click", pauseSaxophone);
buttonVolUpSaxophone.addEventListener("click", volUpSaxophone);
buttonVolDownSaxophone.addEventListener("click", volDownSaxophone);
sliderSaxophone.addEventListener("input", moveSliderSaxophone);

function playSaxophone() {
    play("saxophone.mp3");
    saxophone.className = "playing";
}

function pauseSaxophone() {
    pause("saxophone.mp3");
    saxophone.className = "paused";
}

function volUpSaxophone() {
    volumeUp("saxophone.mp3");
    sliderSaxophone.value = getAudio("saxophone.mp3").volume;
}

function volDownSaxophone() {
    volumeDown("saxophone.mp3");
    sliderSaxophone.value = getAudio("saxophone.mp3").volume;
}

function moveSliderSaxophone() {
    getAudio("saxophone.mp3").volume = sliderSaxophone.value;
}


// master play and mute for all sounds
var master = document.getElementById("master");
var buttonPlayAll = document.getElementById("playAll");
var buttonMuteAll = document.getElementById("muteAll");
var allFiles = ["guitar.mp3", "drum.mp3", "bass.mp3", "piano.mp3", "saxophone.mp3"];

buttonPlayAll.addEventListener("click", playEverything);
buttonMuteAll.addEventListener("click", muteEverything);

function playEverything() {
    playAll(allFiles);
    guitar.className = "playing";
    drum.className = "playing";
    bass.className = "playing";
    piano.className = "playing";
    saxophone.className = "playing";
}

function muteEverything() {
    muteAll(allFiles);
    if (allMuted == true) {
        master.className = "muted";
    } else {
        master.className = "";
    }
}
