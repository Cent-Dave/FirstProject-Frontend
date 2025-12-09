const studentForm = document.getElementById("studentForm");
const studentTableBody = document.querySelector("#studentTable tbody");

// Backend API URL
const API_URL = "https://firstproject-backend-c6xg.onrender.com/api/students";

// Fetch all students and display
async function fetchStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();
  studentTableBody.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");

    const statusClass =
      student.status === "active" ? "btn-status" : "btn-status inactive";

    tr.innerHTML = `
      <td>${student.name}</td>
      <td>${student.department}</td>
      <td>${student.level}</td>
      <td>
        <button class="${statusClass}" onclick="toggleStatus('${student._id}', '${student.status}')">
          ${student.status}
        </button>
      </td>
      <td>
        <button class="action-btn btn-edit" onclick="editStudent('${student._id}')">Edit</button>
        <button class="action-btn btn-delete" onclick="deleteStudent('${student._id}')">Delete</button>
      </td>
    `;

    studentTableBody.appendChild(tr);
  });
}

// Add new student
studentForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const student = {
    name: document.getElementById("name").value,
    department: document.getElementById("department").value,
    level: Number(document.getElementById("level").value),
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  studentForm.reset();
  fetchStudents();
});

// Delete student
async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchStudents();
}

// Edit student (prompts user)
async function editStudent(id) {
  const name = prompt("New Name:");
  const department = prompt("New Department:");
  const level = prompt("New Level:");
  if (!name || !department || !level) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, department, level: Number(level) }),
  });

  fetchStudents();
}

// Toggle student status (active/inactive)
async function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === "active" ? "inactive" : "active";

  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus }),
  });

  fetchStudents();
}

// Initial fetch
fetchStudents();
