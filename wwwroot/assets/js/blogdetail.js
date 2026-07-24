"use strict"
   const faqItems = document.querySelectorAll(".belonging-faq-item");
  const faqContents = document.querySelectorAll(".belonging-faq-content");

  faqItems.forEach((item, i) => {
    item.addEventListener("click", () => {
      const expanded = item.getAttribute("aria-expanded");

      if (expanded === "true") {
        item.setAttribute("aria-expanded", "false");
        faqContents[i].style.display = "none";
      } else {
        item.setAttribute("aria-expanded", "true");
        faqContents[i].style.display = "block";
      }
    });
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