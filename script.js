const ham=document.querySelector(".ham");
            const menu_bar=document.querySelector(".navbar-menu .menu-bar");
            ham.addEventListener("click", () => {
            menu_bar.classList.toggle("show");
            });