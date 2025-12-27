// Scroll Reveal Animation
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Booking Form
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Your table has been successfully reserved!");
  e.target.reset();
});
