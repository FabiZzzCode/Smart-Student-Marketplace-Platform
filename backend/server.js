const express = require('express');
const db = require('./config/db');
const app = express();

app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send("CampusCart Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


