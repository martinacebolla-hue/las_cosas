let personaje = leerTexto("personaje", "jerome");
let mio = document.getElementById("mi-personaje");

// En el salón solo aparece el personaje que has elegido
mio.src = rutaPersonaje(personaje);
mio.alt = "Tu personaje: " + personaje;

mostrarSaldo();
