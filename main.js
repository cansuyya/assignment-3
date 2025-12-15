// main.js
import { Student } from "./models.js";
import { fetchStudents } from "./database.js";
import {
  calculateClassAverage,
  findTopStudent,
  filterStudents
} from "./analytics.js";

console.log("Fetching data from database...");

fetchStudents((rawData) => {
  console.log("Data received!");
  console.log("");

  
  const students = rawData.map(
    s => new Student(s.id, s.name, s.courses)
  );

  
  console.log("Testing Immutability:");
  console.log(`Original ID: ${students[0].id}`);
  console.log("Attempting to change ID to 999...");

  try {
    students[0].id = 999;
  } catch (err) {
    
  }

  const success = students[0].id === 1;
  console.log(
    `Final ID: ${students[0].id} (${success ? "Success: ID did not change" : "Error: ID changed"})`
  );
  console.log("");

  console.log("--- Analytics Report ---");

  const avg101 = calculateClassAverage(students, 101);
  console.log(`Class Average for Course 101: ${avg101.toFixed(2)}`);

  const topStudent = findTopStudent(students);
  if (topStudent) {
    console.log(
      `Top Student: ${topStudent.name} (Average: ${topStudent.getAverage().toFixed(1)})`
    );
  }

  const studentsIn102 = filterStudents(
    students,
    s => s.courses.some(c => c.courseId === 102)
  );

  console.log(
    `Students in Course 102: ${studentsIn102.map(s => s.name).join(", ")}`
  );
});
