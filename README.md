# Student Management REST API

A RESTful API built with Node.js and Express.js
for managing student records through CRUD operations.

## Features

- Create a student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete a student
- Basic input validation
- Error handling

## Tech Stack

- JavaScript
- Node.js
- Express.js
- Postman
- Git and GitHub

## Installation

Clone the repository.

```bash
git clone https://github.com/md-afan/student-management-rest-api.git
```

Navigate to the project.

```bash
cd student-management-rest-api
```

Install dependencies.

```bash
npm install
```

Start the server.

```bash
npm start
```

## Base URL

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students | Get all students |
| GET | /students/:id | Get a student |
| POST | /students | Create a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Sample Request

POST /students

```json
{
    "name": "Afan",
    "course": "B.Tech CSE"
}
```

## Data Storage

Student records are stored in memory.
Restarting the server resets all changes.

## Future Improvements

- MongoDB integration
- Authentication
- Search and filtering
- Pagination
- Automated testing

## Author

MD AFAN

GitHub — https://github.com/md-afan

## Version 2.0.0

### New Features

- Reusable input validation middleware
- Case-insensitive student search
- Course-based filtering
- Ascending and descending sorting
- Partial updates using PATCH
- Query parameter validation

### Query Parameters

| Parameter | Description |
|-----------|-------------|
| search | Search students by name |
| course | Filter students by course |
| sort | Sort by id, name or course |
| order | asc or desc |

### Example Requests

GET /students?search=afan

GET /students?course=B.Tech

GET /students?sort=name&order=asc

GET /students?search=a&course=B.Tech

PATCH /students/1