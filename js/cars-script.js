// CARS PAGE
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navigation');
    const menuButton = document.querySelector('.hamburger-menu');

    menuButton.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});

const allFilterItems = document.querySelectorAll('.filter-item');
const allFilterButton = document.querySelectorAll('.filter-btn');
allFilterButton.forEach((btn) => {
    btn.addEventListener('click', () => {
        showFilteredContent(btn);
    });
});

function showFilteredContent(btn) {
    allFilterItems.forEach((item) => {
        if (item.classList.contains(btn.id)) {
            resetActiveBtn();
            btn.classList.add('active-btn');
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
    resetActiveBtn();
    btn.classList.add('active-btn');
}

function resetActiveBtn() {
    allFilterButton.forEach((btn) => {
        btn.classList.remove('active-btn');
    });
}

    const slider = document.querySelector('.cars-slider');
    const slides = document.querySelectorAll('.cars-slider img');
    const slideNav = document.querySelectorAll('.cars-slider-nav a');

    let currentSlide = 0;
    const slideInterval = 5000;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.style.display = 'block';
                slideNav[i].classList.add('active');
            } else {
                slide.style.display = 'none';
                slideNav[i].classList.remove('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, slideInterval);
