// =============================
// Part 2: Functions & Scope Demo
// =============================

// Global variable
let globalMessage = "Hello from the global scope!";

// Function with parameter + return value
function calculateSquare(num) {
  return num * num;
}

// Function to demonstrate local scope
function localScopeExample() {
  let globalMessage = "Local variable shadows the global one!";
  console.log(globalMessage); // Local version
}

console.log(globalMessage); // Global version
console.log("Square of 4:", calculateSquare(4));
localScopeExample();

// =============================
// Part 3: Combining CSS + JS
// =============================

// Reusable function to toggle animation on an element
function toggleAnimation(element, className) {
  element.classList.toggle(className);
}

// Grab elements
const box = document.getElementById("box");
const animateBtn = document.getElementById("animateBtn");

// Add event listener
animateBtn.addEventListener("click", () => {
  toggleAnimation(box, "animate");
});

// =============================
// Bonus: Form Validation
// =============================

const form = document.getElementById("myForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Stop form from submitting

  // Simple validation logic
  if (nameField.value.trim() === "") {
    message.textContent = "❌ Name is required.";
    message.style.color = "red";
  } else if (!/^[\w.-]+@[\w.-]+\.\w+$/.test(emailField.value)) {
    message.textContent = "❌ Please enter a valid email.";
    message.style.color = "red";
  } else if (passwordField.value.length < 6) {
    message.textContent = "❌ Password must be at least 6 characters.";
    message.style.color = "red";
  } else {
    message.textContent = "✅ Form submitted successfully!";
    message.style.color = "green";
  }
});
