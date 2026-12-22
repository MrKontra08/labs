const output = document.querySelector("#output");
function show(...values) {
  console.log(...values);
  output.textContent += values.map(v =>
    typeof v === "object" ? JSON.stringify(v) : String(v)
  ).join(" ") + "\n";
}
// Читаємо число; null означає скасування або некоректне введення.
function readNumber(message) {
  const raw = prompt(message);
  if (raw === null || raw.trim() === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

function matrix() {
  const n = readNumber("Розмір матриці n (1–50):");
  if (!Number.isInteger(n) || n < 1 || n > 50)
    return show("Некоректний розмір.");
  show("Матриця " + n + " × " + n);
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) row.push(1 - (i + j) % 2);
    show(row.join(" "));
  }
}

function series() {
  const a = readNumber("Перший член a:");
  const r = readNumber("Знаменник r:");
  const n = readNumber("Кількість членів n (1–100):");
  if (a === null || r === null || !Number.isInteger(n) ||
      n < 1 || n > 100) return show("Некоректні дані.");
  let term = a, sum = 0;
  const terms = [];
  for (let i = 0; i < n; i++) {
    terms.push(term);
    sum += term;
    term *= r;
  }
  show("Ряд:", terms.join(" + "));
  show("S =", sum);
}

function calculator() {
  while (true) {
    const op = prompt("Операція +, -, *, /, % або end:");
    if (op === null || op.trim().toLowerCase() === "end") break;
    if (!["+", "-", "*", "/", "%"].includes(op.trim())) {
      show("Невідома операція."); continue;
    }
    const a = readNumber("Перше число:");
    const b = readNumber("Друге число:");
    if (a === null || b === null) { show("Некоректні дані."); continue; }
    let result;
    switch (op.trim()) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/": result = b === 0 ? "Ділення на нуль" : a / b; break;
      case "%": result = b === 0 ? "Ділення на нуль" : a % b; break;
    }
    show(a + " " + op.trim() + " " + b + " =", result);
    alert(String(result));
  }
  show("Калькулятор завершено.");
}
