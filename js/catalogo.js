let comprados = leerLista("comprados");   // ids de los muebles que ya tienes
let vista = 0;                            // 0 = portada, 1... = dobles páginas, la última = contraportada
let totalDobles = Math.ceil(muebles.length / 2);

let portada = document.getElementById("portada");
let doble = document.getElementById("doble");
let contraportada = document.getElementById("contraportada");
let paginaIzq = document.getElementById("pagina-izq");
let paginaDer = document.getElementById("pagina-der");

let muebleIzq = null;
let muebleDer = null;

// Pone el precio y deja el botón en "Comprar" (activo o desactivado) o "Comprado"
function pintarCompra(lado, mueble) {
  let boton = document.getElementById("comprar-" + lado);
  document.getElementById("precio-" + lado).textContent = mueble.precio + "€";
  let saldo = leerNumero("saldo", 0);

  if (comprados.includes(mueble.id)) {
    boton.textContent = "Comprado";
    boton.disabled = true;
    boton.title = "";
  } else if (saldo < mueble.precio) {
    boton.textContent = "Comprar";
    boton.disabled = true;
    boton.title = "No tienes saldo suficiente";
  } else {
    boton.textContent = "Comprar";
    boton.disabled = false;
    boton.title = "";
  }
}

// Rellena una página (lado = "izq" o "der") con un mueble
function rellenarPagina(pagina, lado, mueble) {
  if (mueble === undefined) {     // por si hubiera un número impar de muebles
    pagina.hidden = true;
    return;
  }
  pagina.hidden = false;
  document.getElementById("cat-" + lado).textContent = "Categoría: " + mueble.categoria;
  document.getElementById("nombre-" + lado).textContent = mueble.nombre;
  document.getElementById("foto-" + lado).src = mueble.img;
  document.getElementById("foto-" + lado).alt = mueble.nombre;
  pintarCompra(lado, mueble);
}

// Enseña la portada, una doble página o la contraportada según "vista"
function mostrarVista() {
  portada.hidden = (vista !== 0);
  contraportada.hidden = (vista !== totalDobles + 1);
  doble.hidden = (vista === 0 || vista === totalDobles + 1);

  if (doble.hidden === false) {
    muebleIzq = muebles[(vista - 1) * 2];
    muebleDer = muebles[(vista - 1) * 2 + 1];
    rellenarPagina(paginaIzq, "izq", muebleIzq);
    rellenarPagina(paginaDer, "der", muebleDer);
  }
}

// Comprar: gasta saldo, guarda el mueble y sube la felicidad de la pareja
function comprar(mueble) {
  let saldo = leerNumero("saldo", 0);
  if (comprados.includes(mueble.id) || saldo < mueble.precio) {
    return;
  }

  guardar("saldo", saldo - mueble.precio);
  comprados.push(mueble.id);
  guardarLista("comprados", comprados);

  // Recién comprado: la pareja está muy feliz
  guardar("felicidad", 100);
  let amor = leerNumero("amor", 50) + 10;
  if (amor > 100) {
    amor = 100;
  }
  guardar("amor", amor);
  guardar("ultimaCompra", Date.now());

  mostrarSaldo();

  // Con el saldo nuevo, se vuelven a comprobar los dos botones de la doble página
  if (muebleIzq) {
    pintarCompra("izq", muebleIzq);
  }
  if (muebleDer) {
    pintarCompra("der", muebleDer);
  }
}

// Pasar páginas (primero, para que las flechas funcionen siempre)
document.getElementById("btn-abrir").addEventListener("click", function () {
  vista = 1;
  mostrarVista();
});

document.getElementById("btn-sig").addEventListener("click", function () {
  vista = vista + 1;
  mostrarVista();
});

document.getElementById("btn-ant").addEventListener("click", function () {
  vista = vista - 1;
  mostrarVista();
});

document.getElementById("btn-cerrar").addEventListener("click", function () {
  vista = totalDobles;
  mostrarVista();
});

// Salir: vuelves a la habitación de la que venías
document.getElementById("btn-salir").addEventListener("click", function () {
  window.location.href = leerTexto("volverA", "salon.html");
});

// Comprar
let botonComprarIzq = document.getElementById("comprar-izq");
let botonComprarDer = document.getElementById("comprar-der");

if (botonComprarIzq !== null) {
  botonComprarIzq.addEventListener("click", function () {
    comprar(muebleIzq);
  });
}
if (botonComprarDer !== null) {
  botonComprarDer.addEventListener("click", function () {
    comprar(muebleDer);
  });
}

mostrarSaldo();
mostrarVista();