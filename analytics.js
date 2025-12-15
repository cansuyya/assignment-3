// analytics.js
export function calculateClassAverage(students, courseId) {
  const grades = students
    .map(student => {
      const course = student.courses.find(c => c.courseId === courseId);
      return course ? course.grade : null;
    })
    .filter(grade => grade !== null);

  if (grades.length === 0) return 0;

  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return total / grades.length;
}

export function findTopStudent(students) {
  if (students.length === 0) return null;

  return students.reduce((best, current) => {
    const best102 =
      best.courses.find(c => c.courseId === 102)?.grade ?? 0;

    const current102 =
      current.courses.find(c => c.courseId === 102)?.grade ?? 0;

    return current102 > best102 ? current : best;
  });
}


export function filterStudents(students, criteriaFn) {
  return students.filter(criteriaFn);
}
