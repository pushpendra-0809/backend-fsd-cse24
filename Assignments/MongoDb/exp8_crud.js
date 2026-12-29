// Experiment 8: MongoDB CRUD operations on studentDB.students
// 1. Insert 5 student records
// 2. Find all students older than 20
// 3. Update a student's age using $set
// 4. Delete one student

const mongoose = require('mongoose');

async function run() {
  await mongoose.connect('mongodb://127.0.0.1:27017/studentDB');
  console.log('Connected to studentDB');

  const studentsCollection = mongoose.connection.db.collection('students');

  // 1. Insert 5 student records
  const sampleStudents = [
    { name: 'Aarav', email: 'aarav@example.com', rollno: 201, age: 19 },
    { name: 'Diya', email: 'diya@example.com', rollno: 202, age: 21 },
    { name: 'Rohan', email: 'rohan@example.com', rollno: 203, age: 22 },
    { name: 'Sneha', email: 'sneha@example.com', rollno: 204, age: 20 },
    { name: 'Kabir', email: 'kabir@example.com', rollno: 205, age: 23 }
  ];

  const insertResult = await studentsCollection.insertMany(sampleStudents);
  console.log(`\n1. Inserted ${insertResult.insertedCount} student records.`);

  // 2. Find all students older than 20
  const olderThan20 = await studentsCollection.find({ age: { $gt: 20 } }).toArray();
  console.log('\n2. Students older than 20:');
  console.log(olderThan20);

  // 3. Update a student's age using $set
  const updateResult = await studentsCollection.updateOne(
    { rollno: 201 },
    { $set: { age: 21 } }
  );
  console.log(`\n3. Updated Aarav's age using $set (modifiedCount: ${updateResult.modifiedCount})`);

  // 4. Delete one student
  const deleteResult = await studentsCollection.deleteOne({ rollno: 205 });
  console.log(`\n4. Deleted Kabir (deletedCount: ${deleteResult.deletedCount})`);

  await mongoose.disconnect();
  console.log('\nDisconnected from studentDB');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
