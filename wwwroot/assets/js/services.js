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
        bar.dataset.animated = true;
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
  animateBars(); 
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



  // ===== VIDEO MODAL =====
const playBtn = document.getElementById("play-video-btn");
const modal = document.getElementById("video-modal");
const closeBtn = document.getElementById("close-modal");
const modalVideo = document.getElementById("modal-video");

playBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  modalVideo.play();
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modalVideo.pause();
  modalVideo.currentTime = 0;
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalVideo.pause();
    modalVideo.currentTime = 0;
  }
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




        function updateCharCount(textarea) {
            const counter = document.getElementById('charCounter');
            const current = textarea.value.length;
            const max = 500;
            
            counter.textContent = `${current} / ${max}`;
            
            if (current > max * 0.9) {
                counter.classList.add('danger');
                counter.classList.remove('warning');
            } else if (current > max * 0.7) {
                counter.classList.add('warning');
                counter.classList.remove('danger');
            } else {
                counter.classList.remove('warning', 'danger');
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            const textarea = document.getElementById('reviewMessage');
            if (textarea && textarea.value) {
                updateCharCount(textarea);
            }
        });