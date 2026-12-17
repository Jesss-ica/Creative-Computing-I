#include "Ultrasonic.h"

Ultrasonic ultrasonic(7);

int dataPins[] = {11,12,13};

int codes[][3] = {
	{0,0,0}, // BLANK
	{0,0,1}, // Too Close
	{0,1,1}, // Close
	{1,1,1}, // Perfect
	{1,1,0}, // Far
	{1,0,0} // Too Far
};

void setup()
{
	Serial.begin(9600);
	for(int i = 0; i <= sizeof(dataPins); i++){
		pinMode(dataPins[i], OUTPUT);
	}
}


void loop()
{
	long RangeInInches;
	long RangeInCentimeters;

	Serial.println("The distance to obstacles in front is: ");
	RangeInCentimeters = ultrasonic.MeasureInCentimeters(); // two measurements should keep an interval
	Serial.print(RangeInCentimeters);//0~400cm
	Serial.println(" cm");
	distanceLED(RangeInCentimeters);
	delay(250);
}

void distanceLED(long distance){
	int rangeIndex;
	
	rangeIndex = distanceRange(distance);
	set(codes[rangeIndex]);
}

void set(int code[]){
	for(int i = 0; i <= sizeof(dataPins); i++){
		if(code[i] == 0){
			digitalWrite(dataPins[i],LOW);
		}else{
			digitalWrite(dataPins[i],HIGH);
		}
	}
}

int distanceRange(int cm){
	if( cm <= 30 ){
		return 1;
	} else if(cm <= 50){
		return 2;
	} else if(cm <= 85){
		return 3;
	} else if(cm<=100){
		return 4;
	} else{
		return 5;
	}
}
