const resultBox = document.getElementById("result");
const canvas = document.getElementById("triangleCanvas");
const ctx = canvas.getContext("2d");

function drawTriangle(a, b, c) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Place side c as base, calculate top point using cosine rule
  const scale = 280 / Math.max(a, b, c);
  const base = c * scale;
  const x = ((b * b) - (a * a) + (c * c)) / (2 * c);
  const y = Math.sqrt(Math.max(0, b * b - x * x));
  const x1 = (canvas.width - base) / 2, y1 = 200;
  const x2 = x1 + base, y2 = 200;
  const x3 = x1 + x * scale, y3 = 200 - y * scale;
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
  ctx.fillStyle = "#bfdbfe"; ctx.fill();
  ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#1e3a8a"; ctx.font = "bold 15px Arial";
  ctx.fillText("A = " + a, (x2 + x3) / 2 + 8, (y2 + y3) / 2);
  ctx.fillText("B = " + b, (x1 + x3) / 2 - 55, (y1 + y3) / 2);
  ctx.fillText("C = " + c, (x1 + x2) / 2 - 25, y1 + 22);
}

document.getElementById("checkBtn").addEventListener("click", function () {
  const a = parseFloat(document.getElementById("sideA").value);
  const b = parseFloat(document.getElementById("sideB").value);
  const c = parseFloat(document.getElementById("sideC").value);
  resultBox.className = "result";

  if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
    resultBox.className = "result error";
    resultBox.textContent = "Please enter valid positive values for all three sides.";
    return;
  }
  if (a + b <= c || a + c <= b || b + c <= a) {
    resultBox.className = "result error";
    resultBox.textContent = "These sides cannot form a triangle.";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const perimeter = a + b + c;
  const s = perimeter / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  let type = "Scalene Triangle";
  if (a === b && b === c) type = "Equilateral Triangle (also Isosceles)";
  else if (a === b || b === c || a === c) type = "Isosceles Triangle";

  drawTriangle(a, b, c);
  resultBox.innerHTML = "<b>" + type + "</b><br>Perimeter = " + perimeter.toFixed(2) +
    "<br>Area = " + area.toFixed(2) + " square units";
});
