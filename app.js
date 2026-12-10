const express = require("express");
const { createConnection } = require("./database/database");
const bodyParser = require("body-parser");
const app = express();
app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", async (req, res) => {
  const response = await fetch("https://catfact.ninja/fact");
  const result = await response.json();
  console.log(result);
  res.render("index", { result: result.fact });
});

app.get("/cards", async (req, res) => {
  const cardresponse = await fetch(
    "https://deckofcardsapi.com/api/deck/new/draw/?count=2"
  );
  const result = await cardresponse.json();

  console.log(result.cards[0].images.svg);
  res.render("index", {
    value: result.cards[0].value,
    suit: result.cards[0].suit,
    image: result.cards[0].images.svg,
  });
});

app.get("/input", (req, res) => {
  return res.render("input");
});

app.get("/users", async (req, res) => {
  const connection = await createConnection();
  const userData = await connection.query("SELECT * FROM user");
  console.log(userData);

  res.render("index");
});

app.get("/signup", async (req, res) => {
  res.render("signup");
});

app.post("/signup", async (req, res) => {
  const formeData = req.body;
  console.log(formeData);

  res.send("signup");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`serveren kjører på port ${PORT}`);
});
