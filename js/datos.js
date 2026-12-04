// ---------- Calles ----------
// zonas: [left, top, width, height] en % de la imagen
let calles = [
  { img: "assets/img/calles/calle1.jpg",  zonas: [[29, 76, 15, 24], [42, 72, 13, 28], [67, 74, 12, 26]] },
  { img: "assets/img/calles/calle2.webp", zonas: [[33, 29, 21, 52], [55, 31, 17, 43], [70, 29, 19, 70]] },
  { img: "assets/img/calles/calle3.jpg",  zonas: [[49, 73, 6, 22],  [54, 74, 6, 21],  [83, 74, 6, 22]] },
  { img: "assets/img/calles/calle4.webp", zonas: [[57, 40, 12, 58], [70, 35, 14, 40], [33, 41, 8, 36]] },
  { img: "assets/img/calles/calle5.webp", zonas: [[48, 39, 18, 61], [43, 41, 9, 41],  [70, 37, 9, 35]] },
  { img: "assets/img/calles/calle6.webp", zonas: [[49, 40, 8, 33],  [63, 41, 6, 28],  [84, 40, 8, 47]] }
];

// ---------- Transeúntes (lista común, valen para cualquier calle) ----------
let transeuntes = [
  { img: "assets/img/personajes/hombre1.png", nombre: "Antoine", edad: 37, pago: 20 },
  { img: "assets/img/personajes/hombre2.png", nombre: "John",    edad: 26, pago: 25 },
  { img: "assets/img/personajes/hombre3.png", nombre: "Marcel",  edad: 52, pago: 15 },
  { img: "assets/img/personajes/hombre4.png", nombre: "Lucien",  edad: 44, pago: 30 },
  { img: "assets/img/personajes/hombre5.png", nombre: "Paul",    edad: 31, pago: 20 },
  { img: "assets/img/personajes/hombre6.png", nombre: "Henri",   edad: 60, pago: 15 },
  { img: "assets/img/personajes/hombre7.png", nombre: "Gérard",  edad: 48, pago: 25 },
  { img: "assets/img/personajes/mujer1.png",  nombre: "Colette", edad: 29, pago: 20 },
  { img: "assets/img/personajes/mujer2.png",  nombre: "Simone",  edad: 41, pago: 30 },
  { img: "assets/img/personajes/mujer3.png",  nombre: "Odile",   edad: 55, pago: 15 },
  { img: "assets/img/personajes/mujer4.png",  nombre: "Monique", edad: 36, pago: 25 }
];

// ---------- Preguntas de la encuesta ----------
let preguntas = [
  "¿Cree que la publicidad influye en lo que compra?",
  "¿Le gustaría vivir en una casa más grande?",
  "¿Ha comprado algo este mes que no necesitaba?",
  "¿Cree que el dinero da la felicidad?",
  "¿Prefiere los muebles antiguos a los modernos?",
  "¿Se fija en los escaparates cuando pasea?",
  "¿Cree que su salario es suficiente para vivir como desea?",
  "¿Compra a plazos?",
  "¿Le importa más la comodidad que el precio?",
  "¿Cambiaría de trabajo por ganar más dinero?"
];

// ---------- Muebles del catálogo ----------
// No cambies los "id" una vez que empieces a jugar, porque las compras se guardan por id.
let muebles = [
  // Salón
  { id: 0,  nombre: "Balda de madera",       categoria: "Salón",      precio: 25,  img: "assets/img/muebles/balda.png" },
  { id: 1,  nombre: "Jarrón verde",          categoria: "Salón",      precio: 40,  img: "assets/img/muebles/jarron.png" },
  { id: 2,  nombre: "Lámpara seta naranja",  categoria: "Salón",      precio: 60,  img: "assets/img/muebles/lamparanaranja.png" },
  { id: 3,  nombre: "Lámpara de pie",        categoria: "Salón",      precio: 90,  img: "assets/img/muebles/lamparapie.png" },
  { id: 4,  nombre: "Mesa café Oliva",       categoria: "Salón",      precio: 150, img: "assets/img/muebles/mesaoliva.png" },
  { id: 5,  nombre: "Silla tubular",         categoria: "Salón",      precio: 70,  img: "assets/img/muebles/sillatubular.png" },
  { id: 6,  nombre: "Sillón azul",           categoria: "Salón",      precio: 180, img: "assets/img/muebles/sillonazul.png" },
  { id: 7,  nombre: "Sofá de cuero",         categoria: "Salón",      precio: 300, img: "assets/img/muebles/sofacuero.png" },
  { id: 8,  nombre: "Taburete mariposa",     categoria: "Salón",      precio: 45,  img: "assets/img/muebles/taburetemadera.png" },
  { id: 9,  nombre: "Aplique de pared",      categoria: "Salón",      precio: 35,  img: "assets/img/muebles/aplique.png" },
  { id: 10, nombre: "Cuadro pequeño",        categoria: "Salón",      precio: 25,  img: "assets/img/muebles/cuadropeque.png" },
  { id: 11, nombre: "Gramófono",             categoria: "Salón",      precio: 120, img: "assets/img/muebles/gramofono.png" },
  { id: 12, nombre: "Lámpara modernista",    categoria: "Salón",      precio: 110, img: "assets/img/muebles/lamparamodernista.png" },
  { id: 13, nombre: "Pila de libros",        categoria: "Salón",      precio: 15,  img: "assets/img/muebles/libros.png" },
  { id: 14, nombre: "Reloj sol",             categoria: "Salón",      precio: 40,  img: "assets/img/muebles/relojsol.png" },
  { id: 15, nombre: "Set de cuadros",        categoria: "Salón",      precio: 45,  img: "assets/img/muebles/setcuadros.png" },
  { id: 16, nombre: "Sillón hongo",          categoria: "Salón",      precio: 160, img: "assets/img/muebles/sillonhongo.png" },
  { id: 17, nombre: "Vela",                  categoria: "Salón",      precio: 10,  img: "assets/img/muebles/vela.png" },
  { id: 18, nombre: "Planta",                categoria: "Salón",      precio: 15,  img: "assets/img/muebles/planta.png" },
  // Cocina
  { id: 19, nombre: "Mesa y sillas de metal", categoria: "Cocina",    precio: 250, img: "assets/img/muebles/mesaysillasmetal.png" },
  { id: 20, nombre: "Nevera Philips",        categoria: "Cocina",     precio: 280, img: "assets/img/muebles/nevera.png" },
  { id: 21, nombre: "Olla a presión",        categoria: "Cocina",     precio: 30,  img: "assets/img/muebles/olla.png" },
  { id: 22, nombre: "Silla Panton",          categoria: "Cocina",     precio: 80,  img: "assets/img/muebles/sillapanton.png" },
  { id: 23, nombre: "Taburete de felpa",     categoria: "Cocina",     precio: 35,  img: "assets/img/muebles/taburetefelpa.png" },
  { id: 24, nombre: "Taburete de hierro",    categoria: "Cocina",     precio: 20,  img: "assets/img/muebles/taburetehierro.png" },
  { id: 25, nombre: "Tetera",                categoria: "Cocina",     precio: 18,  img: "assets/img/muebles/tetera.png" },
  // Baño
  { id: 26, nombre: "Mueble de lavabo",      categoria: "Baño",       precio: 200, img: "assets/img/muebles/lavabo.png" },
  { id: 27, nombre: "Toalla",                categoria: "Baño",       precio: 12,  img: "assets/img/muebles/toalla.png" },
  // Dormitorio
  { id: 28, nombre: "Mesilla redonda",       categoria: "Dormitorio", precio: 60,  img: "assets/img/muebles/mesilla.png" },
  { id: 29, nombre: "Tocador",               categoria: "Dormitorio", precio: 140, img: "assets/img/muebles/tocador.png" },
  { id: 30, nombre: "Lámpara flor",          categoria: "Dormitorio", precio: 55,  img: "assets/img/muebles/lamparaflor.png" },
  { id: 31, nombre: "Lámpara luna",          categoria: "Dormitorio", precio: 50,  img: "assets/img/muebles/lamparaluna.png" }
];

// ---------- Sueños (vídeos) ----------
// Para añadir otro sueño, copia una línea y cambia el nombre del archivo
let suenos = [
  { archivo: "assets/video/videoplayback.mp4" }
];