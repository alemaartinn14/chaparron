// Abre y cierra el menú en pantallas pequeñas
const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector("#menu");

botonMenu.addEventListener("click", function () {
  // toggle añade la clase si no está y la quita si está. Devuelve true o false
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
});
