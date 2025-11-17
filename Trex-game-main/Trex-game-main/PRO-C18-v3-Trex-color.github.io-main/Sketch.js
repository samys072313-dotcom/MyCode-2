function preload(){
  trex_running=loadAnimation("trex_1.png", "trex_2.png", "trex_3.png");
  ground_img=loadImage("ground.png");
}
function setup(){
  createCanvas(windowWidth,windowHeight);
  trex=createSprite(65,630,20,20);
  anotherground=createSprite(width/2,height-30,width+100,140);
  ground=createSprite(width/2,height-30,width+100,200);
  ground.x=width/2;
  ground.addImage("moving", ground_img);
  trex.addAnimation("running", trex_running);
  anotherground.addImage("moving",ground_img);
  trex.scale=0.15;
  trex.depth=ground.depth;
  trex.depth=trex.depth+1;
}
function draw(){
  background("lightblue");
  ground.velocityX=-6;
  if (ground.x<0){
    ground.x=ground.width/2;
  }
  drawSprites();
}