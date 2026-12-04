let calleActual = 0;
let encuestadas = 0;
let disponibles = [];       // transeúntes que aún pueden salir en esta calle
let transeunteActual = null;
let zonaActual = null;
let respuestas = [];        // lo que contesta el transeúnte, pregunta a pregunta
let preguntaActual = 0;     // en cuál vamos (0 a 4); 5 = terminada
let sonidoActual = null;    // el sonido del encuestado que suena ahora
let temporizador = null;    // pausa pendiente entre sonidos

let zona1 = document.getElementById("zona1");
let zona2 = document.getElementById("zona2");
let zona3 = document.getElementById("zona3");
let encuentro = document.getElementById("encuentro");
let finCalle = document.getElementById("fin-calle");
let btnEnviar = document.getElementById("btn-enviar");
let bloques = document.querySelectorAll(".pregunta");

let ruta = "assets/audio/efectos/";

let sonidoDinero = new Audio(ruta + "dinero-entra.mp3");

// Listas de sonidos (arrays de Audio)
let sonidosPregunta = [
  new Audio(ruta + "pregunta1.mp3"),
  new Audio(ruta + "pregunta2.mp3"),
  new Audio(ruta + "pregunta3.mp3"),
  new Audio(ruta + "pregunta4.mp3")
];

let siHombre = [
  new Audio(ruta + "si_hombre_1.mp3"),
  new Audio(ruta + "si_hombre_2.mp3"),
  new Audio(ruta + "si_hombre_3.mp3")
];
let noHombre = [
  new Audio(ruta + "no_hombre_1.mp3"),
  new Audio(ruta + "no_hombre_2.mp3")
];
let siMujer = [
  new Audio(ruta + "si_mujer_1.mp3"),
  new Audio(ruta + "si_mujer_2.mp3")
];
let noMujer = [
  new Audio(ruta + "no_mujer_1.mp3"),
  new Audio(ruta + "no_mujer_2.mp3")
];

// Sí o no al azar
function respuestaAlAzar() {
  if (Math.random() < 0.5) {
    return "si";
  }
  return "no";
}

// Saca un elemento al azar de una lista (y lo quita de ella)
function sacarAlAzar(lista) {
  let i = Math.floor(Math.random() * lista.length);
  return lista.splice(i, 1)[0];
}

// Elige un elemento al azar de una lista (sin quitarlo)
function elegirAlAzar(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Coloca una zona según sus datos [left, top, width, height]
function colocarZona(zona, datos) {
  zona.style.left = datos[0] + "%";
  zona.style.top = datos[1] + "%";
  zona.style.width = datos[2] + "%";
  zona.style.height = datos[3] + "%";
  zona.hidden = false;
}

// Hace que la foto cubra toda la pantalla sin deformarse
function ajustarCalle() {
  let fondo = document.getElementById("fondo-calle");
  let mundo = document.querySelector(".mundo");

  if (fondo.naturalWidth === 0) {
    return;
  }

  let escalaAncho = window.innerWidth / fondo.naturalWidth;
  let escalaAlto = window.innerHeight / fondo.naturalHeight;
  let escala = escalaAncho;
  if (escalaAlto > escalaAncho) {
    escala = escalaAlto;
  }

  let ancho = fondo.naturalWidth * escala;
  let alto = fondo.naturalHeight * escala;

  mundo.style.width = ancho + "px";
  mundo.style.height = alto + "px";
  mundo.style.marginTop = (window.innerHeight - alto) + "px";
}

// Muestra cuántas encuestas llevas en esta calle
function actualizarContador() {
  document.getElementById("contador").textContent = encuestadas + "/3";
}

// Pone la calle que toque y reinicia las zonas
function mostrarCalle() {
  let calle = calles[calleActual];
  document.getElementById("fondo-calle").src = calle.img;

  colocarZona(zona1, calle.zonas[0]);
  colocarZona(zona2, calle.zonas[1]);
  colocarZona(zona3, calle.zonas[2]);

  encuestadas = 0;
  actualizarContador();
  disponibles = transeuntes.slice();   // copia de la lista completa
  finCalle.hidden = true;
  document.getElementById("escena").scrollLeft = 0;
}

// Resalta la pregunta "numero" y apaga las demás (-1 = ninguna)
function marcarActiva(numero) {
  bloques[0].classList.toggle("activa", numero === 0);
  bloques[1].classList.toggle("activa", numero === 1);
  bloques[2].classList.toggle("activa", numero === 2);
  bloques[3].classList.toggle("activa", numero === 3);
  bloques[4].classList.toggle("activa", numero === 4);
}

// Corta cualquier sonido que esté sonando o esperando
function callarEncuestado() {
  clearTimeout(temporizador);
  if (sonidoActual !== null) {
    sonidoActual.onended = null;
    sonidoActual.pause();
  }
}

// Es mujer si el nombre de su imagen contiene "mujer"
function esMujer() {
  return transeunteActual.img.includes("mujer");
}

// El encuestado contesta a la pregunta "numero" con un sonido de su sexo
function responder(numero) {
  let lista;
  if (esMujer()) {
    lista = noMujer;
    if (respuestas[numero] === "si") {
      lista = siMujer;
    }
  } else {
    lista = noHombre;
    if (respuestas[numero] === "si") {
      lista = siHombre;
    }
  }

  sonidoActual = elegirAlAzar(lista);
  sonidoActual.currentTime = 0;
  sonidoActual.play();
}

// Suena la pregunta y, al acabar, el encuestado responde
function preguntar(numero) {
  callarEncuestado();
  marcarActiva(numero);

  sonidoActual = elegirAlAzar(sonidosPregunta);
  sonidoActual.onended = function () {
    // pequeña pausa antes de que conteste
    temporizador = setTimeout(function () {
      responder(numero);
    }, 300);
  };
  sonidoActual.currentTime = 0;
  sonidoActual.play();
}

// Clic en una zona: sale un transeúnte al azar con 5 preguntas al azar
function abrirEncuentro(zona) {
  callarEncuestado();
  zonaActual = zona;
  transeunteActual = sacarAlAzar(disponibles);

  document.getElementById("transeunte").src = transeunteActual.img;
  document.getElementById("transeunte").alt = transeunteActual.nombre;
  document.getElementById("ficha-nombre").textContent =
    transeunteActual.nombre + ", " + transeunteActual.edad + " años";
  document.getElementById("ficha-pago").textContent = transeunteActual.pago + " €";

  let lista = preguntas.slice();
  document.getElementById("texto1").textContent = sacarAlAzar(lista);
  document.getElementById("texto2").textContent = sacarAlAzar(lista);
  document.getElementById("texto3").textContent = sacarAlAzar(lista);
  document.getElementById("texto4").textContent = sacarAlAzar(lista);
  document.getElementById("texto5").textContent = sacarAlAzar(lista);

  // El transeúnte decide sus 5 respuestas (tú las descubres por el sonido)
  respuestas = [respuestaAlAzar(), respuestaAlAzar(), respuestaAlAzar(), respuestaAlAzar(), respuestaAlAzar()];
  preguntaActual = 0;

  document.getElementById("encuesta").reset();   // desmarca todo
  btnEnviar.disabled = true;
  encuentro.hidden = false;
  marcarActiva(0);

  // La primera pregunta suena medio segundo después de aparecer
  temporizador = setTimeout(function () {
    preguntar(0);
  }, 500);
}

zona1.addEventListener("click", function () { abrirEncuentro(zona1); });
zona2.addEventListener("click", function () { abrirEncuentro(zona2); });
zona3.addEventListener("click", function () { abrirEncuentro(zona3); });

// Tocar al transeúnte repite la pregunta actual
document.getElementById("transeunte").addEventListener("click", function () {
  if (preguntaActual <= 4) {
    preguntar(preguntaActual);
  }
});

// Cuando marcas una respuesta, pasa a la siguiente pregunta
document.getElementById("encuesta").addEventListener("change", function () {
  if (preguntaActual > 4) {
    return;
  }

  callarEncuestado();
  preguntaActual = preguntaActual + 1;

  if (preguntaActual <= 4) {
    temporizador = setTimeout(function () {
      preguntar(preguntaActual);
    }, 600);
  } else {
    marcarActiva(-1);
    btnEnviar.disabled = false;   // ya has apuntado las 5
  }
});

// Enviar: cobras
btnEnviar.addEventListener("click", function () {
  callarEncuestado();

  let saldo = leerNumero("saldo", 0) + transeunteActual.pago;
  guardar("saldo", saldo);
  mostrarSaldo();
  sonidoDinero.currentTime = 0;
  sonidoDinero.play();

  encuentro.hidden = true;
  zonaActual.hidden = true;            // esa zona ya está encuestada
  encuestadas = encuestadas + 1;
  actualizarContador();

  if (encuestadas === 3) {
    finCalle.hidden = false;
  }
});

// Siguiente: otra calle al azar, nunca la misma
document.getElementById("btn-siguiente").addEventListener("click", function () {
  calleActual = (calleActual + 1 + Math.floor(Math.random() * (calles.length - 1))) % calles.length;
  mostrarCalle();
});

// Volver a casa: dormitorio de noche
document.getElementById("btn-volver").addEventListener("click", function () {
  guardar("noche", "si");
  window.location.href = "dormitorio.html";
});

// Reajustar la foto al cargar y al cambiar el tamaño de la ventana
document.getElementById("fondo-calle").addEventListener("load", ajustarCalle);
window.addEventListener("resize", ajustarCalle);

// Al entrar: calle aleatoria
calleActual = Math.floor(Math.random() * calles.length);
mostrarCalle();
mostrarSaldo();