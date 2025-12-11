document.addEventListener("DOMContentLoaded", () => {

    const carousel = document.querySelector(".carousel");
    const track = document.querySelector(".carousel__track");
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector(".carousel__control.next");
    const prevBtn = document.querySelector(".carousel__control.prev");
    const dotsNav = document.querySelector(".carousel__nav.dots");
    const dots = Array.from(dotsNav.children);

    let index = 0;
    let autoPlay;

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
    }

    function nextSlide() {
        index = (index + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        index = (index - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            index = i;
            updateCarousel();
        });
    });

    function startAutoPlay() {
        autoPlay = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlay);
    }

    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);

    startAutoPlay();
    updateCarousel();
});
document.addEventListener("DOMContentLoaded", () => {

    const btnCategorias = document.querySelector(".header__categories");
    const categorias = document.querySelector(".categories");

    categorias.style.display = "none";

    btnCategorias.addEventListener("click", () => {
        if (categorias.style.display === "none") {
            categorias.style.display = "block";
        } else {
            categorias.style.display = "none";
        }
    });

});
document.addEventListener("DOMContentLoaded", () => {

    const btnMenu = document.querySelector(".header__menu");
    const menu = document.querySelector(".nav__menu");
    const overlay = document.querySelector(".overlay");

    menu.style.transform = "translateX(-100%)";
    overlay.style.display = "none";
    let menuOpen = false;

    btnMenu.addEventListener("click", () => {
        if (!menuOpen) {
            menu.style.transform = "translateX(0)";
            overlay.style.display = "block";
            menuOpen = true;
        } else {
            menu.style.transform = "translateX(-100%)";
            overlay.style.display = "none";
            menuOpen = false;
        }
    });

    overlay.addEventListener("click", () => {
        menu.style.transform = "translateX(-100%)";
        overlay.style.display = "none";
        menuOpen = false;
    });
});
document.addEventListener("DOMContentLoaded", () => {

    const btnSearch = document.querySelector(".header__search");
    const searchBar = document.querySelector(".search-bar");
    const overlay = document.querySelector(".overlay");

    searchBar.style.transform = "translateY(-100%)";
    overlay.style.display = "none";
    let searchOpen = false;
    btnSearch.addEventListener("click", () => {
        if (!searchOpen) {
            searchBar.style.transform = "translateY(0)";
            overlay.style.display = "block";
            searchOpen = true;
        } else {
            searchBar.style.transform = "translateY(-100%)";
            overlay.style.display = "none";
            searchOpen = false;
        }
    });

    overlay.addEventListener("click", () => {
        searchBar.style.transform = "translateY(-100%)";
        overlay.style.display = "none";
        searchOpen = false;
    });
});