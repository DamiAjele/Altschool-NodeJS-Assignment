const fs = require("fs");
const path = require("path");
const http = require("http");
const {
  createItem,
  updateItem,
  getOneItem,
  getAllItems,
  deleteItem,
} = require("./handlers");

const PORT = 3000;
const HOST_NAME = "localhost";

const dbpath = path.join(__dirname, "db", "data.json");

const server = http.createServer(requestHandler);

function requestHandler(req, res) {
  //Routes
  if (req.url === "/createitem" && req.method === "POST") {
    createItem(req, res);
  } else if (req.url === "/updateitem" && req.method === "PUT") {
    updateItem(req, res);
  } else if (req.url === "/getitem" && req.method === "GET") {
    getOneItem(req, res);
  } else if (req.url === "/getallitems" && req.method === "GET") {
    getAllItems(req, res);
  } else if (req.url === "/deleteitem" && req.method === "DELETE") {
    deleteItem(req, res);
  }
}

server.listen(PORT, () => {
  db = JSON.parse(fs.readFileSync(dbpath, "utf8"));
  console.log(`Server running on http://${HOST_NAME}:${PORT}`);
});
