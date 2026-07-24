"use strict"



// ==== SCROLL TRIGGER OBSERVER ==== 
function onVisible(element, callback) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback();
        observer.unobserve(entry.target);
      }
    });
  });
  observer.observe(element);
}

// ==== CONTACT LINE ANIMATION ==== 
const progress = document.querySelector(".contact-progress");

onVisible(progress, () => {
  progress.style.width = "80%"; // neçə faiz dolsun
});



const faqItems = document.querySelectorAll("#faq-section .faq-list li");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
   
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

  
    item.classList.toggle("active");
  });
});




document.addEventListener("DOMContentLoaded", function() {
  const searchIcon = document.querySelector(".search-icon");
  const searchBar = document.getElementById("search-bar");
  const searchInput = searchBar.querySelector("input");

  searchIcon.addEventListener("click", function(e) {
    e.preventDefault();
    searchBar.classList.toggle("active");
    if(searchBar.classList.contains("active")) {
      searchInput.focus();
    }
  });

  document.addEventListener("click", function(e) {
    if (!searchBar.contains(e.target) && !searchIcon.contains(e.target)) {
      searchBar.classList.remove("active");
    }
  });
});

  const menuToggle = document.querySelector(".menu-toggle");
  const menuList = document.querySelector(".menu-list");

  menuToggle.addEventListener("click", () => {
    menuList.classList.toggle("active");
  });

  window.addEventListener("load", function () {
    setTimeout(() => {
      document.getElementById("preloader").classList.add("hide");
    }, 600); 
  });


 const counters = document.querySelectorAll(".counter");
let started = false; // yalnız bir dəfə işləməsi üçün

function startCounters() {
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"));
    let count = 0;
    const hasPlus = counter.getAttribute("data-target").includes("+");
    const speed = target / 200;

    function updateCounter() {
      count += speed;
      if (count < target) {
        counter.innerText = Math.floor(count) + (hasPlus ? "+" : "");
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target + (hasPlus ? "+" : "");
      }
    }

    updateCounter();
  });
}


const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !started) {
      startCounters();
      started = true;
    }
  });
}, { threshold: 0.5 });


const statsSection = document.querySelector(".map-stats");
observer.observe(statsSection);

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