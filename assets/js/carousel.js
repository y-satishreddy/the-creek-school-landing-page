/**
 * Campus Showcase Carousel:
 * Handles smooth dual-layer crossfade, slide copy transitions,
 * thumbnail selection, keyboard navigation, and mobile touch swipe.
 */
document.addEventListener("DOMContentLoaded", () => {
  const slides = [
    {
      image: "assets/img/carousel/campus.png",
      alt: "The Creek campus buildings, playgrounds and landscaped grounds",
      titleLight: "See where your child",
      titleBold: "will learn and play.",
      desc: "Spacious classrooms, a basketball court and open grounds, all set within a green campus your child will use every day. ",
    },
    {
      image: "assets/img/carousel/sports.jpg",
      alt: "Students enjoying sports on campus courts and grounds",
      titleLight: "Room to move.",
      titleBold: "Space to compete.",
      desc: "Courts and open grounds where children build fitness, focus and confidence, together.",
    },
    {
      image: "assets/img/carousel/project.jpg",
      alt: "Children engaged in hands-on learning in bright classrooms",
      titleLight: "Where learning is ",
      titleBold: "hands-on from day one.",
      desc: "Engaging classrooms with the right tools, so children understand a concept before they memorise it.",
    },
    {
      image: "assets/img/carousel/dance.jpg",
      alt: "Students performing and expressing creativity on stage",
      titleLight: "Room to perform.",
      titleBold: "Room to shine.",
      desc: " Celebrations, clubs and competitions give every child a stage to take part, perform and grow.",
    },
  ];

  const carousel = document.getElementById("campusCarousel");
  const slideSpacer = document.getElementById("campusSlideSpacer");
  const layerA = document.getElementById("campusSlideImgA");
  const layerB = document.getElementById("campusSlideImgB");
  const slideCopy = document.getElementById("campusSlideCopy");
  const slideTitle = document.getElementById("campusSlideTitle");
  const slideDesc = document.getElementById("campusSlideDesc");
  const slideCounter = document.getElementById("campusSlideCounter");
  const prevBtn = document.getElementById("campusPrevBtn");
  const nextBtn = document.getElementById("campusNextBtn");
  const thumbButtons = document.querySelectorAll("[data-slide-index]");

  if (
    !layerA ||
    !layerB ||
    !slideCopy ||
    !slideTitle ||
    !slideDesc ||
    !slideCounter
  ) {
    return;
  }

  // Preload slide assets so image transitions stay flicker-free
  slides.forEach((slide) => {
    const img = new Image();
    img.src = slide.image;
  });

  let currentIndex = 0;
  let activeLayer = layerA;
  let inactiveLayer = layerB;
  let copyTimer = null;

  const renderSlide = (index) => {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === currentIndex) return;

    currentIndex = nextIndex;
    const slide = slides[currentIndex];

    if (slideSpacer) slideSpacer.src = slide.image;
    inactiveLayer.src = slide.image;
    inactiveLayer.alt = slide.alt;
    inactiveLayer.setAttribute("aria-hidden", "false");
    activeLayer.setAttribute("aria-hidden", "true");

    requestAnimationFrame(() => {
      inactiveLayer.classList.remove("is-hidden");
      inactiveLayer.classList.add("is-visible");
      activeLayer.classList.remove("is-visible");
      activeLayer.classList.add("is-hidden");

      const previousActive = activeLayer;
      activeLayer = inactiveLayer;
      inactiveLayer = previousActive;
    });

    clearTimeout(copyTimer);
    slideCopy.classList.add("is-changing");
    copyTimer = setTimeout(() => {
      slideTitle.innerHTML = `${slide.titleLight}<span class="block font-semibold">${slide.titleBold}</span>`;
      slideDesc.textContent = slide.desc;
      slideCopy.classList.remove("is-changing");
    }, 200);

    slideCounter.textContent = `${currentIndex + 1} / ${slides.length}`;

    thumbButtons.forEach((btn, idx) => {
      const isActive = idx === currentIndex;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-current", isActive ? "true" : "false");
    });
  };

  prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1));

  thumbButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-slide-index"));
      if (!Number.isNaN(idx)) renderSlide(idx);
    });
  });

  carousel?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    }
  });

  let touchStartX = 0;
  carousel?.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true },
  );

  carousel?.addEventListener(
    "touchend",
    (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        renderSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true },
  );
});
