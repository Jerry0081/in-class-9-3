
let hypeSounds=[
    'Come on.wav',
    'Here we go.wav',
    'let’s go.wav',
    'Lock in.wav',
    'Showtime.wav',
    'Stay focused.wav',
    'U got this.wav'
]

let passSounds=[
    'Huge.wav',
    'Keep it up.wav',
    'No way.wav'
]

let missSounds=[
    'Oh noo.wav',
    'Ohhh that hurts.wav',
    'So close.wav',
    'Don’t u see that coming.wav'
]

let roastSounds=[
    'Interesting choice.wav',
    'That’s certainly a shape.wav',
    'The wall is not impressed.wav',
    'Ur PE teacher would be speechless.wav',
    'We need a replay of that.wav'
]

let currentAudio=null
let lastSoundTime=-10000
let soundInterval=3000
let lastSoundFile=''
let commentatorVolume=1

function playSound(sounds){

    if(millis()-lastSoundTime<soundInterval){
        return
    }

    if(currentAudio&&!currentAudio.paused){
        return
    }

    let choices=sounds.filter(file=>
        file!==lastSoundFile
    )

    if(choices.length===0){
        choices=sounds
    }

    let file=random(choices)

    currentAudio=new Audio(
        './commentator/'+encodeURIComponent(file)
    )

    currentAudio.volume=commentatorVolume

    console.log('Playing:',file)

    currentAudio.play().then(()=>{

        lastSoundTime=millis()
        lastSoundFile=file

    }).catch(error=>{

        console.log('Audio error:',file,error)

    })
}

function stopCommentator(){

    if(currentAudio){

        currentAudio.pause()
        currentAudio.currentTime=0
    }
}

let originalStartGame=startGame

startGame=function(){

    let previousState=gameState

    originalStartGame()

    if(
        previousState==='waiting'&&
        gameState==='countdown'
    ){

        stopCommentator()

        lastSoundTime=-10000
        lastSoundFile=''

        playSound(hypeSounds)
    }
}

let originalCheckResult=checkResult

checkResult=function(passed){

    if(gameState!=='playing'){
        return
    }

    if(passed){

        playSound(passSounds)

    }else{

        if(random(1)<0.5){

            playSound(missSounds)

        }else{

            playSound(roastSounds)
        }
    }

    originalCheckResult(passed)
}

let originalPlayGame=playGame

playGame=function(){

    originalPlayGame()

    if(gameState!=='playing'){
        return
    }

    if(millis()-lastSoundTime>8000){

        playSound(hypeSounds)
    }
}

window.addEventListener('pagehide',()=>{

    stopCommentator()
})
