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

let shapes={
    '613':[
        [[64,44],[73,45],[91,65],[101,73],
        [104,57],[112,53],[121,58],[121,72],
        [132,70],[150,56],[155,50],[160,52],
        [155,60],[133,80],[124,87],[123,110],
        [139,114],[145,122],[139,132],[124,135],
        [123,145],[117,151],[115,135],[111,127],
        [99,128],[96,137],[96,145],[89,148],
        [87,136],[72,132],[70,123],[79,116],
        [91,112],[91,87],[80,72],[69,51]]
    ],

    '614':[
        [[282,90],[288,84],[296,84],[301,92],
        [299,104],[310,108],[319,121],[312,136],
        [307,133],[311,121],[304,116],[302,142],
        [316,156],[320,176],[320,187],[312,193],
        [306,190],[308,182],[302,164],[287,154],
        [269,163],[257,184],[250,193],[237,195],
        [235,191],[246,183],[253,160],[274,143],
        [274,120],[270,114],[268,124],[273,134],
        [268,137],[261,124],[259,111],[274,105],
        [285,104]],

        [[328,94],[334,88],[342,92],[344,104],
        [351,108],[358,119],[353,133],[348,135],
        [352,121],[346,118],[345,139],[357,149],
        [367,160],[364,174],[368,182],[367,187],
        [356,186],[350,177],[356,163],[341,153],
        [329,162],[324,179],[324,190],[315,191],
        [312,184],[315,171],[319,153],[330,140],
        [325,120],[320,130],[315,128],[320,110],
        [331,105]]
    ],

    '615':[
        [[419,112],[435,115],[458,116],[467,110],
        [459,104],[458,97],[465,93],[474,99],
        [477,109],[490,106],[505,108],[516,113],
        [520,121],[516,124],[510,117],[493,116],
        [506,124],[530,128],[553,127],[566,125],
        [574,127],[577,132],[568,137],[551,139],
        [527,137],[509,141],[503,158],[502,181],
        [505,188],[501,194],[494,194],[492,188],
        [496,179],[492,154],[484,140],[470,128],
        [449,123],[432,121],[419,118]],

        [[533,96],[539,90],[546,94],[548,106],
        [555,112],[558,125],[553,140],[550,153],
        [550,178],[554,190],[550,195],[544,193],
        [542,181],[540,158],[536,157],[534,181],
        [535,193],[527,195],[525,190],[527,178],
        [526,153],[522,138],[520,125],[525,111],
        [535,106]]
    ],

    '616':[
        [[659,82],[664,74],[673,74],[680,82],
        [678,93],[688,101],[698,113],[711,121],
        [721,121],[725,127],[718,132],[704,126],
        [690,116],[697,139],[703,157],[708,179],
        [715,187],[711,194],[695,198],[690,194],
        [700,185],[692,166],[681,144],[671,122],
        [667,100],[662,94]],

        [[743,91],[751,87],[758,92],[756,100],
        [748,106],[743,119],[737,135],[729,151],
        [722,174],[717,186],[724,191],[722,196],
        [708,195],[706,189],[711,178],[716,157],
        [718,142],[720,131],[713,129],[705,125],
        [707,120],[718,122],[729,114],[736,104]]
    ],

    '617':[
        [[25,346],[35,349],[62,361],[69,357],
        [67,349],[71,342],[79,343],[83,351],
        [82,360],[97,362],[112,365],[124,370],
        [125,375],[118,376],[101,371],[96,374],
        [100,393],[101,418],[104,440],[110,447],
        [107,453],[95,454],[90,449],[92,440],
        [87,416],[81,395],[76,378],[57,369],
        [37,358],[25,352]],

        [[142,366],[149,361],[156,364],[158,370],
        [166,363],[177,350],[181,353],[177,361],
        [163,377],[151,386],[143,403],[135,424],
        [130,442],[132,449],[125,454],[115,453],
        [112,448],[120,440],[124,421],[125,401],
        [128,383],[116,377],[107,372],[110,367],
        [128,373],[140,372]]
    ],

    '618':[
        [[235,302],[241,304],[259,320],[273,341],
        [282,342],[280,332],[285,322],[294,322],
        [299,331],[298,344],[309,348],[322,343],
        [325,349],[313,357],[302,360],[298,379],
        [294,389],[305,409],[315,435],[320,442],
        [313,447],[305,443],[299,429],[284,401],
        [278,398],[267,420],[250,444],[242,451],
        [232,450],[231,445],[240,437],[252,415],
        [264,389],[271,361],[257,339],[243,318]],

        [[320,340],[326,333],[333,334],[338,343],
        [337,352],[349,344],[365,331],[377,319],
        [381,320],[377,328],[358,344],[349,357],
        [348,379],[354,397],[360,420],[367,435],
        [376,442],[376,448],[366,447],[358,439],
        [352,420],[340,400],[331,400],[322,421],
        [320,439],[315,445],[308,444],[307,437],
        [312,417],[318,393],[318,375],[311,360],
        [305,351],[309,346],[319,353]]
    ],

    '619':[
        [[425,347],[438,344],[462,346],[475,343],
        [475,332],[481,325],[490,326],[495,334],
        [493,345],[501,332],[512,311],[519,305],
        [522,307],[516,317],[505,344],[499,363],
        [499,382],[494,404],[489,429],[486,442],
        [488,451],[483,457],[476,454],[475,445],
        [479,431],[478,407],[474,396],[461,395],
        [465,408],[469,414],[464,428],[458,432],
        [455,426],[459,414],[449,403],[443,393],
        [446,385],[465,379],[465,357],[442,354],
        [425,352]],

        [[510,342],[516,338],[524,342],[527,351],
        [538,351],[557,346],[566,345],[569,348],
        [559,352],[540,360],[533,369],[535,386],
        [550,387],[557,394],[554,405],[546,413],
        [543,425],[536,424],[536,415],[541,403],
        [530,401],[529,424],[529,439],[532,448],
        [529,455],[522,454],[520,446],[522,433],
        [518,411],[511,391],[507,372],[502,356],
        [501,342],[506,340]]
    ],

    '620':[
        [[670,314],[675,308],[685,309],[691,317],
        [689,327],[700,321],[697,317],[699,312],
        [708,319],[715,331],[716,338],[710,342],
        [700,334],[696,338],[696,360],[703,369],
        [725,372],[746,375],[764,372],[771,365],
        [778,367],[776,375],[768,382],[746,384],
        [723,383],[700,389],[692,408],[689,430],
        [688,444],[690,451],[685,460],[678,457],
        [677,449],[681,439],[679,415],[675,395],
        [670,381],[662,370],[655,361],[652,350],
        [660,337],[672,331],[672,325]]
    ],

    '621':[
        [[94,560],[100,553],[110,554],[119,562],
        [118,574],[124,580],[146,582],[167,584],
        [179,590],[177,594],[164,591],[145,591],
        [123,594],[109,600],[96,612],[82,629],
        [79,651],[81,674],[83,691],[95,695],
        [99,701],[95,707],[79,707],[78,711],
        [70,713],[64,706],[64,693],[59,675],
        [57,650],[51,630],[51,619],[65,605],
        [79,590],[95,578]]
    ],

    '622':[
        [[270,529],[278,519],[291,520],[301,529],
        [301,541],[295,549],[302,556],[313,566],
        [327,572],[336,581],[337,588],[331,590],
        [320,583],[312,584],[325,592],[337,601],
        [350,604],[358,611],[355,618],[343,619],
        [329,614],[316,606],[304,617],[290,621],
        [277,617],[266,606],[262,592],[263,575],
        [270,559],[280,550],[273,541]]
    ],

    '623':[
        [[414,550],[422,542],[432,540],[442,545],
        [445,551],[460,548],[479,549],[502,555],
        [526,558],[543,565],[551,580],[558,598],
        [573,600],[584,606],[584,612],[571,614],
        [558,610],[549,606],[543,595],[534,582],
        [516,580],[493,579],[469,574],[462,588],
        [459,610],[453,620],[440,629],[432,628],
        [435,624],[447,615],[448,592],[449,574],
        [437,568],[426,572],[417,566]]
    ],

    '624':[
        [[695,572],[700,564],[710,565],[716,573],
        [715,585],[728,590],[741,596],[751,606],
        [758,616],[756,623],[748,625],[743,621],
        [750,617],[742,608],[731,602],[727,622],
        [722,639],[734,648],[744,662],[743,675],
        [736,686],[744,693],[740,699],[728,696],
        [720,689],[725,675],[730,663],[713,651],
        [701,648],[684,657],[672,668],[676,681],
        [681,688],[676,694],[662,697],[655,692],
        [661,684],[657,672],[657,661],[667,648],
        [684,638],[680,619],[675,603],[663,610],
        [657,617],[664,620],[661,624],[652,620],
        [650,612],[656,602],[669,593],[686,589],
        [698,585]]
    ],

    '625':[
        [[16,815],[23,807],[35,807],[45,815],
        [44,822],[57,819],[74,813],[90,814],
        [105,821],[117,827],[136,834],[153,839],
        [165,837],[171,842],[179,845],[185,851],
        [181,859],[169,860],[158,856],[141,853],
        [119,849],[104,843],[91,842],[76,847],
        [65,856],[52,861],[38,861],[25,857],
        [21,851],[29,847],[39,851],[48,843],
        [38,833],[28,833],[19,826]]
    ],

    '626':[
        [[226,827],[231,819],[241,817],[250,823],
        [255,830],[263,815],[267,794],[270,773],
        [268,765],[273,757],[279,758],[282,765],
        [277,779],[276,800],[276,822],[288,825],
        [304,829],[318,837],[339,845],[357,851],
        [366,851],[374,859],[379,867],[375,872],
        [366,870],[359,862],[340,860],[319,856],
        [304,853],[288,857],[272,855],[258,858],
        [249,869],[232,875],[224,875],[223,871],
        [240,864],[246,853],[243,842],[232,841],
        [226,835]]
    ],

    '627':[
        [[480,774],[486,770],[493,775],[505,788],
        [512,804],[511,819],[505,836],[509,855],
        [512,870],[526,881],[537,891],[537,899],
        [526,909],[513,916],[507,927],[501,923],
        [500,913],[507,903],[522,895],[509,888],
        [500,895],[500,915],[499,937],[501,948],
        [498,959],[491,960],[487,954],[489,942],
        [486,925],[483,903],[477,881],[476,866],
        [472,846],[466,830],[464,813],[465,799],
        [471,785],[480,777]]
    ],

    '628':[
        [[641,803],[652,805],[668,807],[675,804],
        [673,798],[679,792],[687,793],[692,801],
        [692,810],[705,815],[719,819],[731,824],
        [749,826],[766,823],[776,821],[783,826],
        [788,834],[785,837],[776,834],[764,832],
        [746,837],[729,838],[718,835],[718,851],
        [716,869],[717,878],[711,882],[700,881],
        [699,877],[707,871],[709,853],[707,835],
        [692,826],[679,820],[661,816],[647,811],
        [640,807]]
    ]
}

let gaps={
    '613':[
        [[100,131],[110,131],[110,141],[100,141]]
    ],

    '616':[
        [[691,122],[705,131],[719,134],
        [714,155],[707,177],[701,153]]
    ],

    '627':[
        [[486,780],[495,786],[503,800],
        [503,813],[499,799],[487,794],
        [478,803],[475,813],[474,800],[478,787]]
    ]
}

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

    let polygons=shapes[id]

    if(!polygons) return

    push()

    translate(x,y)

    fill(235)
    stroke(0)
    strokeWeight(2)

    rect(0,0,w,h)

    let brickW=w/8
    let brickH=h/9

    strokeWeight(1)

    for(let row=0;row<9;row++){

        let yy=row*brickH

        line(0,yy,w,yy)

        let offset=0

        if(row%2===1){
            offset=brickW/2
        }

        for(let col=0;col<8;col++){

            let xx=col*brickW+offset

            if(xx<w){
                line(xx,yy,xx,yy+brickH)
            }
        }
    }

    let left=Infinity
    let right=-Infinity
    let top=Infinity
    let bottom=-Infinity

    for(let polygon of polygons){

        for(let p of polygon){

            left=min(left,p[0])
            right=max(right,p[0])

            top=min(top,p[1])
            bottom=max(bottom,p[1])
        }
    }

    let shapeW=right-left
    let shapeH=bottom-top

    let s=min(
        w*0.82/shapeW,
        h*0.82/shapeH
    )

    let ox=(w-shapeW*s)/2
    let oy=(h-shapeH*s)/2

    fill(255)
    stroke(0)
    strokeWeight(2)

    for(let polygon of polygons){

        beginShape()

        for(let p of polygon){

            vertex(
                ox+(p[0]-left)*s,
                oy+(p[1]-top)*s
            )
        }

        endShape(CLOSE)
    }

    if(gaps[id]){

        fill(235)

        for(let polygon of gaps[id]){

            beginShape()

            for(let p of polygon){

                vertex(
                    ox+(p[0]-left)*s,
                    oy+(p[1]-top)*s
                )
            }

            endShape(CLOSE)
        }
    }

    noFill()
    strokeWeight(3)

    rect(0,0,w,h)

    pop()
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


