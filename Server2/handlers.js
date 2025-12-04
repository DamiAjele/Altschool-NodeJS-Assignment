const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "db", "data.json");

// create item from inventory
function createItem(req, res) {
  const body = [];

  req.on("data", (chunk) => {
    body.push(chunk);
  });

  req.on("end", () => {
    const parsedBody = Buffer.concat(body).toString();
    const newItem = JSON.parse(parsedBody);

    //Read the existing database
    fs.readFile(dbPath, "utf8", (err, data) => {
      if (err) {
        console.log(err);
        res.writeHead(500);
        res.end(JSON.stringify({ message: "Could not read database" }));
        return;
      }

      //Parse the data
      const itemDB = JSON.parse(data);

      // Logic to create ID
      let lastItemId = 0;
      if (itemDB.length > 0) {
        const lastItem = itemDB[itemDB.length - 1];
        lastItemId = parseInt(lastItem.id); // makes it a number
      }

      // Parse the new ID
      newItem.id = (lastItemId + 1).toString();

      //Save to db
      itemDB.push(newItem);
      fs.writeFile(dbPath, JSON.stringify(itemDB), (err) => {
        if (err) {
          console.log(err);
          res.writeHead(500);
          res.end(
            JSON.stringify({
              message: "Internal Server error. Could not save item to database",
            })
          );
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(newItem));
      });
    });
  });
}

// Update an item from inventory
function updateItem(req, res) {
  const body = [];

  req.on("data", (chunk) => {
    body.push(chunk);
  });

  req.on("end", () => {
    const parsedBody = Buffer.concat(body).toString();
    const updateItem = JSON.parse(parsedBody);

    //Read the existing database
    fs.readFile(dbPath, "utf8", (err, data) => {
      const id = req.headers.id;
      if (err) {
        console.log(err);
        res.writeHead(500);
        res.end(JSON.stringify({ message: "Could not read database" }));
        return;
      }

      //Parse the data
      const itemDB = JSON.parse(data);

      //Find the item ID in database
      const itemIndex = itemDB.findIndex((item) => {
        return item.id === id;
      });

      // Return 404 if item not found
      if (itemIndex === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Item not found" }));
        return;
      }
      // Update the item in database
      itemDB[itemIndex] = { ...itemDB[itemIndex], ...updateItem };

      //Save to DB
      fs.writeFile(dbPath, JSON.stringify(itemDB), (err) => {
        if (err) {
          console.log(err);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              message:
                "Internal Server Error. Could not update Book in database",
            })
          );
          return;
        }

        res.writeHead(200, { "content-Type": "application/json" });
        res.end(JSON.stringify(itemDB[itemIndex]));
      });
    });
  });
}

// Get one item from inventory
function getOneItem(req, res) {
  //Read Data from Database
  fs.readFile(dbPath, "utf8", (err, data) => {
    const id = req.headers.id;
    if (err) {
      console.log(err);
      res.writeHead(500);
      res.end(JSON.stringify({ message: "Could not read database" }));
      return;
    }

    //Parse the data
    const itemDB = JSON.parse(data);

    //Find the item in database
    const findItem = itemDB.find((item) => {
      return item.id === id;
    });

    // Return 404 if item not found
    if (!findItem) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Item not found",
        })
      );
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(findItem));
  });
}

//Get all items from iventory
function getAllItems(req, res) {
  fs.readFile(dbPath, "utf8", (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify("No data found"));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(data);
  });
}

// Delete an item
function deleteItem(req, res) {
  //Read Data from Database
  fs.readFile(dbPath, "utf8", (err, data) => {
    const id = req.headers.id;
    if (err) {
      console.log(err);
      res.writeHead(500);
      res.end(JSON.stringify({ message: "Could not read database" }));
      return;
    }

    //Parse the data
    const itemDB = JSON.parse(data);

    //Find the item in database
    const index = itemDB.findIndex((item) => {
      return item.id === id;
    });

    // Return 404 if item not found
    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Item not found",
        })
      );
      return;
    }

    // Delete the item
    itemDB.splice(index, 1); // Remove the item from the database

    // Update the Database
    fs.writeFile(dbPath, JSON.stringify(itemDB), (err) => {
      if (err) {
        console.log(err);
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            message:
              "Internal server error. Could not delete item from database",
          })
        );
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Item Deleted successfully",
        })
      );
    });
  });
}

module.exports = {
  createItem,
  updateItem,
  getOneItem,
  getAllItems,
  deleteItem,
};
