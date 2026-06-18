
window.addEventListener('DOMContentLoaded', () => {
  const fadein01 = document.querySelector('.fadein01');
  const fadein02 = document.querySelector('.fadein02');
  const fadeLast = document.querySelector('.fadelast');

  if (!fadein01 || !fadeLast) return;

  const fadeIn = () => {
    const trigger = fadein01.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (trigger < windowHeight - 200) {
      fadein01.classList.add('show');

      setTimeout(() => {
        fadein02.classList.add('show');
      }, 700);

      setTimeout(() => {
        fadeLast.classList.add('show');
      }, 1500);
    }
  };

  window.addEventListener('scroll', fadeIn);
  fadeIn();
});








window.addEventListener('DOMContentLoaded', () => {
  const fadein03 = document.querySelector('.fadein03');
  const fadein04 = document.querySelector('.fadein04');
  const fadeLast02 = document.querySelector('.fadelast02');

  if (!fadein03 || !fadeLast02) return;

  const fadeIn = () => {
    const trigger = fadein03.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (trigger < windowHeight - 100) {
      fadein03.classList.add('show');

      setTimeout(() => {
        fadein04.classList.add('show');
      }, 700);

      setTimeout(() => {
        fadeLast02.classList.add('show');
      }, 1500);
    }
  };

  window.addEventListener('scroll', fadeIn);
  fadeIn();
});