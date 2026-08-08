const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let current = 0;
let autoSlide;

// Show Slide
function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

// Next Slide
function nextSlide() {

    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);
}

// Previous Slide
function prevSlide() {

    current--;

    if (current < 0) {
        current = slides.length - 1;
    }

    showSlide(current);
}

// Buttons
next.addEventListener("click", () => {
    nextSlide();
    restartAuto();
});

prev.addEventListener("click", () => {
    prevSlide();
    restartAuto();
});

// Dots
dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        current = index;
        showSlide(current);
        restartAuto();

    });

});

// Auto Slide
function startAuto() {

    autoSlide = setInterval(() => {
        nextSlide();
    }, 4000);

}

// Restart Timer
function restartAuto() {

    clearInterval(autoSlide);
    startAuto();

}

// Pause on Hover
const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

slider.addEventListener("mouseleave", () => {
    startAuto();
});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        nextSlide();
        restartAuto();
    }

    if (e.key === "ArrowLeft") {
        prevSlide();
        restartAuto();
    }

});

// Start
showSlide(current);
startAuto();


const tabs = document.querySelectorAll(".industry-tab");
const track = document.querySelector(".industry-track");
const icons = document.querySelectorAll(".industry-icon");

tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const index = tab.dataset.index;

        // Active tab
        tabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");


        // Image + content slide
        track.style.transform =
            `translateX(-${index * 100}%)`;


        // Icons animation
        icons.forEach((icon, i) => {

            icon.style.transform =
                `translateX(-${index * 20}px)`;

        });

    });

});
/* Div slider*/
let currentSlide = 0;

function nextSlide() {
    currentSlide++;

    if (currentSlide > 2) {
        currentSlide = 0;
    }

    document.getElementById("slides").style.transform =
        `translateX(-${currentSlide * 100}%)`;
}

function prevSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = 2;
    }
}
const slider3 = document.getElementById("slider3");

// Right Button
function moveRight() {
    slider3.scrollBy({
        left: 300,
        behavior: "smooth"
    });
}

// Left Button
function moveLeft() {
    slider3.scrollBy({
        left: -300,
        behavior: "smooth"
    });
}


// Laptop Touchpad / Mouse Wheel
slider3.addEventListener("wheel", function (event) {

    // Vertical scroll ko horizontal mein convert karega
    if (event.deltaY !== 0) {
        event.preventDefault();

        slider.scrollLeft += event.deltaY;
    }

}, { passive: false });

