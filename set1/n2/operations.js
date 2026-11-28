/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N2 - Modular Calculator
Date: November 25, 2026
*/

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}

function average(numbers) {
    let total = 0;

    for (let number of numbers) {
        total += number;
    }

    return total / numbers.length;
}

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};