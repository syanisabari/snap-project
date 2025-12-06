let video;
let faceMesh;
let faces=[];
let triangles, uvCoords;

let currentFilter;
let filterImg;

function preload(){
  faceMesh=ml5.faceMesh({flipped : true});
  
}
function setup(){
  const canvas=createCanvas(680,480,WEBGL);
  canvas.parent("canvas-holder");

  video=createCapture(VIDEO,{flipped:true});

  video.hide();

  faceMesh.detectStart(video,gotFaces);

  triangles=faceMesh.getTriangles();
  uvCoords=faceMesh.getUVCoords();
}
function draw(){
  translate(-width/4,-height/4);
  image(video,0,0);

  if(!filterImg) return;

  if(faces.length>0){
    let face=faces[0];

    texture(filterImg);
    textureMode(NORMAL);
    noStroke();

    beginShape(TRIANGLES);
    for(let i=0;i<triangles.length;i++){
      let tri=triangles[i];
      let[a,b,c]=tri;
      
      let pointA=face.keypoints[a];
      let pointB=face.keypoints[b];
      let pointC=face.keypoints[c];
      
      let uvA=uvCoords[a];
      let uvB=uvCoords[b];
      let uvC=uvCoords[c];
      
      vertex(pointA.x,pointA.y,uvA[0],uvA[1]);
      vertex(pointB.x,pointB.y,uvB[0],uvB[1]);
      vertex(pointC.x,pointC.y,uvC[0],uvC[1]);
    }
    endShape();
 }
}

function gotFaces(results){
    faces=results
}
function capturePhoto(){
  saveCanvas("dharshini","png")
}

function selectFilter(path){
    filterImg=loadImage(path);
}

function uploadFilter(event){
    const file=event.target.files[0];
    if(file){
        filterImg=loadImage(URL.createObjectURL(file));

    }
}