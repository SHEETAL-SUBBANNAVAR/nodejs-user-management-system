// /When developers build an application, they need sample data to test it. Instead of typing data manually, Faker generates it automatically.

const { faker } = require("@faker-js/faker");
const express = require("express");
const app = express();
const path = require("path");
require("dotenv").config();

const methodOverride = require("method-override");

app.use(express.static("public"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
const mysql = require("mysql2");
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
});
let getrandomuser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

let q = "insert into user2(id,username,email,password) values ?";
let data = [];
for (let i = 1; i <= 100; i++) {
  data.push(getrandomuser());
}

// try {
//   connection.query(q, [data], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }

// connection.end();
//home page
app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) FROM user2`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      const count = result[0]["COUNT(*)"];
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.render("`some error in db`");
  }
});
//dataset
app.get("/user", (req, res) => {
  let q = `select * from user2`;
  try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      res.render("show.ejs", { users });
    });
  } catch (err) {
    console.log(err);
    res.render("`some error in db`");
  }
});

//edit

app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user2 WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      console.log(result[0]);
      res.render("edit.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("`some error in db`");
  }
});
//updatedb
app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let {password:formpass , username:newusername}=req.body;
  let q = `SELECT * FROM user2 WHERE id='${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      console.log(result[0]);
      if(formpass!= user.password){
        res.send("WRONG PASSWORD")
      }else{
        let q2=`UPDATE user2 SET username='${newusername}' WHERE id='${id}'`;
        connection.query(q2,(err,result)=>{
          if (err) throw err;
          res.redirect("/user");
        })
      }
     
    });
  } catch (err) {
    console.log(err);
    res.send("`some error in db`");
  }
});

app.listen("8080", () => {
  console.log("server is stated");
});
