let page=location.pathname.split('/').pop()

let library=[
    ['613','Jump',1],
    ['614','Double squat',2],
    ['615','Side kick partner',2],
    ['616','Partner lean',2],
    ['617','Double lean',2],
    ['618','Partner star',2],
    ['619','Double balance',2],
    ['620','Side kick',1],
    ['621','Forward reach',1],
    ['622','Seated tuck',1],
    ['623','Reverse bridge',1],
    ['624','Wide squat',1],
    ['625','Plank',1],
    ['626','Side plank',1],
    ['627','Tree pose',1],
    ['628','Airplane balance',1]
]

let wallImages={}

let wallIDs=[
    '613','614','615','616',
    '617','618','619','620',
    '621','622','623','624',
    '625','626','627','628'
]

let detector
let video
let brain

let poses=[]
let data=[]
let images={}
let trainedLabels=[]

let trained=false
let training=false
let recording=false
let classifying=false

let selectedPose='613'

let prediction=''
let confidence=0

let lastPoseTime=-1000
let lastSampleTime=0
let lastSamplePose=-1
let lastClassifyTime=0
let lastPredictionTime=-1000
let lastMatchTime=-1000

let message='Loading...'

let mode=Number(localStorage.getItem('mode'))||1

let names=JSON.parse(
    localStorage.getItem('names')||'["Player 1"]'
)

let gameState='waiting'

let score=0
let lives=3

let countdownStart=0
let gameStart=0
let wallStart=0
let wallDuration=4000

let target=null

let feedback=''
let feedbackTime=0

let frames=[]
let highlight=[]
let replayFrames=[]

let lastFrameTime=0
let replayStart=0

let testMode=false
let wallNumber=0

let connections=[
    [5,6],
    [5,7],[7,9],
    [6,8],[8,10],
    [5,11],[6,12],
    [11,12],
    [11,13],[13,15],
    [12,14],[14,16]
]

function preload(){
    if(page==='game.html'||page==='training.html'){

    for(let id of wallIDs){

        wallImages[id]=loadImage('assets/walls/'+id+'.png')
    }
}

    if(page==='game.html'||page==='training.html'){

        detector=ml5.bodyPose('MoveNet',{
            modelType:'MULTIPOSE_LIGHTNING'
        })

        loadJSON(
            'model/poses.json',
            result=>{
                data=validData(result)
            },
            ()=>{
                console.log('No poses.json found')
            }
        )
    }

    if(page==='training.html'){
        for(let p of library){
            images[p[0]]=loadImage('assets/'+p[0]+'.jpg')
        }
    }
}

function setup(){

    if(page==='index.html'||page===''){

        let canvas=createCanvas(
            windowWidth*0.43,
            windowHeight*0.8
        )

        canvas.parent('canvas')

        noLoop()

        return
    }

    let canvas=createCanvas(
        windowWidth,
        max(400,windowHeight-130)
    )

    canvas.parent('canvas')

    pixelDensity(1)

    if(page==='game.html'||page==='training.html'){

        video=createCapture(VIDEO,()=>{
            detector.detectStart(video,results=>{
                poses=results||[]
                lastPoseTime=millis()
            })
        })

        video.size(640,480)
        video.hide()

        try{
            let saved=localStorage.getItem('poseTrainingData')

            if(saved){
                let savedData=validData(JSON.parse(saved))

                if(savedData.length>0){
                    data=savedData
                }
            }
        }catch(e){
            console.log(e)
        }

        if(page==='game.html'){

            if(data.length>0){
                trainModel()
            }else{
                message='Please collect training data first'
            }

        }else{
            message='Ready to record'
        }
    }
}

function draw(){

    background(255)

    if(page==='index.html'||page===''){
        drawHomePerson()
    }

    if(page==='training.html'){
        drawTraining()
    }

    if(page==='game.html'){
        drawGame()
    }
}

function titleText(t,x,y,s){

    fill(0)
    noStroke()

    textFont('Permanent Marker')
    textSize(s)
    textAlign(CENTER,CENTER)

    text(t,x,y)
}

function normalText(t,x,y,s){

    fill(0)
    noStroke()

    textFont('Kalam')
    textSize(s)
    textAlign(CENTER,CENTER)

    text(t,x,y)
}

function drawHomePerson(){

    push()

    translate(width/2,height/2)
    scale(min(width/330,height/430))

    stroke(0)
    strokeWeight(1)
    noFill()

    ellipse(0,0,290,360)

    arc(0,0,310,390,0,PI)
    arc(10,-30,300,350,PI,TWO_PI)

    strokeWeight(6)

    ellipse(0,-130,55,65)

    line(-30,-85,30,-85)

    line(-30,-85,-80,-60)
    line(-80,-60,-95,-5)
    line(-95,-5,-65,15)

    line(30,-85,110,-140)
    line(110,-140,95,-195)
    line(95,-195,60,-200)

    line(-30,-85,-15,30)
    line(30,-85,20,15)
    line(-15,30,20,15)

    line(-15,30,-35,110)
    line(-35,110,-60,200)
    line(-60,200,-90,200)

    line(20,15,115,-15)
    line(115,-15,80,80)
    line(80,80,75,105)

    fill(0)
    noStroke()

    let joints=[
        [-30,-85],[30,-85],
        [-80,-60],[110,-140],
        [-15,30],[20,15],
        [-35,110],[115,-15],
        [-60,200],[80,80]
    ]

    for(let p of joints){
        circle(p[0],p[1],13)
    }

    stroke(0)
    strokeWeight(2)

    line(-120,207,-20,203)

    pop()
}

function validData(rows){

    if(!Array.isArray(rows)) return []

    let labels=library.map(p=>p[0])

    labels.push('other1','other2')

    return rows.filter(r=>
        r&&
        Array.isArray(r.x)&&
        r.x.length===68&&
        r.x.every(Number.isFinite)&&
        labels.includes(String(r.label))
    ).map(r=>({
        x:r.x,
        label:String(r.label)
    }))
}

function getValidPoses(){

    let valid=[]

    if(millis()-lastPoseTime>700){
        return valid
    }

    for(let pose of poses){

        let k=pose.keypoints

        if(!k||k.length<17) continue

        let count=0

        for(let i=5;i<17;i++){
            if(k[i].confidence>=0.2){
                count++
            }
        }

        let hips=
            k[11].confidence>=0.15||
            k[12].confidence>=0.15

        if(count>=9&&hips){
            valid.push(pose)
        }
    }

    return valid
}

function getFeatures(n){

    let valid=getValidPoses()

    if(valid.length!==n){
        return null
    }

    valid.sort((a,b)=>{

        let ax=(a.keypoints[11].x+a.keypoints[12].x)/2
        let bx=(b.keypoints[11].x+b.keypoints[12].x)/2

        return bx-ax
    })

    let inputs=[]

    for(let pose of valid){

        let k=pose.keypoints

        let cx=(k[11].x+k[12].x)/2
        let cy=(k[11].y+k[12].y)/2

        let size=1

        for(let i=0;i<17;i++){

            let d=dist(
                cx,cy,
                k[i].x,k[i].y
            )

            if(d>size){
                size=d
            }
        }

        for(let i=0;i<17;i++){

            inputs.push((cx-k[i].x)/size)
            inputs.push((k[i].y-cy)/size)
        }
    }

    if(n===1){
        for(let i=0;i<34;i++){
            inputs.push(0)
        }
    }

    if(inputs.length!==68){
        return null
    }

    if(!inputs.every(Number.isFinite)){
        return null
    }

    return inputs
}

function drawCamera(x,y,w,h){

    fill(230)
    stroke(0)
    strokeWeight(2)

    rect(x,y,w,h)

    if(!video||video.elt.readyState<2){

        normalText(
            'Waiting for camera',
            x+w/2,y+h/2,20
        )

        return
    }

    let s=min(w/video.width,h/video.height)

    let vw=video.width*s
    let vh=video.height*s

    let vx=x+(w-vw)/2
    let vy=y+(h-vh)/2

    push()

    translate(vx+vw,vy)
    scale(-1,1)

    image(video,0,0,vw,vh)

    if(millis()-lastPoseTime<700){

        for(let pose of poses){

            let k=pose.keypoints

            if(!k) continue

            for(let pair of connections){

                let a=k[pair[0]]
                let b=k[pair[1]]

                if(
                    a.confidence>0.2&&
                    b.confidence>0.2
                ){

                    stroke(0)
                    strokeWeight(4)

                    line(
                        a.x*s,a.y*s,
                        b.x*s,b.y*s
                    )

                    stroke(255)
                    strokeWeight(2)

                    line(
                        a.x*s,a.y*s,
                        b.x*s,b.y*s
                    )
                }
            }

            for(let p of k){

                if(p.confidence>0.2){

                    fill(255)
                    stroke(0)
                    strokeWeight(1)

                    circle(p.x*s,p.y*s,6)
                }
            }
        }
    }

    pop()

    noFill()
    stroke(0)
    strokeWeight(2)

    rect(x,y,w,h)
}


function drawWall(id,x,y,w,h){

    image(wallImages[id],x,y,w,h)
}


function getTrainingMode(){

    if(selectedPose==='other1'){
        return 1
    }

    if(selectedPose==='other2'){
        return 2
    }

    for(let p of library){

        if(p[0]===selectedPose){
            return p[2]
        }
    }

    return 1
}

function changePose(){

    selectedPose=document.getElementById('poseSelect').value

    recording=false

    prediction=''
    confidence=0

    rememberData()
}

function recordPose(){

    if(training) return

    recording=!recording

    if(recording){

        message='Recording...'

        lastSamplePose=-1

    }else{

        message='Recording stopped'

        rememberData()
    }
}

function rememberData(){

    try{

        localStorage.setItem(
            'poseTrainingData',
            JSON.stringify(data)
        )

    }catch(e){

        message='Storage full. Please export JSON'

        console.log(e)
    }
}

function exportData(){

    saveJSON(data,'poses.json')
}

async function importData(event){

    if(training) return

    let file=event.target.files[0]

    if(!file) return

    try{

        let rows=validData(
            JSON.parse(await file.text())
        )

        if(rows.length===0){

            message='No valid samples found'

            return
        }

        for(let row of rows){

            let duplicate=data.some(r=>
                r.label===row.label&&
                JSON.stringify(r.x)===JSON.stringify(row.x)
            )

            if(!duplicate){
                data.push(row)
            }
        }

        rememberData()

        message='Data imported: '+data.length

    }catch(e){

        message='Cannot read this file'
    }
}

function clearPose(){

    if(training) return

    recording=false

    data=data.filter(r=>
        r.label!==selectedPose
    )

    rememberData()

    message='Selected samples cleared'
}

function trainModel(){

    if(training) return

    recording=false

    let counts={}

    for(let row of data){

        if(!counts[row.label]){
            counts[row.label]=0
        }

        counts[row.label]++
    }

    trainedLabels=Object.keys(counts)

    if(trainedLabels.length<2){

        message='Need at least two pose classes'

        return
    }

    for(let label of trainedLabels){

        if(counts[label]<10){

            message='Need more samples for '+label

            return
        }
    }

    training=true
    trained=false

    message='Training model...'

    try{

        brain=ml5.neuralNetwork({
            task:'classification',
            debug:false
        })

        for(let row of data){

            brain.addData(
                row.x,
                [row.label]
            )
        }

        brain.normalizeData()

        brain.train({epochs:50},()=>{

            trained=true
            training=false

            message='Model ready!'

            rememberData()
        })

    }catch(e){

        training=false

        message='Training failed'

        console.log(e)
    }
}

function saveModel(){

    if(!trained||training){

        message='Train the model first'

        return
    }

    brain.save()

    saveJSON(
        {labels:trainedLabels},
        'pose_labels.json'
    )

    rememberData()
}

function classifyPose(n){

    if(!trained||training||recording){
        return
    }

    if(classifying){
        return
    }

    if(millis()-lastClassifyTime<100){
        return
    }

    let inputs=getFeatures(n)

    if(!inputs){

        prediction=''
        confidence=0

        return
    }

    classifying=true

    lastClassifyTime=millis()

    let currentWall=wallNumber
    let currentPose=selectedPose
    let capturedTime=lastPoseTime

    try{

        brain.classify(inputs,(a,b)=>{

            classifying=false

            let results=Array.isArray(a)?a:b

            if(!results||results.length===0){
                return
            }

            if(millis()-capturedTime>1000){
                return
            }

            if(page==='game.html'&&currentWall!==wallNumber){
                return
            }

            if(page==='training.html'&&currentPose!==selectedPose){
                return
            }

            prediction=String(results[0].label)

            confidence=results[0].confidence

            lastPredictionTime=millis()

            if(
                gameState==='playing'&&
                target&&
                prediction===target[0]&&
                confidence>=0.55
            ){
                lastMatchTime=capturedTime
            }
        })

    }catch(e){

        classifying=false

        console.log(e)
    }
}

function drawTraining(){

    titleText(
        'TRAINING STUDIO',
        width/2,35,35
    )

    let cameraW=width*0.45
    let cameraH=height*0.55

    drawCamera(
        20,80,
        cameraW,cameraH
    )

    let im=images[selectedPose]

    if(im){

        let s=min(
            width*0.22/im.width,
            cameraH/im.height
        )

        image(
            im,
            width*0.62-im.width*s/2,
            80+(cameraH-im.height*s)/2,
            im.width*s,
            im.height*s
        )
    }

    if(shapes[selectedPose]){

        let w=width*0.23
        let h=w*0.7

        drawWall(
            selectedPose,
            width*0.76,
            80+(cameraH-h)/2,
            w,h
        )
    }

    normalText(
        'CAMERA',
        width*0.24,65,18
    )

    normalText(
        'REFERENCE',
        width*0.62,65,18
    )

    normalText(
        'WALL',
        width*0.87,65,18
    )

    let n=getTrainingMode()

    if(
        recording&&
        !training&&
        millis()-lastSampleTime>120&&
        lastSamplePose!==lastPoseTime
    ){

        lastSampleTime=millis()

        let inputs=getFeatures(n)

        if(inputs){

            data.push({
                x:inputs,
                label:selectedPose
            })

            lastSamplePose=lastPoseTime

            message='Recording...'

        }else{

            message='Make sure all players are visible'
        }
    }

    if(!recording){
        classifyPose(n)
    }

    let count=0

    for(let row of data){

        if(row.label===selectedPose){
            count++
        }
    }

    normalText(
        selectedPose+' : '+count+' samples',
        width/2,height*0.73,28
    )

    normalText(
        'Total samples: '+data.length+
        '   |   Players: '+getValidPoses().length+'/'+n,
        width/2,height*0.79,20
    )

    if(trained&&!recording){

        normalText(
            'Prediction: '+prediction+
            '   '+floor(confidence*100)+'%',
            width/2,height*0.85,22
        )
    }

    normalText(
        message,
        width/2,height-20,20
    )

    if(recording){

        fill(0)
        noStroke()

        circle(25,25,15)

        normalText('REC',60,25,16)
    }
}

function availablePoses(){

    let choices=[]

    for(let p of library){

        if(
            p[2]===mode&&
            (trainedLabels.includes(p[0])||testMode)
        ){
            choices.push(p)
        }
    }

    return choices
}

function startGame(){

    if(gameState!=='waiting') return

    if(!trained&&!testMode){

        message='Please wait for the model'

        return
    }

    if(availablePoses().length===0){

        message='No trained poses for this mode'

        return
    }

    if(!testMode&&getValidPoses().length!==mode){

        message='Make sure all players are visible'

        return
    }

    score=0
    lives=3

    frames=[]
    highlight=[]
    replayFrames=[]

    target=null

    feedback=''
    lastMatchTime=-1000

    countdownStart=millis()

    gameState='countdown'

    document.getElementById('startButton').style.display='none'


}

function nextWall(){

    let choices=availablePoses()

    if(target&&choices.length>1){

        choices=choices.filter(p=>
            p[0]!==target[0]
        )
    }

    target=random(choices)

    wallNumber++

    wallStart=millis()

    wallDuration=map(
        millis()-gameStart,
        0,40000,
        6000,3000,
        true
    )

    prediction=''
    confidence=0

    lastMatchTime=-1000
    lastPredictionTime=-1000

    frames=[]
}

function drawCountdown(){

    let elapsed=millis()-countdownStart

    if(elapsed<3000){

        let number=3-floor(elapsed/1000)

        noFill()
        stroke(0)
        strokeWeight(3)

        circle(
            width/2,height/2,
            height*0.65
        )

        strokeWeight(1)

        line(width/2,0,width/2,height)
        line(0,height/2,width,height/2)

        titleText(
            number,
            width/2,height/2,
            height*0.4
        )

    }else if(elapsed<4000){

        titleText(
            'U GOT THIS!!!',
            width/2,height*0.4,
            min(85,width*0.08)
        )

        normalText(
            names.join(' & '),
            width/2,height*0.6,45
        )

    }else{

        gameState='playing'

        gameStart=millis()

        nextWall()
    }
}

function drawGame(){

    if(gameState==='waiting'){

        titleText(
            'GET READY',
            width/2,50,55
        )

        let w=min(width*0.55,height*0.75)
        let h=w*0.75

        drawCamera(
            width/2-w/2,
            100,w,h
        )

        normalText(
            'Players: '+getValidPoses().length+'/'+mode,
            width/2,110+h,22
        )

        normalText(
            message,
            width/2,height-25,22
        )

        if(testMode){

            normalText(
                'TEST MODE',
                100,30,18
            )
        }
    }

    if(gameState==='countdown'){
        drawCountdown()
    }

    if(gameState==='playing'){
        playGame()
    }

    if(gameState==='replay'){
        drawReplay()
    }
}

function playGame(){

    let elapsed=millis()-gameStart

    let remaining=max(
        0,40-floor(elapsed/1000)
    )

    if(elapsed>=40000){

        finishGame()

        return
    }

    classifyPose(mode)

    let progress=constrain(
        (millis()-wallStart)/wallDuration,
        0,1
    )

    let cameraW=min(
        width*0.34,
        height*0.55,
        480
    )

    let cameraH=cameraW*0.75

    let areaW=width-cameraW-55
    let centerX=areaW/2+10

    stroke(180)
    strokeWeight(1)

    for(let i=0;i<9;i++){

        line(
            centerX,height*0.35,
            i*areaW/8,height
        )
    }

    for(let i=0;i<5;i++){

        let y=height*0.55+i*height*0.1

        line(0,y,areaW,y)
    }

    let maxW=min(
        areaW*0.94,
        (height-150)/0.7
    )

    let wallW=map(
        progress,
        0,1,
        maxW*0.18,maxW
    )

    let wallH=wallW*0.7

    let centerY=map(
        progress,
        0,1,
        height*0.4,
        height*0.53
    )

    drawWall(
        target[0],
        centerX-wallW/2,
        centerY-wallH/2,
        wallW,wallH
    )

    let cameraX=width-cameraW-20
    let cameraY=125

    drawCamera(
        cameraX,cameraY,
        cameraW,cameraH
    )

    normalText(
        'LIVE CAMERA',
        cameraX+cameraW/2,
        cameraY-15,20
    )

    normalText(
        'Players: '+getValidPoses().length+'/'+mode,
        cameraX+cameraW/2,
        cameraY+cameraH+20,18
    )

    if(millis()-lastMatchTime<1000){

        titleText(
            'MATCHED!',
            cameraX+cameraW/2,
            cameraY+cameraH+50,24
        )
    }

    drawHUD(remaining)

    normalText(
        names.join(' & '),
        centerX,95,18
    )

    titleText(
        target[1],
        centerX,height-25,25
    )

    if(millis()-feedbackTime<500&&feedback!==''){

        fill(255)
        stroke(0)
        strokeWeight(3)

        rect(
            centerX-90,
            height*0.18,
            180,75
        )

        titleText(
            feedback,
            centerX,
            height*0.18+37,45
        )
    }

    if(
        millis()-lastFrameTime>150&&
        video&&
        video.elt.readyState>=2
    ){

        lastFrameTime=millis()

        let im=video.get()

        im.resize(320,240)

        frames.push(im)

        if(frames.length>20){
            frames.shift()
        }
    }

    if(testMode){

        normalText(
            'Test: P = Pass / F = Miss',
            cameraX+cameraW/2,
            height-25,16
        )
    }

    if(progress>=1){

        let passed=millis()-lastMatchTime<=1000

        checkResult(passed)
    }
}

function drawHUD(remaining){

    fill(255)
    noStroke()

    rect(0,0,width,80)

    normalText(
        'TIME',
        width*0.13,20,18
    )

    titleText(
        remaining,
        width*0.13,48,30
    )

    normalText(
        'SCORE',
        width/2,20,18
    )

    titleText(
        score,
        width/2,48,30
    )

    normalText(
        'LIVES',
        width*0.85,20,18
    )

    let hearts=''

    for(let i=0;i<3;i++){

        if(i<lives){
            hearts+='♥ '
        }else{
            hearts+='♡ '
        }
    }

    normalText(
        hearts,
        width*0.85,48,32
    )

    stroke(0)
    strokeWeight(2)

    line(15,78,width-15,78)
}

function checkResult(passed){

    if(gameState!=='playing') return

    if(passed){

        score++

        feedback='PASS'

        highlight=frames.slice()

        

    }else{

        lives--

        feedback='MISS'

        
    }

    feedbackTime=millis()

    if(lives<=0){

        finishGame()

    }else{

        nextWall()
    }
}

function finishGame(){

    if(gameState!=='playing') return

    if(!testMode){

        let scores=JSON.parse(
            localStorage.getItem('poseMatchScores')||'[]'
        )

        scores.push({
            names:names.join(' & '),
            mode:mode,
            score:score,
            lives:lives
        })

        localStorage.setItem(
            'poseMatchScores',
            JSON.stringify(scores)
        )
    }

    if(lives<=0){

        replayFrames=frames.slice()

    }else{

        replayFrames=highlight.slice()
    }

    replayStart=millis()

    gameState='replay'
}

function drawReplay(){

    let elapsed=millis()-replayStart

    let frame=floor(elapsed/150)

    if(lives<=0){

        titleText(
            'DEATH REPLAY',
            width/2,45,45
        )

    }else{

        titleText(
            'HIGHLIGHT',
            width/2,45,45
        )
    }

    if(frame<replayFrames.length){

        let w=min(width*0.7,height*0.75)
        let h=w*0.75

        push()

        translate(width/2+w/2,90)
        scale(-1,1)

        image(
            replayFrames[frame],
            0,0,w,h
        )

        pop()
    }

    titleText(
        'FINAL SCORE: '+score,
        width/2,height-35,35
    )

    if(
        elapsed>replayFrames.length*150+1500
    ){

        location.href='leaderboard.html'
    }
}

function keyPressed(){

    if(page!=='game.html') return

    if(
        (key==='d'||key==='D')&&
        gameState==='waiting'
    ){

        testMode=!testMode
    }

    if(testMode&&gameState==='playing'){

        if(key==='p'||key==='P'){
            checkResult(true)
        }

        if(key==='f'||key==='F'){
            checkResult(false)
        }
    }
}

function windowResized(){

    if(page==='index.html'||page===''){

        resizeCanvas(
            windowWidth*0.43,
            windowHeight*0.8
        )

        redraw()

    }else{

        resizeCanvas(
            windowWidth,
            max(400,windowHeight-130)
        )
    }
}


