const menuBtn = document.getElementById('menu-btn');
const menu = document.querySelector('.menu');
const navLinks = document.querySelectorAll('.navlinks a');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    menu.classList.toggle('open');
})

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        menu.classList.remove('open');
    });
});





