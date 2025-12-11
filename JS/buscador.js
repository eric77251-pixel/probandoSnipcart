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