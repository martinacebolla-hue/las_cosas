// Guardar cualquier dato (siempre se guarda como texto)
function guardar(clave, valor) {
  localStorage.setItem(clave, valor);
}

// Leer un texto. Si no existe, devuelve el valor por defecto
function leerTexto(clave, porDefecto) {
  let valor = localStorage.getItem(clave);
  if (valor === null) {
    return porDefecto;
  }
  return valor;
}

// Leer un número. Si no existe, devuelve el valor por defecto
function leerNumero(clave, porDefecto) {
  let valor = localStorage.getItem(clave);
  if (valor === null) {
    return porDefecto;
  }
  return Number(valor);
}

// Muestra el saldo en el elemento con id="saldo"
function mostrarSaldo() {
  let saldo = leerNumero("saldo", 0);
  document.getElementById("saldo").textContent = saldo + " €";
}

// Devuelve el nombre del otro personaje
function otroDe(nombre) {
  if (nombre === "jerome") {
    return "sylvie";
  }
  return "jerome";
}

// Devuelve la ruta de la imagen de un personaje
function rutaPersonaje(nombre) {
  return "assets/img/personajes/" + nombre + ".png";
}




// Pone tu personaje y, si quieres, a tu pareja
// Necesita <img id="mi-personaje"> y, si conPareja es true, <img id="pareja">
function mostrarPersonajes(conPareja) {
  let yo = leerTexto("personaje", "jerome");

  let mio = document.getElementById("mi-personaje");
  mio.src = rutaPersonaje(yo);
  mio.alt = "Tu personaje";

  if (conPareja === true) {
    let pareja = document.getElementById("pareja");
    pareja.src = rutaPersonaje(otroDe(yo));
    pareja.alt = "Tu pareja";
  }
}








// Todas las páginas tienen que vivir dentro de juego.html (así la música no se corta).
// Si abres una página suelta, te lleva a juego.html y vuelve a ella.
if (window.self === window.top) {
  localStorage.setItem("paginaActual", window.location.pathname.split("/").pop());
  window.location.replace("juego.html");
}





// ---------- Listas en localStorage ----------
function guardarLista(clave, lista) {
  localStorage.setItem(clave, JSON.stringify(lista));
}

function leerLista(clave) {
  let texto = localStorage.getItem(clave);
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

// ---------- Icono del libro (catálogo) ----------
let rutaLibro = "assets/img/catalogo/catalogo.png";   // CAMBIA AL NOMBRE DE TU IMAGEN

function crearLibro() {
  // Solo en las pantallas de casa: no en la calle, ni en el catálogo, ni en el inicio
  if (document.querySelector(".hud") === null) {
    return;
  }
  if (document.body.classList.contains("pagina-calle") || document.body.classList.contains("pagina-catalogo")) {
    return;
  }

  let enlace = document.createElement("a");
  enlace.className = "btn-libro";
  enlace.href = "catalogo.html";

  let imagen = document.createElement("img");
  imagen.src = rutaLibro;
  imagen.alt = "Catálogo de muebles";
  enlace.appendChild(imagen);

  // Apunta de qué habitación vienes, para volver a ella al salir del catálogo
  enlace.addEventListener("click", function () {
    guardar("volverA", window.location.pathname.split("/").pop());
  });

  document.body.appendChild(enlace);
}

crearLibro();