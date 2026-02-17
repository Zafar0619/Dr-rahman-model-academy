// Mock Database for Students
const studentData = {
  202601: { name: "Ahmad Ali", class: "10th", grade: "A+", status: "Passed" },
  202602: { name: "Sara Khan", class: "9th", grade: "A", status: "Passed" },
  202603: {
    name: "Zayan Sheikh",
    class: "10th",
    grade: "B+",
    status: "Passed",
  },
};

function checkResult() {
  const roll = document.getElementById("rollNumber").value.trim();
  const display = document.getElementById("resultDisplay");

  // Clear previous result
  display.innerHTML = "";

  if (studentData[roll]) {
    const student = studentData[roll];
    display.innerHTML = `
            <div class="success-box">
                <h4>Assalamu Alaikum, ${student.name}</h4>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Grade:</strong> <span class="gold-text">${student.grade}</span></p>
                <p><strong>Status:</strong> ${student.status}</p>
            </div>
        `;
  } else {
    display.innerHTML = `<p class="error-text">Roll Number not found. Please contact the Admin office.</p>`;
  }
}
