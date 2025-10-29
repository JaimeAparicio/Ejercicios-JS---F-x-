/*     
     Ejercicio: Calculation Force
     Fecha:  10 October 2025
     Autor: Jaime Steven Aparicio
*/

//process
let mass=3;
let appliedForce=4;

function Calculateaceleration (mass, appliedForce) {
let aceleration=mass*appliedForce
return aceleration;
}

let aceleration=Calculateaceleration(mass, appliedForce)
console.log ("the aceleration is "+aceleration)

if(aceleration>5){
  console.log("The aceleration is high");
} 

else if(aceleration>5){
       console.log("The aceleration is low");
}

