// ---------- Datos de la sala ----------
let salas = ["salon", "cocina", "bano", "dormitorio", "pasillo"];
let sala = window.location.pathname.split("/").pop().replace(".html", "");

// Dónde se colocan los muebles: .mundo (scrollea), .cuarto (cocina) o .pasillo
let contenedor = document.querySelector(".mundo") || document.querySelector(".cuarto") || document.querySelector(".pasillo");

let decorando = false;
let panel = null;
let lista = null;
let botonDecorar = null;
let botonAmpliar = null;
let botonCapa = null;
let barra = null;
let zonaSoltar = null;
let seleccionado = null;

// Scroll lateral con el puntero (solo en modo decorar)
let escenaScroll = document.querySelector(".escena");
let ultimoX = 0;
let ultimoY = 0;
let velocidadScroll = 0;
let velocidadMaxima = 14;            // píxeles por cada 16 ms. Súbelo para que vaya más rápido

// Capas: los personajes tienen z-index 500 (en el CSS).
// Capa 0 = detrás de los personajes (z de 2 a 999).
// Capa 1 = delante de los personajes (z de 1002 en adelante).

// ---------- Utilidades ----------
function buscarMueble(id) {
  for (let i = 0; i < muebles.length; i++) {
    if (muebles[i].id === id) {
      return muebles[i];
    }
  }
  return null;
}

// Ids de los muebles que ya están colocados en cualquier habitación
function idsColocados() {
  let ids = [];
  for (let i = 0; i < salas.length; i++) {
    let colocados = leerLista("colocados_" + salas[i]);
    for (let j = 0; j < colocados.length; j++) {
      ids.push(colocados[j].id);
    }
  }
  return ids;
}

// Todos los muebles de esta habitación, de atrás hacia delante
function mueblesOrdenados() {
  let elementos = Array.from(contenedor.querySelectorAll(".mueble-colocado"));
  elementos.sort(function (a, b) {
    return Number(a.dataset.z) - Number(b.dataset.z);
  });
  return elementos;
}

// Los muebles de una capa (0 o 1), de atrás hacia delante
function mueblesDeCapa(capa) {
  return mueblesOrdenados().filter(function (m) {
    return Number(m.dataset.capa) === capa;
  });
}

// ---------- Muebles en la habitación ----------
// Aplica a un mueble su tamaño, su espejo y su orden
function aplicarEstilo(img) {
  let lado = 1;
  if (img.dataset.espejo === "1") {
    lado = -1;                         // scaleX(-1) = volteado de izquierda a derecha
  }
  img.style.height = img.dataset.escala + "%";
  img.style.transform = "translate(-50%, -50%) scaleX(" + lado + ")";
  img.style.zIndex = img.dataset.z;
}

// x e y van en % del tamaño de la habitación
function ponerPosicion(img, x, y) {
  img.dataset.x = x;
  img.dataset.y = y;
  img.style.left = x + "%";
  img.style.top = y + "%";
}

function crearMueble(id, x, y, escala, espejo, capa, z) {
  let datos = buscarMueble(id);
  let img = document.createElement("img");
  img.className = "mueble-colocado";
  img.src = datos.img;
  img.alt = datos.nombre;
  img.draggable = false;
  img.dataset.id = id;
  img.dataset.escala = escala;
  img.dataset.espejo = espejo;
  img.dataset.capa = capa;
  img.dataset.z = z;
  ponerPosicion(img, x, y);
  aplicarEstilo(img);

  img.addEventListener("pointerdown", function (e) {
    if (decorando) {
      e.preventDefault();
      seleccionar(img);
      empezarArrastre(img, e);
    }
  });

  contenedor.appendChild(img);
  return img;
}

// Guarda en localStorage los muebles que hay ahora en esta habitación
function guardarSala() {
  let colocados = [];
  let elementos = mueblesOrdenados();
  for (let i = 0; i < elementos.length; i++) {
    colocados.push({
      id: Number(elementos[i].dataset.id),
      x: Number(elementos[i].dataset.x),
      y: Number(elementos[i].dataset.y),
      escala: Number(elementos[i].dataset.escala),
      espejo: Number(elementos[i].dataset.espejo),
      capa: Number(elementos[i].dataset.capa),
      z: Number(elementos[i].dataset.z)
    });
  }
  guardarLista("colocados_" + sala, colocados);
}

// Al entrar: pinta los muebles guardados (solo los que sigues teniendo comprados)
function pintarColocados() {
  let colocados = leerLista("colocados_" + sala);
  let comprados = leerLista("comprados");
  for (let i = 0; i < colocados.length; i++) {
    let c = colocados[i];
    if (comprados.includes(c.id) === false) {
      continue;                        // restos de una partida anterior
    }
    let escala = c.escala || 20;
    let espejo = c.espejo || 0;

    // Los muebles guardados antes de existir las capas se quedan delante de los personajes
    let capa = 1;
    if (c.capa !== undefined) {
      capa = c.capa;
    }
    let orden = (c.z || (2 + i)) % 1000;
    crearMueble(c.id, c.x, c.y, escala, espejo, capa, capa * 1000 + orden);
  }
}

// ---------- Orden (delante / detrás) y capa ----------
// Reparte los z-index de una capa según el orden de la lista
function repartirOrden(elementos, capa) {
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].dataset.z = capa * 1000 + 2 + i;
    aplicarEstilo(elementos[i]);
  }
}

// Al frente / atrás, pero solo dentro de su capa
function moverOrden(img, alFrente) {
  let capa = Number(img.dataset.capa);
  let resto = mueblesDeCapa(capa).filter(function (m) {
    return m !== img;
  });
  if (alFrente) {
    resto.push(img);
  } else {
    resto.unshift(img);
  }
  repartirOrden(resto, capa);
  guardarSala();
}

// Cambia el mueble de un lado de los personajes al otro
function cambiarCapa() {
  let nueva = 1;
  if (Number(seleccionado.dataset.capa) === 1) {
    nueva = 0;
  }
  seleccionado.dataset.capa = nueva;

  let destino = mueblesDeCapa(nueva).filter(function (m) {
    return m !== seleccionado;
  });
  destino.push(seleccionado);          // en su nueva capa se coloca el primero por delante
  repartirOrden(destino, nueva);

  guardarSala();
  textoBotonCapa();
}

// El botón dice a dónde va a mandar el mueble
function textoBotonCapa() {
  if (seleccionado === null) {
    return;
  }
  if (Number(seleccionado.dataset.capa) === 1) {
    botonCapa.textContent = "Tras personajes";
  } else {
    botonCapa.textContent = "Ante personajes";
  }
}

// ---------- Barra de controles del mueble ----------
function crearBarra() {
  barra = document.createElement("div");
  barra.className = "barra-mueble";
  barra.hidden = true;

  let acciones = [
    { texto: "−",         titulo: "Más pequeño",   accion: function () { cambiarEscala(1 / 1.15); } },
    { texto: "+",         titulo: "Más grande",    accion: function () { cambiarEscala(1.15); } },
    { texto: "Espejo",    titulo: "Voltear",       accion: voltear },
    { texto: "Al frente", titulo: "Traer al frente (dentro de su capa)", accion: function () { moverOrden(seleccionado, true); } },
    { texto: "Atrás",     titulo: "Enviar atrás (dentro de su capa)",    accion: function () { moverOrden(seleccionado, false); } },
    { texto: "Capa",      titulo: "Pasar al otro lado de los personajes", accion: cambiarCapa },
    { texto: "Quitar",    titulo: "Devolver al inventario", accion: quitarSeleccionado }
  ];

  for (let i = 0; i < acciones.length; i++) {
    let b = document.createElement("button");
    b.textContent = acciones[i].texto;
    b.title = acciones[i].titulo;
    b.addEventListener("click", acciones[i].accion);
    barra.appendChild(b);
    if (acciones[i].texto === "Capa") {
      botonCapa = b;
    }
  }

  document.body.appendChild(barra);
}

function cambiarEscala(factor) {
  let nueva = Number(seleccionado.dataset.escala) * factor;
  if (nueva < 3) { nueva = 3; }
  if (nueva > 90) { nueva = 90; }
  seleccionado.dataset.escala = nueva;
  aplicarEstilo(seleccionado);
  guardarSala();
  colocarBarra();
}

function voltear() {
  if (seleccionado.dataset.espejo === "1") {
    seleccionado.dataset.espejo = 0;
  } else {
    seleccionado.dataset.espejo = 1;
  }
  aplicarEstilo(seleccionado);
  guardarSala();
}

function quitarSeleccionado() {
  seleccionado.remove();
  seleccionado = null;
  barra.hidden = true;
  guardarSala();
  pintarInventario();
}

function seleccionar(img) {
  if (seleccionado !== null) {
    seleccionado.classList.remove("seleccionado");
  }
  seleccionado = img;
  seleccionado.classList.add("seleccionado");
}

function deseleccionar() {
  if (seleccionado !== null) {
    seleccionado.classList.remove("seleccionado");
  }
  seleccionado = null;
  barra.hidden = true;
}

// Coloca la barra encima del mueble seleccionado
function colocarBarra() {
  if (seleccionado === null) {
    return;
  }
  textoBotonCapa();
  barra.hidden = false;
  let caja = seleccionado.getBoundingClientRect();
  let ancho = barra.offsetWidth;

  let izquierda = caja.left + caja.width / 2 - ancho / 2;
  let arriba = caja.top - barra.offsetHeight - 10;

  if (izquierda < 8) { izquierda = 8; }
  if (izquierda + ancho > window.innerWidth - 8) { izquierda = window.innerWidth - ancho - 8; }
  if (arriba < 70) { arriba = caja.bottom + 10; }     // si no cabe arriba, va debajo

  barra.style.left = izquierda + "px";
  barra.style.top = arriba + "px";
}

// ---------- Inventario (panel inferior) ----------
function pintarInventario() {
  let comprados = leerLista("comprados");
  let colocados = idsColocados();
  lista.innerHTML = "";

  let hayAlguno = false;
  for (let i = 0; i < comprados.length; i++) {
    if (colocados.includes(comprados[i])) {
      continue;                       // ya está puesto en una habitación
    }
    hayAlguno = true;
    let datos = buscarMueble(comprados[i]);

    let item = document.createElement("img");
    item.className = "item-inventario";
    item.src = datos.img;
    item.alt = datos.nombre;
    item.title = datos.nombre;
    item.draggable = false;
    item.dataset.id = datos.id;

    item.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      // Los muebles nuevos salen delante de los personajes y encima de los demás de esa capa
      let z = 1000 + 2 + mueblesDeCapa(1).length;
      let nuevo = crearMueble(datos.id, 50, 50, 20, 0, 1, z);
      seleccionar(nuevo);
      empezarArrastre(nuevo, e);
    });

    lista.appendChild(item);
  }

  if (hayAlguno === false) {
    lista.textContent = "No tienes muebles por colocar. Compra alguno en el catálogo.";
  }
}

function abrirPanel() {
  panel.classList.add("abierto");
}

// Cierra del todo: también quita el modo pantalla completa
function cerrarPanel() {
  panel.classList.remove("abierto");
  panel.classList.remove("completo");
  botonAmpliar.textContent = "Ampliar";
}

function alternarCompleto() {
  if (panel.classList.contains("completo")) {
    panel.classList.remove("completo");
    botonAmpliar.textContent = "Ampliar";
  } else {
    panel.classList.add("completo");
    botonAmpliar.textContent = "Reducir";
    barra.hidden = true;
  }
}

// ---------- Arrastrar ----------
let arrastrado = null;

function empezarArrastre(img, e) {
  arrastrado = img;
  barra.hidden = true;
  img.classList.add("arrastrando");
  img.style.zIndex = 2000;             // mientras lo arrastras, se ve por encima de los demás
  cerrarPanel();                       // el inventario baja solo al agarrar
  zonaSoltar.hidden = false;           // y aparece la franja para devolverlo al inventario
  moverArrastrado(e);
  document.addEventListener("pointermove", moverArrastrado);
  document.addEventListener("pointerup", soltarArrastrado);
  document.addEventListener("pointercancel", soltarArrastrado);
}

function moverArrastrado(e) {
  let caja = contenedor.getBoundingClientRect();   // tiene en cuenta el scroll
  let x = (e.clientX - caja.left) / caja.width * 100;
  let y = (e.clientY - caja.top) / caja.height * 100;

  if (x < 0) { x = 0; }
  if (x > 100) { x = 100; }
  if (y < 0) { y = 0; }
  if (y > 100) { y = 100; }

  ponerPosicion(arrastrado, x, y);
}

function soltarArrastrado(e) {
  document.removeEventListener("pointermove", moverArrastrado);
  document.removeEventListener("pointerup", soltarArrastrado);
  document.removeEventListener("pointercancel", soltarArrastrado);
  arrastrado.classList.remove("arrastrando");
  aplicarEstilo(arrastrado);           // recupera su z-index normal

  // Si lo sueltas sobre la franja de abajo, vuelve al inventario
  let alto = zonaSoltar.offsetHeight;  // se mide antes de esconderla
  zonaSoltar.hidden = true;

  if (e.clientY > window.innerHeight - alto) {
    arrastrado.remove();
    seleccionado = null;
    arrastrado = null;
    guardarSala();
    pintarInventario();
    abrirPanel();
    return;
  }

  arrastrado = null;
  guardarSala();
  pintarInventario();
  abrirPanel();                        // cuando terminas de colocar, vuelve a subir
  colocarBarra();                      // y salen los controles del mueble
}

// ---------- Scroll lateral con el puntero ----------
// Calcula hacia dónde y a qué velocidad hay que mover el scroll
function calcularVelocidad(e) {
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  velocidadScroll = 0;

  if (decorando === false || escenaScroll === null) {
    return;
  }
  // Sobre los paneles y botones no se mueve
  if (e.target.closest(".panel-inventario") || e.target.closest(".barra-mueble") || e.target.closest(".hud")) {
    return;
  }

  let borde = window.innerWidth * 0.1;           // el 10 % de cada lado
  if (e.clientX < borde) {
    velocidadScroll = -velocidadMaxima * (1 - e.clientX / borde);
  } else if (e.clientX > window.innerWidth - borde) {
    velocidadScroll = velocidadMaxima * (1 - (window.innerWidth - e.clientX) / borde);
  }
}

// Cada 16 ms mueve el scroll un poquito
function moverScroll() {
  if (velocidadScroll === 0 || escenaScroll === null) {
    return;
  }
  let paso = Math.round(velocidadScroll);
  if (paso === 0) {
    if (velocidadScroll > 0) { paso = 1; } else { paso = -1; }
  }

  let antes = escenaScroll.scrollLeft;
  escenaScroll.scrollLeft = antes + paso;

  // Si llevas un mueble agarrado, tiene que seguir bajo el puntero mientras se mueve el fondo
  if (arrastrado !== null && escenaScroll.scrollLeft !== antes) {
    moverArrastrado({ clientX: ultimoX, clientY: ultimoY });
  }
}

setInterval(moverScroll, 16);

// ---------- Modo decorar ----------
function entrarDecorar() {
  decorando = true;
  document.body.classList.add("decorando");
  botonDecorar.textContent = "Guardar";
  pintarInventario();
  abrirPanel();
}

function salirDecorar() {
  decorando = false;
  velocidadScroll = 0;
  document.body.classList.remove("decorando");
  botonDecorar.textContent = "Decorar";
  deseleccionar();
  cerrarPanel();
}

// ---------- Crear los elementos de la interfaz ----------
function crearInterfaz() {
  panel = document.createElement("div");
  panel.className = "panel-inventario";

  let cabecera = document.createElement("div");
  cabecera.className = "cabecera-inventario";

  let titulo = document.createElement("p");
  titulo.className = "titulo-inventario";
  titulo.textContent = "Inventario";

  botonAmpliar = document.createElement("button");
  botonAmpliar.textContent = "Ampliar";
  botonAmpliar.addEventListener("click", alternarCompleto);

  let botonEsconder = document.createElement("button");
  botonEsconder.textContent = "Esconder";
  botonEsconder.addEventListener("click", cerrarPanel);

  cabecera.appendChild(titulo);
  cabecera.appendChild(botonAmpliar);
  cabecera.appendChild(botonEsconder);

  // Clic en la barra de arriba (fuera de los botones): estira el inventario,
  // y si ya está estirado, lo mete hacia abajo
  cabecera.addEventListener("click", function (e) {
    if (e.target.closest("button") !== null) {
      return;
    }
    if (panel.classList.contains("completo")) {
      cerrarPanel();
    } else {
      alternarCompleto();
    }
  });

  lista = document.createElement("div");
  lista.className = "lista-inventario";

  panel.appendChild(cabecera);
  panel.appendChild(lista);
  document.body.appendChild(panel);

  // Franja que aparece al arrastrar: soltar aquí devuelve el mueble al inventario
  zonaSoltar = document.createElement("div");
  zonaSoltar.className = "zona-soltar";
  zonaSoltar.textContent = "Suelta aquí para guardarlo en el inventario";
  zonaSoltar.hidden = true;
  document.body.appendChild(zonaSoltar);

  crearBarra();

  botonDecorar = document.createElement("button");
  botonDecorar.id = "btn-decorar";
  botonDecorar.textContent = "Decorar";
  document.querySelector(".hud").appendChild(botonDecorar);

  botonDecorar.addEventListener("click", function () {
    if (decorando) {
      salirDecorar();
    } else {
      entrarDecorar();
    }
  });

  // El botón "Inventario" abre o esconde el panel (y activa el modo decorar si no lo estaba)
  document.getElementById("btn-inventario").addEventListener("click", function () {
    if (decorando === false) {
      entrarDecorar();
    } else if (panel.classList.contains("abierto")) {
      cerrarPanel();
    } else {
      abrirPanel();
    }
  });

  // Clic en un sitio vacío: se quitan los controles
  document.addEventListener("pointerdown", function (e) {
    if (seleccionado === null) {
      return;
    }
    if (e.target.closest(".mueble-colocado") || e.target.closest(".barra-mueble") || e.target.closest(".panel-inventario")) {
      return;
    }
    deseleccionar();
  });

  // Scroll con el puntero en los bordes
  document.addEventListener("pointermove", calcularVelocidad);
  document.documentElement.addEventListener("mouseleave", function () {
    velocidadScroll = 0;               // si el puntero sale de la ventana, se para
  });

  // Si haces scroll en la habitación, la barra ya no está bien colocada
  if (escenaScroll !== null) {
    escenaScroll.addEventListener("scroll", function () {
      barra.hidden = true;
    });
  }
}

crearInterfaz();
pintarColocados();