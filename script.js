const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = t.done ? "done" : "";
    li.innerHTML = `
      <span onclick="toggleDone(${i})">${t.text}</span>
      <span onclick="deleteTask(${i})">❌</span>
    `;
    list.appendChild(li);
  });
  updateStats();
  save();
}

function addTask() {
  if (!input.value.trim()) return;
  tasks.push({ text: input.value, done: false });
  input.value = "";
  render();
}

function toggleDone(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  render();
}

function updateStats() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  const pending = total - done;

  document.getElementById("total").innerText = total;
  document.getElementById("done").innerText = done;
  document.getElementById("pending").innerText = pending;

  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  document.getElementById("progressPercent").innerText = percent + "%";

  const c = 377;
  document.querySelector(".progress-done").style.strokeDashoffset =
    c - (done / (total || 1)) * c;
  document.querySelector(".progress-pending").style.strokeDashoffset =
    c - (pending / (total || 1)) * c;
}

/* Tabs */
function showTab(id) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  event.target.classList.add("active");
}

/* Graph */
const ctx = document.getElementById("weeklyChart").getContext("2d");
function drawGraph() {
  const data = [20, 40, 35, 60, 55, 80, 90];
  ctx.clearRect(0,0,260,160);
  ctx.strokeStyle = "#4ade80";
  ctx.lineWidth = 3;
  ctx.beginPath();
  data.forEach((v,i)=>{
    const x=i*40;
    const y=160-v;
    i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  });
  ctx.stroke();
}
drawGraph();

/* PDF */
function exportPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  pdf.text("My Curriculum Planner", 10, 10);
  tasks.forEach((t,i)=>{
    pdf.text(`${i+1}. ${t.text} ${t.done?"(Done)":""}`,10,20+i*8);
  });
  pdf.save("Curriculum.pdf");
}

render();