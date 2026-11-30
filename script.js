const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeBtn = document.getElementById("themeBtn");

welcomeBtn.addEventListener("click", function () {
  welcomeMessage.textContent = "Hi, I'm Ahmed. Welcome to my Computer Technology page. I hope you find it useful.";
});

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
});