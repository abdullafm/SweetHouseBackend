"use strict"



document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress-fill");

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  }

  function animateBars() {
    bars.forEach(bar => {
      if(!bar.dataset.animated && isInViewport(bar)) {
        bar.dataset.animated = true; // bir dəfə animasiya olsun
        const target = parseInt(bar.dataset.target);
        let current = 0;

        function fill() {
          if(current < target) {
            current++;
            bar.style.width = current + "%";
            requestAnimationFrame(fill);
          }
        }

        fill();
      }
    });
  }

  window.addEventListener("scroll", animateBars);
  animateBars(); // səhifə yüklənəndə yoxla
});







document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress-fill");

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  }

  function animateBars() {
    bars.forEach(bar => {
      if(!bar.dataset.animated && isInViewport(bar)) {
        bar.dataset.animated = true; // bir dəfə animasiya olsun
        const target = parseInt(bar.dataset.target);
        let current = 0;

        function fill() {
          if(current < target) {
            current++;
            bar.style.width = current + "%";
            requestAnimationFrame(fill);
          }
        }

        fill();
      }
    });
  }

  window.addEventListener("scroll", animateBars);
  animateBars(); // səhifə yüklənəndə yoxla
});





document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".number");

  const options = {
    threshold: 0.5
  };

  const startCounter = (entry) => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const target = parseInt(el.innerText);
    let count = 0;

    const updateCounter = () => {
      if (count < target) {
        count++;
        el.innerText = "+ " + count;
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
    observer.unobserve(el); 
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(startCounter);
  }, options);

  counters.forEach(counter => observer.observe(counter));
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