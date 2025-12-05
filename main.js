const students = [
  { name: "Ali", score: 95, absent: 1, grade: "A+" },
  { name: "Sara", score: 88, absent: 0, grade: "A" },
  { name: "Omar", score: 72, absent: 2, grade: "B" },
  { name: "Nada", score: 45, absent: 4, grade: "C" },
  { name: "Lina", score: 91, absent: 0, grade: "A-" },
];

// ----------------------------------------------------
// 1) حساب الإحصائيات باستخدام while loop
// ----------------------------------------------------
let i = 0;
let topStudents = 0;
let absents = 0;

while (i < students.length) {
  if (students[i].score >= 90) topStudents++;
  if (students[i].absent >= 3) absents++;
  i++;
}

document.getElementById("stats").innerHTML = `
  <p>عدد المتفوقين: <strong>${topStudents}</strong></p>
  <p>عدد الغائبين: <strong>${absents}</strong></p>
`;

// ----------------------------------------------------
// 2) تحديد حالة الحضور
// ----------------------------------------------------
function getAttendanceStatus(student) {
  if (student.score >= 90) {
    return { text: "Excellent Student", cls: "good" };
  }
  if (student.absent >= 3 || student.score < 50) {
    return { text: "Needs Track ⚠️", cls: "warn" };
  }
  return { text: "New Student 🆕", cls: "new" };
}

// ----------------------------------------------------
// 3) التقدير باستخدام switch case
// ----------------------------------------------------
function gradeLabel(grade) {
  switch (grade) {
    case "A+": return "🎉 جداً جداً ممتاز";
    case "A": return "🥇 ممتاز";
    case "A-": return "🥈 جيد جداً";
    case "B+": return "👍 جيد";
    case "B": return "🙂 مقبول";
    case "C+": return "⚠️ تحت المتوسط";
    case "C": return "❌ ضعيف";
    default: return "غير مصنف";
  }
}

// ----------------------------------------------------
// 4) عرض كل طالب داخل بطاقة باستخدام Template Literals
// ----------------------------------------------------
const container = document.getElementById("container");

for (const student of students) {
  const status = getAttendanceStatus(student);

  container.innerHTML += `
    <div class="card">
      <h2>${student.name}</h2>
      <p>الدرجة: <strong>${student.score}</strong></p>
      <p>عدد الغيابات: <strong>${student.absent}</strong></p>
      <p>التقدير: <strong>${gradeLabel(student.grade)}</strong></p>

      <span class="status ${status.cls}">
        ${status.text}
      </span>
    </div>
  `;
}