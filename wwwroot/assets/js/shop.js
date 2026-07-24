

"use strict"
document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.querySelector(".custom-dropdown");
  const header = dropdown.querySelector(".dropdown-header");
  const arrow = header.querySelector("i");
  const menuItems = dropdown.querySelectorAll(".dropdown-menu li");
  const title = dropdown.querySelector(".dropdown-title");

 
  header.addEventListener("click", () => {
    dropdown.classList.toggle("open");
    arrow.classList.toggle("rotate");
  });


  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      menuItems.forEach(li => li.classList.remove("active"));
      item.classList.add("active");

      title.textContent = item.textContent.toUpperCase();

      dropdown.classList.remove("open");
      arrow.classList.remove("rotate");
    });
  });

 
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
      arrow.classList.remove("rotate");
    }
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
  
