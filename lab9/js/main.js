const output = document.querySelector("#output");
function show(...values) {
  console.log(...values);
  output.textContent += values.map(v =>
    typeof v === "object" ? JSON.stringify(v) : String(v)
  ).join(" ") + "\n";
}
// Завдання 1. Hoisting та temporal dead zone.
{
  show("1. Hoisting");
  show(a); // undefined
  var a = 10;
  try { show(b); } catch (e) { show(e.name + ": " + e.message); }
  let b = 20; // перед ініціалізацією: ReferenceError
  try { show(c); } catch (e) { show(e.name + ": " + e.message); }
  const c = 30; // перед ініціалізацією: ReferenceError
}

// Завдання 2. Область видимості.
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  show(x); // 5
  try { show(y); } catch (e) { show(e.name + ": " + e.message); }
  try { show(z); } catch (e) { show(e.name + ": " + e.message); }
}
show("2. Scope");
testScope();

// Завдання 3. Приведення типів.
show("3. Type conversion");
show(5 + "5");          // "55"
show("5" - 2);          // 3
show(true + false);     // 1
show(null + 1);         // 1
show(undefined + 1);    // NaN
show(0 == false);       // true
show(0 === false);      // false

// Завдання 4. const та Object.freeze().
show("4. Object.freeze");
const person = { name: "John", age: 30 };
person.age = 31;
person.city = "New York";
show(person); // {name:"John", age:31, city:"New York"}
try { person = { name: "Alice", age: 25 }; }
catch (e) { show(e.name + ": " + e.message); }
Object.freeze(person);
person.age = 40; // у нестрогому режимі ігнорується
show(person); // age:31
show(Object.isFrozen(person)); // true

// Завдання 5. Тип значення.
function checkType(value) { return typeof value; }
show("5. typeof");
show(checkType(10));      // number
show(checkType("Hello")); // string
show(checkType(null));    // object
