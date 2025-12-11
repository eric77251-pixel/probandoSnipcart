document.addEventListener("DOMContentLoaded", () => {

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
  }

  function actualizarContador() {
    const badge = document.querySelector(".cart__badge");
    if (badge) badge.textContent = carrito.length;
  }

  document.querySelectorAll(".btn--primary").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");

      const producto = {
        nombre: card.querySelector(".card__title").textContent,
        precio: parseFloat(card.querySelector(".price__now").textContent.replace("$", "")),
        imagen: card.querySelector("img").src
      };

      carrito.push(producto);
      guardarCarrito();
      alert("Producto agregado al carrito ✅");
    });
  });

  actualizarContador();
});
document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector(".header__categories");
    const categorias = document.getElementById("dropdown-categorias");
    categorias.style.display = "none";
    btn.addEventListener("click", () => {
        if (categorias.style.display === "none") {
            categorias.style.display = "flex";
        } else {
            categorias.style.display = "none";
        }
    });

    document.addEventListener("click", (e) => {
        if (!btn.contains(e.target) && !categorias.contains(e.target)) {
            categorias.style.display = "none";
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("buscador");
    const productos = document.querySelectorAll(".card");
    input.addEventListener("keyup", () => {
        const texto = input.value.toLowerCase();    
        productos.forEach(producto => {
            const nombre = producto.querySelector(".card__title").textContent.toLowerCase();
            if (nombre.includes(texto)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector(".carousel");
    const slides = carousel.querySelectorAll(".carousel__slide");
    const nextBtn = carousel.querySelector(".carousel__next");  
    const prevBtn = carousel.querySelector(".carousel__prev");
    let index = 0;

    function updateCarousel() {
        slides.forEach((slide, i) => {
            slide.style.transform = `translateX(${100 * (i - index)}%)`;
        });
    }
    nextBtn.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        updateCarousel();
    });
    prevBtn.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        updateCarousel();
    }); 
    updateCarousel();
});