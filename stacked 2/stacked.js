// Nav tab click navigation
document.querySelectorAll('.header__link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href && href !== '#') {
      window.location.href = href;
    }
  });
});
// hamburger menu
const toggle = document.querySelector(".header__toggle");
const nav = document.querySelector(".header__nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});
// File upload label update
const fileInput = document.querySelector(".file-input");
const fileLabel = document.querySelector(".file-upload span");

if (fileInput && fileLabel) {
  fileInput.addEventListener("change", () => {
    const fileName =
      fileInput.files && fileInput.files[0]
        ? fileInput.files[0].name
        : "Upload your CV";
    fileLabel.textContent = fileName;
  });
}
