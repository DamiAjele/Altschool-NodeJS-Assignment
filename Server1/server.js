const fs = require("fs");
const path = require("path");
const http = require("http");

const PORT = 3000;
const HOST_NAME = "localhost";

const server = http.createServer(findPage);

function findPage(req, res) {
  const requestedPath = req.url;

  // If user visits "/index.html"
  if (requestedPath === "/index.html") {
    const filePath = path.join(__dirname, "index.html");
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        return res.end("Page not found");
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }

  // If user visits any other `.html` file
  else if (requestedPath.endsWith(".html")) {
    const filePath = path.join(__dirname, requestedPath);

    // Check if file exists
    fs.access(filePath, fs.constants.F_OK, (err) => {
      // If file does not exist → show custom 404 page
      if (err) {
        const notFoundPath = path.join(__dirname, "404.html");
        fs.readFile(notFoundPath, (err, data) => {
          res.writeHead(404, { "Content-Type": "text/html" });
          return res.end(data);
        });
      }

      // If file exists (only index.html should exist)
      else {
        fs.readFile(filePath, (err, data) => {
          res.writeHead(200, { "Content-Type": "text/html" });
          res.end(data);
        });
      }
    });
  }

  // Non-HTML paths → also send 404
  else {
    const notFoundPath = path.join(__dirname, "404.html");
    fs.readFile(notFoundPath, (err, data) => {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(data);
    });
  }
}

server.listen(PORT, () => {
  console.log(`Server is running: ${HOST_NAME}:${PORT}`);
});
