const carousel = document.querySelector('.toy-carousel');
const nextBtn = document.getElementById('next-btn');
let currentIndex = 0;

nextBtn.addEventListener('click', () => {
    const items = document.querySelectorAll('.toy-item');
    currentIndex = (currentIndex + 1) % items.length;
    carousel.style.transform = `translateX(-${currentIndex * 320}px)`;
});