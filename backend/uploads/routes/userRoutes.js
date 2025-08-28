const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');
const db = require('../db');
require('dotenv').config();

const router = express.Router();

// multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// nodemailer setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,   // your gmail
    pass: process.env.APP_PASS // app password
  }
});

// CREATE user + send email
router.post('/register', upload.single('profilePic'), (req, res) => {
  const { name, email, phone } = req.body;
  const profilePic = req.file ? req.file.filename : null;

  const sql = "INSERT INTO users (name, email, phone, profilePic) VALUES (?,?,?,?)";
  db.query(sql, [name, email, phone, profilePic], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    // send email
    transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Registration Successful",
      html: `<h2>Hello ${name},</h2><p>✅ You have registered successfully!</p>`
    });

    res.json({ message: "User registered successfully!" });
  });
});

// READ all users
router.get('/', (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// UPDATE user
router.put('/:id', (req, res) => {
  const { name, phone } = req.body;
  db.query("UPDATE users SET name=?, phone=? WHERE id=?", 
  [name, phone, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "User updated successfully!" });
  });
});

// DELETE user
router.delete('/:id', (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "User deleted successfully!" });
  });
});

module.exports = router;
