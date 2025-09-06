let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev'); // Corrected id
let carouselDom = document.querySelector('.showroom-carousel');
let listItemDom = document.querySelector('.showroom-carousel .showroom-list');
let thumbnailDom = document.querySelector('.showroom-carousel .showroom-thumbnail');

nextDom.onclick = function () {
    showSlider('next');
}
prevDom.onclick = function () {
    showSlider('prev');
}

let timeRunning = 3000;
let timeAutoNext = 7000;
let runTimeout;
let runAutoRun = setTimeout(() => {
    nextDom.click();
}, timeAutoNext);

function showSlider(type) {
    let itemSlider = document.querySelectorAll('.showroom-carousel .showroom-list .showroom-item');
    let itemThumbnail = document.querySelectorAll('.showroom-carousel .showroom-thumbnail .showroom-item');

    if (type === 'next') {
        listItemDom.appendChild(itemSlider[0]);
        thumbnailDom.appendChild(itemThumbnail[0]);
        carouselDom.classList.add('next');
    } else {
        let positionLastItem = itemSlider.length - 1;
        listItemDom.prepend(itemSlider[positionLastItem]);
        thumbnailDom.prepend(itemThumbnail[positionLastItem]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeout);
    runTimeout = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning)

    clearTimeout(runAutoRun);
    runAutoRun = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);
}

document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.navigation');
    const menuButton = document.querySelector('.hamburger-menu');

    menuButton.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});
