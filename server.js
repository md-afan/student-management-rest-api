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

function validateStudent(req, res, next) {

    const body = req.body;
    const allowed = ["name", "course"];

    if (!body || typeof body !== "object" ||
        Array.isArray(body)) {

        return res.status(400).json({
            message: "Send a JSON object"
        });
    }

    const keys = Object.keys(body);

    if (!keys.length ||
        keys.some(key => !allowed.includes(key))) {

        return res.status(400).json({
            message: "Only name and course are allowed"
        });
    }

    const fields = req.method === "PATCH"
        ? keys
        : allowed;

    for (const key of fields) {

        const value = body[key];

        if (typeof value !== "string" || !value.trim()) {

            return res.status(400).json({
                message: key + " must be a non-empty string"
            });
        }

        body[key] = value.trim();
    }

    next();
}

app.get("/", (req, res) => {
    res.json({
        message: "Student API is running"
    });
});


app.get("/students", (req, res) => {

    // 1. Search Logic
    const { search = "" } = req.query;

    if (typeof search !== "string") {
        return res.status(400).json({
            message: "Use search only once"
        });
    }

    const query = search.trim().toLowerCase();

    let result = students.filter(
        s => s.name.toLowerCase().includes(query)
    );


    // 2. Filtering Logic
    const { course = "" } = req.query;

    if (typeof course !== "string") {
        return res.status(400).json({
            message: "Use course only once"
        });
    }

    const selected = course.trim().toLowerCase();

    if (selected) {
        result = result.filter(
            s => s.course.toLowerCase() === selected
        );
    }


    // 3. Sorting Logic
    const {
        sort = "id",
        order = "asc"
    } = req.query;

    if (
        !["id", "name", "course"].includes(sort) ||
        !["asc", "desc"].includes(order)
    ) {
        return res.status(400).json({
            message: "Invalid sort or order"
        });
    }

    const direction = order === "asc" ? 1 : -1;

    result.sort((a, b) => {

        if (sort === "id") {
            return (a.id - b.id) * direction;
        }

        return a[sort].localeCompare(
            b[sort],
            "en",
            { sensitivity: "base" }
        ) * direction;
    });


    // 4. Final Response
    res.json(result);
});

app.get("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

app.post("/students", validateStudent, (req, res) => {

    const { name, course } = req.body;

    const student = {
        id: nextId++,
        name,
        course
    };

    students.push(student);

    res.status(201).json(student);
});

function updateStudent(req, res) {

    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    Object.assign(student, req.body);

    res.json(student);
}

app.put("/students/:id", validateStudent, updateStudent);

app.patch(
    "/students/:id",
    validateStudent,
    updateStudent
);

app.delete("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(s => s.id !== id);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});