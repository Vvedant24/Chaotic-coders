// Pie Chart: Present vs Absent
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["Present", "Absent"],
    datasets: [{
      data: [48, 12],
    }]
  }
});
function goBack() {
  window.location.href = "teacher_dashboard.html";
}
