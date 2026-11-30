const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const pesan = document.getElementById("pesan");
const charCount = document.getElementById("char-count");
if (pesan && charCount) {
  pesan.addEventListener("input", () => {
    charCount.textContent = `${pesan.value.length}/300 karakter`;
  });
}

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Form berhasil divalidasi sebagai contoh. Pesan belum dikirim ke server sekolah.";
    contactForm.reset();
    if (charCount) charCount.textContent = "0/300 karakter";
  });
}
