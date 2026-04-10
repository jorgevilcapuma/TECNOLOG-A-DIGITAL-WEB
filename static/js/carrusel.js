let slides = document.querySelectorAll(".carousel-slide");
let index = 0;

function showSlide() {
  slides.forEach((s, i) => {
    s.classList.remove("active");
    if (i === index) s.classList.add("active");
  });
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide();
}

setInterval(nextSlide, 5000);

showSlide();