"use strict"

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