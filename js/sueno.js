let video = document.getElementById("video-sueno");
let botonSaltar = document.getElementById("btn-saltar");
let botonVer = document.getElementById("btn-ver");

// ---------- Música del marco (juego.html) ----------
function musicaDelMarco() {
  try {
    return window.top.musicaJuego || null;
  } catch (error) {
    return null;
  }
}

function pausarMusica() {
  let m = musicaDelMarco();
  if (m !== null) {
    m.pause();
  }
}

function reanudarMusica() {
  let m = musicaDelMarco();
  if (m !== null && m.paused) {
    let promesa = m.play();
    if (promesa !== undefined) {
      promesa.catch(function () {});
    }
  }
}

// ---------- Elegir el sueño ----------
// Al azar; si hay más de uno, no repite el último que viste
function elegirSueno() {
  if (suenos.length === 1) {
    return suenos[0];
  }
  let ultimo = leerNumero("ultimoSueno", -1);
  let n = ultimo;
  while (n === ultimo) {
    n = Math.floor(Math.random() * suenos.length);
  }
  guardar("ultimoSueno", n);
  return suenos[n];
}

// ---------- Terminar: vuelves al dormitorio, ya de día ----------
let terminado = false;

function terminar() {
  if (terminado) {
    return;
  }
  terminado = true;
  reanudarMusica();
  guardar("noche", "no");
  window.location.href = "dormitorio.html";
}

video.addEventListener("ended", terminar);
botonSaltar.addEventListener("click", terminar);

// Si te vas de la página de otra forma, la música no se queda pausada
window.addEventListener("pagehide", reanudarMusica);

video.addEventListener("error", function () {
  console.log("No se puede cargar el vídeo:", video.src);
});

// ---------- Empezar ----------
let sueno = elegirSueno();
video.src = sueno.archivo;
pausarMusica();

// Si el navegador no deja empezar solo, sale un botón para pulsarlo
let promesa = video.play();
if (promesa !== undefined) {
  promesa.catch(function () {
    botonVer.hidden = false;
  });
}

botonVer.addEventListener("click", function () {
  video.play();
  botonVer.hidden = true;
});