// HEADER STICKY
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

let list = document.querySelectorAll(".carousel .list .item");
let carousel = document.querySelector(".carousel");
let dots = document.querySelectorAll(".dots li");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");

let lastPosition = list.length - 1;
let active = 0;
let zIndex = 2;

nextBtn.onclick = () => {
  let newValue = active + 1 > lastPosition ? 0 : active + 1;
  setItemActive(newValue, showSlider);
};

prevBtn.onclick = () => {
  let newValue = active - 1 < 0 ? lastPosition : active - 1;
  setItemActive(newValue, showSlider);
};

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    setItemActive(index, showSlider);
  });
});

const setItemActive = (newValue, callbackFunction) => {
  if (newValue === active) return;
  let type = newValue > active ? "next" : "prev";
  active = newValue;
  callbackFunction(type);
};

let removeEffect;
let autoRun = setTimeout(() => {
  nextBtn.click();
}, 5000);

const showSlider = (type) => {
  carousel.style.pointerEvents = "none";

  // find Item Active Old
  let itemActiveOld = document.querySelector(".carousel .list .item.active");
  if (itemActiveOld) itemActiveOld.classList.remove("active");

  zIndex++;
  list[active].style.zIndex = zIndex;
  list[active].classList.add("active");

  if (type === "next") {
    carousel.style.setProperty("--transform", "300px");
  } else {
    carousel.style.setProperty("--transform", "-300px");
  }

  carousel.classList.add("effect");

  // dots
  // find dot active old
  let dotActiveOld = document.querySelector(".dots li.active");
  if (dotActiveOld) dotActiveOld.classList.remove("active");
  dots[active].classList.add("active");

  clearTimeout(removeEffect);
  removeEffect = setTimeout(() => {
    carousel.classList.remove("effect");
    carousel.style.pointerEvents = "auto";
  }, 1500);

  clearTimeout(autoRun);
  autoRun = setTimeout(() => {
    nextBtn.click();
  }, 5000);
};

// Pause auto-rotation on hover
carousel.addEventListener("mouseenter", () => {
  clearTimeout(autoRun);
});

carousel.addEventListener("mouseleave", () => {
  autoRun = setTimeout(() => {
    nextBtn.click();
  }, 5000);
});

// hamburger start
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// hamburger end

// loader start
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 800); // Loader stays visible for ~0.8s after load
});
// loader end

// About section scripting start
const readMoreBtn = document.querySelector(".read-more-btn");
const closeBtn = document.querySelector(".close-btn");
const aboutFull = document.querySelector(".about-full");

readMoreBtn.addEventListener("click", () => {
  aboutFull.classList.remove("hidden");
  readMoreBtn.style.display = "none";
});

closeBtn.addEventListener("click", () => {
  aboutFull.classList.add("hidden");
  readMoreBtn.style.display = "inline-block";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// About section scripting end

// Portfolio scripting start

document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".project-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateY(${x / 25}deg) rotateX(${
      y / -25
    }deg) scale(1.05)`;
  });
});

document.addEventListener("mouseleave", () => {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
  });
});

// 3D carousel setup
const carousel_1 = document.getElementById("carousel");
const cards = carousel_1.querySelectorAll(".project-card");
const total = cards.length;
const radius = 400; // distance from center

cards.forEach((card, i) => {
  const angle = (i / total) * 360;
  card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
});

document.querySelectorAll(".quartz-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateY(${x / 25}deg) rotateX(${
      -y / 25
    }deg) scale(1.05)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `rotateY(calc(var(--i) * 15deg)) translateZ(0) scale(1)`;
  });
});

// Quartz premium collection script

var swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 150,
    modifier: 2.5,
    slideShadows: true,
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

// Why choose us section script
var whySwiper = new Swiper(".whySwiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    320: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// Back to top
// ✅ Show button when scrolling down
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// ✅ Scroll smoothly to top
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
