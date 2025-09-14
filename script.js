let progress = document.getElementById('progress');
let song = document.getElementById('song');
let controlItem = document.getElementById('controlItem');

song.onloadedmetadata = function() {
    progress.max = song.duration;
    progress.value = song.currentTime;
}

function playPause(){
    if(controlItem.classList.contains('fa-pause')){
        song.pause();
        controlItem.classList.remove('fa-pause');
        controlItem.classList.add('fa-play');
    
    
    }
    else{
        song.play();
        controlItem.classList.remove('fa-play');
        controlItem.classList.add('fa-pause');
    }
}


if(song.play()){
    setInterval(() => {
        progress.value = song.currentTime;
    },300);
}

progress.onchange = function(){
    song.play();
    song.currentTime = progress.value;
    controlItem.classList.add('fa-pause');
    controlItem.classList.remove('fa-play');
  
}

function addSec(){
     song.currentTime = Math.min(song.currentTime + 5, song.duration);
}