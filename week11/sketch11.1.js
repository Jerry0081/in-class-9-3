
let mySound,reverb,amplitude,fft
let handPose,webcam,hands=[]
let keyOsc,envelope

let cameraReady=false
let state='INPUT'
let rider='555'
let enteredCode=''
let message='ENTER CODE'

let phoneX,phoneY
let phoneW=180
let phoneH=340
let phoneScale=1
let fold=0
let keys=[]

let handX=0
let handY=0
let handDetected=false
let fist=false
let openSeen=false
let fistFrames=0
let insertFrames=0

let beltX,beltY
let centerX,centerY
let transformStart=0
let progress=0
let energy=0

let particles=[]
let paths=[]
let spectrum=[]
let flowTime=0

function preload(){
    mySound=loadSound('Melodic(1).mp3')
    handPose=ml5.handPose({flipped:true})
}

function setup(){
    createCanvas(windowWidth,windowHeight)
    pixelDensity(1)

    reverb=new p5.Reverb()
    mySound.disconnect()
    reverb.process(mySound,3,2)
    reverb.drywet(0.15)

    amplitude=new p5.Amplitude()
    amplitude.setInput(mySound)

    fft=new p5.FFT(0.85,128)
    fft.setInput(mySound)

    keyOsc=new p5.Oscillator('sine')
    keyOsc.start()
    keyOsc.amp(0)

    envelope=new p5.Envelope()
    envelope.setADSR(0.005,0.08,0,0.05)
    envelope.setRange(0.15,0)

    webcam=createCapture(VIDEO,()=>{
        cameraReady=true
        handPose.detectStart(webcam,gotHands)
    })

    webcam.size(640,480)
    webcam.hide()

    for(let i=0;i<180;i++){
        particles.push({
            angle:random(TWO_PI),
            radius:random(100,420),
            speed:random(0.002,0.012),
            size:random(1,3)
        })
    }

    paths=[
        [[0,0],[-23,-30],[-23,-115],[-48,-140],[-65,-130],[-76,-62],[-85,8]],
        [[0,0],[23,-30],[23,-115],[48,-140],[65,-130],[76,-62],[85,8]],
        [[0,0],[-22,25],[-29,75],[-31,116],[-34,170],[-34,211]],
        [[0,0],[22,25],[29,75],[31,116],[34,170],[34,211]],
        [[0,0],[0,-45],[0,-105],[0,-160],[0,-180]]
    ]

    handX=width/2
    handY=height/2

    resetPhone()
    textFont('Arial')
}

function gotHands(results){
    hands=results
}

function draw(){
    background(6,7,10)

    centerX=width*0.43
    centerY=height*0.46

    beltX=centerX
    beltY=height*0.52

    updateHand()
    updateState()

    energy=lerp(energy,amplitude.getLevel()*220,0.12)
    spectrum=fft.analyze()

    flowTime+=rider==='555'?0.006:0.004

    drawBackground()

    if(state==='TRANSFORMING'||state==='COMPLETE'){
        drawParticles()
    }

    if(state==='TRANSFORMING'){
        drawTransformation()
    }else if(state==='COMPLETE'){
        drawSpectrum()
        drawSymbol()
    }else{
        drawIdlePaths()
        drawBelt()
        drawPhone()
    }

    drawCamera()
    drawHUD()
}

function riderColor(){
    return rider==='555'
        ?color(255,30,45)
        :color(255,205,30)
}

function bodyScale(){
    return min(height/650,width/850)
}

function visualRadius(){
    return min(height*0.31,width*0.24)
}

function updateHand(){
    handDetected=hands.length>0&&
        hands[0].keypoints&&
        hands[0].keypoints.length>=21

    if(!handDetected){
        fist=false
        fistFrames=0
        insertFrames=0
        return
    }

    let points=hands[0].keypoints
    let wrist=points[0]
    let palm=points[9]

    handX=lerp(handX,map(palm.x,0,webcam.width,0,width),0.3)
    handY=lerp(handY,map(palm.y,0,webcam.height,0,height),0.3)

    let curled=0
    let tips=[8,12,16,20]
    let joints=[6,10,14,18]

    for(let i=0;i<4;i++){
        let tip=points[tips[i]]
        let joint=points[joints[i]]

        let tipDistance=dist(tip.x,tip.y,wrist.x,wrist.y)
        let jointDistance=dist(joint.x,joint.y,wrist.x,wrist.y)

        if(tipDistance<jointDistance*1.15){
            curled++
        }
    }

    fist=curled>=3
    fistFrames=fist?fistFrames+1:0

    if(state==='STANDING BY'&&curled<=1){
        openSeen=true
    }
}

function updateState(){
    if(state==='STANDING BY'&&openSeen&&fistFrames>6){
        state='CLOSING'
        message='PHONE CLOSED'
        playTone(220)
    }

    if(state==='CLOSING'){
        fold=lerp(fold,1,0.15)

        if(fold>0.98){
            fold=1
            state='INSERT'
            message='INSERT PHONE INTO BELT'
        }
    }

    if(state==='INSERT'&&handDetected&&fist){
        let closedHeight=phoneH/2

        phoneX=lerp(phoneX,handX-phoneW*phoneScale/2,0.2)
        phoneY=lerp(phoneY,handY-closedHeight*phoneScale/2,0.2)

        let phoneCenterX=phoneX+phoneW*phoneScale/2
        let phoneCenterY=phoneY+closedHeight*phoneScale/2

        let distance=dist(phoneCenterX,phoneCenterY,beltX,beltY)

        insertFrames=distance<100?insertFrames+1:0

        if(insertFrames>10){
            activateBelt()
        }
    }else{
        insertFrames=0
    }

    if(state==='TRANSFORMING'){
        progress=constrain((millis()-transformStart)/4800,0,1)

        if(progress>=1){
            state='COMPLETE'
            message='COMPLETE'
            playTone(rider==='555'?880:587)
        }
    }
}

function activateBelt(){
    state='TRANSFORMING'
    message='PHOTON BLOOD ACTIVATED'

    transformStart=millis()
    progress=0
    flowTime=0

    playTone(rider==='555'?660:440)

    mySound.stop()
    mySound.rate(rider==='555'?1:0.75)
    mySound.loop()
}

function drawBackground(){
    push()

    let c=riderColor()

    noStroke()
    fill(9,10,14)
    rect(0,0,width,height)

    stroke(38,40,46)
    strokeWeight(1)

    for(let x=-100;x<width+100;x+=65){
        line(x,0,x-100,height)
    }

    for(let y=0;y<height;y+=45){
        stroke(red(c),green(c),blue(c),18)
        line(0,y,width,y)
    }

    noStroke()
    fill(20,21,27)

    quad(0,0,width*0.12,0,width*0.05,height,0,height)
    quad(width*0.88,0,width,0,width,height,width*0.95,height)

    stroke(red(c),green(c),blue(c),70)
    strokeWeight(2)

    line(width*0.12,0,width*0.05,height)
    line(width*0.88,0,width*0.95,height)

    if(state==='COMPLETE'||state==='TRANSFORMING'){
        let scanY=(frameCount*3)%height

        stroke(red(c),green(c),blue(c),45)
        line(0,scanY,width,scanY)

        for(let i=0;i<8;i++){
            let y=(frameCount*1.5+i*height/8)%height

            stroke(red(c),green(c),blue(c),80)
            line(0,y,width*0.07,y)
            line(width*0.93,y,width,y)
        }
    }

    pop()
}

function drawParticles(){
    push()
    translate(centerX,centerY)

    let c=riderColor()
    let s=bodyScale()

    noStroke()

    for(let p of particles){
        p.angle+=p.speed*(1+energy*0.025)

        let r=(p.radius+energy)*s

        let x=cos(p.angle)*r
        let y=sin(p.angle)*r

        fill(red(c),green(c),blue(c),100)
        circle(x,y,p.size+energy*0.035)
    }

    pop()
}

function drawIdlePaths(){
    push()
    translate(beltX,beltY)
    scale(bodyScale())

    noFill()
    stroke(65,67,75,100)
    strokeWeight(1.5)

    for(let path of paths){
        drawPartialPath(path,1)
    }

    pop()
}

function pathLength(path){
    let total=0

    for(let i=1;i<path.length;i++){
        total+=dist(
            path[i-1][0],path[i-1][1],
            path[i][0],path[i][1]
        )
    }

    return total
}

function pointOnPath(path,amount){
    let remaining=pathLength(path)*constrain(amount,0,1)

    for(let i=1;i<path.length;i++){
        let a=path[i-1]
        let b=path[i]

        let length=dist(a[0],a[1],b[0],b[1])

        if(remaining<=length){
            let t=length===0?0:remaining/length

            return [
                lerp(a[0],b[0],t),
                lerp(a[1],b[1],t)
            ]
        }

        remaining-=length
    }

    return path[path.length-1]
}

function drawPartialPath(path,amount){
    noFill()

    let remaining=pathLength(path)*constrain(amount,0,1)

    beginShape()
    vertex(path[0][0],path[0][1])

    for(let i=1;i<path.length;i++){
        let a=path[i-1]
        let b=path[i]

        let length=dist(a[0],a[1],b[0],b[1])

        if(remaining>=length){
            vertex(b[0],b[1])
            remaining-=length
        }else{
            let t=length===0?0:remaining/length

            vertex(
                lerp(a[0],b[0],t),
                lerp(a[1],b[1],t)
            )

            break
        }
    }

    endShape()
}

function drawGlowPath(path,amount=1,alpha=255,weight=3){
    push()

    let c=riderColor()

    noFill()
    strokeJoin(ROUND)
    strokeCap(ROUND)

    for(let glow=4;glow>=0;glow--){
        stroke(
            red(c),green(c),blue(c),
            glow===0?alpha:alpha*0.075
        )

        strokeWeight(weight+glow*5+energy*0.035)

        drawPartialPath(path,amount)
    }

    noFill()
    stroke(255,245,220,alpha*0.8)
    strokeWeight(weight*0.3)

    drawPartialPath(path,amount)

    pop()
}

function drawFlowingEnergy(path,amount=1,alpha=255){
    push()

    let c=riderColor()

    for(let i=0;i<3;i++){
        let t=(flowTime+i/3)%1

        if(t>amount){
            continue
        }

        let p=pointOnPath(path,t)

        noStroke()

        fill(red(c),green(c),blue(c),alpha*0.12)
        circle(p[0],p[1],24+energy*0.12)

        fill(red(c),green(c),blue(c),alpha*0.3)
        circle(p[0],p[1],12+energy*0.06)

        fill(255,245,220,alpha)
        circle(p[0],p[1],4+energy*0.025)
    }

    pop()
}

function drawPhotonBlood(amount,alpha=255){
    push()
    translate(beltX,beltY)
    scale(bodyScale())

    for(let path of paths){
        drawGlowPath(path,amount,alpha,3.5)
        drawFlowingEnergy(path,amount,alpha)
    }

    let faceAmount=constrain(map(amount,0.7,1,0,1),0,1)

    if(faceAmount>0){
        if(rider==='555'){
            drawGlowPath(
                [[0,-180],[0,-249]],
                faceAmount,alpha,3
            )
        }else{
            drawGlowPath(
                [[-24,-190],[24,-242]],
                faceAmount,alpha,3
            )

            drawGlowPath(
                [[24,-190],[-24,-242]],
                faceAmount,alpha,3
            )
        }
    }

    pop()
}

function makeCirclePath(radius,segments=100){
    let path=[]

    for(let i=0;i<=segments;i++){
        let angle=map(i,0,segments,-HALF_PI,TWO_PI-HALF_PI)

        path.push([
            cos(angle)*radius,
            sin(angle)*radius
        ])
    }

    return path
}

function makeSymbolPaths(radius){
    let r=radius*0.58

    if(rider==='555'){
        return [
            makeCirclePath(r),
            [[-r*1.3,0],[r*1.3,0]]
        ]
    }

    return [
        [[-r,-r],[r,r]],
        [[r,-r],[-r,r]]
    ]
}

function drawSymbol(amount=1,alpha=255){
    push()
    translate(centerX,centerY)

    let c=riderColor()
    let radius=visualRadius()+energy*0.2

    let symbolPaths=makeSymbolPaths(radius)

    for(let path of symbolPaths){
        drawGlowPath(path,amount,alpha,5+energy*0.045)
        drawFlowingEnergy(path,amount,alpha)
    }

    if(amount>0.85){
        let textAlpha=alpha*constrain(map(amount,0.85,1,0,1),0,1)

        noStroke()
        fill(red(c),green(c),blue(c),textAlpha)

        textAlign(CENTER,CENTER)
        textStyle(BOLD)
        textSize(min(32,radius*0.15))

        text(rider==='555'?'F A I Z':'K A I X A',0,radius+45)

        textStyle(NORMAL)
        textSize(14)

        text(rider,0,radius+70)
    }

    pop()
}

function drawSpectrum(amount=1,alpha=255){
    push()
    translate(centerX,centerY)

    let c=riderColor()
    let radius=visualRadius()+energy*0.1

    let ring=makeCirclePath(radius)

    drawGlowPath(ring,amount,alpha*0.8,2.5)
    drawFlowingEnergy(ring,amount,alpha)

    let count=floor(spectrum.length*amount)

    for(let i=0;i<count;i++){
        let angle=map(i,0,spectrum.length,-HALF_PI,TWO_PI-HALF_PI)

        let length=map(spectrum[i],0,255,3,radius*0.32)

        let x1=cos(angle)*radius
        let y1=sin(angle)*radius

        let x2=cos(angle)*(radius+length)
        let y2=sin(angle)*(radius+length)

        noFill()
        strokeCap(ROUND)

        stroke(red(c),green(c),blue(c),alpha*0.08)
        strokeWeight(10)
        line(x1,y1,x2,y2)

        stroke(red(c),green(c),blue(c),alpha*0.3)
        strokeWeight(5)
        line(x1,y1,x2,y2)

        stroke(red(c),green(c),blue(c),alpha)
        strokeWeight(2)
        line(x1,y1,x2,y2)

        stroke(255,245,220,alpha*0.7)
        strokeWeight(1)
        point(x2,y2)
    }

    noFill()
    stroke(red(c),green(c),blue(c),alpha*0.15)
    strokeWeight(1)

    circle(0,0,radius*2+18)
    circle(0,0,radius*2+32)

    pop()
}

function drawMorphingPaths(amount){
    push()

    let s=bodyScale()
    let radius=visualRadius()

    let targetPaths=[
        makeCirclePath(radius),
        ...makeSymbolPaths(radius)
    ]

    let t=amount*amount*(3-2*amount)

    for(let i=0;i<paths.length;i++){
        let source=paths[i]
        let target=targetPaths[i%targetPaths.length]

        let morphed=[]

        for(let j=0;j<=80;j++){
            let p=j/80

            let a=pointOnPath(source,p)
            let b=pointOnPath(target,p)

            let ax=beltX+a[0]*s
            let ay=beltY+a[1]*s

            let bx=centerX+b[0]
            let by=centerY+b[1]

            morphed.push([
                lerp(ax,bx,t),
                lerp(ay,by,t)
            ])
        }

        let alpha=255*(1-t*0.7)

        drawGlowPath(morphed,1,alpha,3)
        drawFlowingEnergy(morphed,1,alpha)
    }

    pop()
}

function drawTransformation(){
    let c=riderColor()

    if(progress<0.45){
        let amount=constrain(progress/0.45,0,1)

        drawPhotonBlood(amount)
        drawBelt()

        push()

        noFill()
        stroke(red(c),green(c),blue(c),100*(1-amount))
        strokeWeight(3)

        circle(beltX,beltY,amount*height*1.5)

        pop()

        message='PHOTON BLOOD ACTIVATED'
    }else if(progress<0.8){
        let morph=map(progress,0.45,0.8,0,1)

        drawMorphingPaths(morph)

        drawSpectrum(morph,255*morph)
        drawSymbol(morph,255*morph)

        message='PHOTON CIRCUIT FORMING'
    }else{
        let amount=map(progress,0.8,1,0,1)

        drawSpectrum(1)
        drawSymbol(1)

        push()

        noFill()
        stroke(red(c),green(c),blue(c),180*(1-amount))
        strokeWeight(5)

        circle(centerX,centerY,visualRadius()*2+amount*height)

        noStroke()
        fill(red(c),green(c),blue(c),25*sin(amount*PI))
        rect(0,0,width,height)

        pop()

        message='SYSTEM ACTIVATED'
    }
}

function drawBelt(){
    push()
    translate(beltX,beltY)

    let c=riderColor()

    if(state==='INSERT'){
        noFill()
        stroke(red(c),green(c),blue(c),130+sin(frameCount*0.1)*80)
        strokeWeight(2)

        circle(0,0,200)

        strokeWeight(5)

        arc(
            0,0,185,185,
            -HALF_PI,
            -HALF_PI+TWO_PI*constrain(insertFrames/10,0,1)
        )

        noStroke()
        fill(c)
        textAlign(CENTER)
        textSize(13)

        text('INSERT HERE',0,115)
    }

    scale(bodyScale())
    rectMode(CENTER)

    stroke(100)
    strokeWeight(2)

    fill(65,66,72)
    rect(0,0,110,24,5)

    fill(125,127,135)
    rect(0,0,60,40,6)

    stroke(c)
    fill(12,13,18)
    rect(0,0,44,28,4)

    if(state==='TRANSFORMING'){
        stroke(c)
        fill(35,36,42)

        rect(0,0,58,22,4)

        strokeWeight(2)
        line(-24,-7,24,-7)
        line(-24,7,24,7)

        noStroke()
        fill(c)
        textAlign(CENTER,CENTER)
        textSize(12)

        text(rider,0,0)
    }

    pop()
}

function drawPhone(){
    push()
    translate(phoneX,phoneY)
    scale(phoneScale)

    let c=riderColor()
    let baseHeight=phoneH/2

    keys=[]

    stroke(150)
    strokeWeight(3)
    fill(35,36,42)

    rect(0,baseHeight*(1-fold),phoneW,baseHeight,15)

    noStroke()
    fill(65,66,72)

    rect(8,baseHeight*(1-fold)+8,phoneW-16,baseHeight-16,10)

    if(fold<0.95){
        let keypadY=baseHeight*(1-fold)

        let labels=[
            '1','2','3',
            '4','5','6',
            '7','8','9',
            'CLR','0','ENTER'
        ]

        for(let i=0;i<labels.length;i++){
            let x=15+i%3*52
            let y=keypadY+12+floor(i/3)*38

            stroke(110)
            strokeWeight(1)
            fill(18,18,22)

            if(
                mouseX>=phoneX+x*phoneScale&&
                mouseX<=phoneX+(x+46)*phoneScale&&
                mouseY>=phoneY+y*phoneScale&&
                mouseY<=phoneY+(y+32)*phoneScale
            ){
                fill(red(c)*0.4,green(c)*0.4,blue(c)*0.4)
            }

            rect(x,y,46,32,5)

            noStroke()
            fill(240)
            textAlign(CENTER,CENTER)
            textSize(labels[i]==='ENTER'?9:15)

            text(labels[i],x+23,y+16)

            keys.push({
                label:labels[i],
                x:phoneX+x*phoneScale,
                y:phoneY+y*phoneScale,
                w:46*phoneScale,
                h:32*phoneScale
            })
        }
    }

    let topHeight=baseHeight*abs(cos(fold*PI))

    if(fold<0.5){
        stroke(150)
        strokeWeight(3)
        fill(35,36,42)

        rect(0,0,phoneW,topHeight,15)

        if(topHeight>50){
            fill(8,18,18)
            stroke(c)
            strokeWeight(2)

            rect(15,15,150,topHeight-30,5)

            noStroke()
            fill(c)
            textAlign(CENTER,CENTER)

            textSize(12)
            text('SMART BRAIN',90,35)

            textSize(28)
            text(enteredCode||'---',90,topHeight*0.55)

            textSize(9)
            text(message,90,topHeight-28)
        }
    }else{
        stroke(170)
        strokeWeight(3)
        fill(42,43,48)

        rect(0,0,phoneW,topHeight,15)

        if(topHeight>40){
            stroke(c)
            strokeWeight(4)

            line(18,15,18,topHeight-15)
            line(phoneW-18,15,phoneW-18,topHeight-15)

            noStroke()
            fill(c)
            textAlign(CENTER,CENTER)
            textSize(30)

            text(rider,phoneW/2,topHeight/2)
        }
    }

    pop()
}

function drawCamera(){
    push()

    let w=min(160,width*0.2)
    let h=w*0.75
    let x=width-w-20
    let y=20

    if(cameraReady){
        push()

        translate(x+w,y)
        scale(-1,1)
        image(webcam,0,0,w,h)

        pop()
    }

    noFill()
    stroke(riderColor())
    strokeWeight(2)

    rect(x,y,w,h)

    if(cameraReady&&handDetected){
        let points=hands[0].keypoints

        noStroke()
        fill(riderColor())

        for(let p of points){
            let px=x+map(p.x,0,webcam.width,0,w)
            let py=y+map(p.y,0,webcam.height,0,h)

            circle(px,py,4)
        }
    }

    noStroke()
    fill(230)
    textAlign(LEFT)
    textSize(11)

    let cameraStatus='LOADING CAMERA'

    if(cameraReady){
        cameraStatus=handDetected
            ?(fist?'HAND: FIST':'HAND: OPEN')
            :'NO HAND DETECTED'
    }

    text(cameraStatus,x,y+h+18)

    if(handDetected&&(state==='STANDING BY'||state==='INSERT')){
        noFill()
        stroke(riderColor())
        strokeWeight(2)

        circle(handX,handY,35)
    }

    pop()
}

function drawHUD(){
    push()

    let c=riderColor()

    noStroke()
    fill(10,10,14,230)

    rect(20,20,290,130,8)

    stroke(c)
    noFill()

    rect(20,20,290,130,8)

    noStroke()
    fill(c)
    textAlign(LEFT)
    textStyle(BOLD)
    textSize(19)

    text('SMART BRAIN SYSTEM',35,49)

    fill(220)
    textStyle(NORMAL)
    textSize(13)

    text('MODE: '+(rider==='555'?'FAIZ':'KAIXA'),35,76)
    text('STATUS: '+state,35,99)
    text('PHOTON LEVEL: '+energy.toFixed(2),35,122)

    let instruction=''

    if(state==='INPUT'){
        instruction='ENTER 555 OR 913 + ENTER'
    }else if(state==='STANDING BY'){
        instruction=openSeen
            ?'MAKE A FIST TO CLOSE THE PHONE'
            :'SHOW YOUR OPEN HAND'
    }else if(state==='CLOSING'){
        instruction='CLOSING PHONE'
    }else if(state==='INSERT'){
        instruction='MOVE YOUR FIST INTO THE BELT TARGET'
    }else if(state==='TRANSFORMING'){
        instruction='PHOTON BLOOD ACTIVATED'
    }else if(state==='COMPLETE'){
        instruction='COMPLETE // PRESS R TO TRANSFORM AGAIN'
    }

    fill(10,10,14,230)
    rect(0,height-65,width,65)

    fill(c)
    textAlign(CENTER)
    textSize(min(17,width/38))

    text(instruction,width/2,height-36)

    fill(180)
    textSize(11)

    text(message,width/2,height-15)

    pop()
}

async function handleInput(value){
    await userStartAudio()

    if(state!=='INPUT'){
        return
    }

    if(value==='CLR'){
        enteredCode=''
        message='ENTER CODE'
        playTone(250)
        return
    }

    if(value==='ENTER'){
        if(enteredCode==='555'||enteredCode==='913'){
            rider=enteredCode
            state='STANDING BY'
            message='STANDING BY'

            openSeen=false
            fistFrames=0
            insertFrames=0

            playTone(rider==='555'?720:480)
        }else{
            enteredCode=''
            message='INVALID CODE'
            playTone(130)
        }

        return
    }

    if(enteredCode.length<3){
        enteredCode+=value
        message='INPUT CODE'

        playTone(480+Number(value)*40)
    }
}

function playTone(frequency){
    keyOsc.freq(frequency)
    envelope.play(keyOsc)
}

function mousePressed(){
    if(state!=='INPUT'){
        return
    }

    for(let k of keys){
        if(
            mouseX>=k.x&&mouseX<=k.x+k.w&&
            mouseY>=k.y&&mouseY<=k.y+k.h
        ){
            handleInput(k.label)
            return
        }
    }
}

function keyPressed(){
    if(key==='r'||key==='R'){
        resetSystem()
        return false
    }

    if(key>='0'&&key<='9'){
        handleInput(key)
    }else if(keyCode===ENTER){
        handleInput('ENTER')
        return false
    }else if(keyCode===BACKSPACE){
        handleInput('CLR')
        return false
    }
}

function resetPhone(){
    phoneScale=min(1,(height-260)/phoneH,width*0.3/phoneW)
    phoneScale=max(0.35,phoneScale)

    phoneX=width-phoneW*phoneScale-45
    phoneY=height/2-phoneH*phoneScale/2+40
}

function resetSystem(){
    mySound.stop()

    state='INPUT'
    enteredCode=''
    message='ENTER CODE'

    fold=0
    progress=0
    energy=0
    flowTime=0

    openSeen=false
    fistFrames=0
    insertFrames=0

    resetPhone()
}

function windowResized(){
    resizeCanvas(windowWidth,windowHeight)

    if(state==='INPUT'||state==='STANDING BY'){
        resetPhone()
    }
}
91
