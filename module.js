// built-in-modules.js

const http = require("http");
const fs = require("fs");
const path = require("path");

// Create file path
const filePath = path.join(__dirname, "message.txt");

// Write to file using fs
fs.writeFileSync(filePath, "Hello, this is a Node.js file!");

// Create HTTP server
const server = http.createServer((req, res) => {

    // Read file content
    const data = fs.readFileSync(filePath, "utf-8");

    // Send response
    // res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(data);
});

// Start server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});