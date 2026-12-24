// TODO LO EDITABLE DE LA WEB ESTÁ AQUÍ.
// Cada foto tiene un nombre corto (la lista completa está al final, en "fotos").
// Para mover, quitar o repetir una foto, cambia su nombre corto en las listas de abajo.
// Para usar una foto nueva puedes escribir directamente su ruta: "assets/images/sports/nueva.jpg"
window.CONFIG = {
  marca: "CAFFEDA",
  dominio: "caffedapics.com",
  logo: "assets/images/branding/logo-claro.png",
  correo: "davidfernandocarden@gmail.com",
  telefono: "+57 319 467 1701",   // aparece en Información legal
  instagram: "https://www.instagram.com/_caffeda",
  // Aviso con punto verde junto al menú. mostrar: false lo oculta en toda la web
  disponible: { mostrar: true, texto: "Disponible para asignaciones" },
  frase: "",   // tu frase de portada; vacía = aparece "David Cárdenas"
  formulario: { activo: true, asunto: "Nueva solicitud de cotización - CAFFEDA", alias: "" },   // alias = código que te da FormSubmit (opcional)

  textos: {
    portada: "Fotógrafo en Bogotá y alrededores",
    deportes: "Me enfoco en capturar el instante del máximo esfuerzo y las emociones de los deportistas antes, durante y después.",
    seisHoras: "La carrera más importante de Colombia.",
    urbano: "Cada persona tiene una forma única de habitar el mundo. A través de la luz, los gestos y el entorno, busco crear retratos que no solo muestren cómo te ves, sino que revelen tu esencia propia.",
    estudio: "Un espacio para explorar tu identidad a través de la luz, la expresión y los detalles. Cada sesión se construye alrededor de tu personalidad, buscando crear imágenes con intención, carácter y una estética propia.",
    perfil: "Hola, soy David. A través de la imagen hago que los momentos más importantes de tu proyecto perduren para siempre. Realizo coberturas para eventos y competencias, marcas, atletas, equipos y personas que buscan capturar su personalidad."
  },

  // Portada: cambia sola, al azar. De "fotos" usa las horizontales en computador y las verticales en celular
  hero: {
    segundos: 3,
    azar: true,    // false = en orden
    fotos: [
      "e001", "lauma3-8", "lauma3-12", "lauma3-16", "lauma3-35", "lauma3-37", "bjj-8", "bjj-11", "bjj-25",   // computador
      "lauma3-24", "bjj-15", "bjj-21", "bjj-22", "bjj-30"                                       // celular
    ],
    estudio: {     // cuantas: 0 = ninguna. Con 2, por ejemplo, salen 2 al azar de esta lista
      cuantas: 0,
      de: ["entero6", "guarno10", "guarno11", "guarno13", "guarno16", "medio6", "medio7", "ph6", "ph8"]
    },
    siempre: ["lauma3-35"],   // salen siempre, en computador y en celular. Ej.: ["companeros-de-cuatro-patas"]
    textoDerecha: ["companeros-de-cuatro-patas"],   // el nombre pasa a la derecha para no tapar la foto (solo computador)
    // Encuadre: horizontal y vertical, en porcentaje
    encuadre: {
      "entero6": "50% 10%", "guarno10": "50% 14%", "guarno11": "50% 14%", "guarno13": "50% 22%", "guarno16": "50% 30%",
      "medio6": "50% 20%", "medio7": "50% 22%", "ph6": "50% 8%", "ph8": "50% 8%", "companeros-de-cuatro-patas": "50% 100%"
    },
    encuadreCelular: { "lauma3-35": "58% 50%", "companeros-de-cuatro-patas": "78% 50%", "medio6": "62% 50%" }
  },

  // Fotos grandes de cada sección
  destacadas: {
    deportes: "lauma3-6",       // Inicio, categoría Deportes
    retratos: "manu2",          // Inicio, categoría Retratos
    introDeportes: "bjj-20",
    urbano: "jpmerchan19",
    estudio: "guarno13",
    perfil: "yosesion",
    menuInicio: "lauma3-35",    // foto que acompaña a "Inicio" en el menú
    menuContacto: "bjj-8"       // foto que acompaña a "Contacto" en el menú
  },

  // Proyectos destacados de Deportes, en orden
  proyectos: [
    { titulo: "Las 6 Horas de Bogotá", foto: "lauma3-8", enlace: "#automovilismo" },
    { titulo: "Deportes de contacto", foto: "bjj-26", enlace: "#contacto-deportes" }
  ],

  // Cada galería es una tira que se desliza de lado, en este orden (las líneas son solo para leerlo mejor).
  // En celular, dos fotos horizontales seguidas salen una encima de otra.
  galerias: {
    automovilismo: [
      ["e001"],
      ["lauma3-24", "lauma3-6"],
      ["lauma3-37", "lauma3-35"],
      ["lauma3-12"],
      ["lauma3-16", "lauma3-29"],
      ["e002"]
    ],
    contacto: [
      ["bjj-8"],
      ["bjj-15", "bjj-22", "bjj-21"],
      ["bjj-11", "bjj-30"],
      ["bjj-31", "bjj-25"]
    ],
    urbano: [
      ["jpmerchan3", "jpmerchan14", "jpmerchan7"],
      ["manu"],
      ["manu2", "manu3", "manu5"],
      ["martin", "martin3"]
    ],
    estudio: [
      ["guarno10", "guarno11", "guarno16"],
      ["entero6", "entero4"],
      ["medio7", "medio6"],
      ["ph6", "ph8"]
    ],
    fotomaraton: [
      ["companeros-de-cuatro-patas"],
      ["bogota-en-movimiento", "escenarios-deportivos"],
      ["manos-en-su-oficio", "bogota-ciudad-diversa"],
      ["arquitectura-ayer-y-hoy", "las-paredes-hablan", "geometrias-bogotanas"],
      ["reflejos-de-la-ciudad"],
      ["rostros-con-historia", "miradas-diferentes"],
      ["bogota-entre-sombras", "bogota-florece"],
      ["gestos-de-amor"],
      ["bogota-se-viste", "sabores-de-bogota"],
      ["entre-las-pulgas", "huellas-del-pasado"],
      ["mi-calle-preferida"]
    ]
  },

  // src = foto grande, min = versión liviana, w y h = medidas, alt = descripción, titulo = texto bajo la foto
  fotos: {
    "lauma3-12": { src: "assets/images/sports/motorsport/lauma3-12.webp", min: "miniaturas/lauma3-12.webp", w: 2200, h: 1238, alt: "Prototipo número 92 de frente en pits junto a un mecánico" },
    "lauma3-37": { src: "assets/images/sports/motorsport/lauma3-37.webp", min: "miniaturas/lauma3-37.webp", w: 2200, h: 1238, alt: "Dos carros de carreras en barrido" },
    "bjj-8": { src: "assets/images/sports/contact-sports/bjj-8.webp", min: "miniaturas/bjj-8.webp", w: 2200, h: 1238, alt: "Dos luchadores frente contra frente a contraluz" },
    "e001": { src: "assets/images/sports/motorsport/e001.webp", min: "miniaturas/e001.webp", w: 2200, h: 1238, alt: "Prototipo número 45 en barrido, en tono sepia" },
    "lauma3-6": { src: "assets/images/sports/motorsport/lauma3-6.webp", min: "miniaturas/lauma3-6.webp", w: 2200, h: 1466, alt: "Piloto mirando desde la cabina de un prototipo rojo" },
    "bjj-26": { src: "assets/images/sports/contact-sports/bjj-26.webp", min: "miniaturas/bjj-26.webp", w: 2200, h: 1238, alt: "Primer plano de una llave al cuello con kimono" },
    "lauma3-8": { src: "assets/images/sports/motorsport/lauma3-8.webp", min: "miniaturas/lauma3-8.webp", w: 2200, h: 1238, alt: "Prototipo rojo número 45 en el garaje con su equipo" },
    "bjj-20": { src: "assets/images/sports/contact-sports/bjj-20.webp", min: "miniaturas/bjj-20.webp", w: 2200, h: 1238, alt: "Guardia vista desde arriba en blanco y negro" },
    "lauma3-24": { src: "assets/images/sports/motorsport/lauma3-24.webp", min: "miniaturas/lauma3-24.webp", w: 1760, h: 2200, alt: "Piloto con casco número 75 y visera levantada" },
    "lauma3-35": { src: "assets/images/sports/motorsport/lauma3-35.webp", min: "miniaturas/lauma3-35.webp", w: 2200, h: 1466, alt: "Prototipo rojo número 45 en barrido" },
    "lauma3-16": { src: "assets/images/sports/motorsport/lauma3-16.webp", min: "miniaturas/lauma3-16.webp", w: 2200, h: 1466, alt: "BMW de carreras azul y amarillo en la parrilla" },
    "lauma3-29": { src: "assets/images/sports/motorsport/lauma3-29.webp", min: "miniaturas/lauma3-29.webp", w: 2200, h: 1466, alt: "Carro verde número 108 en pista tras una barrera de llantas" },
    "e002": { src: "assets/images/sports/motorsport/e002.webp", min: "miniaturas/e002.webp", w: 2200, h: 1238, alt: "Piloto con la cabeza apoyada sobre el capó de su carro" },
    "bjj-15": { src: "assets/images/sports/contact-sports/bjj-15.webp", min: "miniaturas/bjj-15.webp", w: 1571, h: 2200, alt: "Control desde arriba en un entrenamiento de jiu-jitsu" },
    "bjj-22": { src: "assets/images/sports/contact-sports/bjj-22.webp", min: "miniaturas/bjj-22.webp", w: 1571, h: 2200, alt: "Derribo en movimiento, en blanco y negro" },
    "bjj-21": { src: "assets/images/sports/contact-sports/bjj-21.webp", min: "miniaturas/bjj-21.webp", w: 1571, h: 2200, alt: "Luchador de morado defendiendo desde la guardia" },
    "bjj-11": { src: "assets/images/sports/contact-sports/bjj-11.webp", min: "miniaturas/bjj-11.webp", w: 2200, h: 1238, alt: "Luchador sudado recuperando el aliento en la lona" },
    "bjj-30": { src: "assets/images/sports/contact-sports/bjj-30.webp", min: "miniaturas/bjj-30.webp", w: 1571, h: 2200, alt: "Luchador exhausto tendido en la lona" },
    "bjj-31": { src: "assets/images/sports/contact-sports/bjj-31.webp", min: "miniaturas/bjj-31.webp", w: 1571, h: 2200, alt: "Luchadora tendida en la lona cubriéndose el rostro" },
    "bjj-25": { src: "assets/images/sports/contact-sports/bjj-25.webp", min: "miniaturas/bjj-25.webp", w: 2200, h: 1571, alt: "Agarre desde la guardia entre kimonos azul y negro" },
    "jpmerchan14": { src: "assets/images/portraits/urban/jpmerchan14.webp", w: 2200, h: 1467, min: "miniaturas/jpmerchan14.webp", alt: "Hombre de gafas y blazer gris mirando a lo lejos frente a un balcón verde" },
    "jpmerchan19": { src: "assets/images/portraits/urban/jpmerchan19.webp", w: 1467, h: 2200, min: "miniaturas/jpmerchan19.webp", alt: "Hombre de blazer caminando por una calle empedrada con la ciudad al fondo" },
    "jpmerchan3": { src: "assets/images/portraits/urban/jpmerchan3.webp", w: 1467, h: 2200, min: "miniaturas/jpmerchan3.webp", alt: "Hombre de blazer caminando por un patio de ladrillo" },
    "jpmerchan7": { src: "assets/images/portraits/urban/jpmerchan7.webp", w: 1467, h: 2200, min: "miniaturas/jpmerchan7.webp", alt: "Hombre sentado en una silla de madera frente a un mural de colores" },
    "manu": { src: "assets/images/portraits/urban/manu.webp", w: 2200, h: 1572, min: "miniaturas/manu.webp", alt: "Mujer apoyada en un muro mientras pasan motos en barrido, en tono sepia" },
    "manu2": { src: "assets/images/portraits/urban/manu2.webp", w: 1571, h: 2200, min: "miniaturas/manu2.webp", alt: "Mujer aplicándose labial frente a un espejo de mano, en blanco y negro" },
    "manu3": { src: "assets/images/portraits/urban/manu3.webp", w: 1571, h: 2200, min: "miniaturas/manu3.webp", alt: "Mujer con chaqueta de cuero sentada en unas escaleras entre plantas" },
    "manu5": { src: "assets/images/portraits/urban/manu5.webp", w: 1571, h: 2200, min: "miniaturas/manu5.webp", alt: "Mujer con botas altas cruzando la calle en movimiento, en blanco y negro" },
    "martin": { src: "assets/images/portraits/urban/martin.webp", w: 2200, h: 1467, min: "miniaturas/martin.webp", alt: "Hombre de abrigo mirando a cámara, en tono malva" },
    "martin3": { src: "assets/images/portraits/urban/martin3.webp", w: 2200, h: 1467, min: "miniaturas/martin3.webp", alt: "Hombre de espaldas frente a los edificios de la ciudad, en tono malva" },
    "entero4": { src: "assets/images/portraits/studio/entero4.webp", w: 2200, h: 1760, min: "miniaturas/entero4.webp", alt: "Mujer de pelo rojo acostada con las botas en alto" },
    "entero6": { src: "assets/images/portraits/studio/entero6.webp", w: 1457, h: 2200, min: "miniaturas/entero6.webp", alt: "Mujer de pelo rojo inclinada, vestida de negro sobre fondo blanco" },
    "guarno10": { src: "assets/images/portraits/studio/guarno10.webp", w: 1467, h: 2200, min: "miniaturas/guarno10.webp", alt: "Hombre con audífonos y mancuerna sentado sobre fondo coral" },
    "guarno11": { src: "assets/images/portraits/studio/guarno11.webp", w: 1467, h: 2200, min: "miniaturas/guarno11.webp", alt: "Hombre con mancuerna y maleta deportiva sobre fondo coral" },
    "guarno13": { src: "assets/images/portraits/studio/guarno13.webp", w: 1467, h: 2200, min: "miniaturas/guarno13.webp", alt: "Hombre de espaldas con una maleta deportiva al hombro" },
    "guarno16": { src: "assets/images/portraits/studio/guarno16.webp", w: 1467, h: 2200, min: "miniaturas/guarno16.webp", alt: "Hombre con buzo negro y gorra sobre fondo coral" },
    "medio6": { src: "assets/images/portraits/studio/medio6.webp", w: 2200, h: 1760, min: "miniaturas/medio6.webp", alt: "Mujer de pelo rojo recostada mirando a cámara sobre fondo blanco" },
    "medio7": { src: "assets/images/portraits/studio/medio7.webp", w: 1760, h: 2200, min: "miniaturas/medio7.webp", alt: "Retrato de mujer de pelo rojo con las manos en el rostro" },
    "ph6": { src: "assets/images/portraits/studio/ph6.webp", w: 1626, h: 2200, min: "miniaturas/ph6.webp", alt: "Hombre apoyado en una motocicleta negra con el casco sobre el tanque" },
    "ph8": { src: "assets/images/portraits/studio/ph8.webp", w: 2111, h: 2200, min: "miniaturas/ph8.webp", alt: "Hombre sentado en una motocicleta negra en estudio" },
    "yosesion": { src: "assets/images/profile/yosesion.webp", w: 1467, h: 2200, min: "miniaturas/yosesion.webp", alt: "Retrato de David Cárdenas con gafas oscuras, en blanco y negro" },
    "arquitectura-ayer-y-hoy": { src: "assets/images/profile/fotomaraton/arquitectura-ayer-y-hoy.webp", w: 1572, h: 2200, min: "miniaturas/arquitectura-ayer-y-hoy.webp", alt: "Edificio de fachada escalonada junto a una torre antigua", titulo: "Arquitectura Ayer y Hoy" },
    "bogota-ciudad-diversa": { src: "assets/images/profile/fotomaraton/bogota-ciudad-diversa.webp", w: 2200, h: 1571, min: "miniaturas/bogota-ciudad-diversa.webp", alt: "Hombre mayor sosteniendo una muñeca en un mercado de ropa", titulo: "Bogotá Ciudad Diversa" },
    "bogota-en-movimiento": { src: "assets/images/profile/fotomaraton/bogota-en-movimiento.webp", w: 1572, h: 2200, min: "miniaturas/bogota-en-movimiento.webp", alt: "Bus articulado en barrido visto desde arriba", titulo: "Bogotá en Movimiento" },
    "bogota-entre-sombras": { src: "assets/images/profile/fotomaraton/bogota-entre-sombras.webp", w: 2200, h: 1572, min: "miniaturas/bogota-entre-sombras.webp", alt: "Gato en una ventana verde entre sombras", titulo: "Bogotá entre Sombras" },
    "bogota-florece": { src: "assets/images/profile/fotomaraton/bogota-florece.webp", w: 2200, h: 1571, min: "miniaturas/bogota-florece.webp", alt: "Flores en primer plano junto a un andén arbolado", titulo: "Bogotá Florece" },
    "bogota-se-viste": { src: "assets/images/profile/fotomaraton/bogota-se-viste.webp", w: 2200, h: 1572, min: "miniaturas/bogota-se-viste.webp", alt: "Dos jóvenes sentados con sus patinetas", titulo: "Bogotá se Viste" },
    "companeros-de-cuatro-patas": { src: "assets/images/profile/fotomaraton/companeros-de-cuatro-patas.webp", w: 2200, h: 1572, min: "miniaturas/companeros-de-cuatro-patas.webp", alt: "Perro husky junto a un muro con el grafiti Cuidado perro triste", titulo: "Compañeros de Cuatro Patas" },
    "entre-las-pulgas": { src: "assets/images/profile/fotomaraton/entre-las-pulgas.webp", w: 2200, h: 1572, min: "miniaturas/entre-las-pulgas.webp", alt: "Coche de bebé antiguo en un puesto de antigüedades", titulo: "Entre las Pulgas" },
    "escenarios-deportivos": { src: "assets/images/profile/fotomaraton/escenarios-deportivos.webp", w: 2200, h: 1571, min: "miniaturas/escenarios-deportivos.webp", alt: "Dos boxeadores en el ring vistos desde el público", titulo: "Escenarios Deportivos" },
    "geometrias-bogotanas": { src: "assets/images/profile/fotomaraton/geometrias-bogotanas.webp", w: 1467, h: 2200, min: "miniaturas/geometrias-bogotanas.webp", alt: "Círculos metálicos frente a una escalera de ladrillo", titulo: "Geometrías Bogotanas" },
    "gestos-de-amor": { src: "assets/images/profile/fotomaraton/gestos-de-amor.webp", w: 2200, h: 1760, min: "miniaturas/gestos-de-amor.webp", alt: "Pareja riendo con su perro en un parque", titulo: "Gestos de Amor" },
    "huellas-del-pasado": { src: "assets/images/profile/fotomaraton/huellas-del-pasado.webp", w: 2200, h: 1571, min: "miniaturas/huellas-del-pasado.webp", alt: "Escultura en una fuente frente a una plaza", titulo: "Huellas del Pasado" },
    "las-paredes-hablan": { src: "assets/images/profile/fotomaraton/las-paredes-hablan.webp", w: 1571, h: 2200, min: "miniaturas/las-paredes-hablan.webp", alt: "Muro con el grafiti Úteros libres", titulo: "Las Paredes Hablan" },
    "manos-en-su-oficio": { src: "assets/images/profile/fotomaraton/manos-en-su-oficio.webp", w: 2200, h: 1572, min: "miniaturas/manos-en-su-oficio.webp", alt: "Mujer mayor trabajando con las manos", titulo: "Manos en su Oficio" },
    "mi-calle-preferida": { src: "assets/images/profile/fotomaraton/mi-calle-preferida.webp", w: 2200, h: 1571, min: "miniaturas/mi-calle-preferida.webp", alt: "Callejón empedrado entre setos y ventanas verdes", titulo: "Mi Calle Preferida" },
    "miradas-diferentes": { src: "assets/images/profile/fotomaraton/miradas-diferentes.webp", w: 2200, h: 1571, min: "miniaturas/miradas-diferentes.webp", alt: "Dos personas tomándose de la mano en la calle", titulo: "Miradas Diferentes" },
    "reflejos-de-la-ciudad": { src: "assets/images/profile/fotomaraton/reflejos-de-la-ciudad.webp", w: 2200, h: 1571, min: "miniaturas/reflejos-de-la-ciudad.webp", alt: "La ciudad reflejada en unas gafas de sol", titulo: "Reflejos de la Ciudad" },
    "rostros-con-historia": { src: "assets/images/profile/fotomaraton/rostros-con-historia.webp", w: 1571, h: 2200, min: "miniaturas/rostros-con-historia.webp", alt: "Persona con ruana de la Virgen de Guadalupe y bastón", titulo: "Rostros con Historia" },
    "sabores-de-bogota": { src: "assets/images/profile/fotomaraton/sabores-de-bogota.webp", w: 2200, h: 1571, min: "miniaturas/sabores-de-bogota.webp", alt: "Cocinera preparando un plato en su cocina", titulo: "Sabores de Bogotá" }
  }
};
