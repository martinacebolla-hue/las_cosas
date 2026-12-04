let noche = leerTexto("noche", "no");
let yo = leerTexto("personaje", "jerome");

mostrarSaldo();

if (noche === "si") {
  // Versión de noche: la pareja está dormida en la cama (ya viene dibujada en la imagen)
  document.getElementById("fondo-dormitorio").src = "assets/img/habitaciones/dormitorio_noche.webp";

  // No hay personajes de pie
  document.getElementById("mi-personaje").hidden = true;
  document.getElementById("pareja").hidden = true;

  let zonaJerome = document.getElementById("zona-jerome");
  let zonaSylvie = document.getElementById("zona-sylvie");
  zonaJerome.hidden = false;
  zonaSylvie.hidden = false;

  // Clic en TU personaje dormido: sueños
  // (la zona de tu pareja la usaremos para el menú de relación)
  if (yo === "jerome") {
    zonaJerome.href = "sueno.html";
  } else {
    zonaSylvie.href = "sueno.html";
  }
} else {
  // Versión de día: los dos personajes de pie
  mostrarPersonajes(true);
}

// Al salir por la puerta, amanece
document.getElementById("puerta-pasillo").addEventListener("click", function () {
  guardar("noche", "no");
}); 