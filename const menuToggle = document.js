const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Optional: Animate the hamburger into an 'X'
    menuToggle.classList.toggle('is-active');
});