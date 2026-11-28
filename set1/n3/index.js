/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N3 - File Manager with fs and path
Date: November 25, 2026
*/

// Import built-in Node.js modules
const fs = require("fs");
const path = require("path");

// Set the folder where text files will be stored
const filesFolder = path.join(__dirname, "files");

// Create the folder if it does not exist
if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

// Creates a new text file with content
function createFile(fileName, content) {
    const filePath = path.join(filesFolder, fileName);

    if (fs.existsSync(filePath)) {
        console.log("Error: File already exists.");
        return;
    }

    fs.writeFileSync(filePath, content, "utf8");

    console.log("File created successfully: " + fileName);
}

// Reads and displays the contents of a text file
function readFile(fileName) {
    const filePath = path.join(filesFolder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    const content = fs.readFileSync(filePath, "utf8");

    console.log("File name: " + fileName);
    console.log("File content:");
    console.log(content);
}

// Updates a text file by appending new content
function updateFile(fileName, content) {
    const filePath = path.join(filesFolder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    fs.appendFileSync(filePath, "\n" + content, "utf8");

    console.log("File updated successfully: " + fileName);
}

// Deletes an existing text file
function deleteFile(fileName) {
    const filePath = path.join(filesFolder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
        return;
    }

    fs.unlinkSync(filePath);

    console.log("File deleted successfully: " + fileName);
}

// Lists all files and their information
function listFiles() {
    const files = fs.readdirSync(filesFolder);

    if (files.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("===== LIST OF FILES =====");

    for (let file of files) {
        const filePath = path.join(filesFolder, file);

        // Skip directories and symbolic links
        if (!fs.lstatSync(filePath).isFile()) {
            continue;
        }

        const fileName = path.basename(filePath);
        const extension = path.extname(filePath);
        const content = fs.readFileSync(filePath, "utf8");

        console.log("Full path: " + filePath);
        console.log("File name: " + fileName);
        console.log("Extension: " + extension);
        console.log("Contents:");
        console.log(content);
        console.log("------------------------------");
    }
}

// Get command-line arguments
const args = process.argv.slice(2);

const command = (args[0] || "").toLowerCase();
const fileName = args[1];
const content = args.slice(2).join(" ");

// Validates the text filename
function isValidFileName(fileName) {
    if (!fileName) {
        return false;
    }

    return /^[a-zA-Z0-9_-]+\.txt$/i.test(fileName);
}

// Displays the available commands
function showHelp() {
    console.log("Available commands:");
    console.log('node index.js create <filename> "content"');
    console.log("node index.js read <filename>");
    console.log('node index.js update <filename> "content"');
    console.log("node index.js delete <filename>");
    console.log("node index.js list");
}

// Main function of the file manager
function main() {
    console.log("===== FILE MANAGER =====");
    console.log("Name: John Louie C. Caasi");
    console.log("Section: IV-BSIT-A");
    console.log("========================");

    // Display instructions if no command is entered
    if (!command) {
        showHelp();
        return;
    }

    const validCommands = [
        "create",
        "read",
        "update",
        "delete",
        "list"
    ];

    // Check for an unknown command
    if (!validCommands.includes(command)) {
        console.log("Error: Unknown command.");
        showHelp();
        return;
    }

    // Validate filename except for the list command
    if (command !== "list") {
        if (!isValidFileName(fileName)) {
            console.log("Error: Please enter a valid .txt filename.");
            return;
        }
    }

    // Check if content is provided
    if (command === "create" || command === "update") {
        if (content.trim() === "") {
            console.log("Error: Please provide file content.");
            return;
        }
    }

    // Execute the selected file operation
    try {
        // Prevent operations on directories or symbolic links
        if (command !== "list") {
            const filePath = path.join(filesFolder, fileName);

            if (fs.existsSync(filePath) &&
                !fs.lstatSync(filePath).isFile()) {
                console.log("Error: Invalid file.");
                return;
            }
        }

        switch (command) {
            case "create":
                createFile(fileName, content);
                break;

            case "read":
                readFile(fileName);
                break;

            case "update":
                updateFile(fileName, content);
                break;

            case "delete":
                deleteFile(fileName);
                break;

            case "list":
                listFiles();
                break;
        }
    } catch (error) {
        console.log("Error: " + error.message);
    }
}

// Run the main function
main();
