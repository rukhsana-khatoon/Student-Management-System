require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Student Routes
app.use('/api/students', studentRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('Student Management System API is Running');
});

const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();