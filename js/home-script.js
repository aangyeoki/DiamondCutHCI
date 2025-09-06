
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slider img');
    const navLinks = document.querySelectorAll('.slider-nav a');
    let currentIndex = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        const offset = index * slider.clientWidth;
        slider.scrollTo({ left: offset, behavior: 'smooth' });
        navLinks.forEach((link, idx) => {
            link.style.opacity = idx === index ? '1' : '0.5';
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        showSlide(currentIndex);
    }

    setInterval(nextSlide, 10000);

    navLinks.forEach((link, index) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            currentIndex = index;
            showSlide(index);
        });
    });

    showSlide(currentIndex);
});

document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navigation');
    const menuButton = document.querySelector('.hamburger-menu');

    menuButton.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});



