let daysworked = 30;
let valueday = 5000;
let sm = 1400000;
let Twosm = 2800000;
let Foursm = 5600000;
let transport = 114000;

let salary, health, pension, arl, retention;

// proceso
function calculateSalaryDetails() {
    salary = daysworked * valueday;
    health = salary * 0.12;
    pension = salary * 0.16;
    arl = salary * 0.012;
}

calculateSalaryDetails();

// subsidio de transporte
if (salary <= Twosm) {
    console.log("Contains transportation subsidy: " + transport);
} else {
    console.log("Does not contain transportation subsidy");
}

// retención
if (salary >= Foursm) {
    retention = salary * 0.10;
    console.log("Has a retention of: " + retention);
} else {
    retention = 0;
    console.log("Has no retention");
}

// cálculo total
let deductibleTotal = arl + pension + health + retention;
let payTotal = (salary + transport) - deductibleTotal;

// Imprimir resultado final
console.log("El pago o saldo total es de: " + payTotal);
