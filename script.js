alert("Welcome to myfirst website");

function showMessage() {
  alert("Hello Welcome to My Website.");
}
function changeText() {
  document.getElementById("message").textContent =
    "I am becoming a full-stack developer!";
}

function toggleMode() {
  document.body.classList.toggle("dark-mode");
}

let count = 0;

function increaseCount() {
  count++;

  document.getElementById("counter").textContent = count;
}

function resetCount() {
  count = 0;
  document.getElementById("counter").textContent = count;
}
