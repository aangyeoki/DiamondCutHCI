// ABOUT US PAGE
ScrollReveal({ 
    reset: true, 
    distance: '60px',
    duration: 2500,
    delay: 400
    });
    
ScrollReveal().reveal('.main-title, .section-title', { delay: 500, origin: 'left' });
ScrollReveal().reveal('.sec1 .image, .info', { delay: 600, origin: 'bottom' });
ScrollReveal().reveal('.text-box', { delay: 700, origin: 'right' });
ScrollReveal().reveal('.media icons i', { delay: 500, origin: 'bottom', interval: 200 });
ScrollReveal().reveal('.sec2 .image, .sec3 .image', { delay: 500, origin: 'top' });
ScrollReveal().reveal('.media-info li', { delay: 500, origin: 'left', interval: 200 });

document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navigation');
    const menuButton = document.querySelector('.hamburger-menu');

    menuButton.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});
