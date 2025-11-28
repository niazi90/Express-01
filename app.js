const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
    res.send('<h1>Home</h1>');
});

// GET - All Users
app.get('/users', (req, res) => {
    res.json({ message: "All users" });
});

// POST - Create User
app.post('/users', (req, res) => {
    const data = req.body;  // body receive
    res.json({
        message: "User created",
        data: data
    });
});

// PUT - Update User
app.put('/users/:id', (req, res) => {
    const id = req.params.id;
    res.json({ message: `User with id ${id} updated` });
});

// DELETE - Delete User
app.delete('/users/:id', (req, res) => {
    const id = req.params.id;
    res.json({ message: `User with id ${id} deleted` });
});

// Server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
