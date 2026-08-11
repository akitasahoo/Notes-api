const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Notes data
let notes = [
    {
        id: 1,
        title: "Learn Node.js",
        content: "Learn Express.js and REST APIs"
    },
    {
        id: 2,
        title: "JavaScript",
        content: "Practice arrays, objects and functions"
    }
];

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Notes API"
    });
});

// Get all notes
app.get("/notes", (req, res) => {
    res.json(notes);
});

// Get a single note by ID
app.get("/notes/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.json(note);
});

// Create a new note
app.post("/notes", (req, res) => {
    const newNote = {
        id: notes.length + 1,
        title: req.body.title,
        content: req.body.content
    };

    notes.push(newNote);

    res.status(201).json(newNote);
});

// ⭐ PUT ROUTE GOES HERE
// Update a note
app.put("/notes/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    res.json(note);
});

// Delete a note
app.delete("/notes/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const noteIndex = notes.findIndex(note => note.id === id);

    if (noteIndex === -1) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const deletedNote = notes.splice(noteIndex, 1);

    res.json({
        message: "Note deleted successfully",
        note: deletedNote[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});