function calculateNext() {
  const result = document.getElementById("result");
  const [d, m, y] = last.value.split("/").map(Number);
  const c = +cycle.value;

  result.textContent = "";

  if (!d || !m || !y || c <= 0) {
    result.style.color = "red";
    result.textContent = "Enter valid data";
    return;
  }

  if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1900) {
    result.style.color = "red";
    result.textContent = "Invalid date, please correct it";
    return;
  }

  const base = new Date(y, m - 1, d);
  if (base.getDate() !== d) {
    result.style.color = "red";
    result.textContent = "Invalid date, please correct it";
    return;
  }

  const next = new Date(base);
  next.setDate(base.getDate() + c);
  const diff = Math.ceil((next - new Date()) / 86400000);

  if (diff > 0) {
    result.style.color = "green";
    result.textContent =
      `Next period in ${diff} days` +
      (c > 30 ? ". Long cycle, monitor your health." : "");
  } else if (diff === 0) {
    result.style.color = "orange";
    result.textContent = "Today is your expected period day";
  } else {
    result.style.color = "red";
    result.textContent =
      "Your period may be late. Consider visiting a hospital.";
  }
}

function resetForm() {
  last.value = "";
  cycle.value = "";
  result.textContent = "";
}

