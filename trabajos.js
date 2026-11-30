/* =========================================================
   ACÁ SE EDITA TODO EL CONTENIDO DE LA WEB
   - Las fotos de cada trabajo van en img/trabajos/<carpeta>/
     portada.jpg  → la tarjeta del carrusel
     1.jpg, 2.jpg, 3.jpg... → las imágenes de adentro del case
     (la web las encuentra sola, no hace falta escribirlas acá)
   - video: link de YouTube o Vimeo (opcional)
   - equipo: con quién lo hiciste (opcional, dejalo vacío "" si lo hiciste sola)
   - premio: muestra una medallita (opcional)
   - enElHorno: true → muestra el sello "En el horno"
   ========================================================= */

const CONTACTO = {
  linkedin: "https://www.linkedin.com/in/agustinafvico/",
  mail: "aguss.vico@gmail.com",
  cv: ""                     // si algún día querés sumar el CV: "cv/cv-agustina.pdf"
};

const TRABAJOS = [
  {
    carpeta: "calor-creativo",
    titulo: "Calor Creativo",
    cliente: "El Ojo de Iberoamérica",
    equipo: "Melanie Balan y Laureano Rodríguez, dirección de arte",
    premio: "Bronce · El Ojo de Iberoamérica",
    idea: "Cuantos más premios, mayor temperatura.",
    texto: "¿Qué lugar ocuparía Iberoamérica si midiéramos el mundo por su creatividad y no por su tamaño? Creamos una plataforma web que convierte los premios de El Ojo en calor creativo: cuantos más reconocimientos tiene un país, más se expande su territorio en el mapa.",
    video: "https://youtu.be/UJDJGPDAVE4",
    enElHorno: false
  },
  {
    carpeta: "birrandera",
    titulo: "Birrandera",
    cliente: "Quilmes × Cosquín Rock",
    equipo: "Martina DiBella, dirección de arte · Lola Olivieri, redacción",
    premio: "",
    idea: "La bandera de tu barrio, la bandera de tu birra.",
    texto: "En el Cosquín Rock siempre aparece alguna bandera que dice QUILMES. Quien le saque una foto y etiquete a la marca se lleva una cerveza gratis adentro del festival.",
    video: "https://youtu.be/rC7GVjqWBu0",
    enElHorno: false
  },
  {
    carpeta: "track-the-process",
    titulo: "Track the process",
    cliente: "Junior Achievement × Strava · Premios Obrar",
    equipo: "Laureano Rodríguez, dirección de arte",
    premio: "",
    idea: "Convertimos tu camino laboral en progreso visible.",
    texto: "En el deporte cada entrenamiento suma y se nota, pero cuando buscás tu primer trabajo sin experiencia, parece que nada cuenta hasta que conseguís uno. Por eso Junior Achievement se une a Strava para lanzar Workflow, una actividad que registra cada paso del proceso (un curso, un CV, una entrevista) y las habilidades blandas que vas sumando, y lo convierte en un recorrido visible para compartir con la comunidad.",
    video: "https://youtu.be/YFxQdQySJDA",
    enElHorno: false
  },
  {
    carpeta: "hidden-gum",
    titulo: "Hidden Gum",
    cliente: "Beldent",
    equipo: "Martina DiBella, dirección de arte · Lola Olivieri, redacción",
    premio: "",
    idea: "Entre tanto chicle sin sabor, escondimos una gema.",
    texto: "Los chicles sin sabor terminan pegados abajo de las mesas, y justo ahí fuimos a presentar el nuevo Beldent de larga duración. Escondimos cientos de packs debajo de los pupitres de las clases más largas, quien tanteaba para dejar su chicle viejo se encontraba con uno nuevo que duraba hasta el final de la clase.",
    video: "",
    enElHorno: false
  },
  {
    carpeta: "palito-financiero",
    titulo: "Palito financiero",
    cliente: "Palitos de la Selva",
    equipo: "Paloma Montacuto, dirección de arte",
    premio: "",
    idea: "La lluvia de billetes que te enseña a administrarlos.",
    texto: "Los que crecieron aprendiendo sobre animales con los Palitos hoy gastan todo en noches de botellas caras, y nadie les enseña a administrar la plata. Por eso, en fiestas como la Bresh, la pistola de Palitos de la Selva dispara en plena pista billetes intervenidos con consejos concretos para cuidar las finanzas.",
    video: "",
    enElHorno: false
  },
  {
    carpeta: "sexmaxxing",
    titulo: "Sexmaxxing",
    cliente: "Tulipán",
    equipo: "",
    premio: "",
    idea: "No te ves bien cuando cogés bien.",
    texto: "El lookmaxxing convirtió verse bien en una obsesión: entre las redes, el porno y los estándares, los jóvenes optimizan su físico mientras cada vez tienen menos sexo. Para Tulipán mostramos personas reales en su mejor momento, despeinadas, con papada y cara de placer, porque el sexo no está hecho para verse bien.",
    video: "",
    enElHorno: false
  }
];
