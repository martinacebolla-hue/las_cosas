function empezarPartida(personaje) {
  guardar("personaje", personaje);
  guardarLista("comprados", []);
    // Una partida nueva empieza con las habitaciones vacías
  let salasJuego = ["salon", "cocina", "bano", "dormitorio", "pasillo"];
  for (let i = 0; i < salasJuego.length; i++) {
    localStorage.removeItem("colocados_" + salasJuego[i]);
  }

  // Valores con los que empieza una partida nueva
  guardar("saldo", 0);
  guardar("amor", 50);
  guardar("felicidad", 50);

  window.location.href = "salon.html";
}

document.getElementById("btn-jerome").addEventListener("click", function () {
  empezarPartida("jerome");
});

document.getElementById("btn-sylvie").addEventListener("click", function () {
  empezarPartida("sylvie");
});