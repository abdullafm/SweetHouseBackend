"use strict"
const mainImg = document.getElementById("main-img");
const thumbs = document.querySelectorAll(".thumb");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");
let currentIndex = 0;

thumbs.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    mainImg.src = thumb.src;
    thumbs.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
    currentIndex = i;
  });
});

leftArrow.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
  updateMainImg();
});

rightArrow.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % thumbs.length;
  updateMainImg();
});

function updateMainImg(){
  mainImg.src = thumbs[currentIndex].src;
  thumbs.forEach(t => t.classList.remove("active"));
  thumbs[currentIndex].classList.add("active");
}

// ===== OPTIONS =====
const optionGroups = document.querySelectorAll(".opt-btns");
optionGroups.forEach(group => {
  const buttons = group.querySelectorAll(".opt");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});

// ===== QUANTITY =====
const qtyDisplay = document.getElementById("qty");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
let qty = 1;

plusBtn.addEventListener("click", () => {
  qty++;
  qtyDisplay.textContent = qty;
});

minusBtn.addEventListener("click", () => {
  if(qty>1) qty--;
  qtyDisplay.textContent = qty;
});

// ===== WISHLIST =====
const wishlistBtn = document.getElementById("wishlist");
wishlistBtn.addEventListener("click", () => {
  wishlistBtn.classList.toggle("active");
});

// ===== ADD TO CART & TOAST =====
const addCartBtn = document.getElementById("add-cart");
const toast = document.getElementById("toast");

addCartBtn.addEventListener("click", () => {
  showToast("Məhsul səbətə əlavə edildi");
});

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ===== RATING =====
const stars = document.querySelectorAll("#rating-stars i");
const ratingValue = document.getElementById("rating-value");
let rating = 0;

stars.forEach(star => {
  star.addEventListener("mouseenter", () => {
    highlightStars(star.dataset.rate);
  });
  star.addEventListener("mouseleave", () => {
    highlightStars(rating);
  });
  star.addEventListener("click", () => {
    rating = star.dataset.rate;
    ratingValue.textContent = rating;
  });
});

function highlightStars(count){
  stars.forEach(star => {
    if(star.dataset.rate <= count){
      star.classList.add("active");
    }else{
      star.classList.remove("active");
    }
  });
}