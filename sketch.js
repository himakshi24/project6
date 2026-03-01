let capture;
let posenet;
let singlePose;
let skeleton;
let queen = null;  // crown image; null if missing or failed to load

function setup() {
    createCanvas(800, 500);
    capture = createCapture(VIDEO);
    capture.hide();
    posenet = ml5.poseNet(capture, modelLoaded);
    posenet.on('pose', receivedPoses);

    loadImage('images/crown.png', (img) => { queen = img; }, () => { queen = null; });
}

function receivedPoses(poses) {
    console.log(poses);

    if(poses.length > 0){
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;
    }

    console.log(singlePose);
}

function modelLoaded() {
    console.log('Model Loaded!');
}

function draw() {
    image(capture, 0, 0);
    fill(255, 0, 0);
    
    if(singlePose){   
        for(let i = 0; i < singlePose.keypoints.length; i++){
            let keypoint = singlePose.keypoints[i];
            ellipse(keypoint.position.x, keypoint.position.y, 10, 10);
        }
        for(let j = 0; j < skeleton.length; j++){
            let partA = skeleton[j][0];
            let partB = skeleton[j][1];
            stroke(255, 255, 255);
            strokeWeight(5);
            line(partA.position.x, partA.position.y, partB.position.x, partB.position.y);
        }

        if (queen && singlePose.rightEye) {
            let rightEye = singlePose.rightEye.position;
            image(queen, rightEye.x - 50, rightEye.y - 100, 60, 60);
        }
    }
}