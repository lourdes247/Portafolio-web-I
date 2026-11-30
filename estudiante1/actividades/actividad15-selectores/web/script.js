// 1. getElementById: selecciona UN elemento por su id
document.getElementById("btnTitulo").addEventListener("click", function () {
  var titulo = document.getElementById("titulo");
  titulo.textContent = "Igualdad para todas las personas";
});

// 2. getElementsByClassName: selecciona todos los elementos con esa clase
document.getElementById("btnColor").addEventListener("click", function () {
  var tarjetas = document.getElementsByClassName("tarjeta");
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].style.backgroundColor = "#e1bee7";
  }
});

// 3. getElementsByTagName: selecciona todos los elementos de una etiqueta
document.getElementById("btnLista").addEventListener("click", function () {
  var items = document.getElementsByTagName("li");
  for (var i = 0; i < items.length; i++) {
    items[i].textContent = "✔ " + items[i].textContent.replace("✔ ", "");
  }
});

// 4. getElementsByName: selecciona los elementos con el mismo atributo name
document.getElementById("btnTema").addEventListener("click", function () {
  var opciones = document.getElementsByName("tema");
  var texto = "No elegiste ningún tema.";
  for (var i = 0; i < opciones.length; i++) {
    if (opciones[i].checked) {
      texto = "Elegiste: " + opciones[i].value;
    }
  }
  document.getElementById("resultado").textContent = texto;
});