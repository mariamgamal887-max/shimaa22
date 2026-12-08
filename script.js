
const welcomeBtn = document.getElementById("welcomeBtn");
const colorBtn = document.getElementById("colorBtn");
const toggleBtn = document.getElementById("toggleBtn");
const welcomeText = document.getElementById("welcomeText");
const welcomeSection = document.querySelector(".welcome");
const introSection = document.getElementById("introSection");

welcomeBtn.addEventListener("click", function () {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "صباح الخير" : "مساء الخير";
  welcomeText.textContent = greeting + "! أهلاً بك في صفحتي البحثية، نتمنى لك قراءة ممتعة 🌟";
  welcomeSection.classList.add("greeted");
});


const colors = ["#f1f5f9", "#fef9c3", "#dcfce7", "#dbeafe", "#fce7f3"];
let colorIndex = 0;

colorBtn.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % colors.length;
  document.body.style.background = colors[colorIndex];
});


toggleBtn.addEventListener("click", function () {
  introSection.classList.toggle("hidden");
});
