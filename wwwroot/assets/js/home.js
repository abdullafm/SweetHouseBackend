"use strict";



/* ================================
   NUMBERS ANIMATION
================================= */
const numbers = document.querySelectorAll("#numbers h2");
let started = false;

function animateNumbers() {
  numbers.forEach(num => {
    const target = +num.getAttribute("data-target");
    let count = 0;
    const increment = target / 100;

    const updateNumber = () => {
      count += increment;
      if (count < target) {
        num.textContent = Math.ceil(count);
        requestAnimationFrame(updateNumber);
      } else {
        num.textContent = target;
      }
    };

    updateNumber();
  });
}

const numbersSection = document.querySelector("#numbers");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      animateNumbers();
      started = true;
    }
  });
}, { threshold: 0.5 });

observer.observe(numbersSection);


/* ================================
   SEARCH BAR
================================= */
document.addEventListener("DOMContentLoaded", function () {
  const searchIcon = document.querySelector(".search-icon");
  const searchBar = document.getElementById("search-bar");
  const searchInput = searchBar.querySelector("input");

  searchIcon.addEventListener("click", function (e) {
    e.preventDefault();
    searchBar.classList.toggle("active");
    if (searchBar.classList.contains("active")) {
      searchInput.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (!searchBar.contains(e.target) && !searchIcon.contains(e.target)) {
      searchBar.classList.remove("active");
    }
  });
});


/* ================================
   MENU TOGGLE
================================= */
const menuToggle = document.querySelector(".menu-toggle");
const menuList = document.querySelector(".menu-list");

menuToggle.addEventListener("click", () => {
  menuList.classList.toggle("active");
});


/* ================================
   PRELOADER
================================= */
window.addEventListener("load", function () {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hide");
  }, 600);
});


/* ================================
   COLLECTION SLIDER
================================= */
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector("#collection-img .project-center");
  const slides = slider.querySelectorAll(".project-img");
  const leftBtn = slider.querySelector(".arrow.left");
  const rightBtn = slider.querySelector(".arrow.right");

  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.style.display = idx === i ? "block" : "none";
    });
  }

  showSlide(index);

  rightBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  leftBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".project-center");
  const slides = slider.querySelectorAll(".project-img");
  const leftBtn = slider.querySelector(".arrow.left");
  const rightBtn = slider.querySelector(".arrow.right");

  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.style.display = idx === i ? "block" : "none";
    });
  }

  // İlk şəkli göstər
  showSlide(index);

  // Sağ ox
  rightBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  // Sol ox
  leftBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector("#collection-img .project-center");
  const slides = slider.querySelectorAll(".project-img");
  const leftBtn = slider.querySelector(".arrow.left");
  const rightBtn = slider.querySelector(".arrow.right");

  let currentIndex = 0;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.style.display = idx === i ? "block" : "none";
    });
  }

  // İlk slide
  showSlide(currentIndex);

  rightBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  leftBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".main-intro .slide");
  const intro = document.querySelector(".main-intro");
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
        const bg = slide.style.backgroundImage;
        intro.style.backgroundImage = bg; // background-image change
      }
    });
  }

  showSlide(current); // ilk slide

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 4000); // 4 saniyə interval
});




//   window.addEventListener("load", function () {
//     setTimeout(() => {
//       document.getElementById("preloader").classList.add("hide");
//     }, 600); 
//   });








// const slidesTrack = document.querySelector("#custom-think .slides-track");
// const dots = Array.from(document.querySelectorAll("#custom-think .dot"));
// const totalSlides = document.querySelectorAll("#custom-think .slide").length;
// let currentIndex = 0;

// function showSlide(i) {
//   currentIndex = i;
//   const offset = -100 * currentIndex; // %-lə sürüşdürmə
//   slidesTrack.style.transform = `translateX(${offset}%)`;

//   dots.forEach(dot => dot.classList.remove("dot-active"));
//   dots[currentIndex].classList.add("dot-active");
// }

// dots.forEach((dot, i) => {
//   dot.addEventListener("click", () => {
//     showSlide(i);
//   });
// });

// setInterval(() => {
//   showSlide((currentIndex + 1) % totalSlides);
// }, 7000);

// showSlide(0);


// ======== SLIDER FUNCTIONALITY ========
const slidesTrack = document.querySelector("#custom-think .slides-track");
const dots = Array.from(document.querySelectorAll("#custom-think .dot"));
const totalSlides = document.querySelectorAll("#custom-think .slide").length;
let currentIndex = 0;

function showSlide(i) {
  currentIndex = i;
  const offset = -100 * currentIndex;
  slidesTrack.style.transform = `translateX(${offset}%)`;

  dots.forEach(dot => dot.classList.remove("dot-active"));
  dots[currentIndex].classList.add("dot-active");
}

// Dot klik funksionallığı
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
  });
});

// Avtomatik dəyişmə (7 saniyə)
setInterval(() => {
  showSlide((currentIndex + 1) % totalSlides);
}, 7000);

// İlk slaydı göstər
showSlide(0);




const video = document.getElementById("businessVideo");
const playBtn = document.getElementById("playButton");
const closeBtn = document.getElementById("closeButton");

// Başlanğıc: yalnız play görünür
playBtn.style.display = "flex";
closeBtn.style.display = "none";

// Play düyməsi kliklənəndə
playBtn.addEventListener("click", () => {
  video.play();
  playBtn.style.display = "none"; 
  closeBtn.style.display = "flex"; 
});

// X düyməsi kliklənəndə
closeBtn.addEventListener("click", () => {
  video.pause();
  video.currentTime = 0; 
  video.load(); 
  playBtn.style.display = "flex"; 
  closeBtn.style.display = "none"; 
});

// Video sona çatanda
video.addEventListener("ended", () => {
  playBtn.style.display = "flex";
  closeBtn.style.display = "none";
});


const userIcon = document.getElementById("user-icon");
const userDropdown = document.querySelector(".user-dropdown");

userIcon.addEventListener("click", (e) => {
  e.preventDefault();
  userDropdown.classList.toggle("active");
});

// başqa yerə klik ediləndə bağlansın
document.addEventListener("click", (e) => {
  if (!userDropdown.contains(e.target) && e.target !== userIcon) {
    userDropdown.classList.remove("active");
  }
});



//buna deyme
const videoo = document.getElementById("businessVideo");
const playButton = document.getElementById("playButton");
const closeButton = document.getElementById("closeButton");

// İlk görünüş üçün videonu sona çəkirik
video.addEventListener("loadedmetadata", () => {
    video.currentTime = video.duration - 0.1;
});

// Play düyməsinə basanda videonu başdan başlat
playButton.addEventListener("click", () => {
    video.currentTime = 0;  // ən vacib hissə
    video.play();
    playButton.style.display = "none";
    closeButton.style.display = "block";
});

// Close düyməsi — videonu dayandırır və yenə son kadri göstərir
closeButton.addEventListener("click", () => {
    video.pause();
    video.currentTime = video.duration - 0.1;
    closeButton.style.display = "none";
    playButton.style.display = "block";
});
