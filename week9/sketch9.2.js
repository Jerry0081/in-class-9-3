

let clips=[]
let webcam
let handPose
let hands=[]

let leftClip=0
let rightClip=1

let leftPixels=18
let rightPixels=18

let pixelBuffer

let started=false

let minPixels=5
let maxPixels=55

let leftControl={
    history:[],
    lastSwitch:0,
    lastSeen:0,
    pixels:18
}

let rightControl={
    history:[],
    lastSwitch:0,
    lastSeen:0,
    pixels:18
}

function setup(){
    createCanvas(windowWidth,windowHeight)
    pixelDensity(1)

    pixelBuffer=createGraphics(160,120)
    pixelBuffer.pixelDensity(1)

    let files=['clip.mp4','clip2.mp4','clip3.mp4','clip4.mp4']

    for(let file of files){
        let v=createVideo(file)
        v.hide()
        v.volume(0)
        clips.push(v)
    }

    webcam=createCapture(VIDEO)
    webcam.size(640,480)
    webcam.hide()

    initializeHandPose()

    textFont('Arial')
}

async function initializeHandPose(){
    handPose=await ml5.handPose({flipped:true})
    handPose.detectStart(webcam,gotHands)
}

function draw(){
    background(0)

    let leftHand=null
    let rightHand=null

    for(let hand of hands){
        if(!hand.keypoints||hand.keypoints.length<9){
            continue
        }

        let wrist=hand.keypoints[0]

        if(wrist.x<320){
            if(!leftHand) leftHand=hand
        }else{
            if(!rightHand) rightHand=hand
        }
    }

    updateSide(leftHand,leftControl,0)
    updateSide(rightHand,rightControl,1)

    leftPixels=leftControl.pixels
    rightPixels=rightControl.pixels

    drawPixelVideo(0,0,width/2,height,clips[leftClip],leftPixels)
    drawPixelVideo(width/2,0,width/2,height,clips[rightClip],rightPixels)

    stroke(255)
    strokeWeight(3)
    line(width/2,0,width/2,height)

    drawHUD(leftHand,rightHand)

    if(!started){
        drawStartScreen()
    }
}

function updateSide(hand,control,side){
    if(!hand){
        control.history=[]
        return
    }

    let index=hand.keypoints[8]
    let thumb=hand.keypoints[4]

    let now=millis()

    let fingerDistance=dist(
        index.x,index.y,
        thumb.x,thumb.y
    )

    let targetPixels=map(
        fingerDistance,
        15,130,
        minPixels,maxPixels
    )

    targetPixels=constrain(targetPixels,minPixels,maxPixels)

    control.pixels=lerp(
        control.pixels,
        targetPixels,
        0.15
    )

    control.history.push({
        x:index.x,
        y:index.y,
        time:now
    })

    while(
        control.history.length>0&&
        now-control.history[0].time>350
    ){
        control.history.shift()
    }

    if(control.history.length<3){
        return
    }

    let first=control.history[0]
    let last=control.history[control.history.length-1]

    let dx=last.x-first.x
    let dy=last.y-first.y

    let horizontalMovement=abs(dx)
    let verticalMovement=abs(dy)

    let swipeThreshold=85
    let cooldown=750

    if(
        horizontalMovement>swipeThreshold&&
        horizontalMovement>verticalMovement*1.5&&
        now-control.lastSwitch>cooldown
    ){
        if(side===0){
            if(dx>0){
                leftClip=(leftClip+1)%clips.length
            }else{
                leftClip=(leftClip-1+clips.length)%clips.length
            }
        }else{
            if(dx>0){
                rightClip=(rightClip+1)%clips.length
            }else{
                rightClip=(rightClip-1+clips.length)%clips.length
            }
        }

        control.lastSwitch=now
        control.history=[]
    }
}

function drawPixelVideo(x,y,w,h,vid,pixelCount){
    if(!vid||vid.elt.readyState<2){
        return
    }

    let cols=max(2,round(pixelCount))
    let rows=max(2,round(cols*h/w))

    if(pixelBuffer.width!==cols||pixelBuffer.height!==rows){
        pixelBuffer.resizeCanvas(cols,rows)
    }

    pixelBuffer.image(vid,0,0,cols,rows)
    pixelBuffer.loadPixels()

    let cellW=w/cols
    let cellH=h/rows

    noStroke()

    for(let py=0;py<rows;py++){
        for(let px=0;px<cols;px++){
            let index=4*(py*cols+px)

            let r=pixelBuffer.pixels[index]
            let g=pixelBuffer.pixels[index+1]
            let b=pixelBuffer.pixels[index+2]

            fill(r,g,b)

            rect(
                x+px*cellW,
                y+py*cellH,
                cellW+0.5,
                cellH+0.5
            )
        }
    }
}

function drawHUD(leftHand,rightHand){
    push()

    noStroke()
    fill(0,190)

    rect(15,15,220,115,8)
    rect(width/2+15,15,220,115,8)

    fill(255)
    textAlign(LEFT)
    textSize(17)
    textStyle(BOLD)

    text('LEFT SCREEN',30,42)
    text('RIGHT SCREEN',width/2+30,42)

    textStyle(NORMAL)
    textSize(13)

    text('Clip: '+(leftClip+1),30,68)
    text('Pixels: '+round(leftPixels),30,90)
    text(leftHand?'Hand detected':'No hand',30,112)

    text('Clip: '+(rightClip+1),width/2+30,68)
    text('Pixels: '+round(rightPixels),width/2+30,90)
    text(rightHand?'Hand detected':'No hand',width/2+30,112)

    fill(0,185)
    rect(width/2-210,height-70,420,55,8)

    fill(255)
    textAlign(CENTER)
    textSize(13)

    text('SWIPE LEFT / RIGHT: Change Clip',width/2,height-47)
    text('PINCH / RELEASE: Adjust Pixel Count',width/2,height-27)

    pop()

    if(leftHand){
        drawFinger(leftHand)
    }

    if(rightHand){
        drawFinger(rightHand)
    }
}

function drawFinger(hand){
    let index=hand.keypoints[8]
    let thumb=hand.keypoints[4]

    let x=map(index.x,0,640,0,width)
    let y=map(index.y,0,480,0,height)

    let d=dist(index.x,index.y,thumb.x,thumb.y)

    push()

    noFill()
    strokeWeight(3)

    if(d<30){
        stroke(255,100,140)
    }else{
        stroke(255)
    }

    circle(x,y,25)

    pop()
}

function drawStartScreen(){
    push()

    noStroke()
    fill(0,215)
    rect(0,0,width,height)

    fill(255)
    textAlign(CENTER,CENTER)

    textSize(28)
    textStyle(BOLD)

    text('SPLIT-SCREEN VIDEO CONTROLLER',width/2,height/2-40)

    textStyle(NORMAL)
    textSize(17)

    text('Click anywhere to start',width/2,height/2+10)

    textSize(13)
    text('Allow camera access for hand tracking',width/2,height/2+42)

    pop()
}

function startVideos(){
    if(started){
        return
    }

    started=true

    for(let v of clips){
        v.loop()
    }
}

function gotHands(results){
    hands=results
}

function mousePressed(){
    startVideos()
}

function keyPressed(){
    if(key==='f'||key==='F'){
        fullscreen(!fullscreen())
    }

    if(key==='1'){
        leftClip=(leftClip+1)%clips.length
    }

    if(key==='2'){
        rightClip=(rightClip+1)%clips.length
    }
}

function windowResized(){
    resizeCanvas(windowWidth,windowHeight)
}
