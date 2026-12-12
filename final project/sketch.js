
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

const DATA_PATH='model/poses.json'
const DB_NAME='PoseMatchDatabase'
const DB_STORE='models'
const MODEL_KEY='poseMatchModelV1'

const TITLE_FONT='Permanent Marker'
const BODY_FONT='Kalam'

const MASKS={
    '613':[
        [
            [64,44],[73,45],[91,65],[101,73],
            [104,57],[112,53],[121,58],[121,72],
            [132,70],[150,56],[155,50],[160,52],
            [155,60],[133,80],[124,87],[123,110],
            [139,114],[145,122],[139,132],[124,135],
            [123,145],[117,151],[115,135],[111,127],
            [99,128],[96,137],[96,145],[89,148],
            [87,136],[72,132],[70,123],[79,116],
            [91,112],[91,87],[80,72],[69,51],
            [64,49]
        ]
    ],

    '614':[
        [
            [282,90],[288,84],[296,84],[301,92],
            [299,104],[310,108],[319,121],[312,136],
            [307,133],[311,121],[304,116],[302,142],
            [316,156],[320,176],[320,187],[312,193],
            [306,190],[308,182],[302,164],[287,154],
            [269,163],[257,184],[250,193],[237,195],
            [235,191],[246,183],[253,160],[274,143],
            [274,120],[270,114],[268,124],[273,134],
            [268,137],[261,124],[259,111],[274,105],
            [285,104]
        ],
        [
            [328,94],[334,88],[342,92],[344,104],
            [351,108],[358,119],[353,133],[348,135],
            [352,121],[346,118],[345,139],[357,149],
            [367,160],[364,174],[368,182],[367,187],
            [356,186],[350,177],[356,163],[341,153],
            [329,162],[324,179],[324,190],[315,191],
            [312,184],[315,171],[319,153],[330,140],
            [325,120],[320,130],[315,128],[320,110],
            [331,105]
        ]
    ],

    '615':[
        [
            [419,112],[435,115],[458,116],[467,110],
            [459,104],[458,97],[465,93],[474,99],
            [477,109],[490,106],[505,108],[516,113],
            [520,121],[516,124],[510,117],[493,116],
            [506,124],[530,128],[553,127],[566,125],
            [574,127],[577,132],[568,137],[551,139],
            [527,137],[509,141],[503,158],[502,181],
            [505,188],[501,194],[494,194],[492,188],
            [496,179],[492,154],[484,140],[470,128],
            [449,123],[432,121],[419,118]
        ],
        [
            [533,96],[539,90],[546,94],[548,106],
            [555,112],[558,125],[553,140],[550,153],
            [550,178],[554,190],[550,195],[544,193],
            [542,181],[540,158],[536,157],[534,181],
            [535,193],[527,195],[525,190],[527,178],
            [526,153],[522,138],[520,125],[525,111],
            [535,106]
        ]
    ],

    '616':[
        [
            [659,82],[664,74],[673,74],[680,82],
            [678,93],[688,101],[698,113],[711,121],
            [721,121],[725,127],[718,132],[704,126],
            [690,116],[697,139],[703,157],[708,179],
            [715,187],[711,194],[695,198],[690,194],
            [700,185],[692,166],[681,144],[671,122],
            [667,100],[662,94]
        ],
        [
            [743,91],[751,87],[758,92],[756,100],
            [748,106],[743,119],[737,135],[729,151],
            [722,174],[717,186],[724,191],[722,196],
            [708,195],[706,189],[711,178],[716,157],
            [718,142],[720,131],[713,129],[705,125],
            [707,120],[718,122],[729,114],[736,104]
        ]
    ],

    '617':[
        [
            [25,346],[35,349],[62,361],[69,357],
            [67,349],[71,342],[79,343],[83,351],
            [82,360],[97,362],[112,365],[124,370],
            [125,375],[118,376],[101,371],[96,374],
            [100,393],[101,418],[104,440],[110,447],
            [107,453],[95,454],[90,449],[92,440],
            [87,416],[81,395],[76,378],[57,369],
            [37,358],[25,352]
        ],
        [
            [142,366],[149,361],[156,364],[158,370],
            [166,363],[177,350],[181,353],[177,361],
            [163,377],[151,386],[143,403],[135,424],
            [130,442],[132,449],[125,454],[115,453],
            [112,448],[120,440],[124,421],[125,401],
            [128,383],[116,377],[107,372],[110,367],
            [128,373],[140,372]
        ]
    ],

    '618':[
        [
            [235,302],[241,304],[259,320],[273,341],
            [282,342],[280,332],[285,322],[294,322],
            [299,331],[298,344],[309,348],[322,343],
            [325,349],[313,357],[302,360],[298,379],
            [294,389],[305,409],[315,435],[320,442],
            [313,447],[305,443],[299,429],[284,401],
            [278,398],[267,420],[250,444],[242,451],
            [232,450],[231,445],[240,437],[252,415],
            [264,389],[271,361],[257,339],[243,318]
        ],
        [
            [320,340],[326,333],[333,334],[338,343],
            [337,352],[349,344],[365,331],[377,319],
            [381,320],[377,328],[358,344],[349,357],
            [348,379],[354,397],[360,420],[367,435],
            [376,442],[376,448],[366,447],[358,439],
            [352,420],[340,400],[331,400],[322,421],
            [320,439],[315,445],[308,444],[307,437],
            [312,417],[318,393],[318,375],[311,360],
            [305,351],[309,346],[319,353]
        ]
    ],

    '619':[
        [
            [425,347],[438,344],[462,346],[475,343],
            [475,332],[481,325],[490,326],[495,334],
            [493,345],[501,332],[512,311],[519,305],
            [522,307],[516,317],[505,344],[499,363],
            [499,382],[494,404],[489,429],[486,442],
            [488,451],[483,457],[476,454],[475,445],
            [479,431],[478,407],[474,396],[461,395],
            [465,408],[469,414],[464,428],[458,432],
            [455,426],[459,414],[449,403],[443,393],
            [446,385],[465,379],[465,357],[442,354],
            [425,352]
        ],
        [
            [510,342],[516,338],[524,342],[527,351],
            [538,351],[557,346],[566,345],[569,348],
            [559,352],[540,360],[533,369],[535,386],
            [550,387],[557,394],[554,405],[546,413],
            [543,425],[536,424],[536,415],[541,403],
            [530,401],[529,424],[529,439],[532,448],
            [529,455],[522,454],[520,446],[522,433],
            [518,411],[511,391],[507,372],[502,356],
            [501,342],[506,340]
        ]
    ],

    '620':[
        [
            [670,314],[675,308],[685,309],[691,317],
            [689,327],[700,321],[697,317],[699,312],
            [708,319],[715,331],[716,338],[710,342],
            [700,334],[696,338],[696,360],[703,369],
            [725,372],[746,375],[764,372],[771,365],
            [778,367],[776,375],[768,382],[746,384],
            [723,383],[700,389],[692,408],[689,430],
            [688,444],[690,451],[685,460],[678,457],
            [677,449],[681,439],[679,415],[675,395],
            [670,381],[662,370],[655,361],[652,350],
            [660,337],[672,331],[672,325]
        ]
    ],

    '621':[
        [
            [94,560],[100,553],[110,554],[119,562],
            [118,574],[124,580],[146,582],[167,584],
            [179,590],[177,594],[164,591],[145,591],
            [123,594],[109,600],[96,612],[82,629],
            [79,651],[81,674],[83,691],[95,695],
            [99,701],[95,707],[79,707],[78,711],
            [70,713],[64,706],[64,693],[59,675],
            [57,650],[51,630],[51,619],[65,605],
            [79,590],[95,578]
        ]
    ],

    '622':[
        [
            [270,529],[278,519],[291,520],[301,529],
            [301,541],[295,549],[302,556],[313,566],
            [327,572],[336,581],[337,588],[331,590],
            [320,583],[312,584],[325,592],[337,601],
            [350,604],[358,611],[355,618],[343,619],
            [329,614],[316,606],[304,617],[290,621],
            [277,617],[266,606],[262,592],[263,575],
            [270,559],[280,550],[273,541]
        ]
    ],

    '623':[
        [
            [414,550],[422,542],[432,540],[442,545],
            [445,551],[460,548],[479,549],[502,555],
            [526,558],[543,565],[551,580],[558,598],
            [573,600],[584,606],[584,612],[571,614],
            [558,610],[549,606],[543,595],[534,582],
            [516,580],[493,579],[469,574],[462,588],
            [459,610],[453,620],[440,629],[432,628],
            [435,624],[447,615],[448,592],[449,574],
            [437,568],[426,572],[417,566]
        ]
    ],

    '624':[
        [
            [695,572],[700,564],[710,565],[716,573],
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
            [698,585]
        ]
    ],

    '625':[
        [
            [16,815],[23,807],[35,807],[45,815],
            [44,822],[57,819],[74,813],[90,814],
            [105,821],[117,827],[136,834],[153,839],
            [165,837],[171,842],[179,845],[185,851],
            [181,859],[169,860],[158,856],[141,853],
            [119,849],[104,843],[91,842],[76,847],
            [65,856],[52,861],[38,861],[25,857],
            [21,851],[29,847],[39,851],[48,843],
            [38,833],[28,833],[19,826]
        ]
    ],

    '626':[
        [
            [226,827],[231,819],[241,817],[250,823],
            [255,830],[263,815],[267,794],[270,773],
            [268,765],[273,757],[279,758],[282,765],
            [277,779],[276,800],[276,822],[288,825],
            [304,829],[318,837],[339,845],[357,851],
            [366,851],[374,859],[379,867],[375,872],
            [366,870],[359,862],[340,860],[319,856],
            [304,853],[288,857],[272,855],[258,858],
            [249,869],[232,875],[224,875],[223,871],
            [240,864],[246,853],[243,842],[232,841],
            [226,835]
        ]
    ],

    '627':[
        [
            [480,774],[486,770],[493,775],[505,788],
            [512,804],[511,819],[505,836],[509,855],
            [512,870],[526,881],[537,891],[537,899],
            [526,909],[513,916],[507,927],[501,923],
            [500,913],[507,903],[522,895],[509,888],
            [500,895],[500,915],[499,937],[501,948],
            [498,959],[491,960],[487,954],[489,942],
            [486,925],[483,903],[477,881],[476,866],
            [472,846],[466,830],[464,813],[465,799],
            [471,785],[480,777]
        ],
        [
            [480,806],[485,799],[493,799],[499,805],
            [499,819],[494,827],[484,827],[478,819]
        ]
    ],

    '628':[
        [
            [641,803],[652,805],[668,807],[675,804],
            [673,798],[679,792],[687,793],[692,801],
            [692,810],[705,815],[719,819],[731,824],
            [749,826],[766,823],[776,821],[783,826],
            [788,834],[785,837],[776,834],[764,832],
            [746,837],[729,838],[718,835],[718,851],
            [716,869],[717,878],[711,882],[700,881],
            [699,877],[707,871],[709,853],[707,835],
            [692,826],[679,820],[661,816],[647,811],
            [640,807]
        ]
    ]
}

const MASK_GAPS={
    '613':[
        [[100,131],[110,131],[110,141],[100,141]]
    ],

    '616':[
        [[691,122],[705,131],[719,134],[714,155],[707,177],[701,153]]
    ],

    '627':[
        [[486,780],[495,786],[503,800],[503,813],
        [499,799],[487,794],[478,803],[475,813],
        [474,800],[478,787]]
    ]
}

let detector,video,brain
let images={}
let masks={}
let walls={}
let poses=[]
let ui=[]
let data=[]
let decorations=[]

let state='home'
let mode=1
let names=[]
let target=null

let score=0
let lives=MAX_LIVES
let start=0
let wallStart=0
let duration=4000

let ready=false
let trained=false
let busy=false
let classifying=false
let recording=false

let lastSample=0
let lastPoseTime=-Infinity
let lastCollectedPoseTime=-Infinity
let lastClassifiedPoseTime=-Infinity
let lastClassify=0
let classificationStart=0
let classificationToken=0
let modelGeneration=0

let predictions=[]
let predictionTime=0
let history=[]
let status=''

let trainingLabel='613'
let trainedLabels=[]

let replay=[]
let highlight=[]
let death=[]
let lastFrame=0
let replayStart=0

let feedback=''
let feedbackUntil=0
let debug=false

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

    for(let [id] of library){
        images[id]=loadImage(
            'assets/'+id+'.jpg',
            ()=>{},
            ()=>console.warn('Missing image '+id)
        )
    }
}

function setup(){
    createCanvas(windowWidth,max(400,windowHeight-100))

    pixelDensity(1)

    createDecorations()
    prepareMasks()

    video=createCapture(VIDEO,()=>{
        detector.detectStart(video,r=>{
            poses=r||[]
            ready=true
            lastPoseTime=millis()
        })
    })

    video.size(640,480)
    video.hide()

    screen('home')
    initializeModel()
}

function createDecorations(){
    decorations=[]

    for(let i=0;i<90;i++){
        decorations.push({
            x:random(),
            y:random(),
            s:random(1,5)
        })
    }
}

function prepareMasks(){
    for(let [id] of library){
        let polygons=MASKS[id]
        let points=polygons.flat()

        let left=min(...points.map(p=>p[0]))
        let right=max(...points.map(p=>p[0]))
        let top=min(...points.map(p=>p[1]))
        let bottom=max(...points.map(p=>p[1]))

        let sourceW=right-left
        let sourceH=bottom-top

        let s=min(
            840/sourceW,
            570/sourceH
        )

        let ox=(1000-sourceW*s)/2
        let oy=(700-sourceH*s)/2

        function convert(poly){
            return poly.map(p=>[
                ox+(p[0]-left)*s,
                oy+(p[1]-top)*s
            ])
        }

        masks[id]={
            polygons:polygons.map(convert),
            gaps:(MASK_GAPS[id]||[]).map(convert)
        }

        walls[id]=createBrickWall(id)
    }
}

function polygon(g,points){
    g.beginShape()

    for(let p of points){
        g.vertex(p[0],p[1])
    }

    g.endShape(CLOSE)
}

function createBrickWall(id){
    let g=createGraphics(1000,700)

    g.pixelDensity(1)
    g.clear()

    g.noStroke()
    g.fill(250)
    g.rect(0,0,1000,700)

    let brickW=125
    let brickH=70

    for(let row=0;row<10;row++){
        let y=row*brickH
        let offset=row%2===0?0:-brickW/2

        for(let col=-1;col<10;col++){
            let x=col*brickW+offset

            g.noStroke()
            g.fill(242+(row+col+20)%4*3)

            g.rect(
                x+2,y+2,
                brickW-4,brickH-4
            )

            g.stroke(25)
            g.strokeWeight(2)
            g.noFill()

            g.beginShape()
            g.vertex(x,y+2)
            g.vertex(x+brickW*0.4,y)
            g.vertex(x+brickW,y+1)
            g.endShape()

            g.beginShape()
            g.vertex(x+1,y)
            g.vertex(x-1,y+brickH*0.55)
            g.vertex(x+1,y+brickH)
            g.endShape()

            g.stroke(90,100)
            g.strokeWeight(1)

            g.line(
                x+8,y+brickH-8,
                x+brickW-10,y+brickH-8
            )

            if((row+col)%3===0){
                for(let j=0;j<5;j++){
                    let hx=x+12+j*7

                    g.line(
                        hx,y+brickH-12,
                        hx+7,y+brickH-20
                    )
                }
            }
        }
    }

    g.noFill()
    g.stroke(10)
    g.strokeWeight(7)
    g.rect(3,3,994,694)

    let mask=masks[id]

    let hole=createGraphics(1000,700)

    hole.pixelDensity(1)
    hole.clear()
    hole.noStroke()
    hole.fill(0)

    for(let poly of mask.polygons){
        polygon(hole,poly)
    }

    hole.drawingContext.save()

    hole.drawingContext.globalCompositeOperation=
        'destination-out'

    for(let gap of mask.gaps){
        polygon(hole,gap)
    }

    hole.drawingContext.restore()

    g.drawingContext.save()

    g.drawingContext.globalCompositeOperation=
        'destination-out'

    g.image(hole,0,0)

    g.drawingContext.restore()

    g.noFill()
    g.stroke(0)
    g.strokeWeight(3)

    for(let poly of mask.polygons){
        polygon(g,poly)
    }

    for(let gap of mask.gaps){
        polygon(g,gap)
    }

    hole.remove()

    return g
}

function drawWall(id,x,y,w,h){
    if(!masks[id]||!walls[id]) return

    push()

    noStroke()
    fill(255)
    rect(x,y,w,h)

    image(walls[id],x,y,w,h)

    inkRect(x,y,w,h,max(1,w*0.004))

    pop()
}

function inkLine(x1,y1,x2,y2,w=2){
    push()

    stroke(10)
    strokeCap(ROUND)
    noFill()

    let steps=max(3,ceil(dist(x1,y1,x2,y2)/15))

    for(let j=0;j<2;j++){
        strokeWeight(w*(1-j*0.25))

        beginShape()

        for(let i=0;i<=steps;i++){
            let t=i/steps
            let offset=sin(t*21+j*7+x1*0.02)*w*0.3

            vertex(
                lerp(x1,x2,t)+offset,
                lerp(y1,y2,t)+offset
            )
        }

        endShape()
    }

    pop()
}

function inkRect(x,y,w,h,weight=3){
    inkLine(x,y,x+w,y-2,weight)
    inkLine(x+w,y,x+w+2,y+h,weight)
    inkLine(x+w,y+h,x,y+h+2,weight)
    inkLine(x,y+h,x-2,y,weight)
}

function inkCircle(x,y,r,w=3){
    push()

    noFill()
    stroke(10)
    strokeWeight(w)

    beginShape()

    for(let a=0;a<=TWO_PI+0.1;a+=0.06){
        let radius=r+sin(a*7)*1.5+cos(a*11)*0.8

        vertex(
            x+cos(a)*radius,
            y+sin(a)*radius
        )
    }

    endShape()

    pop()
}

function motionCurve(x,y,w,h,rotation=0,dashed=false){
    push()

    translate(x,y)
    rotate(rotation)

    noFill()
    stroke(20)
    strokeWeight(dashed?2.5:0.8)

    if(dashed){
        drawingContext.setLineDash([12,12])
    }

    beginShape()

    for(let a=0;a<TWO_PI;a+=0.035){
        vertex(
            cos(a)*w/2,
            sin(a)*h/2+sin(a*3)*h*0.12
        )
    }

    endShape()

    drawingContext.setLineDash([])

    pop()
}

function inkSplash(x,y,s){
    push()

    translate(x,y)
    fill(0)
    noStroke()

    beginShape()

    for(let a=0;a<TWO_PI;a+=0.13){
        let r=s*(0.8+sin(a*13)*0.2)

        vertex(cos(a)*r,sin(a)*r)
    }

    endShape(CLOSE)

    for(let i=0;i<9;i++){
        let a=i*TWO_PI/9
        let r=s*(1.5+i%3*0.4)

        circle(cos(a)*r,sin(a)*r,s*0.2)
    }

    pop()
}

function drawPaper(){
    background(255)

    push()

    fill(0)
    noStroke()

    for(let d of decorations){
        if(
            d.x<0.08||
            d.x>0.92||
            d.y<0.05||
            d.y>0.95
        ){
            circle(d.x*width,d.y*height,d.s)
        }
    }

    pop()

    motionCurve(
        width*0.06,height*0.06,
        width*0.38,height*0.13,-0.2
    )

    motionCurve(
        width*0.9,height*0.12,
        width*0.32,height*0.18,-0.45,true
    )

    motionCurve(
        width*0.9,height*0.92,
        width*0.45,height*0.15,-0.4
    )

    motionCurve(
        width*0.1,height*0.96,
        width*0.3,height*0.12,0.4,true
    )

    inkSplash(width*0.95,height*0.87,7)
    inkSplash(width*0.045,height*0.15,5)
}

function heading(t,y=70,size=48){
    push()

    fill(0)
    noStroke()
    textFont(TITLE_FONT)
    textAlign(CENTER,CENTER)
    textSize(size)
    text(t,width/2,y)

    pop()
}

function handwriting(t,x,y,size=22,align=CENTER){
    push()

    fill(0)
    noStroke()
    textFont(BODY_FONT)
    textSize(size)
    textAlign(align,CENTER)
    text(t,x,y)

    pop()
}

function underline(x,y,w){
    push()

    noFill()
    stroke(0)
    strokeWeight(4)

    bezier(
        x,y,
        x+w*0.3,y-18,
        x+w*0.75,y-20,
        x+w,y-8
    )

    pop()
}

function drawSketchPerson(x,y,s){
    push()

    translate(x,y)
    scale(s)

    motionCurve(0,-10,250,150,-0.8,true)
    motionCurve(0,10,270,130,-0.65)

    inkCircle(0,-105,27,5)

    let p=[
        [-25,-65],[24,-65],
        [-78,-48],[83,-106],
        [-66,1],[65,-158],
        [-17,13],[17,5],
        [-35,91],[104,-25],
        [-60,177],[72,52]
    ]

    let connections=[
        [0,1],[0,2],[2,4],
        [1,3],[3,5],
        [0,6],[1,7],[6,7],
        [6,8],[8,10],
        [7,9],[9,11]
    ]

    for(let [a,b] of connections){
        inkLine(
            p[a][0],p[a][1],
            p[b][0],p[b][1],6
        )
    }

    fill(0)
    noStroke()

    for(let q of p){
        circle(q[0],q[1],12)
    }

    inkLine(-60,177,-85,181,7)
    inkLine(72,52,69,73,7)
    inkLine(-100,184,-22,181,2)

    pop()
}

function photo(id,x,y,w,h){
    let im=images[id]

    if(!im||!im.width||!im.height) return

    let s=min(w/im.width,h/im.height)

    push()

    drawingContext.filter='grayscale(100%)'

    image(
        im,
        x+(w-im.width*s)/2,
        y+(h-im.height*s)/2,
        im.width*s,
        im.height*s
    )

    drawingContext.filter='none'

    pop()
}

function drawMaskPreview(id,x,y,w,h){
    if(!walls[id]) return

    drawWall(id,x,y,w,h)
}

function openDatabase(){
    return new Promise((resolve,reject)=>{
        let request=indexedDB.open(DB_NAME,1)

        request.onupgradeneeded=()=>{
            let db=request.result

            if(!db.objectStoreNames.contains(DB_STORE)){
                db.createObjectStore(DB_STORE)
            }
        }

        request.onsuccess=()=>resolve(request.result)
        request.onerror=()=>reject(request.error)
    })
}

async function databaseSave(key,value){
    let db=await openDatabase()

    return new Promise((resolve,reject)=>{
        let tx=db.transaction(DB_STORE,'readwrite')

        tx.objectStore(DB_STORE).put(value,key)

        tx.oncomplete=()=>{
            db.close()
            resolve()
        }

        tx.onerror=()=>{
            db.close()
            reject(tx.error)
        }

        tx.onabort=()=>{
            db.close()
            reject(tx.error)
        }
    })
}

async function databaseLoad(key){
    let db=await openDatabase()

    return new Promise((resolve,reject)=>{
        let tx=db.transaction(DB_STORE,'readonly')
        let request=tx.objectStore(DB_STORE).get(key)

        request.onsuccess=()=>resolve(request.result)
        request.onerror=()=>reject(request.error)
        tx.oncomplete=()=>db.close()
    })
}

function validateData(rows){
    if(!Array.isArray(rows)) return []

    let labels=[
        ...library.map(p=>p[0]),
        'other1','other2'
    ]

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

function getInternalModel(){
    let candidates=[
        brain?.neuralNetwork?.model,
        brain?.model,
        brain?.neuralNetwork?.neuralNetwork?.model
    ]

    return candidates.find(m=>
        m&&
        typeof m.getWeights==='function'&&
        typeof m.setWeights==='function'
    )
}

async function saveCachedModel(){
    if(!trained||!brain) return false

    try{
        let model=getInternalModel()

        if(!model){
            throw Error('Internal model unavailable')
        }

        let tensors=model.getWeights()
        let weights=[]

        for(let tensor of tensors){
            weights.push({
                shape:tensor.shape,
                dtype:tensor.dtype,
                values:Array.from(await tensor.data())
            })
        }

        await databaseSave(MODEL_KEY,{
            data,
            labels:trainedLabels,
            weights,
            savedAt:Date.now()
        })

        status='Model saved locally'

        return true

    }catch(e){
        console.warn(e)

        try{
            await databaseSave('trainingData',data)
        }catch(err){
            console.warn(err)
        }

        status='Training data saved'

        return false
    }
}

async function initializeModel(){
    busy=true
    status='Checking saved model...'

    let cached=null
    let savedData=null

    try{
        cached=await databaseLoad(MODEL_KEY)
        savedData=await databaseLoad('trainingData')
    }catch(e){
        console.warn(e)
    }

    try{
        if(cached&&cached.data){
            data=validateData(cached.data)
        }

        if(data.length===0&&savedData){
            data=validateData(savedData)
        }

        if(data.length===0){
            status='Loading pose data...'

            let response=await fetch(DATA_PATH)

            if(!response.ok){
                throw Error('Cannot find '+DATA_PATH)
            }

            data=validateData(await response.json())
        }

        if(data.length===0){
            throw Error('No valid training samples')
        }

        busy=false

        if(cached&&cached.weights&&cached.labels){
            status='Restoring saved model...'

            if(await restoreCachedModel(cached)){
                return
            }
        }

        trainModel()

    }catch(e){
        busy=false
        status=e.message
        console.error(e)
    }
}

async function restoreCachedModel(cached){
    if(typeof tf==='undefined') return false

    busy=true
    trained=false

    try{
        brain=ml5.neuralNetwork({
            task:'classification',
            debug:false
        })

        for(let r of data){
            brain.addData(r.x,[r.label])
        }

        brain.normalizeData()

        let model=getInternalModel()

        if(!model){
            busy=false
            return false
        }

        let currentWeights=model.getWeights()

        if(currentWeights.length!==cached.weights.length){
            busy=false
            return false
        }

        let compatible=currentWeights.every((w,i)=>
            JSON.stringify(w.shape)===
            JSON.stringify(cached.weights[i].shape)
        )

        if(!compatible){
            busy=false
            return false
        }

        let tensors=cached.weights.map(w=>
            tf.tensor(w.values,w.shape,w.dtype)
        )

        try{
            model.setWeights(tensors)
        }finally{
            tensors.forEach(t=>t.dispose())
        }

        trainedLabels=cached.labels.map(String)

        trained=true
        busy=false
        modelGeneration++

        status='Saved model restored'

        return true

    }catch(e){
        console.warn(e)

        trained=false
        busy=false

        return false
    }
}

function cancelClassification(){
    classificationToken++
    classifying=false
    classificationStart=0
    lastClassify=0
    lastClassifiedPoseTime=-Infinity
    predictions=[]
    predictionTime=0
    history=[]
}

function resetGame(){
    cancelClassification()

    score=0
    lives=MAX_LIVES
    start=0
    wallStart=0
    duration=4000
    target=null

    replay=[]
    highlight=[]
    death=[]

    lastFrame=0
    replayStart=0

    feedback=''
    feedbackUntil=0

    recording=false
    lastSample=0
    lastCollectedPoseTime=-Infinity
}

function addUI(e){
    e.parent('controls')
    ui.push(e)
    return e
}

function control(label,fn){
    let b=createButton(label)

    b.attribute('type','button')
    b.mousePressed(fn)

    return addUI(b)
}

function clearUI(){
    for(let e of ui){
        e.remove()
    }

    ui=[]
}

function screen(s){
    cancelClassification()

    state=s
    clearUI()
    recording=false

    if(!busy) status=''

    if(s==='home'){
        resetGame()

        let b=control('START',()=>{
            screen('mode')
        })

        b.style('font-size','30px')
        b.style('padding','8px 55px')

        control('Training studio',()=>{
            screen('training')
        })

        control('Load model',loadModelFiles)

        control('Leaderboard',()=>{
            screen('leaderboard')
        })
    }

    if(s==='mode'){
        control('Single player',()=>{
            mode=1
            names=[]
            screen('names')
        })

        control('Two players',()=>{
            mode=2
            names=[]
            screen('names')
        })

        control('Back',()=>screen('home'))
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

                return addUI(f)
            }
        )

        control('Next',()=>{
            names=fields.map((f,i)=>
                f.value().trim()||'Player '+(i+1)
            )

            screen('rules')
        })

        control('Back',()=>screen('mode'))
    }

    if(s==='rules'){
        control('Start',()=>{
            if(busy){
                status='Please wait for the model'
                return
            }

            if(!trained&&!debug){
                status='Model not ready'
                return
            }

            if(getPlayablePoses().length===0){
                status='No trained poses for this mode'
                return
            }

            if(!debug&&features(mode)===null){
                status='Make sure all players are visible'
                return
            }

            resetGame()

            start=millis()

            screen('countdown')
        })

        control('Back',()=>screen('names'))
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

            cancelClassification()

            status='Selected '+trainingLabel
        })

        addUI(sel)

        control('Record / stop',()=>{
            if(busy){
                status='Please wait for training'
                return
            }

            recording=!recording

            cancelClassification()

            status=recording
                ?'Recording...'
                :'Recording stopped'

            if(!recording){
                databaseSave('trainingData',data)
                    .catch(console.warn)
            }
        })

        control('Export JSON',()=>{
            saveJSON(data,'poses.json')
        })

        let f=createFileInput(file=>{
            try{
                if(busy) return

                let rows=typeof file.data==='string'
                    ?JSON.parse(file.data)
                    :file.data

                let valid=validateData(rows)

                if(valid.length===0){
                    throw Error('No valid samples')
                }

                let existing=new Set(
                    data.map(r=>JSON.stringify(r))
                )

                let added=0

                for(let r of valid){
                    let key=JSON.stringify(r)

                    if(!existing.has(key)){
                        data.push(r)
                        existing.add(key)
                        added++
                    }
                }

                databaseSave('trainingData',data)
                    .catch(console.warn)

                status='Imported '+added+' samples'

            }catch(e){
                status=e.message
            }
        })

        addUI(f)

        control('Train',trainModel)

        control('Save model',async()=>{
            if(trained&&!busy){
                await saveCachedModel()

                try{
                    brain.save()

                    saveJSON(
                        {labels:trainedLabels},
                        'pose_labels.json'
                    )
                }catch(e){
                    console.warn(e)
                }
            }else{
                status='Train the model first'
            }
        })

        control('Clear selected data',()=>{
            if(busy) return

            recording=false

            data=data.filter(r=>
                r.label!==trainingLabel
            )

            databaseSave('trainingData',data)
                .catch(console.warn)

            status='Selected samples cleared'
        })

        control('Home',()=>screen('home'))
    }

    if(s==='replay'){
        control('Skip replay',()=>{
            screen('leaderboard')
        })
    }

    if(s==='leaderboard'){
        control('Single player',()=>mode=1)
        control('Two players',()=>mode=2)

        control('Play again',()=>{
            resetGame()
            names=[]
            screen('names')
        })

        control('Home',()=>screen('home'))
    }
}

function getValidPoses(){
    if(millis()-lastPoseTime>700) return []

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

    if(valid.length!==n) return null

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

    if(all.length!==68) return null
    if(!all.every(Number.isFinite)) return null

    return all
}

function getTrainingMode(){
    if(trainingLabel==='other1') return 1
    if(trainingLabel==='other2') return 2

    return library.find(p=>
        p[0]===trainingLabel
    )?.[2]||1
}

function trainModel(){
    if(busy) return

    recording=false

    let counts={}

    for(let r of data){
        counts[r.label]=(counts[r.label]||0)+1
    }

    if(Object.keys(counts).length<2){
        status='Collect at least two classes'
        return
    }

    if(Object.values(counts).some(n=>n<10)){
        status='Collect at least 10 samples per class'
        return
    }

    cancelClassification()

    trained=false
    busy=true
    modelGeneration++

    try{
        brain=ml5.neuralNetwork({
            task:'classification',
            debug:false
        })

        for(let r of data){
            brain.addData(r.x,[r.label])
        }

        brain.normalizeData()

        status='Training model... Please wait'

        brain.train({epochs:50},async()=>{
            trained=true
            busy=false

            trainedLabels=Object.keys(counts)

            status='Training finished'

            try{
                await databaseSave('trainingData',data)
                await saveCachedModel()
            }catch(e){
                console.warn(e)
            }
        })

    }catch(e){
        busy=false
        trained=false
        status=e.message
        console.error(e)
    }
}

function loadModelFiles(){
    if(busy) return

    let f=createFileInput(()=>{})

    f.attribute('multiple','')
    addUI(f)

    f.elt.onchange=async()=>{
        let files=Array.from(f.elt.files)

        let model=files.find(x=>x.name==='model.json')
        let meta=files.find(x=>x.name==='model_meta.json')
        let weights=files.find(x=>x.name.endsWith('.bin'))
        let labelsFile=files.find(x=>x.name==='pose_labels.json')

        if(!model||!meta||!weights){
            status='Select the three model files together'
            return
        }

        cancelClassification()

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
            }else{
                let metadata=JSON.parse(await meta.text())

                trainedLabels=(
                    metadata.outputs?.['0']?.uniqueValues||[]
                ).map(String)
            }

            brain=ml5.neuralNetwork({
                task:'classification'
            })

            status='Loading model...'

            brain.load([model,meta,weights],()=>{
                trained=true
                busy=false
                status='Model loaded successfully'
            })

        }catch(e){
            busy=false
            status=e.message
            console.error(e)
        }
    }
}

function classify(n){
    if(!trained||busy||recording) return

    if(state!=='playing'&&state!=='training') return

    if(classifying){
        if(millis()-classificationStart>2000){
            cancelClassification()
        }else{
            return
        }
    }

    if(millis()-lastClassify<80) return

    if(lastClassifiedPoseTime===lastPoseTime) return

    let x=features(n)

    if(!x){
        predictions=[]
        return
    }

    lastClassify=millis()
    lastClassifiedPoseTime=lastPoseTime

    classifying=true
    classificationStart=millis()

    let token=++classificationToken
    let gen=modelGeneration
    let wall=wallStart
    let currentState=state
    let currentLabel=trainingLabel
    let capturedTime=lastPoseTime

    try{
        brain.classify(x,(a,b)=>{
            if(token!==classificationToken) return

            classifying=false

            if(gen!==modelGeneration) return
            if(currentState!==state) return

            if(state==='playing'&&wall!==wallStart) return

            if(
                state==='training'&&
                currentLabel!==trainingLabel
            ) return

            let results=Array.isArray(a)
                ?a
                :Array.isArray(b)
                ?b
                :[]

            if(results.length===0) return
            if(millis()-capturedTime>1000) return

            predictions=results
            predictionTime=millis()

            if(state==='playing'){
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
        classifying=false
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
        screen('home')
        status='No available poses'
        return
    }

    let different=choices.filter(p=>
        !target||p[0]!==target[0]
    )

    target=random(
        different.length>0?different:choices
    )

    wallStart=millis()

    duration=lerp(
        4000,1200,
        constrain(
            (wallStart-start)/GAME_TIME,
            0,1
        )
    )

    cancelClassification()
}

function begin(){
    resetGame()

    start=millis()

    screen('playing')
    nextWall()
}

function judge(pass){
    if(state!=='playing') return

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
    if(state!=='playing') return

    cancelClassification()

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
        replay=death.slice()
    }else if(highlight.length>0){
        replay=highlight.slice()
    }else{
        replay=[]
    }

    replayStart=millis()

    screen('replay')
}

function getScores(){
    try{
        let a=JSON.parse(
            localStorage.getItem('poseMatchScores')||'[]'
        )

        if(!Array.isArray(a)) return []

        return a.filter(r=>
            r&&
            typeof r.names==='string'&&
            Number.isFinite(r.score)
        )

    }catch(e){
        return []
    }
}

function drawCamera(x,y,w,h){
    if(!video||!video.elt||video.elt.readyState<2){
        inkRect(x,y,w,h,2)

        handwriting(
            'Waiting for camera...',
            x+w/2,y+h/2,20
        )

        return
    }

    push()

    noStroke()
    fill(235)
    rect(x,y,w,h)

    let s=min(w/video.width,h/video.height)

    let vw=video.width*s
    let vh=video.height*s

    let vx=x+(w-vw)/2
    let vy=y+(h-vh)/2

    translate(vx+vw,vy)
    scale(-1,1)

    drawingContext.filter='grayscale(100%)'

    image(video,0,0,vw,vh)

    drawingContext.filter='none'

    let sx=vw/video.width
    let sy=vh/video.height

    for(let p of poses){
        if(!p.keypoints) continue

        for(let [a,b] of edges){
            let u=p.keypoints[a]
            let v=p.keypoints[b]

            if(
                u&&v&&
                u.confidence>=KEYPOINT_CONFIDENCE&&
                v.confidence>=KEYPOINT_CONFIDENCE
            ){
                stroke(0)
                strokeWeight(5)

                line(
                    u.x*sx,u.y*sy,
                    v.x*sx,v.y*sy
                )

                stroke(255)
                strokeWeight(2)

                line(
                    u.x*sx,u.y*sy,
                    v.x*sx,v.y*sy
                )
            }
        }

        for(let q of p.keypoints){
            if(q.confidence>=KEYPOINT_CONFIDENCE){
                fill(255)
                stroke(0)
                strokeWeight(1.5)

                circle(q.x*sx,q.y*sy,7)
            }
        }
    }

    pop()

    inkRect(x,y,w,h,3)
}

function getCameraPreviewWidth(){
    return min(
        width*0.35,
        height*0.5,
        480
    )
}

function drawLivePreview(){
    let w=getCameraPreviewWidth()
    let h=w*3/4

    let x=width-w-20
    let y=125

    push()

    noStroke()
    fill(255)
    rect(x-7,y-32,w+14,h+65)

    pop()

    inkRect(
        x-7,y-32,
        w+14,h+65,3
    )

    drawCamera(x,y,w,h)

    push()

    fill(0)
    noStroke()

    circle(x+12,y-16,8)

    textFont(TITLE_FONT)
    textSize(15)
    textAlign(LEFT,CENTER)

    text('LIVE CAMERA',x+24,y-16)

    pop()

    handwriting(
        'PLAYERS: '+getValidPoses().length+' / '+mode,
        x+w/2,y+h+17,15
    )
}

function drawPrediction(x,y,targetID){
    let panelWidth=min(260,width*0.36)

    push()

    noStroke()
    fill(255,245)
    rect(x-10,y-10,panelWidth,170)

    pop()

    inkRect(x-10,y-10,panelWidth,170,2)

    handwriting('Target: '+targetID,x,y,16,LEFT)
    handwriting('Detected: '+poses.length,x,y+25,16,LEFT)
    handwriting('Valid: '+getValidPoses().length,x,y+50,16,LEFT)

    let fresh=millis()-predictionTime<1000

    if(predictions.length>0&&fresh){
        let p=predictions[0]

        let matched=
            String(p.label)===String(targetID)&&
            p.confidence>=POSE_CONFIDENCE

        handwriting(
            'Prediction: '+p.label,
            x,y+75,16,LEFT
        )

        handwriting(
            'Confidence: '+nf(p.confidence*100,1,1)+'%',
            x,y+100,16,LEFT
        )

        handwriting(
            matched?'MATCHED':'NOT MATCHED',
            x,y+135,17,LEFT
        )

    }else{
        handwriting(
            trained?'No fresh prediction':'Model not trained',
            x,y+90,16,LEFT
        )
    }
}

function drawPerspective(centerX=width/2,areaW=width){
    let vx=centerX
    let vy=height*0.36
    let left=centerX-areaW/2

    push()

    stroke(0,65)
    strokeWeight(1)

    for(let i=-2;i<=10;i++){
        line(
            vx,vy,
            left+i*areaW/8,height
        )
    }

    for(let i=1;i<=7;i++){
        let t=pow(i/7,2.2)
        let y=lerp(vy,height,t)
        let w=areaW*t

        line(vx-w/2,y,vx+w/2,y)
    }

    pop()
}

function drawHeart(x,y,s,filled=true){
    push()

    translate(x,y)
    scale(s/30)

    stroke(0)
    strokeWeight(2)

    if(filled){
        fill(0)
    }else{
        noFill()
    }

    beginShape()

    vertex(0,12)
    bezierVertex(-25,-4,-12,-20,0,-7)
    bezierVertex(12,-20,25,-4,0,12)

    endShape(CLOSE)

    pop()
}

function drawHUD(remaining){
    push()

    fill(255)
    noStroke()
    rect(0,0,width,85)

    pop()

    handwriting('TIME',width*0.12,20,17)
    handwriting(nf(ceil(remaining/1000),2),width*0.12,50,34)

    handwriting('SCORE',width/2,20,17)
    handwriting(nf(score,2),width/2,50,34)

    handwriting('LIVES',width*0.87,20,17)

    for(let i=0;i<MAX_LIVES;i++){
        drawHeart(
            width*0.87+(i-1)*32,
            50,23,i<lives
        )
    }

    inkLine(20,78,width-20,78,2)
}

function drawHome(){
    let titleSize=min(width*0.145,height*0.25)

    push()

    fill(0)
    noStroke()
    textFont(TITLE_FONT)
    textAlign(LEFT,CENTER)
    textSize(titleSize)

    text('POSE',width*0.075,height*0.25)
    text('MATCH',width*0.055,height*0.48)

    pop()

    underline(width*0.12,height*0.64,width*0.34)

    handwriting(
        'Match the pose to move on',
        width*0.29,height*0.71,
        min(28,width*0.027)
    )

    drawSketchPerson(
        width*0.77,height*0.49,
        min(width/1000,height/420)
    )

    let modelStatus=busy
        ?'PREPARING MODEL...'
        :trained
        ?'MODEL READY'
        :'TRAIN OR LOAD MODEL'

    handwriting(
        modelStatus,
        width*0.29,height*0.83,18
    )

    if(debug){
        handwriting(
            'TEST MODE ON',
            width*0.29,height*0.88,15
        )
    }
}

function drawMode(){
    heading(
        'CHOOSE YOUR MODE',
        height*0.17,
        min(58,width*0.055)
    )

    drawSketchPerson(
        width*0.27,height*0.48,height/650
    )

    drawSketchPerson(
        width*0.65,height*0.48,height/750
    )

    drawSketchPerson(
        width*0.81,height*0.48,height/750
    )

    inkLine(
        width/2,height*0.27,
        width/2,height*0.83,2
    )

    handwriting(
        'SINGLE PLAYER',
        width*0.27,height*0.85,28
    )

    handwriting(
        'TWO PLAYERS',
        width*0.73,height*0.85,28
    )
}

function drawRules(){
    heading(
        'HOW TO PLAY',
        height*0.1,
        min(60,width*0.06)
    )

    underline(width*0.35,height*0.17,width*0.3)

    handwriting(
        'Match the pose before the wall reaches you!',
        width/2,height*0.24,26
    )

    handwriting(
        '20 seconds / 3 lives',
        width/2,height*0.31,24
    )

    drawCamera(
        width*0.3,height*0.39,
        width*0.4,height*0.43
    )

    handwriting(
        'Players ready: '+getValidPoses().length+' / '+mode,
        width/2,height*0.87,20
    )

    handwriting(
        'Camera footage is temporarily used for replay',
        width/2,height*0.93,14
    )
}

function drawTraining(now){
    heading('POSE TRAINING',40,36)

    let cameraW=width*0.46
    let cameraH=height*0.55

    drawCamera(20,80,cameraW,cameraH)

    photo(
        trainingLabel,
        width*0.52,80,
        width*0.22,cameraH
    )

    let previewW=width*0.22
    let previewH=previewW*0.7

    drawMaskPreview(
        trainingLabel,
        width*0.76,
        80+(cameraH-previewH)/2,
        previewW,previewH
    )

    handwriting(
        'REFERENCE',
        width*0.63,65,15
    )

    handwriting(
        'WALL MASK',
        width*0.87,65,15
    )

    let n=getTrainingMode()

    if(
        recording&&
        !busy&&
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
            status='Adjust position: '+n+' player(s) required'
        }
    }

    if(trained&&!recording&&!busy){
        classify(n)
        drawPrediction(35,95,trainingLabel)
    }

    let count=data.filter(r=>
        r.label===trainingLabel
    ).length

    handwriting(
        trainingLabel+
        ' | '+count+
        ' samples | total '+data.length,
        width/2,height*0.77,24
    )

    handwriting(
        'Detected: '+poses.length+
        ' | Valid: '+getValidPoses().length+
        ' | Required: '+n,
        width/2,height*0.84,19
    )

    if(recording){
        fill(0)
        noStroke()
        circle(30,30,15)

        handwriting('REC',65,30,16)
    }
}

function drawCountdown(now){
    let t=now-start

    if(t<3000){
        let r=min(width,height)*0.32

        inkCircle(width/2,height/2,r,4)
        inkCircle(width/2,height/2,r*0.8,2)

        inkLine(width/2,0,width/2,height,1)
        inkLine(0,height/2,width,height/2,1)

        heading(
            String(3-floor(t/1000)),
            height/2,
            min(250,height*0.45)
        )

    }else if(t<4000){
        heading(
            'U GOT THIS!!!',
            height*0.4,
            min(95,width*0.09)
        )

        handwriting(
            names.join(' & '),
            width/2,height*0.62,
            min(55,width*0.06)
        )

        underline(
            width*0.25,height*0.53,width*0.5
        )

    }else{
        begin()
    }
}

function drawGameplay(now){
    if(!target) return

    let remaining=max(
        0,GAME_TIME-(now-start)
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

        try{
            let im=video.get()

            im.resize(320,240)
            im.filter(GRAY)

            replay.push(im)

            if(replay.length>30){
                replay.shift()
            }

        }catch(e){
            console.warn(e)
        }
    }

    let cameraW=getCameraPreviewWidth()

    let gameAreaW=width-cameraW-55
    let gameCenterX=gameAreaW/2+10

    drawPerspective(gameCenterX,gameAreaW)

    let t=constrain(
        (now-wallStart)/duration,
        0,1
    )

    let s=lerp(0.18,1,t)

    let maxW=min(
        gameAreaW*0.94,
        (height-165)*1000/700
    )

    let w=maxW*s
    let h=w*700/1000

    let cy=lerp(
        height*0.38,
        (height+70)/2,
        t
    )

    drawWall(
        target[0],
        gameCenterX-w/2,
        cy-h/2,
        w,h
    )

    drawHUD(remaining)

    handwriting(
        names.join(' & '),
        gameCenterX,100,18
    )

    handwriting(
        target[1],
        gameCenterX,height-25,26
    )

    drawLivePreview()

    let matchedRecently=history.some(r=>
        now-r.time<=MATCH_WINDOW&&
        r.label===target[0]&&
        r.confidence>=POSE_CONFIDENCE
    )

    let panelX=width-cameraW/2-20
    let panelY=125+cameraW*3/4+65

    if(panelY<height-30){
        handwriting(
            matchedRecently
                ?'POSE MATCHED!'
                :'MATCH THE POSE',
            panelX,panelY,
            min(23,cameraW*0.075)
        )
    }

    if(now<feedbackUntil){
        push()

        translate(gameCenterX,height*0.24)
        rotate(-0.1)

        fill(255)
        stroke(0)
        strokeWeight(3)

        rectMode(CENTER)
        rect(0,0,260,110)

        fill(0)
        noStroke()
        textFont(TITLE_FONT)
        textSize(75)
        textAlign(CENTER,CENTER)

        text(feedback,0,0)

        pop()
    }

    if(debug){
        drawPrediction(
            20,120,target[0]
        )

        handwriting(
            'TEST MODE: P / F',
            panelX,height-25,15
        )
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

function drawReplay(now){
    heading(
        lives===0
            ?'DEATH REPLAY'
            :highlight.length>0
            ?'HIGHLIGHT REPLAY'
            :'GAME OVER',
        45,
        min(48,width*0.05)
    )

    let i=floor(
        (now-replayStart)/160
    )

    if(i>=replay.length){
        if(now-replayStart>1500){
            screen('leaderboard')
            return
        }

    }else if(replay[i]){
        let w=min(
            width*0.7,
            height*0.65*4/3
        )

        let h=w*3/4

        let x=(width-w)/2
        let y=(height-h)/2

        push()

        translate(x+w,y)
        scale(-1,1)

        image(replay[i],0,0,w,h)

        pop()

        inkRect(x,y,w,h,5)
    }

    heading(
        'FINAL SCORE: '+score,
        height-40,34
    )
}

function drawLeaderboard(){
    heading(
        'LEADERBOARD',
        60,
        min(65,width*0.065)
    )

    underline(width*0.3,105,width*0.4)

    handwriting(
        mode===1?'SINGLE PLAYER':'TWO PLAYERS',
        width/2,140,26
    )

    let rows=getScores()
        .filter(r=>r.mode===mode)
        .sort((a,b)=>
            b.score-a.score||
            b.lives-a.lives
        )
        .slice(0,8)

    let x=width*0.2
    let w=width*0.6
    let top=180

    let rowH=min(
        55,(height-240)/8
    )

    if(rows.length===0){
        handwriting(
            'No scores yet',
            width/2,height/2,30
        )
    }

    rows.forEach((r,i)=>{
        let y=top+i*rowH

        handwriting(
            nf(i+1,2),
            x+25,y+rowH/2,24
        )

        handwriting(
            r.names,
            x+75,y+rowH/2,24,LEFT
        )

        handwriting(
            String(r.score),
            x+w-25,y+rowH/2,26
        )

        inkLine(
            x,y+rowH,
            x+w,y+rowH,1.5
        )
    })

    if(debug){
        handwriting(
            'Test mode scores are not saved',
            width/2,height-35,16
        )
    }
}

function draw(){
    drawPaper()

    let now=millis()

    if(state==='home'){
        drawHome()
    }

    if(state==='mode'){
        drawMode()
    }

    if(state==='names'){
        heading(
            'ENTER YOUR NAME',
            height*0.2,
            min(65,width*0.065)
        )

        handwriting(
            mode===1?'SINGLE PLAYER':'TWO PLAYERS',
            width/2,height*0.36,30
        )

        drawSketchPerson(
            width/2,height*0.62,height/850
        )
    }

    if(state==='rules'){
        drawRules()
    }

    if(state==='training'){
        drawTraining(now)
    }

    if(state==='countdown'){
        drawCountdown(now)
    }

    if(state==='playing'){
        drawGameplay(now)
    }

    if(state==='replay'){
        drawReplay(now)
    }

    if(state==='leaderboard'){
        drawLeaderboard()
    }

    if(status&&state!=='playing'){
        handwriting(
            status,
            width/2,height-15,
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

            status='Test mode '+(debug?'ON':'OFF')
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

    if(keyCode===ESCAPE){
        screen('home')
    }
}

function windowResized(){
    resizeCanvas(
        windowWidth,
        max(400,windowHeight-100)
    )
}
