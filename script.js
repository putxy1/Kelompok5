const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// klik di div atau span di dalamnya tetap jalan
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});