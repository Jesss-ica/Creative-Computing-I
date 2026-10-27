const int ledPins[] = {1,2,3};

String vocabulary[] = {"_","hello", "Jessica","good","bad","beep boop","diamond","I am","tired"};

int codes[][3] = {
    {0,0,0}, // BLANK
    {1, 0, 0},  // hello
    {0, 1, 0},  // Jessica
    {0, 0, 1},   // good
    {1, 1, 0},  // bad
    {0, 1, 1}, //beep boop
    {1,0,1}, //diamond
    {1, 0, 1}, // I am
    {1, 1 ,1}, // tired

};

int sentence[] = {1,7,2,6,5,0,7,8,5};

void setup() {
}

void loop() {
    for(int i = 0; i < sizeof( sentence ); i++){
        // Modulo to ensure no out of bounds error
        say(codes[ sentence[i] ]);
        delay(1000);
        silence();
    }
}

// Sets all pins to low
void silence(){
    for(int i = 0; i <= sizeof(ledPins[0]); i++){
        int pin = ledPins[i];
        pinMode(pin, OUTPUT);
        digitalWrite(pin,LOW);
    }
}

void say(int code[]){
    for(int i = 0; i <= sizeof(code); i++){
        int pin = ledPins[i];
        pinMode(pin, OUTPUT);
        if (code[i] == 1){
            digitalWrite(pin, HIGH);
        }else{
            digitalWrite(pin,LOW);
        }
    }
}

