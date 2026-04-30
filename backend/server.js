const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "gowtham", // change if you have password
  database: "grocery_store"
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// API to save order
app.post("/place-order", (req, res) => {
  const { cart, total, payment } = req.body;

  const orderQuery = "INSERT INTO orders (total, payment_method) VALUES (?, ?)";

  db.query(orderQuery, [total, payment], (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Error saving order");
    }

    const orderId = result.insertId;

    const itemsQuery = "INSERT INTO order_items (order_id, item_name, price, quantity) VALUES ?";

    const values = cart.map(item => [
      orderId,
      item.item,
      item.price,
      item.quantity
    ]);

    db.query(itemsQuery, [values], (err) => {
      if (err) {
        console.log(err);
        return res.send("Error saving items");
      }

      res.send({ message: "Order saved successfully ✅" });
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 🚀");
});