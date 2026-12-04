let marco = document.getElementById("marco");
let portada = document.getElementById("portada");
let botonEmpezar = document.getElementById("btn-empezar");

// ---------- Música: vive aquí, así que no se corta al cambiar de habitación ----------
let musica = new Audio("assets/audio/musica/bandasonora.mp3");
musica.loop = true;
musica.volume = 0.4;
musica.preload = "auto";
window.musicaJuego = musica;   // para que las páginas de dentro puedan pausarla

musica.addEventListener("error", function () {
  console.log("No se puede cargar la música:", musica.src);
});

// Si recargas la página, retoma la música por donde iba
function ponerTiempoMusica() {
  let tiempo = Number(localStorage.getItem("musicaTiempo"));
  if (tiempo > 0 && tiempo < musica.duration) {
    musica.currentTime = tiempo;
  }
}

if (musica.readyState >= 1) {
  ponerTiempoMusica();
} else {
  musica.addEventListener("loadedmetadata", ponerTiempoMusica, { once: true });
}

setInterval(function () {
  if (musica.paused === false) {
    localStorage.setItem("musicaTiempo", musica.currentTime);
  }
}, 500);

// ---------- Recordar en qué página estabas ----------
function paginaGuardada() {
  let pagina = localStorage.getItem("paginaActual");
  if (pagina === null || pagina === "" || pagina === "juego.html") {
    return "index.html";
  }
  return pagina;
}

// Cada vez que cambia la página de dentro, se apunta cuál es
marco.addEventListener("load", function () {
  try {
    let pagina = marco.contentWindow.location.pathname.split("/").pop();
    if (pagina !== "") {
      localStorage.setItem("paginaActual", pagina);
    }
  } catch (error) {
    // nada
  }
});

// ---------- Empezar ----------
// Este clic es el "permiso" que necesita el navegador para dejar sonar la música
botonEmpezar.addEventListener("click", function () {
  musica.play();
    // En móvil: pantalla completa y horizontal (si el navegador lo permite)
  if (window.matchMedia("(pointer: coarse)").matches) {
    let raiz = document.documentElement;
    let pedir = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
    if (pedir) {
      Promise.resolve(pedir.call(raiz)).then(function () {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock("landscape").catch(function () {});
        }
      }).catch(function () {});
    }
  }
  marco.src = paginaGuardada();
  portada.hidden = true;
});