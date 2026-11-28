
# ELEC 3 - Node.js

## Student Information

Name: John Louie C. Caasi  
Section: IV-BSIT-A  
Course: ELEC 3 - Node.js  
University: Pangasinan State University Lingayen Campus

## About the Repository

This repository contains my self-paced learning activities for ELEC 3 - Node.js. These activities demonstrate my understanding of Node.js fundamentals, modular programming, package management, file handling, and input validation.

## Set 1 - Node.js Fundamentals

| Activity | Description | Status |
|---|---|---|
| N1 - Project Setup | Node.js setup and npm package management | Completed |
| N2 - Modular Calculator | Calculator using custom modules and command-line arguments | Completed |
| N3 - File Manager | File management using fs and path modules | Completed |

## Repository Structure

```text
ELEC3-Nodejs-Caasi/
├── set1/
│   ├── n1/
│   │   ├── index.js
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   ├── N1_answers.docx
│   │   └── screenshots/
│   ├── n2/
│   │   ├── index.js
│   │   ├── formatter.js
│   │   ├── operations.js
│   │   └── screenshots/
│   └── n3/
│       ├── index.js
│       ├── files/
│       │   ├── notes.txt
│       │   ├── students.txt
│       │   └── subjects.txt
│       └── screenshots/
├── .gitignore
└── README.md
```

## Requirements

- Node.js
- npm
- Visual Studio Code or another code editor
- Git

## How to Run the Activities

Run each activity from its respective folder, starting from the repository root.

### N1 - Project Setup

```bash
cd set1/n1
npm ci
npm start
```

This activity demonstrates project initialization, package installation, and basic Node.js program execution.

### N2 - Modular Calculator

```bash
cd set1/n2
```

Basic operations:

```bash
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

### N3 - File Manager

```bash
cd set1/n3
```

File operations:

```bash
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

## Screenshots and Execution Evidence

Each activity contains a screenshots folder showing its program execution and test results.

| Activity | Screenshots |
|---|---:|
| N1 | 7 |
| N2 | 7 |
| N3 | 7 |
| Total | 21 |

## Set 2 - Node.js Activities

Set 2 activities will be added in a separate update.

## Tools and Technologies

- Node.js
- JavaScript
- npm
- Visual Studio Code
- Git and GitHub
- Windows PowerShell

## Learning Outcomes

Through these activities, I learned how to initialize a Node.js project, manage npm packages, create reusable modules, process command-line arguments, perform file operations, and handle invalid user inputs.

## Author

John Louie C. Caasi  
IV-BSIT-A  
Pangasinan State University Lingayen Campus  
Academic Year 2026-2027
