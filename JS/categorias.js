document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".header__categories");
    const dropdown = document.getElementById("dropdown-categorias");

    btn.addEventListener("click", () => {
        dropdown.style.display = 
            dropdown.style.display === "flex" ? "none" : "flex";
    });

    document.addEventListener("click", (e) => {
        if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = "none";
        }
    });
});
