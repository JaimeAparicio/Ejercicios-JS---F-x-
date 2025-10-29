/*     
     Ejercicio: Force object
     Fecha: 22 de sept 2025
     Autor: Jaime Steven Aparicio
*/

let force;
let mass = 30;
let aceleration = 10;

//proceso 

function calculaForce(mass, aceleration){
    return mass*aceleration;
}

force = calculaForce(mass, aceleration);

if( force >=100){
console.log("the force is high");
} 

else if( force <100){
console.log("the force is low")
}





