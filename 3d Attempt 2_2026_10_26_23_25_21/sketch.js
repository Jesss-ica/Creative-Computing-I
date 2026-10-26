let leaves;
let flowers;
let size;
let atX;
let atY;
let atZ;
let flowerColor;
let colorPicker;

let leafSet;

function setup() {
  createCanvas(850, 500,WEBGL);

  //debugMode();

  noStroke()
  
  size = 50
  atX = 0
  atY = 0
  atZ = 0
  leaves = [new Leaf(atX,atY,atZ)];
  flowers = [];

  colorPicker = createColorPicker("red");
  colorPicker.position(100,100)

  // Cant be asked to get the set to work, javascript is pissing me off xoxo
  // leafSet = new Set();
}

function draw() {
  background("#87ceeb");
  // posX, posY, posZ, targetX, targetY, targetZ
  camera(atX*size,(25+(atY*size)),-500,atX*size,(25+(atY*size)),0);

  for(let i = 0; i < leaves.length; i++){
    leaves[i].drawLeaf();
  }

  for(let i = 0; i < flowers.length; i++){
    flowers[i].update();
  }
}

function keyPressed(){
  if(keyIsDown(UP_ARROW)){
    atY--;
  }else if(keyIsDown(DOWN_ARROW)){
    atY++;
  }else if(keyIsDown(LEFT_ARROW)){
    atX++;
  }else if(keyIsDown(RIGHT_ARROW)){
    atX--;
  }

  let l = new Leaf(atX,atY,atZ);
  leaves.push(l)
  
  if(keyIsDown(ENTER)){
    let f = new Flower(atX,atY,atZ, colorPicker.color())
    flowers.push(f);
  }
}

class Flower{
  constructor(x,y,z,c){
    this.x = x
    this.y = y
    this.z = z
    this.c = c

    this.t = 0
  }

  update(){
    if (this.t <= 1){
      this.t += 0.05;
    }
    this.drawFlower();
  }
  
  drawFlower(){
    let c = this.c
    push();
    translate(this.x*size,this.y*size,this.z*size - size/2)
    fill(red(c)-45,green(c)-45,blue(c)-45)
    strokeWeight(1)
    stroke(c)
    torus((size/2) * this.t)
    pop();

    
    push();
    translate(this.x*size,this.y*size,this.z*size - (size/3))
    fill(c)
    sphere((size/2) * this.t)
    pop();
  }
}

class Leaf{
  constructor(x,y,z){
    this.x = x
    this.y = y
    this.z = z
  }

  drawLeaf(){
    push();
    translate(this.x*size,this.y*size,this.z*size)
    let g;
    if(((this.x%2) + this.y)%2 == 0){ g = 230; } else { g = 215; }
    fill(0,g,0)
    strokeWeight(1)
    stroke("#30FF00")
    box(size)
    pop();
  }
}