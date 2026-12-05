require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const workoutRoutes = require('./routes/workoutRoutes');
const exerciseRoutes = require('./routes/exerciseRoutes');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/exercises', exerciseRoutes);

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            message: 'SpartanFit API is running',
            database: 'Connected'
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

app.use(express.static(
    path.join(__dirname, '../frontend/dist')
));

app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../frontend/dist/index.html')
    );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SpartanFit server running on port ${PORT}`);
});