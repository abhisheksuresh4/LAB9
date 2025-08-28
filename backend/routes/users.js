const express = require('express');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const { sendRegistrationEmail, sendVerificationEmail } = require('../config/email');
const { upload, handleUploadError } = require('../middleware/upload');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Register new user
router.post('/register', upload.single('profile_picture'), async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    
    // Validation
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check if email already exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Generate verification token
    const verificationToken = uuidv4();
    
    // Handle profile picture
    let profilePicturePath = null;
    if (req.file) {
      profilePicturePath = req.file.filename;
    }

    // Insert user into database
    const userId = uuidv4();
    const [result] = await pool.execute(
      'INSERT INTO users (id, name, email, phone, profile_picture, password, verification_token) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, name, email, phone, profilePicturePath, hashedPassword, verificationToken]
    );

    if (result.affectedRows > 0) {
      // Send registration confirmation email
      const emailResult = await sendRegistrationEmail(email, name);
      
      // Send verification email
      await sendVerificationEmail(email, name, verificationToken);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          id: userId,
          name,
          email,
          phone,
          profile_picture: profilePicturePath
        },
        emailSent: emailResult.success
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to register user'
      });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get all users
router.get('/', async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, phone, profile_picture, email_verified, created_at, updated_at FROM users ORDER BY created_at DESC'
    );

    // Add full URL to profile pictures
    const usersWithUrls = users.map(user => ({
      ...user,
      profile_picture: user.profile_picture 
        ? `${req.protocol}://${req.get('host')}/uploads/${user.profile_picture}`
        : null
    }));

    res.json({
      success: true,
      count: users.length,
      data: usersWithUrls
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get user by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [users] = await pool.execute(
      'SELECT id, name, email, phone, profile_picture, email_verified, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];
    user.profile_picture = user.profile_picture 
      ? `${req.protocol}://${req.get('host')}/uploads/${user.profile_picture}`
      : null;

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update user
router.put('/:id', upload.single('profile_picture'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone } = req.body;
    
    // Check if user exists
    const [existingUsers] = await pool.execute(
      'SELECT id, profile_picture FROM users WHERE id = ?',
      [id]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const existingUser = existingUsers[0];
    let profilePicturePath = existingUser.profile_picture;

    // Handle new profile picture upload
    if (req.file) {
      // Delete old profile picture if exists
      if (existingUser.profile_picture) {
        const oldPicturePath = path.join(process.env.UPLOAD_PATH || './uploads', existingUser.profile_picture);
        if (fs.existsSync(oldPicturePath)) {
          fs.unlinkSync(oldPicturePath);
        }
      }
      profilePicturePath = req.file.filename;
    }

    // Update user
    const [result] = await pool.execute(
      'UPDATE users SET name = ?, email = ?, phone = ?, profile_picture = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, email, phone, profilePicturePath, id]
    );

    if (result.affectedRows > 0) {
      res.json({
        success: true,
        message: 'User updated successfully',
        data: {
          id,
          name,
          email,
          phone,
          profile_picture: profilePicturePath
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to update user'
      });
    }
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Delete user
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user exists and get profile picture
    const [existingUsers] = await pool.execute(
      'SELECT profile_picture FROM users WHERE id = ?',
      [id]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const existingUser = existingUsers[0];

    // Delete user from database
    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ?',
      [id]
    );

    if (result.affectedRows > 0) {
      // Delete profile picture file if exists
      if (existingUser.profile_picture) {
        const picturePath = path.join(process.env.UPLOAD_PATH || './uploads', existingUser.profile_picture);
        if (fs.existsSync(picturePath)) {
          fs.unlinkSync(picturePath);
        }
      }

      res.json({
        success: true,
        message: 'User deleted successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to delete user'
      });
    }
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify email
router.post('/verify-email', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Verification token is required'
      });
    }

    // Find user with verification token
    const [users] = await pool.execute(
      'SELECT id, name, email FROM users WHERE verification_token = ? AND email_verified = FALSE',
      [token]
    );

    if (users.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token'
      });
    }

    const user = users[0];

    // Update user as verified
    const [result] = await pool.execute(
      'UPDATE users SET email_verified = TRUE, verification_token = NULL, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [user.id]
    );

    if (result.affectedRows > 0) {
      res.json({
        success: true,
        message: 'Email verified successfully',
        data: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to verify email'
      });
    }
  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Error handling for file upload
router.use(handleUploadError);

module.exports = router;
