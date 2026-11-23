require('dotenv').config()
const express = require("express");
const cors = require("cors");
const Note = require('./models/note')

const app = express();

app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  "https://harmonious-syrniki-cef7f1.netlify.app",
];

app.use(
  cors({
    origin: allowedOrigins,
  }),
);

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true,
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];

// GET all notes
app.get("/api/notes", (request, response) => {
  Note.find({}).then((notes) => {
    response.json(notes);
  });
});


//GET a single note by id
app.get('/api/notes/:id', (request, response) => {
  Note.findById(request.params.id).then(note => {
    response.json(note)
  })
})


// Create a new note
app.post('/api/notes', (request, response) => {
  const body = request.body

  if (!body.content) {
    return response.status(400).json({ error: 'content missing' })
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
  })

  note.save().then(savedNote => {
    response.json(savedNote)
  })
})

// Update an existing note
app.put("/api/notes/:id", (request, response) => {
  const id = request.params.id;
  const body = request.body;

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return response.status(404).end();
  }

  const updatedNote = {
    ...note,
    important: body.important,
  };

  notes = notes.map((note) => (note.id === id ? updatedNote : note));

  response.json(updatedNote);
});

// Start the server
const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
