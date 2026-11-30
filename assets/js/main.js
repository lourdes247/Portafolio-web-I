// Filtra las actividades por unidad
const botones = document.querySelectorAll('.filtro');
const actividades = document.querySelectorAll('.actividad');
const vacio = document.getElementById('vacio');

botones.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const filtro = boton.dataset.filtro;
    let visibles = 0;

    botones.forEach(b => b.classList.toggle('active', b === boton));
    actividades.forEach(function (a) {
      const mostrar = filtro === 'todas' || a.dataset.unidad === filtro;
      a.classList.toggle('d-none', !mostrar);
      if (mostrar) visibles++;
    });
    vacio.classList.toggle('d-none', visibles > 0);
  });
});
