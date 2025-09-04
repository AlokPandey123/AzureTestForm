const express = require('express');
const router = express.Router();
const FormSubmission = require('../models/FormSubmission');

// POST: Submit form
router.post('/', async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        const formData = new FormSubmission({
            name,
            email,
            message
        });

        await formData.save();
        
        res.status(201).json({
            message: 'Form submitted successfully',
            data: formData
        });
    } catch (err) {
        next(err);
    }
});

// GET: Retrieve all submissions
router.get('/', async (req, res, next) => {
    try {
        const submissions = await FormSubmission.find().sort({ createdAt: -1 });
        res.status(200).json(submissions);
    } catch (err) {
        next(err);
    }
});

module.exports = router;