const output = document.querySelector("#output");
function show(...values) {
  console.log(...values);
  output.textContent += values.map(v =>
    typeof v === "object" ? JSON.stringify(v) : String(v)
  ).join(" ") + "\n";
}
// 1. Іменована функція.
function findMax(a, b) { return a > b ? a : b; }

// 2. Функціональний вираз.
const subtract = function(a, b) { return a - b; };

// 3. Стрілкова функція.
const sqrt = n => Math.sqrt(n);

// 4. Рекурсивна сума геометричної прогресії.
function geometricProgression(n, a, r) {
  if (!Number.isInteger(n) || n < 0 || n > 1000)
    throw new RangeError("n має бути цілим від 0 до 1000");
  if (n === 0) return 0;
  return a + geometricProgression(n - 1, a * r, r);
}

// 5. Замикання.
function createDivider(divisor) {
  if (divisor === 0) throw new RangeError("Ділення на нуль");
  return number => number / divisor;
}

// 6. Колбек для елементів множини.
function processSet(set, callback) {
  set.forEach(element => callback(element));
}
show("findMax(7, 12) =", findMax(7, 12));
show("subtract(12, 5) =", subtract(12, 5));
show("sqrt(81) =", sqrt(81));
show("geometricProgression(4, 2, 3) =", geometricProgression(4, 2, 3));
const divideBy4 = createDivider(4);
show("divideBy4(20) =", divideBy4(20));
show("divideBy4(36) =", divideBy4(36));
show("processSet: множення кожного елемента на 2");
processSet(new Set([2, 4, 6, 4]), x => show(x, "→", x * 2));
