# ELEC 3 - Node.js

## Student Information

Name: John Louie C. Caasi  
Section: IV-BSIT-A  
Course: ELEC 3 - Node.js  
University: Pangasinan State University Lingayen Campus

## About the Repository

This repository contains my self-paced learning activities for ELEC 3 - Node.js, covering Set 1 and Set 2. These activities demonstrate Node.js fundamentals, package management, modular programming, file handling, HTTP servers, REST APIs, middleware, and API testing.

## Set 1 - Node.js Fundamentals

| Activity | Description | Status |
|---|---|---|
| [N1 - Project Setup](set1/n1) | Node.js setup and npm package management | Completed |
| [N2 - Modular Calculator](set1/n2) | Calculator using custom modules and command-line arguments | Completed |
| [N3 - File Manager](set1/n3) | File management using fs and path modules | Completed |

## Set 2 - Node.js Activities

| Activity | Description | Status |
|---|---|---|
| [N4 - Basic HTTP Server](set2/n4) | HTTP server with page routing and error handling | Completed |
| [N5 - REST-style API](set2/n5) | Student REST API with CRUD operations | Completed |
| [N6 - Middleware and API Testing](set2/n6) | Custom middleware, request logging, JSON responses, and API testing | Completed |

## Repository Structure

```text
ELEC3-Nodejs-Caasi/
|-- set1/
|   |-- n1/
|   |   |-- index.js
|   |   |-- package.json
|   |   |-- package-lock.json
|   |   |-- N1_answers.docx
|   |   `-- screenshots/
|   |-- n2/
|   |   |-- index.js
|   |   |-- formatter.js
|   |   |-- operations.js
|   |   `-- screenshots/
|   `-- n3/
|       |-- index.js
|       |-- files/
|       |   |-- notes.txt
|       |   |-- students.txt
|       |   `-- subjects.txt
|       `-- screenshots/
|-- set2/
|   |-- n4/
|   |   |-- index.js
|   |   `-- screenshots/
|   |-- n5/
|   |   |-- index.js
|   |   |-- README.md
|   |   `-- screenshots/
|   `-- n6/
|       |-- index.js
|       |-- README.md
|       |-- N6_answer.docx
|       `-- screenshots/
|-- .gitignore
`-- README.md
```

## Requirements

- Node.js and npm
- Visual Studio Code or another code editor
- Git
- Web browser
- Postman or Thunder Client

## How to Run the Activities

Start each activity from the repository root. Stop any running server with Ctrl+C before starting another server. Return to the repository root using `cd ../..` after each activity.

### N1 - Project Setup

```bash
cd set1/n1
npm ci
npm start
```

This activity demonstrates project initialization, package installation, and basic Node.js program execution.

Written answers: [N1_answers.docx](set1/n1/N1_answers.docx)

![N1 Project Setup](set1/n1/screenshots/n1-06-npm-start-output.png)

### N2 - Modular Calculator

```bash
cd set1/n2
node index.js add 10 5
node index.js subtract 10 5
node index.js multiply 10 5
node index.js divide 10 5
node index.js average 10 20 30
```

Error handling:

```bash
node index.js divide 10 0
node index.js hello 10 5
```

This activity demonstrates modular programming, command-line arguments, mathematical operations, and input validation.

![N2 Modular Calculator](set1/n2/screenshots/n2-01-addition.png)

### N3 - File Manager

```bash
cd set1/n3
node index.js create test_n3.txt "Hello World"
node index.js read test_n3.txt
node index.js update test_n3.txt "Updated content"
node index.js list
node index.js delete test_n3.txt
```

Use an unused filename when testing file creation.

Error handling:

```bash
node index.js read test_n3.txt
node index.js delete test_n3.txt
node index.js create test.pdf "Hello"
node index.js create test_n3.txt
node index.js hello
```

This activity demonstrates file creation, reading, updating, deleting, listing, and error handling using the built-in fs and path modules.

![N3 File Manager](set1/n3/screenshots/n3-05-list-files.png)

### N4 - Basic HTTP Server

```bash
cd set2/n4
node index.js
```

Open the following URLs in a web browser:

| URL | Description | Status Code |
|---|---|---|
| http://localhost:8000/ | Home page | 200 |
| http://localhost:8000/about | About page | 200 |
| http://localhost:8000/contact | Contact page | 200 |
| http://localhost:8000/invalid | Page not found | 404 |

This activity demonstrates how to create a basic HTTP server using the built-in http module, handle different routes, and return appropriate HTTP status codes.

![N4 Basic HTTP Server](set2/n4/screenshots/n4-01-home-page.png)

### N5 - REST-style API

```bash
cd set2/n5
node index.js
```

Base URL: `http://localhost:8000`

Test the following endpoints using Postman or Thunder Client.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| GET | /api/students/1 | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/1 | Update an existing student |
| DELETE | /api/students/1 | Delete an existing student |

Sample JSON request body for POST and PUT:

```json
{
  "name": "Juan Dela Cruz",
  "course": "BSIT",
  "section": "IV-BSIT-A"
}
```

For POST and PUT requests, select Body, raw, and JSON in Postman. Use an existing student ID for GET, PUT, and DELETE requests targeting a specific student. Use a nonexistent ID to test the 404 response.

This activity demonstrates REST API development, CRUD operations, JSON responses, input validation, and HTTP status codes. Student records are stored in memory and reset when the server restarts.

Additional documentation: [N5 README](set2/n5/README.md)

![N5 REST API](set2/n5/screenshots/n5-01-get-all-students.png)

### N6 - Middleware and API Testing

```bash
cd set2/n6
node index.js
```

Base URL: `http://localhost:8000`

Test the following endpoints using Postman or Thunder Client.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| GET | /api/students/1 | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/1 | Update an existing student |
| DELETE | /api/students/1 | Delete an existing student |

Sample JSON request body for POST and PUT:

```json
{
  "name": "Juan Dela Cruz",
  "course": "BSIT",
  "section": "IV-BSIT-A"
}
```

Use the same testing procedure as N5. Observe the terminal logs after sending each request and check the response Content-Type header in Postman.

Middleware functions:

- Logger Middleware - Records the HTTP method, request URL, date, and time of every incoming request.
- JSON Middleware - Sets the Content-Type header to application/json.
- Both middleware functions use next() to pass control to the next step in the request-response cycle.

This activity demonstrates custom middleware, request logging, JSON response handling, REST API routing, and API testing using Postman. Student records are stored in memory and reset when the server restarts.

Additional documentation: [N6 README](set2/n6/README.md)

Written answers: [N6_answer.docx](set2/n6/N6_answer.docx)

![N6 Middleware Logger](set2/n6/screenshots/n6-06-middleware-logger.png)

## Important Notes

- N4, N5, and N6 use port 8000. Run only one of these servers at a time.
- The node_modules folder is excluded from the repository using .gitignore.
- Run npm ci inside the N1 folder to install the required dependencies.

## Screenshots and Execution Evidence

Each activity contains a screenshots folder showing its program execution and test results.

| Set | Activity | Screenshots |
|---|---|---:|
| Set 1 | [N1](set1/n1/screenshots) | 7 |
| Set 1 | [N2](set1/n2/screenshots) | 7 |
| Set 1 | [N3](set1/n3/screenshots) | 7 |
| Set 2 | [N4](set2/n4/screenshots) | 5 |
| Set 2 | [N5](set2/n5/screenshots) | 7 |
| Set 2 | [N6](set2/n6/screenshots) | 6 |
| | Set 1 Total | 21 |
| | Set 2 Total | 18 |
| | Overall Total | 39 |

## Tools and Technologies

- Node.js
- JavaScript
- npm
- Visual Studio Code
- Git and GitHub
- Windows PowerShell
- Postman
- Web browser

## Learning Outcomes

Through these activities, I learned how to initialize a Node.js project, manage npm packages, create reusable modules, process command-line arguments, perform file operations, and handle invalid user inputs.

I also learned how to create HTTP servers, handle different routes, develop REST APIs with CRUD operations, implement custom middleware, and test API endpoints using Postman.

These activities helped me improve my understanding of backend development and the HTTP request-response cycle.

## Author

John Louie C. Caasi  
IV-BSIT-A  
Pangasinan State University Lingayen Campus  
Academic Year 2026-2027
