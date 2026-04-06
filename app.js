const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory database
let students = [];

// Simulate async DB operation
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Add Student
 */
app.post("/students", async (req, res) => {
    try {
        const { id, name, age, course } = req.body;

        if (!id || !name || !age || !course) {
            return res.status(400).json({ message: "All fields required" });
        }

        await delay(500); // simulate DB delay

        const newStudent = { id, name, age, course };
        students.push(newStudent);

        res.status(201).json({
            message: "Student added",
            data: newStudent
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

/**
 * Get All Students
 */
app.get("/students", async (req, res) => {
    try {
        await delay(500);

        res.json({
            total: students.length,
            data: students
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

/**
 * Get Student by ID
 */
app.get("/students/:id", async (req, res) => {
    try {
        await delay(500);

        const student = students.find(s => s.id == req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});