"use strict";

// Student login

function initializeLogin() {
  $("dept").innerHTML = departments.map(dept =>
    `<option value="${escapeHTML(dept)}">${escapeHTML(dept)}</option>`
  ).join("");

  if (!student) {
    $("login").showModal();
  }

  updateStudent();
}

function updateStudent() {
  $("who").textContent = student
    ? "🎓 " + student.number
    : "Guest";
}

$("go").addEventListener("click", () => {
  const number = $("sn").value.trim();
  const dept = $("dept").value;

  if (!number) {
    alert("Please enter your student number.");
    return;
  }

  student = {number,dept};
  save();
  updateStudent();
  $("login").close();
  renderChips();
  renderProducts();
});

$("sn").addEventListener("keydown", event => {
  if (event.key === "Enter") $("go").click();
});

$("login").addEventListener("cancel", event => {
  if (!student) event.preventDefault();
});
