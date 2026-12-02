
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api/students', studentRoutes);


app.get('/', (req, res) => {
    res.send('Student Management System API is Running');
});


const PORT = 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
