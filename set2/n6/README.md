
# N6 - Middleware and API Testing

**Name:** John Louie C. Caasi

**Section:** IV-BSIT-A

**Activity:** N6 - Middleware and API Testing

**Date:** November 25, 2026

## Project Description

This project is an improved version of the N5 Student
REST API. It uses custom middleware functions to log
incoming requests and automatically set JSON response
headers.

## How to Run

Open the terminal inside the set2/n6 folder.

Run the following command:

    node index.js

Server URL:

    http://localhost:8000

## Middleware Functions

### Logger Middleware

Displays the HTTP method, URL, date, and time of
every incoming request in the terminal.

### JSON Middleware

Automatically sets the Content-Type header to
application/json for all API responses.

Both middleware functions call next() to continue
processing the request.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Sample JSON Request

    {
        "name": "Pedro Reyes",
        "course": "BSIT",
        "section": "IV-BSIT-A"
    }

## Technologies Used

- Node.js
- JavaScript
- Built-in HTTP module
- JSON
- Custom middleware
- Postman for API testing

## Note

Student data is stored temporarily in an array.
All changes reset when the server is restarted.
