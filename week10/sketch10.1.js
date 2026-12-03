
let mySound
let soundLoaded=false
let soundError=false

function preload(){
    soundFormats('m4a','mp3')

    mySound=loadSound(
        'Melodic(1).mp3',
        function(){
            soundLoaded=true
        },
        function(err){
            soundError=true
            console.error('Audio loading failed:',err)
        }
    )
}

function setup(){
    createCanvas(500,500)
}

function draw(){
    background(200)

    fill(0)
    noStroke()
    textAlign(CENTER)
    textSize(20)

    if(soundError){
        text('Audio failed to load',width/2,height/2)
        return
    }

    if(!soundLoaded){
        text('Loading audio...',width/2,height/2)
        return
    }

    if(mySound.isPlaying()){
        let playbackSpeed=map(mouseX,0,width,0.5,2)
        playbackSpeed=constrain(playbackSpeed,0.5,2)

        mySound.rate(playbackSpeed)

        text('Playing',width/2,height/2-30)
        text('Speed: '+playbackSpeed.toFixed(2),width/2,height/2)
        text('Click to pause',width/2,height/2+40)
    }else{
        text('Click to play',width/2,height/2)
    }
}

function mousePressed(){
    if(!soundLoaded||soundError){
        return
    }

    userStartAudio()

    if(mySound.isPlaying()){
        mySound.pause()
    }else{
        mySound.play()
    }
}
