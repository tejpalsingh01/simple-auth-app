import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import path from 'path' //
import { fileURLToPath } from 'url';

const router = express.Router();

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Register Route
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
  
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ msg: 'User already exists' });
      }
  
      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      // Create new user
      const newUser = new User({
        name,
        email,
        password: hashedPassword,
      });
  
      // Save the user to the database
      await newUser.save();
  
      // Send success response
      res.status(201).json({ msg: 'Registration successful!' });
    } catch (error) {
      console.error('Error registering user:', error);
      res.status(500).json({ msg: 'Server error' });
    }
  });






export default router;
