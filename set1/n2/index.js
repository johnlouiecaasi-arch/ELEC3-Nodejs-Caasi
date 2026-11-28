/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N2 - Modular Calculator
Date: November 25, 2026
*/

// Import custom modules
const operations = require("./operations");
const formatter = require("./formatter");

// Import the built-in path module
const path = require("path");

// Get the current program filename
const programName = path.basename(__filename);

// Get command-line arguments
const args = process.argv.slice(2);

// Main calculator function
function main() {
    console.log("===== MODULAR CALCULATOR =====");
    console.log("Name: John Louie C. Caasi");
    console.log("Section: IV-BSIT-A");
    console.log("================================");


    // Check if arguments were provided
    if (args.length === 0) {
        console.log("Usage: node " + programName + " <operation> <numbers>");
        console.log("Available operations:");
        console.log("add, subtract, multiply, divide, average");
        return;
    }

    // Get the selected operation
    const operation = args[0].toLowerCase();

    // Convert the remaining arguments into numbers
    const numbers = args.slice(1).map(Number);

    const validOperations = [
        "add",
        "subtract",
        "multiply",
        "divide",
        "average"
    ];

    // Check for an unknown operation
    if (!validOperations.includes(operation)) {
        console.log("Error: Unknown operation.");
        return;
    }

    // Check for invalid numbers
    if (numbers.some(number => !Number.isFinite(number))) {
        console.log("Error: Please enter valid numbers.");
        return;
    }

    // Check the required number of arguments
    if (operation === "average") {
        if (numbers.length === 0) {
            console.log("Error: Enter at least one number.");
            return;
        }
    } else {
        if (numbers.length !== 2) {
            console.log("Error: Please enter exactly two numbers.");
            return;
        }
    }

    try {
        let result;

        // Perform the selected operation
        switch (operation) {
            case "add":
                result = operations.add(numbers[0], numbers[1]);
                break;

            case "subtract":
                result = operations.subtract(numbers[0], numbers[1]);
                break;

            case "multiply":
                result = operations.multiply(numbers[0], numbers[1]);
                break;

            case "divide":
                result = operations.divide(numbers[0], numbers[1]);
                break;

            case "average":
                result = operations.average(numbers);
                break;
        }

        // Format and display the result
        console.log("Result: " +
            formatter.formatResult(operation, numbers, result));

    } catch (error) {
        console.log("Error: " + error.message);
    }
}

// Run the main function
main();
