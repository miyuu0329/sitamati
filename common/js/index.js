document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".fv_image");
  let index = 0;

  setInterval(() => {
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
  }, 4000);
});

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".course_item");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  items.forEach((item) => observer.observe(item));
});

const flowers = document.querySelectorAll('.feature_bg_flower');

window.addEventListener('scroll', () => {

  flowers.forEach((flower) => {

    const position = flower.getBoundingClientRect().top;

    if (position < window.innerHeight * 0.8) {
      flower.classList.add('show');
    }

  });

});

const fadeItems = document.querySelectorAll('.fadein');

window.addEventListener('scroll', () => {

  fadeItems.forEach(item => {

    const trigger = item.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if (trigger < windowHeight - 250) {
      item.classList.add('show');
    }

  });

});