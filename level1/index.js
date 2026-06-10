require("dotenv").config();
const express = require("express");
const MongoClient = require("mongodb").MongoClient;

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MONGO_URI = "mongodb://admin:qwerty@localhost:27017";
const client = new MongoClient(MONGO_URI);

app.get("/getUsers", async (req, res) => {
  await client.connect(URL);
  console.log("connected successfully to database");

  const db = client.db("users-db");
  const data = await db.collection("users").find({}).toArray();

  client.close();
  res.send(data);
});

app.post("/addUser", async (req, res) => {
  const userObj = req.body;
  console.log(req.body);

  await client.connect(URL);
  console.log("connected successfully to database");

  const db = client.db("users-db");
  const data = await db.collection("users").insertOne(userObj);
  

  console.log(data);
  console.log("data inserted in db");
  client.close();
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
