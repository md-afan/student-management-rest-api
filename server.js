const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Afan",
        course: "B.Tech"
    },
    {
        id: 2,
        name: "Rahul",
        course: "BCA"
    }
];

let nextId = 3;

app.get("/", (req, res) => {
    res.json({
        message: "Student API is running"
    });
});


app.get("/students", (req, res) => {
    res.status(200).json(students);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});