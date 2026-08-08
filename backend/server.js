const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req,res) => res.json({message:"ShopEasy API is running"}));

app.get("/api/products", async (req,res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({message:"Failed to fetch products"});
  }
});

app.get("/api/products/:id", async (req,res) => {
  try {
    const result = await pool.query("SELECT * FROM products WHERE id=$1",[req.params.id]);
    if (!result.rows.length) return res.status(404).json({message:"Product not found"});
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({message:"Failed to fetch product"});
  }
});

app.get("/api/categories", async (req,res) => {
  try {
    const result = await pool.query("SELECT DISTINCT category FROM products ORDER BY category");
    res.json(["All",...result.rows.map(r=>r.category)]);
  } catch (err) {
    res.status(500).json({message:"Failed to fetch categories"});
  }
});

app.post("/api/products", async (req,res) => {
  const {name,price,category,image,description}=req.body;
  if (!name || price===undefined || !category)
    return res.status(400).json({message:"name, price and category are required"});
  try {
    const result=await pool.query(
      "INSERT INTO products(name,price,category,image,description) VALUES($1,$2,$3,$4,$5) RETURNING *",
      [name,price,category,image||"",description||""]
    );
    res.status(201).json(result.rows[0]);
  } catch(err) {
    console.error(err);
    res.status(500).json({message:"Failed to add product"});
  }
});

app.put("/api/products/:id", async (req,res) => {
  const {name,price,category,image,description}=req.body;
  try {
    const result=await pool.query(
      "UPDATE products SET name=$1,price=$2,category=$3,image=$4,description=$5 WHERE id=$6 RETURNING *",
      [name,price,category,image||"",description||"",req.params.id]
    );
    if(!result.rows.length) return res.status(404).json({message:"Product not found"});
    res.json(result.rows[0]);
  } catch(err) {
    console.error(err);
    res.status(500).json({message:"Failed to update product"});
  }
});

app.delete("/api/products/:id", async (req,res) => {
  try {
    const result=await pool.query("DELETE FROM products WHERE id=$1 RETURNING *",[req.params.id]);
    if(!result.rows.length) return res.status(404).json({message:"Product not found"});
    res.json({message:"Product deleted",product:result.rows[0]});
  } catch(err) {
    console.error(err);
    res.status(500).json({message:"Failed to delete product"});
  }
});

app.listen(PORT, async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");
    console.log(`Server running on http://localhost:${PORT}`);
  } catch(err) {
    console.error("Could not connect to PostgreSQL. Check backend/.env and PostgreSQL.");
    console.error(err.message);
  }
});
