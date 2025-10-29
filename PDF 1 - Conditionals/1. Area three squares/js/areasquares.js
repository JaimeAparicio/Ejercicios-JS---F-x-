/*     
     Ejercicio: area the three cuadres
     Fecha: 22 de sept 2025
     Autor: Jaime Steve Aparicio Godoy
*/

let sideOne = 5;
let sideTwo = 9;
let sideThree = 3;

//proceso
function compareSquares(sideOne, sideTwo, sideThree) {
let squareOne = sideOne*sideOne;
let squareTwo = sideTwo*sideTwo;
let squareThree = sideThree*sideThree;

console.log("squareOne is :" +squareOne)
console.log("squareTwo is :" +squareTwo)
console.log("squareThree is :" +squareThree)


if(squareOne === squareTwo && squareOne === squareThree ) {
        console.log("are equal" );
} else {
        console.log("the square is not equal")
}
}
compareSquares(sideOne,sideTwo,sideThree)

