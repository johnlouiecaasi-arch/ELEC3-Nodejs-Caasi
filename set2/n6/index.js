/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N6 - Middleware and API Testing
Date: November 25, 2026
*/

// Import the built-in HTTP module
const http = require("http");

// Configure the server port
const PORT = 8000;

// Store student data in an array
let students = [
    {
        id: 1,
        name: "John Louie C. Caasi",
        course: "BSIT",
        section: "IV-BSIT-A"
    },
    {
        id: 2,
        name: "Juan Dela Cruz",
        course: "BSIT",
        section: "IV-BSIT-A"
    },
    {
        id: 3,
        name: "Maria Santos",
        course: "BSIT",
        section: "IV-BSIT-A"
    }
];

let nextId = 4;

// Middleware 1: Logger middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString("en-PH");

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// Middleware 2: JSON middleware
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// Function for sending JSON responses
function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data, null, 2));
}

// Function for reading the JSON request body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.setEncoding("utf8");

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                resolve(data);
            } catch (error) {
                reject(new Error("Invalid JSON data."));
            }
        });

        req.on("error", reject);
    });
}

// Function for validating student information
function isValidStudent(data) {
    return (
        data !== null &&
        typeof data === "object" &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.course === "string" &&
        data.course.trim() !== "" &&
        typeof data.section === "string" &&
        data.section.trim() !== ""
    );
}

// Function for handling API routes
async function routeHandler(req, res) {
    const method = req.method;

    try {
        const url = new URL(
            req.url,
            `http://localhost:${PORT}`
        ).pathname;

        const match = url.match(/^\/api\/students\/(\d+)$/);

        const id = match ? Number(match[1]) : null;

        // GET - Retrieve all students
        if (method === "GET" && url === "/api/students") {
            sendJSON(res, 200, students);
        }

        // GET - Retrieve a student by ID
        else if (method === "GET" && match) {
            const student = students.find(
                (student) => student.id === id
            );

            if (!student) {
                sendJSON(res, 404, {
                    message: "Student not found."
                });

                return;
            }

            sendJSON(res, 200, student);
        }

        // POST - Add a new student
        else if (method === "POST" && url === "/api/students") {
            const data = await readBody(req);

            if (!isValidStudent(data)) {
                sendJSON(res, 400, {
                    message: "Name, course, and section are required."
                });

                return;
            }

            const newStudent = {
                id: nextId++,
                name: data.name.trim(),
                course: data.course.trim(),
                section: data.section.trim()
            };

            students.push(newStudent);

            sendJSON(res, 201, {
                message: "Student added successfully.",
                student: newStudent
            });
        }

        // PUT - Update an existing student
        else if (method === "PUT" && match) {
            const data = await readBody(req);

            const studentIndex = students.findIndex(
                (student) => student.id === id
            );

            if (studentIndex === -1) {
                sendJSON(res, 404, {
                    message: "Student not found."
                });

                return;
            }

            if (!isValidStudent(data)) {
                sendJSON(res, 400, {
                    message: "Name, course, and section are required."
                });

                return;
            }

            students[studentIndex] = {
                id: id,
                name: data.name.trim(),
                course: data.course.trim(),
                section: data.section.trim()
            };

            sendJSON(res, 200, {
                message: "Student updated successfully.",
                student: students[studentIndex]
            });
        }

        // DELETE - Remove a student
        else if (method === "DELETE" && match) {
            const studentIndex = students.findIndex(
                (student) => student.id === id
            );

            if (studentIndex === -1) {
                sendJSON(res, 404, {
                    message: "Student not found."
                });

                return;
            }

            const deletedStudent = students.splice(
                studentIndex, 1
            )[0];

            sendJSON(res, 200, {
                message: "Student deleted successfully.",
                student: deletedStudent
            });
        }

        // Handle unsupported HTTP methods
        else if (url === "/api/students" || match) {
            res.setHeader(
                "Allow",
                match ? "GET, PUT, DELETE" : "GET, POST"
            );

            sendJSON(res, 405, {
                message: "Method not allowed."
            });
        }

        // Handle unknown endpoints
        else {
            sendJSON(res, 404, {
                message: "Endpoint not found."
            });
        }

    } catch (error) {
        if (error.message === "Invalid JSON data.") {
            sendJSON(res, 400, {
                message: error.message
            });
        } else {
            sendJSON(res, 500, {
                message: "Internal server error."
            });
        }
    }
}

// Store middleware functions in an array
const middlewares = [
    loggerMiddleware,
    jsonMiddleware
];

// Create the HTTP server
const server = http.createServer((req, res) => {
    let index = 0;

    // Execute each middleware in order
    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];

            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    // Start the middleware execution
    next();
});

// Start the server
server.listen(PORT, () => {
    console.log("===== STUDENT REST API WITH MIDDLEWARE =====");
    console.log("Name: John Louie C. Caasi");
    console.log("Section: IV-BSIT-A");
    console.log("============================================");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("");
    console.log("Active middleware:");
    console.log("1. Logger Middleware");
    console.log("2. JSON Middleware");
    console.log("");
    console.log("Available API endpoints:");
    console.log("GET    /api/students");
    console.log("GET    /api/students/:id");
    console.log("POST   /api/students");
    console.log("PUT    /api/students/:id");
    console.log("DELETE /api/students/:id");
    console.log("");
    console.log("===== INCOMING REQUEST LOGS =====");
});
