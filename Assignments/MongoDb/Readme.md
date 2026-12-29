# Assignment 2 – RESTful API with Express and MongoDB (CRUD)

REST API endpoints to create, read, update, and delete student records in MongoDB (`studentDB`).

## Setup & Run
```bash
npm install
npm start
```
Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017`.

## Endpoints
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/students` | Add a student |
| `GET` | `/students` | Get all students |
| `GET` | `/students/:id` | Get one student |
| `PUT` | `/students/:id` | Update a student |
| `DELETE` | `/students/:id` | Delete a student |

## Example Request Body (`POST` / `PUT`)
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```

## Experiment 8 – MongoDB Collection Operations (`studentDB.students`)
Run the Node.js script:
```bash
node exp8_crud.js
```

Or execute the equivalent `mongosh` commands directly:
```javascript
use studentDB

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aarav", email: "aarav@example.com", rollno: 201, age: 19 },
  { name: "Diya", email: "diya@example.com", rollno: 202, age: 21 },
  { name: "Rohan", email: "rohan@example.com", rollno: 203, age: 22 },
  { name: "Sneha", email: "sneha@example.com", rollno: 204, age: 20 },
  { name: "Kabir", email: "kabir@example.com", rollno: 205, age: 23 }
])

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } })

// 3. Update a student's age using $set
db.students.updateOne({ rollno: 201 }, { $set: { age: 21 } })

// 4. Delete one student
db.students.deleteOne({ rollno: 205 })
```
