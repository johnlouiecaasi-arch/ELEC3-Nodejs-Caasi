/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N2 - Modular Calculator
Date: November 25, 2026
*/

// Formats the calculated result for display
function formatResult(operation, numbers, result) {
    switch (operation) {
        case "add":
            return `${numbers[0]} + ${numbers[1]} = ${result}`;

        case "subtract":
            return `${numbers[0]} - ${numbers[1]} = ${result}`;

        case "multiply":
            return `${numbers[0]} × ${numbers[1]} = ${result}`;

        case "divide":
            return `${numbers[0]} ÷ ${numbers[1]} = ${result}`;

        case "average":
            return `Average of ${numbers.join(", ")} = ${result}`;

        default:
            return "Error: Unknown operation.";
    }
}

// Exports the formatter function
module.exports = {
    formatResult
};
