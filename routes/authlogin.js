import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import path from 'path' //
import { fileURLToPath } from 'url';

const router = express.Router();

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);




// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        // Success: Send JSON response before redirecting
        return res.json({ success: true, redirectUrl: 'index.html' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Server error' }); // 🔹 Return JSON instead of plain text
    }
});




export default router;
