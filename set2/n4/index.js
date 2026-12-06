/*
Name: John Louie C. Caasi
Section: IV-BSIT-A
Activity: N4 - Basic HTTP Server
Date: November 25, 2026
*/

// Import the built-in HTTP module
const http = require("http");

// Configure the server port
const PORT = 8000;

// Function for creating a consistent website layout
function createPage(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background-color: #f1f5f9;
                color: #334155;
            }

            nav {
                background-color: #14243b;
                padding: 20px 8%;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
            }

            .logo {
                color: white;
                font-size: 22px;
                font-weight: bold;
            }

            nav a {
                color: white;
                text-decoration: none;
                margin-left: 25px;
            }

            nav a:hover {
                color: #38bdf8;
            }

            .container {
                max-width: 850px;
                margin: 80px auto;
                padding: 50px 30px;
                background-color: white;
                border-radius: 12px;
                text-align: center;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
            }

            h1 {
                color: #14243b;
                font-size: 36px;
                margin-bottom: 20px;
            }

            p {
                font-size: 18px;
                line-height: 1.8;
            }

            .error {
                color: #dc2626;
            }

            .button {
                display: inline-block;
                background-color: #14243b;
                color: white;
                padding: 12px 25px;
                border-radius: 6px;
                text-decoration: none;
                margin-top: 20px;
            }

            .button:hover {
                background-color: #2563eb;
            }

            footer {
                text-align: center;
                padding: 25px;
                color: #64748b;
                font-size: 14px;
            }
        </style>
    </head>

    <body>

        <nav>
            <div class="logo">MY WEBSITE</div>

            <div>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </div>
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            <p>John Louie C. Caasi | IV-BSIT-A</p>
            N4 - Basic HTTP Server | 2026
        </footer>

    </body>
    </html>
    `;
}

// Create the HTTP server
const server = http.createServer((req, res) => {

    // Get the requested URL path
    const route = new URL(
        req.url,
        `http://localhost:${PORT}`
    ).pathname;

    // Home page
    if (route === "/") {

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(createPage("Home", `
            <h1>Welcome to My Website!</h1>

            <p>My name is <strong>John Louie C. Caasi</strong>.</p>

            <p>Section: IV-BSIT-A</p>

            <p>
                This website is created using the built-in
                HTTP module of Node.js.
            </p>

            <a href="/about" class="button">Learn More</a>
        `));
    }

    // About page
    else if (route === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(createPage("About", `
            <h1>About Me</h1>

            <p>
                I am a fourth-year Bachelor of Science in
                Information Technology student at
                Pangasinan State University.
            </p>

            <p>
                I am interested in computer networking,
                technology, and solving technical problems.
            </p>

            <p>
                This website demonstrates how Node.js handles
                HTTP requests, responses, and URL routing.
            </p>

            <a href="/" class="button">Back to Home</a>
        `));
    }

    // Contact page
    else if (route === "/contact") {

        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(createPage("Contact", `
            <h1>Contact Me</h1>

            <p><strong>Name:</strong> John Louie C. Caasi</p>

            <p><strong>Section:</strong> IV-BSIT-A</p>

            <p>
                <strong>School:</strong>
                Pangasinan State University
            </p>

            <p>Thank you for visiting my website!</p>

            <a href="/" class="button">Back to Home</a>
        `));
    }

    // Handle unknown URLs
    else {

        res.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(createPage("404 - Page not found", `
            <h1 class="error">404 - Page not found</h1>

            <p>
                Sorry, the page you are looking for does not exist.
            </p>

            <p>
                Please check the URL or return to the Home page.
            </p>

            <a href="/" class="button">Back to Home</a>
        `));
    }
});

// Start the HTTP server
server.listen(PORT, () => {
    console.log("===== NODE.JS HTTP SERVER =====");
    console.log("Name: John Louie C. Caasi");
    console.log("Section: IV-BSIT-A");
    console.log("===============================");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("");
    console.log("Available routes:");
    console.log(`Home:    http://localhost:${PORT}/`);
    console.log(`About:   http://localhost:${PORT}/about`);
    console.log(`Contact: http://localhost:${PORT}/contact`);
    console.log(`404:     http://localhost:${PORT}/unknown`);
    console.log("");
    console.log("Press Ctrl + C to stop the server.");
});
