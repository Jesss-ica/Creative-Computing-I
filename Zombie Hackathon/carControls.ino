#include <Servo.h>

int ArrowInput, MiddleInput;
int MIDDLE = 0, UP = 1, DOWN = 2, LEFT = 3, RIGHT = 4;
int pins[] = {
  2, //Middle
  3, //Up
  4, //Down
  5, //Left
  6 //Right
} ;

int level[] = {
  255, // MIDDLE
  79, // UP
  47, // DOWN
  31, //LEFT
  143 // RIGHT
};

Servo myservo1;
Servo myservo2;

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(1);
  for(int i = 0; i < sizeof(pins); i++){
    pinMode(pins[i],OUTPUT);
  }
  myservo1.attach(4);
  myservo2.attach(5);
}

void loop() {
  while(!Serial.available());
  ArrowInput = Serial.readString().toInt();

  if(ArrowInput == 79){
    myservo1.write(50);
    myservo2.write(120);
  }else if(ArrowInput == 47){
    myservo1.write(120);
    myservo2.write(50);
  }else{
    myservo1.write(90);
    myservo2.write(90);
  }
  // set(ArrowInput);
}

void set(int arr){
  for(int i = 0; i < sizeof(pins); i++){
    if(arr == level[i]){
      digitalWrite(pins[i], HIGH);
      continue;
    }
    digitalWrite(pins[i], LOW);
  }
}
