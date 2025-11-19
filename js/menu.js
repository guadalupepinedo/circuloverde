document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav");
  const menuLinks = document.querySelectorAll("nav ul li a");

  // Toglea la clase menuVisible sobre el NAV
  menuBtn.addEventListener("click", (e) => {
    e.preventDefault();
    nav.classList.toggle("menuVisible");
    // también por compatibilidad si otras reglas miran a body:
    document.body.classList.toggle("menuVisible", nav.classList.contains("menuVisible"));
  });

  // cuando clickean un link, cerramos menú (si está abierto) y navegamos
  menuLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // si el menú está visible -> quitamos la clase (solo en tamaños donde hay hamburguesa)
      if (window.innerWidth <= 1023 && nav.classList.contains("menuVisible")) {
        nav.classList.remove("menuVisible");
        document.body.classList.remove("menuVisible");
      }
      // dejamos que el navegador siga el link normalmente (no preventDefault)
    });
  });

  // Al cambiar de tamaño: si llegás a desktop, asegurar menú visible sin transform;
  // si bajás a tablet/mobile y la UI lo requiere, dejamos la lógica normal.
  window.addEventListener("resize", () => {
    // si estamos en desktop, quitamos clases y forzamos estado visible (desktop maneja nav sin transform)
    if (window.innerWidth >= 1024) {
      nav.classList.remove("menuVisible");
      document.body.classList.remove("menuVisible");
      // opcional: aseguramos que nav ul no esté transformado (por si quedó !important en algún lado)
      nav.querySelectorAll("ul").forEach(u => u.style.transform = "none");
    } else {
      // revertimos estilos inline si los pusimos antes
      nav.querySelectorAll("ul").forEach(u => u.style.transform = "");
    }
  });
});

