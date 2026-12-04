// Adapta la escena a cada móvil: la imagen cubre toda la pantalla, sin huecos a los lados
let consultaMovil = window.matchMedia("(pointer: coarse), (max-height: 520px)");

// 1 = se recorta por arriba (el suelo y los personajes siempre se ven). 0 = se recorta por abajo
let alineacionVertical = 1;

function adaptarEscena() {
  let mundo = document.querySelector(".mundo");
  let caja = mundo || document.querySelector(".cuarto") || document.querySelector(".pasillo");
  if (caja === null) {
    return;
  }
  let fondo = caja.querySelector("img");        // la primera imagen es el fondo

  // En ordenador no se toca nada
  if (consultaMovil.matches === false) {
    caja.style.cssText = "";
    fondo.style.cssText = "";
    return;
  }
  if (fondo.naturalWidth === 0) {
    return;                                     // la imagen aún no ha cargado
  }

  let anchoPantalla = window.innerWidth;
  let altoPantalla = window.innerHeight;

  // Cuánto hay que agrandarla para cubrir ancho y alto: se usa el mayor
  let escala = Math.max(anchoPantalla / fondo.naturalWidth, altoPantalla / fondo.naturalHeight);
  let ancho = fondo.naturalWidth * escala;
  let alto = fondo.naturalHeight * escala;
  let recorte = (alto - altoPantalla) * alineacionVertical;

  fondo.style.width = "100%";
  fondo.style.height = "100%";
  caja.style.width = ancho + "px";
  caja.style.height = alto + "px";

  if (mundo !== null) {
    // Habitaciones con scroll lateral: si sobra ancho, se desliza con el dedo
    caja.style.marginTop = -recorte + "px";
  } else {
    // Cocina y pasillo: se centra y se recorta por arriba
    caja.style.position = "fixed";
    caja.style.aspectRatio = "auto";
    caja.style.left = (anchoPantalla - ancho) / 2 + "px";
    caja.style.top = -recorte + "px";
  }
}

window.addEventListener("resize", adaptarEscena);
window.addEventListener("orientationchange", adaptarEscena);
window.addEventListener("load", adaptarEscena);
consultaMovil.addEventListener("change", adaptarEscena);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", adaptarEscena);
}

let primerFondo = document.querySelector(".mundo img, .cuarto img, .pasillo img");
if (primerFondo !== null) {
  primerFondo.addEventListener("load", adaptarEscena);
}
adaptarEscena();