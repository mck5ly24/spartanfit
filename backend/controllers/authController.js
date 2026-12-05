const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || typeof password !== 'string' ||
            password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: 'Name, email and a valid password are required'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.createUser(
            name.trim(),
            normalizedEmail,
            passwordHash
        );

        res.status(201).json({
            message: 'Account created successfully',
            user
        });

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        res.status(500).json({
            message: 'Registration failed'
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '24h', algorithm: 'HS256' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: 'Login failed'
        });
    }
}

module.exports = { register, login };