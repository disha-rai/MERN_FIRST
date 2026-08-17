const express = require("express");

const app = express();
const PORT = 3000;

// Home page
app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Our Website</h1>
    <p>This is the home page.</p>
    <a href="/about">About Us</a> |
    <a href="/products">Products</a> |
    <a href="/contact">Contact</a>
  `);
});

// About Us page
app.get("/about", (req, res) => {
  res.send(`
    <h1>About Us</h1>
    <p>We are a simple company providing quality products.</p>
    <a href="/">Home</a>
  `);
});

// Products page
app.get("/products", (req, res) => {
  res.send(`
    <h1>Our Products</h1>
    <ul>
      <li>Laptop</li>
      <li>Mobile Phone</li>
      <li>Headphones</li>
    </ul>
    <a href="/">Home</a>
  `);
});

// Contact page
app.get("/contact", (req, res) => {
  res.send(`
    <h1>Contact Us</h1>
    <p>Email: example@gmail.com</p>
    <p>Phone: 9876543210</p>
    <a href="/">Home</a>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});