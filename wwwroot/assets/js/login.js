"use strict"
document.querySelectorAll(".toggle-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const formType = btn.dataset.form
    switchForm(formType)
  })
})

document.querySelectorAll(".switch-form").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const formType = link.dataset.form
    switchForm(formType)
  })
})

function switchForm(formType) {
  // Update toggle buttons
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.classList.remove("active")
    if (btn.dataset.form === formType) {
      btn.classList.add("active")
    }
  })

  // Update forms
  document.querySelectorAll(".form").forEach((form) => {
    form.classList.remove("active-form")
  })
  document.getElementById(formType).classList.add("active-form")
}

// Form submission handling
document.getElementById("login").addEventListener("submit", (e) => {
  e.preventDefault()
  console.log("Giriş yapılıyor...")
  alert("Giriş işlemi başarılı!")
})

document.getElementById("register").addEventListener("submit", (e) => {
  e.preventDefault()
  const password = document.getElementById("reg-password").value
  const confirmPassword = document.getElementById("reg-confirm-password").value

  if (password !== confirmPassword) {
    alert("Şifreler eşleşmiyor!")
    return
  }

  console.log("Kayıt yapılıyor...")
  alert("Kayıt işlemi başarılı!")
})
