const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// ================================================
// CREATE — POST /students
// ================================================
router.post('/', async (req, res) => {
  const { name, email, age, course } = req.body;

  if (!name || !email || !age || !course) {
    return res.status(400).json({ 
      error: 'All fields required: name, email, age, course' 
    });
  }

  try {
    const student = new Student({ name, email, age, course });
    await student.save();
    res.status(201).json({ 
      message: 'Student added successfully', 
      student 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ================================================
// READ ALL — GET /students
// ================================================
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================================================
// READ ONE — GET /students/:id
// ================================================
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID format' });
  }
});

// ================================================
// UPDATE — PUT /students/:id
// ================================================
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student updated successfully', student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ================================================
// DELETE — DELETE /students/:id
// ================================================
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
const mongoose = require('mongoose');

// Blueprint for what a student document looks like
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true
  },
  age: {
    type: Number,
    required: [true, 'Age is required']
  },
  course: {
    type: String,
    required: [true, 'Course is required']
  }
}, { 
  timestamps: true  // auto adds createdAt and updatedAt
});

module.exports = mongoose.model('Student', studentSchema);