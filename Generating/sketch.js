let colorRing;
let tooltip;
let isPlaying;
let inputBox;
let button;
let screenWidth;
let screenHeight;

function setup() { 
  screenWidth = 700;
  screenHeight = 400;
  createCanvas(screenWidth, screenHeight);
  
  colorRing = new ColorRing(25, 5, 0.1);
  tooltip = new Tooltip(650, ToolTipsList);
  isPlaying = false;
  
  inputBox = createInput("Input");
  inputBox.position(220,200);

  button = createButton("Enter");
  button.position(400,200);
  button.mousePressed(enter);
}

function keyPressed(){
  if(keyCode == 13){
    enter();
  }

  if(keyIsDown(LEFT_ARROW)){
    colorRing.speed -= 0.01;
  }

  if(keyIsDown(RIGHT_ARROW)){
    colorRing.speed += 0.01;
  }

  if(keyIsDown(UP_ARROW)){
    colorRing.ChangeColor(0.1);
  }
  
  if(keyIsDown(DOWN_ARROW)){
    colorRing.ChangeColor(-0.1);
  }
}

function enter(){
  inputBox.remove();
  button.remove();
  isPlaying = true;
}

function draw() {
  background(16,16,43);

  if (isPlaying != true){
    WriteMainText("Welcome to DmndAI",100,43);
    WriteMainText("I'm here to generate anything!", 130 ,30)
  }
  else{
    WriteMainText("GENERATNG...",100,43);
    WriteMainText("This may take a while", 130 ,30);
    
    colorRing.Update();
    tooltip.Update();
  }
}

function WriteMainText(s,posY,size){
  fill("white");
  stroke(17,17,250,200);
  strokeWeight(3);
  textSize(size);

  let tw = textWidth(s);

  // Yes, Im aware there is text align function
  // No, I am not changing my code
  // Plus this works sooooo...
  text(s,(screenWidth-tw)/2,posY);
}

// =========================== Tooltip

class Tooltip{
  constructor(upTime, tooltips){
    this.upTime = upTime;
    this.time = 1;
    this.ttIndex = 0;

    this.tooltipsList = tooltips;
  }

  Update(){
    this.time = (this.time + 1) % this.upTime;
    if(this.time == 0){
      this.ttIndex += 1
    }
    if(this.ttIndex >= this.tooltipsList.length){ return; }
    this.DrawTooltip(this.tooltipsList[this.ttIndex]);
  }

  
  
  DrawTooltip(s){
    if(this.ttIndex == 0){ return }
    stroke(0,0,0);
    strokeWeight(1);
    fill(55,55,77,150);
    rect(screenWidth*0.15, screenHeight * 0.65, screenWidth*0.7, screenHeight * 0.3)

    
    strokeWeight(0);
    textSize(15);
    fill("white");
    textWrap(WORD);
    text(s,
         screenWidth*0.15 + 10, screenHeight * 0.65 + 10, screenWidth*0.7 - 10);
  }
}

// =========================== Color Ring

class ColorRing{
  constructor(radius, steps, speed){
    this.radius = radius;
    this.steps = steps;
    this.time = 0;
    this.speed = speed;

    this.colorT = 0;
    this.colorA = color(17,17,250);
    this.colorB = color(117,35,35);
  }

  Update(){
    this.time += this.speed
    this.DrawCircle(screenWidth/2,screenHeight/2,10,this.time)
  }

  ChangeColor(i){
    this.colorT += i
  }
  
  DrawCircle(posX,posY,size,t){
    let r = this.radius;
    let steps = this.steps;

    let jump = (PI) / steps;

    let colorL = lerpColor(this.colorA,this.colorB,this.colorT);
    let clR = red(colorL), clG = green(colorL), clB = blue(colorL)
    
    strokeWeight(0);
    
    for(let i = 0; i < steps; i++){
      // Circumfrance Point Calculation by Paul Dixon (2009)
      // at https://stackoverflow.com/questions/839899/how-do-i-calculate-a-point-on-a-circle-s-circumference
      let a = (jump * i) + t;
      let x = (r * cos(a)) + posX;
      let y = (r * sin(a)) + posY;

      fill(clR, clG, clB, (255/steps)*(i+1));
      circle(x,y, size );
    }
    
  }
}
  