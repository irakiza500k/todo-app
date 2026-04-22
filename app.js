import express from "express";
import cors from "cors";
import db from "./config/db.config.js";

const app = express();

app.use(cors());
app.use(express.json());

/* REGISTER */
app.post("/register", async (req, res) => {
try {
const { username, email, password } = req.body;


await db.query(
  "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
  [username, email, password]
);

res.json({ message: "user created" });


} catch (err) {
console.log(err);
res.status(500).json({ message: "server error" });
}
});

/* LOGIN */
app.post("/login", async (req, res) => {
try {
const { email, password } = req.body;


const [rows] = await db.query(
  "SELECT * FROM users WHERE email=? AND password=?",
  [email, password]
);

if (rows.length === 0) {
  return res.status(401).json({ message: "invalid credentials" });
}

res.json(rows[0]);


} catch (err) {
console.log(err);
res.status(500).json({ message: "server error" });
}
});


/* GET TODOS */
app.get("/todos", async (req, res) => {
const [rows] = await db.query("SELECT * FROM todos");
res.json(rows);
});

/* ADD TODO */
app.post("/todos", async (req, res) => {
const { title } = req.body;

await db.query(
"INSERT INTO todos (title,completed) VALUES (?,false)",
[title]
);

res.json({ message: "todo added" });
});

/* DELETE TODO */
app.delete("/todos/:id", async (req, res) => {
await db.query("DELETE FROM todos WHERE id=?", [
req.params.id,
]);

res.json({ message: "deleted" });
});

/* UPDATE TODO */
app.put("/todos/:id", async (req, res) => {
const { completed } = req.body;

await db.query(
"UPDATE todos SET completed=? WHERE id=?",
[completed, req.params.id]
);

res.json({ message: "updated" });
});

export default app;
