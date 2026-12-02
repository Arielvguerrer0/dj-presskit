// Este es el único archivo que hay que rellenar. Lo que quede vacío se avisa en desarrollo y no se publica.

/** Dirección de un archivo de public/, con la subcarpeta donde se publique el sitio. */
export const ruta = (archivo: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${archivo}`;

export type Enlace = { titulo: string; url: string };
export type Fecha = { fecha: string; lugar: string; ciudad: string; tipo?: string };
export type Equipo = { tipo: 'reproductor' | 'mixer'; cantidad: number; marca: string; modelo: string; detalle: string };
export type Foto = { id: string; titulo: string; alt: string; imagen: string; ancho: number; alto: number; foco: string; descarga: string };
export type Paso = { titulo: string; texto: string; foto: string };
export type Descarga = { titulo: string; detalle: string; url: string };

export const artista = {
  nombre: 'Ariel Guerrero',
  genero: 'Tech House · Deep · Progressive',
  ciudad: 'Santiago de Chile',
  // Cada paso es un título, un párrafo y la foto que lo acompaña (el id de una de `fotos`).
  bio: [
    {
      titulo: 'Inicios en la música',
      foto: 'retrato-color',
      texto: 'Ariel Guerrero es un DJ de 29 años nacido en Santiago de Chile. Su conexión con la música empezó desde muy chico: a los 12 años ya tocaba la guitarra en grupos folclóricos. Sin embargo, hubo un momento que lo cambió todo: recuerda perfectamente la primera vez que vio y escuchó a Michael Jackson. El sonido del bajo, el baile y la puesta en escena lo marcaron por completo y despertaron su fascinación por el ritmo.',
    },
    {
      titulo: '2023, a la cabina',
      foto: 'sentado-color',
      texto: 'El 2023 fue un año clave para él. Después de asistir a varios eventos de música electrónica y sentir la vibra de la pista, decidió dar el paso hacia la cabina y aprender a mezclar. Desde ese momento, se ha dedicado a pulir su técnica y a buscar ese sonido que realmente lo defina.',
    },
    {
      titulo: 'Que la pista conecte',
      foto: 'frontal-color',
      texto: 'La misión de Ariel es que la gente conecte con la música y logre sentir la misma emoción que él experimenta cuando toca. Moviéndose fluidamente entre el House, el Deep y el Tech House, sus sets están llenos de energía y alegría, destacando siempre un groove juguetón que se genera al mezclar buenos bajos con percusiones. Para él, tocar no es solo poner música, es compartir lo que ama y hacer que la pista disfrute con él.',
    },
  ] as Paso[],
  // La imagen va en public/media y el archivo para descargar en public/descargas.
  // `foco` es la altura de la foto que se conserva al recortarla.
  fotos: [
    { id: 'retrato-color', titulo: 'Retrato', alt: 'Ariel Guerrero de frente, sonriendo, con polera verde estampada', imagen: ruta('media/foto-retrato-color.webp'), ancho: 1276, alto: 2000, foco: '45%', descarga: ruta('descargas/ariel-guerrero-retrato-color.jpg') },
    { id: 'frontal-color', titulo: 'Frontal', alt: 'Ariel Guerrero de frente, con lentes de sol y chaqueta de cuero, los brazos hacia adelante', imagen: ruta('media/foto-frontal-color.webp'), ancho: 1276, alto: 2000, foco: '45%', descarga: ruta('descargas/ariel-guerrero-frontal-color.jpg') },
    { id: 'sentado-color', titulo: 'Sentado', alt: 'Ariel Guerrero sentado, con lentes de sol y chaqueta de cuero, mirando a cámara', imagen: ruta('media/foto-sentado-color.webp'), ancho: 1276, alto: 2000, foco: '35%', descarga: ruta('descargas/ariel-guerrero-sentado-color.jpg') },
    { id: 'mirada-color', titulo: 'Mirada', alt: 'Ariel Guerrero de perfil, mirando hacia arriba, con lentes iluminados y polera verde', imagen: ruta('media/foto-mirada-color.webp'), ancho: 1276, alto: 2000, foco: '40%', descarga: ruta('descargas/ariel-guerrero-mirada-color.jpg') },
  ] as Foto[],
  email: 'arielguerreromusic@gmail.com',
  // Perfil que muestra el reproductor de la escena Música, con todos los sets subidos.
  soundcloud: 'https://api.soundcloud.com/users/1399166826',
  // Ejemplo: { titulo: 'Sesión de primavera', url: 'https://soundcloud.com/...' }
  mixes: [{ titulo: 'Abrir mi perfil en SoundCloud', url: 'https://soundcloud.com/arielvguerrero' }] as Enlace[],
  redes: [
    { titulo: 'SoundCloud', url: 'https://soundcloud.com/arielvguerrero' },
    { titulo: 'Instagram', url: 'https://www.instagram.com/arielguerrerodj' },
  ] as Enlace[],
  // La fecha va como año-mes-día. `tipo` es opcional y sale destacado. Ejemplo: { fecha: '2027-03-14', lugar: 'Nombre del club', ciudad: 'Madrid', tipo: 'Closing' }
  fechas: [{ fecha: '2026-12-07', lugar: 'Hotel W', ciudad: 'Santiago', tipo: 'Sunset' }] as Fecha[],
  // Ejemplo: 'Dos reproductores CDJ 3000 y mezclador DJM 900'
  // Equipo que pido en cabina. La sección Rider arma la cabina con estos datos.
  rider: [
    { tipo: 'reproductor', cantidad: 2, marca: 'Pioneer DJ', modelo: 'CDJ-3000', detalle: 'Reproductor multimedia, uno a cada lado del mixer' },
    { tipo: 'mixer', cantidad: 1, marca: 'Pioneer DJ', modelo: 'DJM-750MK2', detalle: 'Mixer DJ de 4 canales' },
  ] as Equipo[],
  // Los archivos van en public/descargas. Ejemplo: { titulo: 'Fotos', detalle: 'ZIP, 40 MB', url: '/descargas/fotos.zip' }
  descargas: [
    { titulo: 'Todas las fotos', detalle: 'ZIP con 4 fotos en JPG, 1,3 MB', url: ruta('descargas/ariel-guerrero-fotos.zip') },
    { titulo: 'Logo', detalle: 'SVG', url: ruta('descargas/ariel-guerrero-5b-positivo.svg') },
    { titulo: 'Logo', detalle: 'PNG transparente, 4000 px', url: ruta('descargas/ariel-guerrero-5b-positivo-4000.png') },
  ] as Descarga[],
};

export type EscenaId = 'musica' | 'fechas';
export type Escena = {
  id: EscenaId;
  etiqueta: string;
  /** Clip sin audio en public/media. El scroll lo hace avanzar y retroceder. */
  video?: string;
  /** Imagen en public/media. Se ve mientras carga el clip, o sola si no hay clip. */
  imagen?: string;
  /** Descripción de la imagen. */
  alt?: string;
  /** Altura de la imagen que se conserva al recortarla. */
  foco?: string;
};

const escenas: Escena[] = [
  { id: 'musica', etiqueta: 'Música' },
  { id: 'fechas', etiqueta: 'Fechas', imagen: ruta('media/foto-sentado-color.webp'), foco: '30%' },
];

const tieneDatos: Record<EscenaId, boolean> = {
  musica: Boolean(artista.soundcloud) || artista.mixes.length > 0,
  fechas: artista.fechas.length > 0,
};

// En desarrollo se ven todas para poder revisar el diseño. Al publicar, solo las que tienen contenido.
export const escenasVisibles = import.meta.env.DEV ? escenas : escenas.filter((escena) => tieneDatos[escena.id]);

export const faltan = [
  artista.nombre === 'Tu nombre de DJ' && 'nombre',
  !artista.genero && 'género',
  !artista.ciudad && 'ciudad',
  !artista.bio.length && 'bio',
  !artista.email && 'email de contratación',
  !artista.mixes.length && 'mixes',
  !artista.redes.length && 'redes',
  !artista.fechas.length && 'fechas',
  !artista.rider.length && 'rider técnico',
  !artista.fotos.length && 'fotos de prensa',
  !artista.descargas.length && 'descargas',
].filter((campo): campo is string => Boolean(campo));
