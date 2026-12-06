# N5 - REST-style API

**Name:** John Louie C. Caasi

**Section:** IV-BSIT-A

**Activity:** N5 - REST-style API

**Date:** November 25, 2026

## Project Description

This project is a simple Student REST API created using
the built-in HTTP module of Node.js. It allows users to
retrieve, add, update, and delete student information.

Student records are stored in an array. No database or
external npm packages are required.

## How to Run

Open the terminal inside the set2/n5 folder and run:

    node index.js

The server will run at:

    http://localhost:8000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update an existing student |
| DELETE | /api/students/:id | Delete a student |

## Sample JSON Request

    {
        "name": "Pedro Reyes",
        "course": "BSIT",
        "section": "IV-BSIT-A"
    }

## HTTP Status Codes

- 200 OK - Successful request
- 201 Created - Student successfully added
- 400 Bad Request - Invalid or incomplete data
- 404 Not Found - Student or endpoint not found
- 405 Method Not Allowed - Unsupported HTTP method
- 500 Internal Server Error - Unexpected server error

## Technologies Used

- Node.js
- JavaScript
- Built-in HTTP module
- JSON
- Postman for API testing

## Note

All student records are stored temporarily in memory.
Changes will reset when the server is restarted.
