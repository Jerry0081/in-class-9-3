
const library=[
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

const POSE_CONFIDENCE=0.55
const KEYPOINT_CONFIDENCE=0.2
const MIN_KEYPOINTS=9
const MATCH_WINDOW=1000
const GAME_TIME=20000
const MAX_LIVES=3

let detector,video,brain
let poses=[]
let images={}
let ui=[]
let data=[]
let state='home'
let mode=1
let names=[]
let target
let score=0
let lives=MAX_LIVES
let start=0
let wallStart=0
let duration=4000
let recording=false
let lastSample=0
let lastPoseTime=-Infinity
let lastCollectedPoseTime=-Infinity
let lastClassifiedPoseTime=-Infinity
let ready=false
let trained=false
let busy=false
let predictions=[]
let predictionTime=0
let history=[]
let status=''
let replay=[]
let highlight=[]
let death=[]
let lastFrame=0
let replayStart=0
let feedback=''
let feedbackUntil=0
let debug=false
let trainingLabel='613'
let modelGeneration=0
let trainedLabels=[]
let lastClassify=0

const edges=[
    [5,6],[5,7],[7,9],
    [6,8],[8,10],
    [5,11],[6,12],[11,12],
    [11,13],[13,15],
    [12,14],[14,16]
]

function preload(){
    detector=ml5.bodyPose('MoveNet',{
        modelType:'MULTIPOSE_LIGHTNING'
    })

    for(const [id] of library){
        images[id]=loadImage(
            'assets/'+id+'.jpg',
            ()=>{},
            ()=>console.log('Missing image: '+id)
        )
    }
}

function setup(){
    createCanvas(
        windowWidth,
        max(400,windowHeight-80)
    )

    pixelDensity(1)

    video=createCapture(VIDEO,()=>{
        detector.detectStart(video,r=>{
            poses=r
            ready=true
            lastPoseTime=millis()
        })
    })

    video.size(640,480)
    video.hide()

    screen('home')
}

function control(label,fn){
    let b=createButton(label)
    b.mousePressed(fn)
    ui.push(b)
    return b
}

function clearUI(){
    for(let e of ui){
        e.remove()
    }

    ui=[]
}

function screen(s){
    state=s
    clearUI()
    recording=false
    predictions=[]
    history=[]
    status=''
    lastClassifiedPoseTime=-Infinity

    if(s==='home'){
        control('Single player',()=>{
            mode=1
            screen('names')
        })

        control('Two players',()=>{
            mode=2
            screen('names')
        })

        control('Training studio',()=>{
            screen('training')
        })

        control('Load model',loadModelFiles)

        control('Leaderboard',()=>{
            screen('leaderboard')
        })
    }

    if(s==='names'){
        let fields=Array.from(
            {length:mode},
            (_,i)=>{
                let f=createInput('')

                f.attribute(
                    'placeholder',
                    'Player '+(i+1)
                )

                ui.push(f)
                return f
            }
        )

        control('Next',()=>{
            names=fields.map((f,i)=>{
                return f.value().trim()||
                    'Player '+(i+1)
            })

            screen('rules')
        })

        control('Back',()=>{
            screen('home')
        })
    }

    if(s==='rules'){
        control('Start',()=>{
            if(busy){
                status='Please wait for the model'
                return
            }

            if(!trained&&!debug){
                status='Train or load a model first'
                return
            }

            if(!debug&&getPlayablePoses().length===0){
                status='No trained poses for this mode'
                return
            }

            if(!debug&&features(mode)===null){
                status='Make sure all players are visible'
                return
            }

            start=millis()
            screen('countdown')
        })

        control('Back',()=>{
            screen('home')
        })
    }

    if(s==='training'){
        let sel=createSelect()

        for(let [id,label] of library){
            sel.option(id+' '+label,id)
        }

        sel.option('Other / single','other1')
        sel.option('Other / double','other2')

        sel.selected(trainingLabel)

        sel.changed(()=>{
            trainingLabel=sel.value()
            recording=false
            predictions=[]
            history=[]
            lastClassifiedPoseTime=-Infinity
            status='Selected '+trainingLabel
        })

        ui.push(sel)

        control('Record / stop',()=>{
            if(busy){
                status='Please wait for training'
                return
            }

            recording=!recording

            status=recording
                ?'Recording...'
                :'Recording stopped'
        })

        control('Export JSON',()=>{
            saveJSON(data,'poses.json')
        })

        let f=createFileInput(file=>{
            try{
                let rows=typeof file.data==='string'
                    ?JSON.parse(file.data)
                    :file.data

                if(!Array.isArray(rows)){
                    throw Error('Expected an array')
                }

                let labels=[
                    ...library.map(p=>p[0]),
                    'other1',
                    'other2'
                ]

                let valid=rows.filter(r=>
                    Array.isArray(r.x)&&
                    r.x.length===68&&
                    r.x.every(Number.isFinite)&&
                    labels.includes(String(r.label))
                )

                for(let r of valid){
                    data.push({
                        x:r.x,
                        label:String(r.label)
                    })
                }

                status='Imported '+valid.length+' samples'

            }catch(e){
                status=e.message
            }
        })

        ui.push(f)

        control('Train',trainModel)

        control('Save model',()=>{
            if(trained&&!busy){
                brain.save()

                saveJSON(
                    {labels:trainedLabels},
                    'pose_labels.json'
                )

                status='Model exported'
            }else{
                status='Train the model first'
            }
        })

        control('Clear selected data',()=>{
            recording=false

            data=data.filter(r=>
                r.label!==trainingLabel
            )

            status='Selected samples cleared'
        })

        control('Home',()=>{
            if(!busy){
                screen('home')
            }
        })
    }

    if(s==='replay'){
        control('Skip replay',()=>{
            screen('leaderboard')
        })
    }

    if(s==='leaderboard'){
        control('Single player',()=>{
            mode=1
        })

        control('Two players',()=>{
            mode=2
        })

        control('Play again',()=>{
            screen('names')
        })

        control('Home',()=>{
            screen('home')
        })
    }
}

function getValidPoses(){
    if(millis()-lastPoseTime>700){
        return []
    }

    return poses.filter(p=>{
        if(!p.keypoints||p.keypoints.length<17){
            return false
        }

        let k=p.keypoints

        let visible=[
            5,6,7,8,9,10,
            11,12,13,14,15,16
        ].filter(i=>
            k[i]&&
            k[i].confidence>=KEYPOINT_CONFIDENCE
        ).length

        let validHips=
            k[11].confidence>=0.15||
            k[12].confidence>=0.15

        return visible>=MIN_KEYPOINTS&&
            validHips&&
            k.slice(0,17).every(q=>
                Number.isFinite(q.x)&&
                Number.isFinite(q.y)
            )
    })
}

function features(n){
    let valid=getValidPoses()

    if(valid.length!==n){
        return null
    }

    valid.sort((a,b)=>{
        let ax=(
            a.keypoints[11].x+
            a.keypoints[12].x
        )/2

        let bx=(
            b.keypoints[11].x+
            b.keypoints[12].x
        )/2

        return bx-ax
    })

    let all=[]

    for(let p of valid){
        let k=p.keypoints

        let cx=(k[11].x+k[12].x)/2
        let cy=(k[11].y+k[12].y)/2

        let s=max(
            ...k.slice(0,17).map(q=>
                dist(q.x,q.y,cx,cy)
            ),
            1
        )

        for(let q of k.slice(0,17)){
            all.push(
                (cx-q.x)/s,
                (q.y-cy)/s
            )
        }
    }

    if(n===1){
        all.push(...Array(34).fill(0))
    }

    if(all.length!==68){
        return null
    }

    if(!all.every(Number.isFinite)){
        return null
    }

    return all
}

function getTrainingMode(){
    if(trainingLabel==='other1'){
        return 1
    }

    if(trainingLabel==='other2'){
        return 2
    }

    return library.find(p=>
        p[0]===trainingLabel
    )?.[2]||1
}

function trainModel(){
    if(busy){
        return
    }

    recording=false

    let counts={}

    for(let r of data){
        counts[r.label]=(counts[r.label]||0)+1
    }

    if(Object.keys(counts).length<2){
        status='Collect at least two different classes'
        return
    }

    if(Object.values(counts).some(n=>n<10)){
        status='Collect at least 10 samples per class'
        return
    }

    trained=false
    busy=true
    modelGeneration++
    predictions=[]
    history=[]

    try{
        brain=ml5.neuralNetwork({
            task:'classification',
            debug:true
        })

        for(let r of data){
            brain.addData(
                r.x,
                [r.label]
            )
        }

        brain.normalizeData()

        status='Training model...'

        brain.train(
            {epochs:50},
            ()=>{
                trained=true
                busy=false

                trainedLabels=Object.keys(counts)

                status='Training finished'

                console.log(
                    'Trained classes:',
                    trainedLabels
                )
            }
        )

    }catch(e){
        busy=false
        status=e.message
        console.error(e)
    }
}

function loadModelFiles(){
    if(busy){
        return
    }

    let f=createFileInput(()=>{})

    f.attribute('multiple','')

    ui.push(f)

    f.elt.onchange=async()=>{
        let files=Array.from(f.elt.files)

        let model=files.find(x=>
            x.name==='model.json'
        )

        let meta=files.find(x=>
            x.name==='model_meta.json'
        )

        let weights=files.find(x=>
            x.name.endsWith('.bin')
        )

        let labelsFile=files.find(x=>
            x.name==='pose_labels.json'
        )

        if(!model||!meta||!weights){
            status='Select the three model files together'
            return
        }

        trained=false
        busy=true
        modelGeneration++
        trainedLabels=[]

        try{
            if(labelsFile){
                let labelData=JSON.parse(
                    await labelsFile.text()
                )

                if(Array.isArray(labelData.labels)){
                    trainedLabels=labelData.labels.map(String)
                }
            }

            brain=ml5.neuralNetwork({
                task:'classification'
            })

            status='Loading model...'

            brain.load(
                [model,meta,weights],
                ()=>{
                    trained=true
                    busy=false
                    status='Model loaded successfully'
                }
            )

        }catch(e){
            busy=false
            status=e.message
            console.error(e)
        }
    }
}

function classify(n){
    if(!trained||busy){
        return
    }

    if(
        state!=='playing'&&
        state!=='training'
    ){
        return
    }

    if(recording){
        return
    }

    if(millis()-lastClassify<80){
        return
    }

    if(lastClassifiedPoseTime===lastPoseTime){
        return
    }

    let x=features(n)

    if(!x){
        predictions=[]
        return
    }

    lastClassify=millis()
    lastClassifiedPoseTime=lastPoseTime
    busy=true

    let gen=modelGeneration
    let wall=wallStart
    let currentState=state
    let currentLabel=trainingLabel
    let capturedTime=lastPoseTime

    try{
        brain.classify(x,results=>{
            busy=false

            if(gen!==modelGeneration){
                return
            }

            if(currentState!==state){
                return
            }

            if(
                state==='playing'&&
                wall!==wallStart
            ){
                return
            }

            if(
                state==='training'&&
                currentLabel!==trainingLabel
            ){
                return
            }

            if(!Array.isArray(results)){
                console.log(
                    'Unexpected prediction:',
                    results
                )

                return
            }

            if(millis()-capturedTime>1000){
                return
            }

            predictions=results
            predictionTime=millis()

            if(
                results.length>0&&
                state==='playing'
            ){
                history.push({
                    time:capturedTime,
                    label:String(results[0].label),
                    confidence:results[0].confidence
                })
            }

            history=history.filter(r=>
                millis()-r.time<MATCH_WINDOW+200
            )
        })

    }catch(e){
        busy=false
        status=e.message
        console.error(e)
    }
}

function getPlayablePoses(){
    return library.filter(p=>
        p[2]===mode&&
        (
            debug||
            trainedLabels.length===0||
            trainedLabels.includes(p[0])
        )
    )
}

function nextWall(){
    let choices=getPlayablePoses()

    if(choices.length===0){
        status='No available poses'
        screen('home')
        return
    }

    let different=choices.filter(p=>
        !target||p[0]!==target[0]
    )

    target=random(
        different.length>0
            ?different
            :choices
    )

    wallStart=millis()

    duration=lerp(
        4000,
        1200,
        constrain(
            (wallStart-start)/GAME_TIME,
            0,
            1
        )
    )

    history=[]
    predictions=[]
    lastClassifiedPoseTime=-Infinity
}

function begin(){
    score=0
    lives=MAX_LIVES
    highlight=[]
    death=[]
    replay=[]
    feedback=''
    feedbackUntil=0
    target=null
    start=millis()
    lastFrame=0

    screen('playing')
    nextWall()
}

function judge(pass){
    if(state!=='playing'){
        return
    }

    if(pass){
        score++
        highlight=replay.slice()
        feedback='PASS'

    }else{
        lives--
        death=replay.slice()
        feedback='MISS'
    }

    feedbackUntil=millis()+500

    if(lives<=0){
        finish()
    }else{
        nextWall()
    }
}

function finish(){
    if(state!=='playing'){
        return
    }

    if(!debug){
        let rows=getScores()

        rows.push({
            names:names.join(' & '),
            mode,
            score,
            lives,
            date:Date.now()
        })

        try{
            localStorage.setItem(
                'poseMatchScores',
                JSON.stringify(rows)
            )
        }catch(e){
            console.error(e)
        }
    }

    if(lives===0){
        replay=death
    }else if(highlight.length>0){
        replay=highlight
    }else{
        replay=[]
    }

    replayStart=millis()

    screen('replay')
}

function getScores(){
    try{
        let a=JSON.parse(
            localStorage.getItem(
                'poseMatchScores'
            )||'[]'
        )

        if(!Array.isArray(a)){
            return []
        }

        return a.filter(r=>
            r&&
            typeof r.names==='string'&&
            Number.isFinite(r.score)
        )

    }catch(e){
        return []
    }
}

function heading(t,y=70,size=48){
    fill(255)
    noStroke()
    textAlign(CENTER,CENTER)
    textSize(size)
    text(t,width/2,y)
}

function photo(id,x,y,w,h){
    let im=images[id]

    if(!im||!im.width||!im.height){
        return
    }

    let s=min(
        w/im.width,
        h/im.height
    )

    image(
        im,
        x+(w-im.width*s)/2,
        y+(h-im.height*s)/2,
        im.width*s,
        im.height*s
    )
}

function drawCamera(x,y,w,h){
    if(
        !video||
        !video.elt||
        video.elt.readyState<2
    ){
        push()

        fill(45,40,75)
        noStroke()
        rect(x,y,w,h,8)

        fill(255)
        textAlign(CENTER,CENTER)
        textSize(16)

        text(
            'Waiting for camera...',
            x+w/2,
            y+h/2
        )

        pop()
        return
    }

    push()

    translate(x+w,y)
    scale(-1,1)

    image(video,0,0,w,h)

    let sx=w/video.width
    let sy=h/video.height

    for(let p of poses){
        if(!p.keypoints){
            continue
        }

        stroke(100,255,170)
        strokeWeight(3)

        for(let [a,b] of edges){
            let u=p.keypoints[a]
            let v=p.keypoints[b]

            if(
                u&&v&&
                u.confidence>=KEYPOINT_CONFIDENCE&&
                v.confidence>=KEYPOINT_CONFIDENCE
            ){
                line(
                    u.x*sx,
                    u.y*sy,
                    v.x*sx,
                    v.y*sy
                )
            }
        }

        noStroke()

        for(let q of p.keypoints){
            if(q.confidence>=KEYPOINT_CONFIDENCE){
                fill(100,255,170)

                circle(
                    q.x*sx,
                    q.y*sy,
                    7
                )
            }
        }
    }

    pop()
}

function drawPrediction(x,y,targetID){
    push()

    let panelWidth=min(270,width*0.38)

    noStroke()
    fill(15,15,30,220)

    rect(
        x-10,
        y-10,
        panelWidth,
        190,
        10
    )

    fill(255)
    textAlign(LEFT,TOP)
    textSize(15)

    text(
        'Target: '+targetID,
        x,
        y
    )

    text(
        'Detected people: '+poses.length,
        x,
        y+26
    )

    text(
        'Valid people: '+getValidPoses().length,
        x,
        y+52
    )

    let fresh=
        millis()-predictionTime<1000

    if(predictions.length>0&&fresh){
        let p=predictions[0]

        let matched=
            String(p.label)===String(targetID)&&
            p.confidence>=POSE_CONFIDENCE

        fill(
            matched
                ?'#54e6a0'
                :'#ff7777'
        )

        text(
            'Prediction: '+p.label,
            x,
            y+78
        )

        text(
            'Confidence: '+
            nf(p.confidence*100,1,1)+'%',
            x,
            y+104
        )

        fill(65,60,90)

        rect(
            x,
            y+132,
            panelWidth-20,
            8,
            4
        )

        fill(
            matched
                ?'#54e6a0'
                :'#ff7777'
        )

        rect(
            x,
            y+132,
            (panelWidth-20)*
            constrain(p.confidence,0,1),
            8,
            4
        )

        text(
            matched?'MATCHED':'NOT MATCHED',
            x,
            y+153
        )

    }else{
        fill(255,200,100)

        text(
            trained
                ?'No fresh prediction'
                :'Model not trained',
            x,
            y+78
        )
    }

    pop()
}

function draw(){
    background(25,23,48)

    let now=millis()

    if(state==='home'){
        heading(
            'POSE MATCH',
            height*0.35,
            min(100,width*0.1)
        )

        heading(
            'Match the pose to move on',
            height*0.52,
            min(28,width*0.04)
        )

        heading(
            trained
                ?'MODEL READY'
                :'TRAIN OR LOAD YOUR MODEL',
            height*0.7,
            16
        )

        heading(
            debug
                ?'TEST MODE ON'
                :'Press D to enable test mode',
            height*0.78,
            16
        )
    }

    if(state==='names'){
        heading('ENTER YOUR NAME')

        heading(
            mode===1
                ?'SINGLE PLAYER'
                :'TWO PLAYERS',
            height*0.4,
            30
        )
    }

    if(state==='rules'){
        heading('HOW TO PLAY')

        heading(
            'Match the pose before the wall reaches you',
            height*0.22,
            min(26,width*0.035)
        )

        heading(
            '20 seconds / 3 lives',
            height*0.3,
            26
        )

        heading(
            'Players ready: '+
            getValidPoses().length+
            ' / '+mode,
            height*0.38,
            20
        )

        drawCamera(
            width*0.3,
            height*0.44,
            width*0.4,
            height*0.42
        )

        heading(
            'Camera footage is temporarily used for replay',
            height*0.91,
            14
        )
    }

    if(state==='training'){
        heading('POSE TRAINING',40,32)

        let cameraW=width*0.46
        let cameraH=height*0.58

        drawCamera(
            20,
            80,
            cameraW,
            cameraH
        )

        photo(
            trainingLabel,
            width*0.52,
            80,
            width*0.46,
            cameraH
        )

        let n=getTrainingMode()

        if(
            recording&&
            now-lastSample>120&&
            lastCollectedPoseTime!==lastPoseTime
        ){
            lastSample=now

            let x=features(n)

            if(x){
                lastCollectedPoseTime=lastPoseTime

                data.push({
                    x,
                    label:trainingLabel
                })

                status='Recording valid samples'

            }else{
                status='Adjust position: '+n+
                    ' player(s) required'
            }
        }

        if(trained&&!recording){
            classify(n)

            drawPrediction(
                30,
                90,
                trainingLabel
            )
        }

        let count=data.filter(r=>
            r.label===trainingLabel
        ).length

        heading(
            trainingLabel+
            ' | '+count+
            ' samples | total '+data.length,
            height*0.77,
            20
        )

        heading(
            'Detected: '+poses.length+
            ' | Valid: '+getValidPoses().length+
            ' | Required: '+n,
            height*0.83,
            17
        )

        if(recording){
            fill(255,70,70)
            noStroke()
            circle(30,30,15)
        }
    }

    if(state==='countdown'){
        let t=now-start

        if(t<3000){
            noFill()
            stroke(255,100)
            strokeWeight(3)

            circle(
                width/2,
                height/2,
                height*0.65
            )

            circle(
                width/2,
                height/2,
                height*0.45
            )

            line(
                0,
                height/2,
                width,
                height/2
            )

            line(
                width/2,
                0,
                width/2,
                height
            )

            heading(
                String(3-floor(t/1000)),
                height/2,
                180
            )

        }else if(t<4000){
            heading(
                'U got this!!! '+names.join(' & '),
                height/2,
                min(64,width*0.06)
            )

        }else{
            begin()
        }
    }

    if(state==='playing'){
        if(!target){
            return
        }

        let remaining=max(
            0,
            GAME_TIME-(now-start)
        )

        if(remaining<=0){
            finish()
            return
        }

        classify(mode)

        if(
            now-lastFrame>100&&
            video&&
            video.elt.readyState>=2
        ){
            lastFrame=now

            let im=video.get()

            im.resize(320,240)

            replay.push(im)

            if(replay.length>30){
                replay.shift()
            }
        }

        let t=constrain(
            (now-wallStart)/duration,
            0,
            1
        )

        let s=lerp(0.18,1,t)
        let w=width*0.8*s
        let h=height*0.75*s

        stroke(90,80,145)

        for(let i=0;i<8;i++){
            line(
                width/2,
                height*0.45,
                i*width/7,
                height
            )
        }

        noStroke()
        fill(115,90,210)

        rect(
            width/2-w/2,
            height/2-h/2,
            w,
            h,
            8
        )

        photo(
            target[0],
            width/2-w/2,
            height/2-h/2,
            w,
            h
        )

        heading(
            'TIME '+ceil(remaining/1000)+
            '    SCORE '+score+
            '    LIVES '+lives,
            35,
            min(28,width*0.035)
        )

        heading(
            names.join(' & '),
            68,
            18
        )

        heading(
            target[1],
            height-35,
            24
        )

        drawPrediction(
            20,
            100,
            target[0]
        )

        let matchedRecently=history.some(r=>
            now-r.time<=MATCH_WINDOW&&
            r.label===target[0]&&
            r.confidence>=POSE_CONFIDENCE
        )

        if(matchedRecently){
            push()

            noStroke()
            fill('#54e6a0')
            textAlign(CENTER,CENTER)
            textSize(22)

            text(
                'POSE MATCHED',
                width/2,
                height-70
            )

            pop()
        }

        if(now<feedbackUntil){
            push()

            noStroke()

            fill(
                feedback==='PASS'
                    ?'#54e6a0'
                    :'#ff5555'
            )

            textAlign(CENTER,CENTER)
            textSize(80)

            text(
                feedback,
                width/2,
                height*0.25
            )

            pop()
        }

        if(debug){
            drawCamera(
                width-200,
                90,
                180,
                135
            )

            push()

            fill(255)
            noStroke()
            textAlign(RIGHT,TOP)
            textSize(14)

            text(
                'TEST MODE: P / F',
                width-20,
                240
            )

            pop()
        }

        if(t>=1){
            let recent=history.filter(r=>
                now-r.time<=MATCH_WINDOW
            )

            let pass=recent.some(r=>
                r.label===target[0]&&
                r.confidence>=POSE_CONFIDENCE
            )

            console.log({
                target:target[0],
                predictions:recent,
                passed:pass
            })

            judge(pass)
        }
    }

    if(state==='replay'){
        heading(
            lives===0
                ?'DEATH REPLAY'
                :highlight.length>0
                ?'HIGHLIGHT REPLAY'
                :'GAME OVER',
            45,
            36
        )

        let i=floor(
            (now-replayStart)/160
        )

        if(i>=replay.length){
            if(now-replayStart>1500){
                screen('leaderboard')
            }

        }else{
            push()

            translate(
                width*0.8,
                height*0.15
            )

            scale(-1,1)

            image(
                replay[i],
                0,
                0,
                width*0.6,
                height*0.7
            )

            pop()
        }

        heading(
            'FINAL SCORE '+score,
            height-35,
            28
        )
    }

    if(state==='leaderboard'){
        heading('LEADERBOARD')

        let rows=getScores()
            .filter(r=>r.mode===mode)
            .sort((a,b)=>
                b.score-a.score||
                b.lives-a.lives
            )
            .slice(0,8)

        heading(
            mode===1
                ?'SINGLE PLAYER'
                :'TWO PLAYERS',
            115,
            24
        )

        if(rows.length===0){
            heading(
                'No scores yet',
                height/2,
                24
            )
        }

        rows.forEach((r,i)=>{
            heading(
                (i+1)+'. '+
                r.names+' — '+r.score,
                165+i*42,
                25
            )
        })

        if(debug){
            heading(
                'Test mode scores are not saved',
                height-40,
                16
            )
        }
    }

    if(status&&state!=='playing'){
        heading(
            status,
            height-20,
            min(16,width*0.025)
        )
    }
}

function keyPressed(){
    if(
        document.activeElement&&
        ['INPUT','TEXTAREA','SELECT'].includes(
            document.activeElement.tagName
        )
    ){
        return
    }

    if(key==='d'||key==='D'){
        if(
            state!=='playing'&&
            state!=='countdown'
        ){
            debug=!debug

            status='Test mode '+
                (debug?'ON':'OFF')
        }
    }

    if(debug&&state==='playing'){
        if(key==='p'||key==='P'){
            judge(true)
        }

        if(key==='f'||key==='F'){
            judge(false)
        }
    }
}

function windowResized(){
    resizeCanvas(
        windowWidth,
        max(400,windowHeight-80)
    )
}

