const burger = document.getElementById("burger");
const nav = document.getElementById("mainNav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
  burger.classList.toggle("active");
});
