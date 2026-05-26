document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector("[data-slider-track]");
  const slides = slider.querySelectorAll("[data-slide]");
  const prev = slider.querySelector("[data-prev]");
  const next = slider.querySelector("[data-next]");
  let index = 0;

  if (!track || slides.length < 2) {
    return;
  }

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  prev?.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });

  next?.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    update();
  });
});
