// js/main.js
document.addEventListener("DOMContentLoaded", () => {
  const botonesFiltro = document.querySelectorAll(".filtro-btn");
  const tarjetas = document.querySelectorAll(".actividad-item");
  const contador = document.getElementById("contadorActividades");

  function actualizarContador() {
    if (!contador) return;
    const visibles = Array.from(tarjetas).filter(t => !t.classList.contains("d-none")).length;
    contador.textContent = `Mostrando: ${visibles} actividad${visibles === 1 ? "" : "es"}`;
  }

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((btn) => {
        btn.classList.remove("btn-dark", "active");
        btn.classList.add("btn-outline-dark");
      });
      boton.classList.remove("btn-outline-dark");
      boton.classList.add("btn-dark", "active");

      const categoria = boton.getAttribute("data-filtro");

      tarjetas.forEach((tarjeta) => {
        if (categoria === "todos" || tarjeta.getAttribute("data-categoria") === categoria) {
          tarjeta.classList.remove("d-none");
        } else {
          tarjeta.classList.add("d-none");
        }
      });

      actualizarContador();
    });
  });

  actualizarContador();
});