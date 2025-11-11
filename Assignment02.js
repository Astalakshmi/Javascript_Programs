//project- The "Virtual Pet" Simulator

//Part 1: The Pet (Objects)
const pet={
    name:"Rex",
    happiness:50,
    hunger:50,
    isAwake:true
   };

//Part 2: The Actions (Functions)
function feed(petObject){
    petObject.hunger -= 10;
    petObject.happiness +=5;
    return `${petObject.name} is eating. Hunger down, happiness up!`;
    
}
function play(petObject){
    petObject.happiness +=10;
    petObject.hunger +=5;
    return `You are playing with ${petObject.name}. It seems happy!`
}
function gotToSleep(petObject){
    petObject.isAwake = false;
    return `${petObject.name} is now sleeping.`;    

}
console.log("\n",feed(pet),"\n",play(pet),"\n",gotToSleep(pet),"\n");
//Part 3: The Simulation(Loops & if conditions)

for(let i=1;i<=5;i++){
    console.log(`--- Hour ${i} ---\n`);
    if(pet.hunger>=60){
        console.log(feed(pet));
    }
    else if(pet.happiness <=50){
        console.log(play(pet));
    }
    pet.happiness -=2;
    pet.hunger +=2;
}
console.log(`The day is over! ${pet.name}'s final Status:`);
console.log(`Hunger: ${pet.hunger} values and Happiness: ${pet.happiness} values.\n`);
console.log(`-----Extra Part-Using While loop--------\n`);

//Extra Part:
while(pet.happiness>0 && pet.hunger<100){
    console.log(play(pet));
    pet.happiness -=15;
    pet.hunger +=10;
}

console.log(`\n The day is over! ${pet.name}'s final Status:`);
console.log(`Hunger: ${pet.hunger} values and Happiness: ${pet.happiness} values.`);