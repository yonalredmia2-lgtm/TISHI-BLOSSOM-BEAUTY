// Add any necessary JavaScript code here
// TISHI BLOSSOM BEAUTY - Core Functionality

document.addEventListener('DOMContentLoaded', () => {
    console.log("Tishi Blossom Beauty site loaded successfully.");

    // 1. Handle Login Form Submission
    const loginForm = document.querySelector('form[action="login.html"]');
    // Note: Adjust the selector if you add specific IDs to your forms
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Login functionality will require a backend server. This is a frontend demo!");
        });
    }

    // 2. Add to Cart Logic (For the Shop Page)
    const cartButtons = document.querySelectorAll('.btn');
    let cartCount = 0;

    cartButtons.forEach((button, index) => {
        // Only target buttons that say "Add to Cart"
        if (button.innerText === "Add to Cart") {
            button.addEventListener('click', () => {
                cartCount++;
                const flowerName = button.parentElement.querySelector('h3').innerText;
                alert(`${flowerName} has been added to your basket! Total items: ${cartCount}`);
            });
        }
    });

    // 3. Dynamic Section for the 57 Templates
    // If you want to avoid manually copy-pasting 57 times, 
    // you can use this loop to generate them automatically in the console 
    // or inject them into a specific container.
    const productGrid = document.querySelector('.product-grid');
    if (productGrid && productGrid.children.length < 5) { // Check if it's empty/low
        console.log("Tip: You can use a loop to generate your 57 flower cards dynamically.");
    }
});

// 4. Contact Form Validation
function validateContact() {
    const email = document.querySelector('input[type="email"]');
    if (email && !email.value.includes("@")) {
        alert("Please enter a valid email address.");
        return false;
    }
    return true;
}

async function registerUser() {
    const userData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };

    const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });

    const result = await response.json();
    alert(result.message || result.error);
}

const express = require('express');
const bcrypt = require('bcrypt');
const mysql = require('mysql2');
const app = express();

app.use(express.json()); // To parse JSON bodies

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'yourpassword',
    database: 'blossom_beauty'
});

// REGISTER Route
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)";
    db.query(query, [name, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: "Email already exists!" });
        res.status(201).json({ message: "Welcome to Blossom Beauty!" });
    });
});

// LOGIN Route
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
        if (results.length === 0) return res.status(404).send("User not found");

        const isMatch = await bcrypt.compare(password, results[0].password);
        if (isMatch) {
            res.send("Login Successful! Redirecting to Shop...");
        } else {
            res.status(401).send("Incorrect Password");
        }
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));

const mysql = require('CREATE TABLE users (.sql');

// 1. Configure the connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'tishi_blossom_db'
});

// 2. Open the connection
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to database: ' + err.stack);
        return;
    }
    console.log('Successfully linked JS to SQL!');
});

// 3. Run a query
connection.query(
    'SELECT * FROM users',
    (err, results) => {
        console.log(results); // This prints your database rows to the console
    }
);

const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Optional: Animate the hamburger into an 'X'
    menuToggle.classList.toggle('is-active');
});