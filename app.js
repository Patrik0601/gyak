import express from "express"
import * as db from "./data/db.js"

const PORT = 3311
const app  = express()
app.use(express.json())

app.get("/products", (req, res) => {
    const products = db.getProducts();
    res.status(200).json(products)
})

app.get("/products/:id", (req, res) => {
    const product = db.getProduct(req.params.id);
    if(!product){
        return res.status(404).json('Product not found')
    }
    res.status(200).json(product);
});

app.post("/products", (req, res) => {
    const {name, price, amount} = req.body;
    if(!name || !price || !amount){
        return res.status(400).json('Missing data')
    }
    try{
        const saved = db.saveProduct(name, price, amount);
        const product = db.getProduct(saved.lastInsertRowid);
        res.status(201).json(product);
    }
    catch(error)
    {
        res.status(400).json(error.message);
    }
});

app.put("/products/:id", (req, res) => {
    const id = req.params.id;
    const existing = db.getProduct(id);
    if(!existing){
        return res.status(404).json("Product not found");
    }
    const {name, price, amount} = req.body;
    if(!name || !price || !amount){
        return res.status(400).json('Missing data')
    }
    try{
        db.updateProduct(id, name, price, amount);
        const product = db.getProduct(id);
        res.status(200).json(product);
    }
    catch(error){
        res.status(400).json(error.message);
    }
});

app.delete("/products/:id", (req, res) => {
    const product = db.getProduct(req.params.id);
    if(!product){
        return res.status(404).json("Product not found");
    }
    db.deleteProduct(req.params.id)
    res.status(200).json('Delete successful');
});

app.listen(PORT, () => {
    console.log(`Server runs on ${PORT}`)
})