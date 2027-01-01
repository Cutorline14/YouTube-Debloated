// ==UserScript==
// @name         YouTube Debloated
// @namespace    youtube-limpio
// @version      1.5.30
// @description  A cleaner YouTube: hides Shorts, promos, cards, extra buttons and more.
// @description:es  Oculta lo que sobra en YouTube: Shorts, promociones, tarjetas, botones y más.
// @author       Cutor
// @icon         data:image/webp;base64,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
// @homepageURL  https://github.com/Cutorline14/YouTube-Debloated
// @updateURL    https://raw.githubusercontent.com/Cutorline14/YouTube-Debloated/main/youtube-debloated.user.js
// @downloadURL  https://raw.githubusercontent.com/Cutorline14/YouTube-Debloated/main/youtube-debloated.user.js
// @match        https://www.youtube.com/*
// @match        https://consent.youtube.com/*
// @run-at       document-start
// @noframes
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
"use strict";

/* ========== Opciones ========== */
// "activo" es el valor inicial. "improve" son los ajustes equivalentes de
// Improve YouTube: si están puestos allí, este script no toca esa parte.
// "texto" y "en" son el nombre en español y en inglés.
const OPCIONES = [
  { grupo: "General", id: "shorts-menu", texto: "Quitar Shorts del menú lateral", en: "Remove Shorts from the side menu", activo: true },
  { grupo: "General", id: "shorts-portada", texto: "Ocultar Shorts en la portada", en: "Hide Shorts on the home page", activo: true, improve: ["remove-home-page-shorts"] },
  { grupo: "General", id: "shorts-suscripciones", texto: "Ocultar Shorts en suscripciones", en: "Hide Shorts in subscriptions", activo: true, improve: ["remove-subscriptions-shorts"] },
  { grupo: "General", id: "shorts-busqueda", texto: "Ocultar Shorts en búsquedas", en: "Hide Shorts in search results", activo: true, improve: ["remove-shorts-reel-search-results"] },
  { grupo: "General", id: "shorts-relacionados", texto: "Ocultar Shorts junto al vídeo", en: "Hide Shorts next to the video", activo: true, improve: ["hide-shorts-remixing"] },
  { grupo: "General", id: "shorts-uno", texto: "Shorts: solo el que abres, sin pasar a otros", en: "Shorts: only the one you open, no scrolling to others", activo: true },
  { grupo: "General", id: "shorts-limpio", texto: "Shorts: solo likes, comentarios y volumen", en: "Shorts: only likes, comments and volume", activo: true },
  { grupo: "General", id: "shorts-volver", texto: "Shorts: flecha para volver al canal", en: "Shorts: arrow to go back to the channel", activo: true },
  { grupo: "General", id: "shorts-musica", texto: "Shorts: «Guardar música» en pequeño, al lado de la canción", en: "Shorts: small “Save music” button next to the song", activo: true },
  { grupo: "General", id: "nombre-canal", texto: "Pulsar el nombre del canal lleva al canal", en: "Clicking the channel name opens the channel", activo: true },
  { grupo: "General", id: "canal-videos", texto: "Abrir los canales en Vídeos", en: "Open channels on the Videos tab", activo: true },
  { grupo: "General", id: "banner", texto: "Mantener siempre visible el banner del canal", en: "Always show the channel banner", activo: true },
  { grupo: "General", id: "posts-centrados", texto: "Publicaciones de los canales en el centro", en: "Channel posts in the center", activo: true },
  { grupo: "General", id: "comentarios-posts", texto: "Comentarios de las publicaciones en el centro", en: "Comments on channel posts in the center", activo: true },
  { grupo: "General", id: "arrastrar-imagenes", texto: "Pasar las imágenes de las publicaciones y las filas de vídeos arrastrando con el ratón", en: "Swipe through post images and rows of videos by dragging with the mouse", activo: true },
  { grupo: "General", id: "pais-logo", texto: "Quitar las letras del país junto al logo", en: "Remove the country code next to the logo", activo: false },
  { grupo: "General", id: "promos", texto: "Ocultar promociones, encuestas y Premium", en: "Hide promotions, surveys and Premium offers", activo: true },
  { grupo: "General", id: "anuncios", texto: "Ocultar anuncios en portada y búsquedas", en: "Hide ads on the home page and in search", activo: true },
  { grupo: "General", id: "cookies", texto: "Rechazar siempre las cookies, sin que salga el aviso", en: "Always reject cookies, without showing the notice", activo: true },
  { grupo: "General", id: "oscuro-directo", texto: "Modo oscuro desde el principio, sin pantalla blanca", en: "Dark mode from the start, no white screen", activo: true },
  { grupo: "General", id: "esqueletos", texto: "Pantalla de carga sencilla hasta que esté todo, y que salga a la vez", en: "Simple loading screen until everything is ready, then show it all at once", activo: true },
  { grupo: "General", id: "titulos-originales", texto: "Títulos y descripciones siempre en su idioma original", en: "Titles and descriptions always in their original language", activo: true },
  { grupo: "General", id: "acerca-resultados", texto: "Quitar «Acerca de estos resultados» de las búsquedas", en: "Remove “About these results” from searches", activo: true },
  { grupo: "Portada y listas", id: "hover-blanco", texto: "Resaltar los vídeos en blanco suave, sin color", en: "Highlight videos in soft white, without color", activo: true },
  { grupo: "Portada y listas", id: "botones-miniatura", texto: "Quitar «Ver más tarde» y «Añadir a la cola» de las miniaturas", en: "Remove “Watch later” and “Add to queue” from thumbnails", activo: true },
  { grupo: "Portada y listas", id: "chips", texto: "Ocultar barra de categorías", en: "Hide the category bar", activo: true },
  { grupo: "Portada y listas", id: "estantes", texto: "Ocultar bloques extra (noticias, juegos...)", en: "Hide extra sections (news, games...)", activo: true },
  { grupo: "Portada y listas", id: "solo-ultimos", texto: "Suscripciones: solo los últimos vídeos, sin «Más relevantes»", en: "Subscriptions: only the latest videos, no “Most relevant”", activo: true },
  { grupo: "Portada y listas", id: "previa-muda", texto: "Vista previa sin sonido, subtítulos, botones ni aviso de promoción", en: "Previews without sound, subtitles, buttons or promotion notice", activo: true },
  { grupo: "Portada y listas", id: "mixes", texto: "Ocultar mixes automáticos", en: "Hide automatic mixes", activo: true },
  { grupo: "Portada y listas", id: "previa", texto: "Ocultar vista previa al pasar el ratón", en: "Hide the preview on mouse hover", activo: false, improve: ["hide-animated-thumbnails"] },
  { grupo: "Portada y listas", id: "portada", texto: "Vaciar la portada por completo", en: "Empty the home page completely", activo: false, improve: ["youtube-home-page"] },
  { grupo: "Menús y cabecera", id: "barra-izquierda", texto: "Barra izquierda: solo Inicio e Historial", en: "Left bar: only Home and History", activo: true },
  { grupo: "Menús y cabecera", id: "menu-ordenado", texto: "Menú abierto ordenado, con Listas, Ver más tarde y Tú dentro de Más", en: "Tidy open menu, with Playlists, Watch later and You inside More", activo: true },
  { grupo: "Menús y cabecera", id: "recoger", texto: "Barra recogida al recargar y desplegables siempre cerrados", en: "Bar collapsed on reload and sections always closed", activo: true },
  { grupo: "Menús y cabecera", id: "cerrar-menu", texto: "Cerrar el menú abierto a los 10 segundos", en: "Close the open menu after 10 seconds", activo: true },
  { grupo: "Menús y cabecera", id: "menu", texto: "Ocultar Explorar, Más de YouTube y pie", en: "Hide Explore, More from YouTube and footer", activo: true },
  { grupo: "Menús y cabecera", id: "vaciar-busqueda", texto: "Vaciar la búsqueda al entrar en un vídeo", en: "Clear the search box when opening a video", activo: true },
  { grupo: "Menús y cabecera", id: "voz", texto: "Ocultar búsqueda por voz", en: "Hide voice search", activo: true, improve: ["hide-voice-search-button"] },
  { grupo: "Menús y cabecera", id: "crear", texto: "Ocultar botón Crear", en: "Hide the Create button", activo: true, improve: ["header-hide-right-buttons"] },
  { grupo: "Menús y cabecera", id: "campana", texto: "Ocultar notificaciones", en: "Hide notifications", activo: false, improve: ["header-hide-right-buttons"] },
  { grupo: "Reproductor", id: "cine-al-entrar", texto: "Abrir cada vídeo en modo cine", en: "Open every video in theater mode", activo: true, improve: ["forced-theater-mode"] },
  { grupo: "Reproductor", id: "calidad", texto: "Máxima calidad siempre, con bitrate mejorado si tienes Premium", en: "Always the highest quality, with enhanced bitrate if you have Premium", activo: true },
  { grupo: "Reproductor", id: "sin-bitrate", texto: "Quitar «Bitrate mejorado» (Premium) del menú de calidad", en: "Remove “Enhanced bitrate” (Premium) from the quality menu", activo: false },
  { grupo: "Reproductor", id: "engranaje", texto: "Engranaje limpio: sin efectos de sonido, iluminación ni temporizador", en: "Clean settings menu: no sound effects, lighting or sleep timer", activo: true },
  { grupo: "Reproductor", id: "rueda-volumen", texto: "Rueda del ratón sobre el altavoz para el volumen", en: "Mouse wheel over the speaker changes the volume", activo: true },
  { grupo: "Reproductor", id: "rueda-velocidad", texto: "Rueda del ratón sobre el panel de velocidad para cambiarla", en: "Mouse wheel over the speed panel changes the speed", activo: true },
  { grupo: "Reproductor", id: "sin-interrupciones", texto: "No interrumpir el vídeo ni avisar de interrupciones", en: "Never pause the video or show interruption notices", activo: true },
  { grupo: "Reproductor", id: "salto-clasico", texto: "Adelantar y retroceder: aviso grande sobre el vídeo", en: "Skip forward and back: large notice over the video", activo: true },
  { grupo: "Reproductor", id: "audio-original", texto: "Audio siempre en el idioma original", en: "Always play the original audio", activo: true },
  { grupo: "Reproductor", id: "idiomas-audio", texto: "Pista de audio: solo original, tu idioma e inglés", en: "Audio track: only original, your language and English", activo: true },
  { grupo: "Reproductor", id: "tipo-doblaje", texto: "Pista de audio: indicar si el doblaje es normal o por IA", en: "Audio track: show whether the dub is normal or by AI", activo: true },
  { grupo: "Reproductor", id: "idiomas-subs", texto: "Subtítulos: solo tu idioma e inglés", en: "Subtitles: only your language and English", activo: true },
  { grupo: "Reproductor", id: "subs-apagados", texto: "Empezar cada vídeo sin subtítulos", en: "Start every video without subtitles", activo: true },
  { grupo: "Reproductor", id: "subs-traducidos", texto: "Subtítulos: al encenderlos, traducirlos si falta tu idioma", en: "Subtitles: when turned on, translate them if your language is missing", activo: true },
  { grupo: "Reproductor", id: "capitulos", texto: "Ocultar botón de capítulos", en: "Hide the chapters button", activo: true, improve: ["player-chaptertitle-button=true"] },
  { grupo: "Reproductor", id: "play", texto: "Ocultar botón de reproducir", en: "Hide the play button", activo: true, improve: ["player-play-button=true"] },
  { grupo: "Reproductor", id: "siguiente", texto: "Ocultar botones anterior y siguiente", en: "Hide the previous and next buttons", activo: true, improve: ["player-previous-button=true", "player-next-button=true"] },
  { grupo: "Reproductor", id: "final", texto: "Ocultar la parrilla de sugerencias al terminar", en: "Hide the suggestions grid at the end", activo: true, improve: ["player-hide-endscreen"] },
  { grupo: "Reproductor", id: "tarjetas", texto: "Ocultar tarjetas sobre el vídeo", en: "Hide cards over the video", activo: true, improve: ["player-hide-cards"] },
  { grupo: "Reproductor", id: "promo-video", texto: "Ocultar el aviso de promoción de pago", en: "Hide the paid promotion notice", activo: true, improve: ["hide-includes-paid-promotion"] },
  { grupo: "Reproductor", id: "botones-completa", texto: "Pantalla completa: sin like, comentarios ni compartir", en: "Full screen: no like, comments or share buttons", activo: true },
  { grupo: "Reproductor", id: "sin-bajar-completa", texto: "Pantalla completa: la rueda no baja a los vídeos sugeridos", en: "Full screen: no scrolling down to suggested videos", activo: true },
  { grupo: "Reproductor", id: "marca", texto: "Ocultar marca de agua del canal", en: "Hide the channel watermark", activo: true },
  { grupo: "Reproductor", id: "auto-derecho", texto: "Reproducción automática en el clic derecho", en: "Autoplay in the right-click menu", activo: true },
  { grupo: "Reproductor", id: "subs-derecho", texto: "Subtítulos en el clic derecho", en: "Subtitles in the right-click menu", activo: true },
  { grupo: "Reproductor", id: "cine-derecho", texto: "Modo cine en el clic derecho", en: "Theater mode in the right-click menu", activo: true },
  { grupo: "Reproductor", id: "luz-derecho", texto: "Ajustes de luz ambiental en el clic derecho", en: "Ambient light settings in the right-click menu", activo: true },
  { grupo: "Reproductor", id: "notas-derecho", texto: "Anotaciones en el clic derecho", en: "Annotations in the right-click menu", activo: true },
  { grupo: "Reproductor", id: "autoplay", texto: "Desactivar reproducción automática", en: "Turn off autoplay", activo: true, improve: ["up-next-autoplay=*"] },
  { grupo: "Reproductor", id: "ambiente", texto: "Quitar el resplandor alrededor del vídeo", en: "Remove the glow around the video", activo: true, improve: ["ambient-lighting=*"] },
  { grupo: "Página del vídeo", id: "clasica", texto: "Descripción debajo del vídeo y sin barra derecha", en: "Description below the video and no right rail", activo: true },
  { grupo: "Página del vídeo", id: "visitas-descripcion", texto: "Visualizaciones y antigüedad en la descripción", en: "Views and age in the description", activo: true },
  { grupo: "Página del vídeo", id: "texto-fijo", texto: "Título y visualizaciones: solo texto, sin clic", en: "Title and views: plain text, not clickable", activo: true },
  { grupo: "Página del vídeo", id: "preguntar-desc", texto: "Quitar Preguntar (IA) de la descripción", en: "Remove Ask (AI) from the description", activo: true },
  { grupo: "Página del vídeo", id: "compartir", texto: "Ocultar botón Compartir", en: "Hide the Share button", activo: true },
  { grupo: "Página del vídeo", id: "guardar", texto: "Guardar dentro de los 3 puntos", en: "Save inside the 3 dots", activo: true },
  { grupo: "Página del vídeo", id: "hype", texto: "Hype dentro de los 3 puntos", en: "Hype inside the 3 dots", activo: true },
  { grupo: "Página del vídeo", id: "dislikes", texto: "Mostrar el número de dislikes", en: "Show the number of dislikes", activo: true, improve: ["return-youtube-dislike"] },
  { grupo: "Página del vídeo", id: "unirse", texto: "Ocultar botón Unirse", en: "Hide the Join button", activo: true, improve: ["join"] },
  { grupo: "Página del vídeo", id: "gracias", texto: "Ocultar botón Gracias", en: "Hide the Thanks button", activo: true, improve: ["hide-thanks-button"] },
  { grupo: "Página del vídeo", id: "clip", texto: "Ocultar botón Clip", en: "Hide the Clip button", activo: true, improve: ["hide-clip-button"] },
  { grupo: "Página del vídeo", id: "sin-descargar", texto: "Ocultar botón Descargar", en: "Hide the Download button", activo: true, improve: ["hide-download-button"] },
  { grupo: "Página del vídeo", id: "resumen", texto: "Ocultar resúmenes con IA", en: "Hide AI summaries", activo: true, improve: ["hide-ai-summary"] },
  { grupo: "Página del vídeo", id: "preguntar", texto: "Ocultar botón Preguntar (IA)", en: "Hide the Ask (AI) button", activo: true, improve: ["hide-ask-button"] },
  { grupo: "Página del vídeo", id: "tienda", texto: "Ocultar productos y entradas", en: "Hide products and tickets", activo: true, improve: ["hide-merch-shelf", "hide-suggested-action"] },
  { grupo: "Página del vídeo", id: "relacionados", texto: "Ocultar vídeos relacionados", en: "Hide related videos", activo: false, improve: ["related-videos"] },
  { grupo: "Página del vídeo", id: "comentarios", texto: "Ocultar comentarios", en: "Hide comments", activo: false, improve: ["comments"] },
  { grupo: "Página del vídeo", id: "comentarios-todos", texto: "Comentarios: en los vídeos siempre todos; en las publicaciones, los mejores", en: "Comments: always all of them on videos, top ones on posts", activo: true },
  { grupo: "Página del vídeo", id: "comentarios-idioma", texto: "Comentarios: traducirlos al idioma elegido arriba", en: "Comments: translate them into the language chosen above", activo: true },
  { grupo: "Página del vídeo", id: "descripcion-traducir", texto: "Descripción: botón para traducirla a ese mismo idioma", en: "Description: button to translate it into that same language", activo: true },
  { grupo: "Página del vídeo", id: "chat-completo", texto: "Chat en directo: siempre todos los mensajes", en: "Live chat: always all messages", activo: true },
  { grupo: "Página del vídeo", id: "chat", texto: "Ocultar chat en directo", en: "Hide live chat", activo: false, improve: ["livechat"] }
];

const VALORES_INICIALES = { encendida: true };
const OPCION = new Map();
for (const o of OPCIONES) {
  o.improve ??= [];
  VALORES_INICIALES[o.id] = o.activo;
  OPCION.set(o.id, o);
}

/* ========== Idiomas ========== */
// Los textos se escriben en español y aquí está cada uno en inglés. Los demás idiomas
// se traducen del inglés con Google la primera vez y se quedan guardados.
const INGLES = {
  // Panel de opciones
  "General": "General", "Portada y listas": "Home page and lists", "Menús y cabecera": "Menus and header",
  "Reproductor": "Player", "Página del vídeo": "Video page",
  "Abrir opciones": "Open settings", "Idioma": "Language", "Activar el script": "Enable the script", "Traduciendo...": "Translating...",
  "Subtítulos y audio en": "Subtitles and audio in", "Traducir comentarios y descripción al": "Translate comments and description into", "El de YouTube": "Same as YouTube",
  "No se ha podido traducir": "Could not translate",
  "Idiomas y ubicación": "Languages and location", "Ubicación de YouTube": "YouTube location", "Automática": "Automatic", "Ninguno": "None", "Cataluña": "Catalonia",
  "Ya lo hace Improve YouTube": "Already done by Improve YouTube",
  "Copiar ajustes de Improve YouTube": "Copy Improve YouTube settings",
  "Copiado: ya puedes pegarlo": "Copied: you can paste it now", "Pulsa Ctrl+C para copiarlo": "Press Ctrl+C to copy it",
  "Restaurar valores iniciales": "Restore defaults", "Cerrar": "Close",
  // Lo que añade el script dentro de YouTube
  "Historial": "History", "Listas de reproducción": "Playlists", "Ver más tarde": "Watch later", "Tú": "You",
  "Suscripciones": "Subscriptions", "Más": "More", "Volver": "Back", "Guardar": "Save",
  "Doblaje normal": "Normal dub", "Doblaje por IA": "AI dub",
  "Traducido automáticamente": "Auto-translated", "Traducidos automáticamente": "Auto-translated",
  "Reproducción automática": "Autoplay", "Subtítulos": "Subtitles", "Modo cine": "Theater mode", "Luz ambiental": "Ambient light",
  "segundo": "second", "segundos": "seconds", "Ver original (traducido por Google)": "See original (Translated by Google)"
};
for (const o of OPCIONES) INGLES[o.texto] = o.en;

// Los que se pueden elegir, además del español y el inglés.
const OTROS_IDIOMAS = ("af am ar az be bg bn bs ca cs cy da de el eo et eu fa fi fil fr ga gl gu hi hr ht hu hy id is it iw ja ka kk km kn ko " +
  "ku ky la lo lt lv mk ml mn mr ms my ne nl no pa pl ps pt ro ru si sk sl so sq sr sv sw ta te th tr uk ur uz vi yo zh-Hans zh-Hant zu").split(" ");

// "es-ES" -> "es". El chino se escribe de dos maneras y no se pueden mezclar.
function idiomaBase(codigo) {
  if (/^zh/i.test(codigo)) return /hant|tw|hk|mo/i.test(codigo) ? "zh-Hant" : "zh-Hans";
  const base = codigo.split("-")[0].toLowerCase();
  return { nb: "no", he: "iw" }[base] || base;
}

const nombradores = new Map(); // los usa nombreEn

// Tu idioma es el que YouTube te haya puesto: lo decide Google con tu cuenta, tu
// navegador y tu país. El script no da por hecho ninguno.
const REGION_YOUTUBE = document.documentElement.lang || navigator.language || "en";
const TU_IDIOMA = idiomaBase(REGION_YOUTUBE);

// Se puede tener YouTube en un idioma y querer otro para los subtítulos y el audio, o
// para traducir los comentarios. Sin elegir nada, son el mismo.
const IDIOMA_VIDEO = GM_getValue("idiomaVideo", "") || TU_IDIOMA;
const IDIOMA_COMENTARIOS = GM_getValue("idiomaComentarios", "") || TU_IDIOMA;

// "Traducir al español", como lo dice YouTube en sus comentarios.
const TRADUCIR = "Traducir al " + nombreEn("es", "language", IDIOMA_COMENTARIOS).toLowerCase();
INGLES[TRADUCIR] = "Translate to " + nombreEn("en", "language", IDIOMA_COMENTARIOS);

// El idioma del panel va aparte: inglés, hasta que elijas otro.
let idiomaAjustes = GM_getValue("idiomaAjustes", "en");
let traducidos = GM_getValue("textos", {});

// Estas dos van escritas: sueltas, el traductor de Google las confunde ("nadie", "nada").
const UBICACIONES_EN = Object.fromEntries(`
af Geen|Katalonië; am ምንም|ካታሎኒያ; ar بدون|كتالونيا; as কোনো নহয়|কাটালোনিয়া; az Heç biri|Kataloniya
be Няма|Каталонія; bg Няма|Каталония; bn কোনোটিই নয়|কাতালোনিয়া; bs Nijedna|Katalonija; ca Cap|Catalunya
cs Žádná|Katalánsko; cy Dim|Catalwnia; da Ingen|Catalonien; de Keine|Katalonien; el Καμία|Καταλονία
eo Neniu|Katalunio; et Puudub|Kataloonia; eu Bat ere ez|Katalunia; fa هیچ‌کدام|کاتالونیا; fi Ei mitään|Katalonia
fil Wala|Catalonia; fr Aucun|Catalogne; ga Ceann ar bith|An Chatalóin; gl Ningunha|Cataluña; gu કોઈ નહીં|કેટાલોનિયા
hi कोई नहीं|कैटलोनिया; hr Nijedna|Katalonija; ht Okenn|Katalòy; hu Nincs|Katalónia; hy Ոչ մեկը|Կատալոնիա
id Tidak ada|Catalunya; is Ekkert|Katalónía; it Nessuna|Catalogna; iw ללא|קטלוניה; ja なし|カタルーニャ
ka არცერთი|კატალონია; kk Жоқ|Каталония; km គ្មាន|កាតាឡូញ; kn ಯಾವುದೂ ಇಲ್ಲ|ಕ್ಯಾಟಲೋನಿಯಾ; ko 없음|카탈루냐
ky Жок|Каталония; lo ບໍ່ມີ|ກາຕາລູນຍາ; lt Nėra|Katalonija; lv Nav|Katalonija; mk Нема|Каталонија
ml ഒന്നുമില്ല|കാറ്റലോണിയ; mn Байхгүй|Каталони; mr काहीही नाही|कॅटलोनिया; ms Tiada|Catalonia; mt Xejn|Katalonja
my မရှိ|ကက်တလိုးနီးယား; ne कुनै पनि होइन|क्याटालोनिया; nl Geen|Catalonië; no Ingen|Catalonia; or କିଛି ନାହିଁ|କାଟାଲୋନିଆ
pa ਕੋਈ ਨਹੀਂ|ਕੈਟਾਲੋਨੀਆ; pl Brak|Katalonia; pt Nenhum|Catalunha; ro Niciuna|Catalonia; ru Нет|Каталония
si කිසිවක් නැත|කැටලෝනියාව; sk Žiadna|Katalánsko; sl Brez|Katalonija; sq Asnjë|Katalonja; sr Ниједна|Каталонија
sv Ingen|Katalonien; sw Hakuna|Katalonia; ta எதுவுமில்லை|கட்டலோனியா; te ఏదీ లేదు|కాటలోనియా; th ไม่มี|กาตาลุญญา
tr Hiçbiri|Katalonya; uk Немає|Каталонія; ur کوئی نہیں|کاتالونیا; uz Hech qaysi|Kataloniya; vi Không có|Catalunya
zh-Hans 无|加泰罗尼亚; zh-Hant 無|加泰隆尼亞; zu Lutho|i-Catalonia
`.split(/[;\n]/).filter((x) => x.trim()).map((x) => {
  const [, idioma, ninguna, cataluna] = x.trim().match(/^(\S+) (.+)\|(.+)$/);
  return [idioma, { Ninguno: ninguna, "Cataluña": cataluna }];
}));

function enIdioma(texto, idioma) {
  const ingles = INGLES[texto];
  if (idioma === "es" || !ingles) return texto;
  if (UBICACIONES_EN[idioma]?.[texto]) return UBICACIONES_EN[idioma][texto];
  return (idioma !== "en" && traducidos[idioma]?.[ingles]) || ingles;
}

const enPanel = (texto) => enIdioma(texto, idiomaAjustes);
const enYouTube = (texto) => nombresMenu[texto] || enIdioma(texto, TU_IDIOMA);

// Mejor aún, como lo llame YouTube: "Cronologia" y no "Storia". Se copia de su menú.
const MENU_DE_YOUTUBE = {
  "Historial": "/feed/history", "Listas de reproducción": "/feed/playlists", "Ver más tarde": "/playlist?list=WL",
  "Tú": "/feed/you", "Suscripciones": "/feed/subscriptions"
};
const nombresMenu = { ...GM_getValue("nombresMenu", {})[REGION_YOUTUBE] };

function aprenderMenu() {
  if (TU_IDIOMA === "es" || TU_IDIOMA === "en") return;
  let nuevos = false;
  for (const [nombre, ruta] of Object.entries(MENU_DE_YOUTUBE)) {
    const suyo = document.querySelector(`ytd-guide-renderer a#endpoint[href="${ruta}"]`)?.title.trim();
    if (!suyo || nombresMenu[nombre] === suyo) continue;
    nombresMenu[nombre] = suyo;
    nuevos = true;
  }
  if (!nuevos) return;
  GM_setValue("nombresMenu", { [REGION_YOUTUBE]: nombresMenu });
  // Los que ya estaban puestos.
  for (const a of document.querySelectorAll(":is(.yl-lateral, .yl-guia, .yl-sub)[data-yl-nombre]")) {
    a.lastElementChild.textContent = enYouTube(a.dataset.ylNombre);
    a.setAttribute("aria-label", enYouTube(a.dataset.ylNombre));
  }
}

// Nombre de un idioma o de un país, escrito en otro idioma.
function nombreEn(idioma, tipo, codigo) {
  const clave = idioma + tipo;
  try {
    if (!nombradores.has(clave)) nombradores.set(clave, new Intl.DisplayNames([idioma], { type: tipo }));
    const nombre = nombradores.get(clave).of(codigo);
    return nombre[0].toLocaleUpperCase() + nombre.slice(1);
  } catch {
    return codigo;
  }
}

// Pide a Google los textos que falten en ese idioma. Dice si están todos.
async function prepararIdioma(idioma) {
  if (idioma === "es" || idioma === "en") return true;
  const tiene = { ...traducidos[idioma] };
  const faltan = [...new Set(Object.values(INGLES))].filter((x) => !tiene[x]);
  try {
    for (let i = 0; i < faltan.length; i += 30) {
      const tanda = faltan.slice(i, i + 30);
      const hechos = await traducirFrases(tanda, "en", idioma);
      tanda.forEach((x, n) => { if (hechos[n]) tiene[x] = String([hechos[n]].flat()[0]); });
    }
  } catch { /* se guarda lo que haya llegado; lo demás queda en inglés */ }
  if (faltan.length) {
    traducidos = { ...GM_getValue("textos", {}), [idioma]: tiene };
    GM_setValue("textos", traducidos);
  }
  return Object.values(INGLES).every((x) => tiene[x]);
}

/* ========== Iconos ========== */
const TRAZOS = {
  inicio: "M1.5 9.3 12 2.9l10.5 6.4M4 8.2v11.9a1 1 0 0 0 1 1h5v-7h4v7h5a1 1 0 0 0 1-1V8.2",
  inicioRelleno: "M12 1.8 1 8.6v1.3h2v10.6a1.5 1.5 0 0 0 1.5 1.5H10v-8h4v8h5.5a1.5 1.5 0 0 0 1.5-1.5V9.9h2V8.6z",
  mas: "M5 12h.01M12 12h.01M19 12h.01",
  historial: "M2.6 3.4v5.8h5.8M3.2 9.2A9.3 9.3 0 1 1 2.9 14M12 6.6v5.8l4 2.4",
  tu: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6.5 18.5c1-2.5 3-3.5 5.5-3.5s4.5 1 5.5 3.5",
  volver: "M20 12H4.5M11 5l-7 7 7 7",
  vistas: "M6 4.5v15L19 12z",
  anotaciones: "M9.5 7H4v5.5h5.5zM9.5 12.5c0 2.5-1 4-3 4.5M20 7h-5.5v5.5H20zM20 12.5c0 2.5-1 4-3 4.5",
  menu: "M4 6h16M4 12h16M4 18h16",
  puesto: "M4.5 12.5l5 5 10-11",
  lupa: "M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16M17 17l5 5",
  campana: "M12 3a6 6 0 0 0-6 6v4.5L4 17.5h16l-2-4V9a6 6 0 0 0-6-6M10 20.5h4",
  cerrar: "M5.5 5.5l13 13M18.5 5.5l-13 13",
  listas: "M3 6h18M3 11h18M3 16h8.5M16 14v7l5.2-3.5z",
  masTarde: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5.5l3.5 2",
  suscripciones: "M7 3h10M5 6h14M3 9h18v12H3zM10 12l5 3-5 3z",
  guardar: "M6 3h12v18l-6-4.5L6 21z",
  hype: "M12 3c.5 3.5 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.2 1.5 1 2.3 1.8 2.5C10.5 8.5 10.8 5.5 12 3z",
  reproducir: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M10 8.5v7l5.5-3.5z",
  subtitulos: "M3 5h18v14H3zM6.5 12h4M13 12h4.5M6.5 15.5h7M16 15.5h1.5",
  cine: "M2.5 6h19v12h-19zM5.5 9h13v6h-13z",
  tic: "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z",
  luz: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"
};

// El mismo dibujo, preparado para usarlo desde el CSS.
const TRAZO_NORMAL = " fill='none' stroke='black' stroke-width='1.8'";
const TRAZO_GRUESO = " fill='none' stroke='black' stroke-linecap='round' stroke-width='3.6'";

function mascara(nombre, trazo = TRAZO_NORMAL) {
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'${trazo}%3E%3Cpath d='${TRAZOS[nombre]}'/%3E%3C/svg%3E")`;
}

/* ========== Aspecto ========== */
const CSS_LIMPIEZA = `
/* Si YouTube cambia algo y reaparece, se corrige aquí. */

/* ---------- Colores, en claro y en oscuro ---------- */
html { --yl-texto: #0f0f0f; --yl-gris: #606060; --yl-hover: rgba(0, 0, 0, .06); --yl-flecha: rgba(0, 0, 0, .1); --yl-hueco: #e3e3e3; }
html[dark] { --yl-texto: #f1f1f1; --yl-gris: #aaa; --yl-hover: rgba(255, 255, 255, .1); --yl-flecha: rgba(255, 255, 255, .2); --yl-hueco: #292929; }

/* En oscuro, sin nada claro mientras carga: ni el fondo ni los círculos de arriba */
html[data-yl~="oscuro-directo"][dark] { background-color: #0f0f0f; }
html[data-yl~="oscuro-directo"][dark] .masthead-skeleton-icon { background-color: #292929 !important; }

/* ---------- Pantalla de carga ---------- */
/* Tapa la página entera con bloques lisos hasta que está todo, y entonces se quita */
#yl-carga { position: fixed; inset: 0; z-index: 2147483000; overflow: hidden; background: #fff; opacity: 1; transition: opacity .2s linear; }
html[dark] #yl-carga { background: #0f0f0f; }
#yl-carga.yl-lista { opacity: 0; pointer-events: none; }
#yl-carga i { position: absolute; background: var(--yl-hueco); }
/* La página lleva barra de desplazamiento: si falta mientras carga, luego se mueve todo */
html:has(> #yl-carga) body { overflow-y: scroll !important; }
/* Tu logo, guardado de la última vez, hasta que YouTube dibuja el suyo */
html.yl-logo ytd-masthead ytd-topbar-logo-renderer ytd-logo:not(:has(svg)) { position: relative; }
html.yl-logo ytd-masthead ytd-topbar-logo-renderer ytd-logo:not(:has(svg))::before { content: ""; position: absolute; inset: var(--yl-logo-sitio); width: var(--yl-logo-ancho); height: var(--yl-logo-alto); background: var(--yl-logo) 0 0 / 100% 100% no-repeat; }
/* Los botones de arriba, mientras YouTube trae sus dibujos */
html[data-yl~="esqueletos"] ytd-masthead :is(#guide-button yt-icon, .ytSearchboxComponentSearchButton, ytd-notification-topbar-button-renderer yt-icon):not(:has(svg)) { position: relative; }
html[data-yl~="esqueletos"] ytd-masthead :is(#guide-button yt-icon, .ytSearchboxComponentSearchButton, ytd-notification-topbar-button-renderer yt-icon):not(:has(svg))::before {
  content: ""; position: absolute; inset: 0; background: var(--yl-texto); mask: var(--yl-icono) center / 24px no-repeat;
}
ytd-masthead #guide-button { --yl-icono: ${mascara("menu")}; }
ytd-masthead .ytSearchboxComponentSearchButton { --yl-icono: ${mascara("lupa")}; }
ytd-masthead ytd-notification-topbar-button-renderer { --yl-icono: ${mascara("campana")}; }
/* Tarjetas grises al navegar: los canales no llevan foto en cada vídeo */
html[data-yl~="esqueletos"] ytd-browse[page-subtype="channels"] :is(.ytdGhostGridRendererChannelAvatar, ytd-ghost-grid-renderer .channel-avatar) { display: none !important; }
html[data-yl~="esqueletos"] .ytdGhostGridRendererGhostCard { margin-bottom: 32px !important; }
/* Al bajar: tarjetas del tamaño de los vídeos, también en una fila a medias, y sin la rueda */
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer { flex: 0 0 100% !important; width: 100% !important; min-width: 0; max-width: none !important; margin-top: var(--yl-subir, 0) !important; margin-inline: 0 !important; padding-inline: 0 !important; pointer-events: none; }
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer:is([data-yl-puestos="1"], [data-yl-puestos="2"], [data-yl-puestos="3"], [data-yl-puestos="4"], [data-yl-puestos="5"]) :is(.ytdGhostGridRendererGhostCard, .ghost-card):nth-child(1),
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer:is([data-yl-puestos="2"], [data-yl-puestos="3"], [data-yl-puestos="4"], [data-yl-puestos="5"]) :is(.ytdGhostGridRendererGhostCard, .ghost-card):nth-child(2),
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer:is([data-yl-puestos="3"], [data-yl-puestos="4"], [data-yl-puestos="5"]) :is(.ytdGhostGridRendererGhostCard, .ghost-card):nth-child(3),
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer:is([data-yl-puestos="4"], [data-yl-puestos="5"]) :is(.ytdGhostGridRendererGhostCard, .ghost-card):nth-child(4),
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer[data-yl-puestos="5"] :is(.ytdGhostGridRendererGhostCard, .ghost-card):nth-child(5) { visibility: hidden !important; }
html[data-yl~="esqueletos"] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer:has(:is(.ytdGhostGridRendererGhostCard, .ghost-card)) #spinner { display: none !important; }
html[data-yl~="esqueletos"] .ytdGhostGridRendererSkeletonBgColor { background-color: var(--yl-hueco) !important; }
html[data-yl~="esqueletos"] .ytdGhostGridRendererTextShell { border-radius: 7px !important; }
html[data-yl~="esqueletos"] .ytGhostCommentsGhostInputUnderline { display: none !important; }

/* ---------- General ---------- */
/* Las letras del país (ES, RU...) a la derecha del logo */
html[data-yl~="pais-logo"] ytd-topbar-logo-renderer #country-code { display: none !important; }
html[data-yl-letras]:not([data-yl~="pais-logo"]) ytd-topbar-logo-renderer #country-code { display: block !important; font-size: 0 !important; }
html[data-yl-letras]:not([data-yl~="pais-logo"]) ytd-topbar-logo-renderer #country-code::after { content: "CAT"; font-size: 1rem; }
/* Lo que se añade a la lista de países de YouTube */
.yl-pais { display: flex; align-items: center; box-sizing: border-box; width: 100%; height: 40px; padding: 0 36px 0 16px; border: 0; background: none; color: var(--yl-texto); font: 400 14px/20px Roboto, Arial, sans-serif; text-align: start; cursor: pointer; }
.yl-pais:is(:hover, :focus-visible) { background: var(--yl-hover); }
.yl-pais svg { flex: none; width: 24px; height: 24px; margin-inline-end: 16px; }
.yl-pais:not([aria-checked="true"]) svg { visibility: hidden; }
/* La marca de YouTube, mientras manda la del script */
[data-yl-sin-marca] ytd-compact-link-renderer yt-icon { visibility: hidden; }

html[data-yl~="shorts-menu"] :is(
  ytd-guide-entry-renderer:has(a:is([title="Shorts"], [href^="/shorts"])),
  ytd-mini-guide-entry-renderer:has(a[href^="/shorts"])
),
html[data-yl~="shorts-portada"] ytd-browse[page-subtype="home"] :is(
  ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
  ytd-rich-item-renderer:has(a[href^="/shorts/"])
),
html[data-yl~="shorts-suscripciones"] ytd-browse[page-subtype="subscriptions"] :is(
  ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
  ytd-rich-item-renderer:has(a[href^="/shorts/"]),
  ytd-reel-shelf-renderer
),
html[data-yl~="shorts-busqueda"] ytd-search :is(
  ytd-reel-shelf-renderer,
  grid-shelf-view-model:has(a[href^="/shorts/"]),
  ytd-video-renderer:has(a[href^="/shorts/"])
),
html[data-yl~="shorts-relacionados"] #related ytd-reel-shelf-renderer,
html[data-yl~="acerca-resultados"] ytd-search-header-renderer #about-these-results {
  display: none !important;
}

/* Solo quita la fila del menú: con Premium, la máxima calidad se sigue eligiendo sola */
html[data-yl~="sin-bitrate"] .ytp-quality-menu .ytp-menuitem:has(.ytp-premium-label) { display: none !important; }

/* La velocidad 3.0 solo se quita si es un anuncio de Premium; con Premium no lleva la "P" */
html[data-yl~="promos"] .ytp-variable-speed-panel-preset-button-wrapper:has(.ytp-variable-speed-panel-premium-upsell-icon),
html[data-yl~="promos"] :is(.yl-premium, .yl-promo, .yl-destacado),
html[data-yl~="promos"] ytd-browse yt-page-header-view-model :is(button, a):is([aria-label*="Premium"], [href^="/premium"]),
html[data-yl~="promos"] :is(
  ytd-statement-banner-renderer,
  ytd-banner-promo-renderer,
  ytd-primetime-promo-renderer,
  ytd-mealbar-promo-renderer,
  yt-mealbar-promo-renderer,
  ytd-inline-survey-renderer,
  ytd-compact-promoted-item-renderer,
  ytd-compact-promoted-video-renderer,
  ytd-rich-section-renderer:has(ytd-inline-survey-renderer, ytd-statement-banner-renderer),
  ytd-guide-entry-renderer:has(a[href^="/premium"])
) { display: none !important; }

html[data-yl~="anuncios"] :is(
  #masthead-ad,
  #player-ads,
  ytd-ad-slot-renderer,
  ytd-in-feed-ad-layout-renderer,
  ytd-rich-item-renderer:has(ytd-ad-slot-renderer)
) { display: none !important; }

.yl-vistas:not(:empty) { display: inline-flex; align-items: center; gap: 2px; margin-inline-end: 8px; }
.yl-vistas svg { width: 12px; height: 12px; }

/* "Guardar música" es la primera fila del bloque: pasa a la última, a la derecha de la canción */
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model:has(yt-shorts-suggested-action-view-model) { flex-flow: row wrap !important; align-items: center; column-gap: 8px; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model:has(yt-shorts-suggested-action-view-model) > .ytReelMetapanelViewModelMetapanelItem { flex: 0 0 100%; min-width: 0; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model:has(yt-shorts-suggested-action-view-model) > .ytReelMetapanelViewModelMetapanelItem:has(yt-reel-carousel-view-model) { flex: 0 0 auto; order: 1; max-width: calc(100% - 130px) !important; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model:has(yt-shorts-suggested-action-view-model) > .ytReelMetapanelViewModelMetapanelItem:has(yt-shorts-suggested-action-view-model) { flex: 0 0 auto; order: 2; max-width: 100%; margin: 4px 0 0; padding: 0; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model { display: flex; margin: 0; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model :is([class*="InnerContainer"], button) { display: flex; align-items: center; height: 24px !important; min-height: 0 !important; padding: 0 !important; border-radius: 12px !important; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model [class*="LeadingSection"] { display: flex; align-items: center; width: auto; height: 16px; margin: 0 4px 0 8px; padding: 0; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model :is(.ytIconWrapperHost, .yt-icon-shape) { width: 16px; height: 16px; margin: 0; padding: 0; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model :is([class*="TextSection"], [class*="PrimaryText"]) { height: auto; margin: 0; padding: 0; font-size: 12px; line-height: 16px; }
html[data-yl~="shorts-musica"] yt-reel-metapanel-view-model yt-shorts-suggested-action-view-model [class*="TextSection"] { margin-inline-end: 8px; }

/* Las publicaciones de un canal, en el centro y no pegadas a la izquierda */
/* En el centro de la pantalla, como la barra de búsqueda: sin contar los iconos de la izquierda */
html[data-yl~="posts-centrados"] ytd-browse[page-subtype="channels"] ytd-section-list-renderer > #contents > ytd-backstage-items { position: relative; left: var(--yl-centro, -28px); margin-inline: auto !important; }
html.yl-arrastrando, html.yl-arrastrando * { cursor: grabbing !important; user-select: none !important; }
/* Sus comentarios, con el mismo ancho que la publicación */
html[data-yl~="comentarios-posts"] ytd-browse[page-subtype="channels"] ytd-section-list-renderer > #contents > ytd-backstage-items ~ ytd-comments { position: relative; left: var(--yl-centro, -28px); margin-inline: auto !important; max-width: 642px !important; }

/* Aviso de cookies. Solo se deja ver si no se ha podido rechazar */
html[data-yl~="cookies"]:not(.yl-cookies-a-mano) ytd-consent-bump-v2-lightbox { display: none !important; }

/* ---------- Portada y listas ---------- */
html[data-yl~="estantes"] ytd-browse[page-subtype="home"] ytd-rich-section-renderer,
html[data-yl~="solo-ultimos"] ytd-browse[page-subtype="subscriptions"] ytd-rich-section-renderer:has(ytd-rich-shelf-renderer):not(:has(a[href^="/shorts/"], a[href^="/feed/channels"])),
html[data-yl~="mixes"] :is(
  ytd-radio-renderer,
  ytd-compact-radio-renderer,
  ytd-rich-item-renderer:has(a[href*="start_radio=1"]),
  yt-lockup-view-model:has(a[href*="start_radio=1"])
),
html[data-yl~="chips"] :is(
  ytd-feed-filter-chip-bar-renderer,
  yt-related-chip-cloud-renderer
),
html[data-yl~="previa"] ytd-video-preview,
html[data-yl~="portada"] ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
  display: none !important;
}

/* Recupera el hueco reservado para la barra de categorías, también mientras carga: si no,
   una franja tapa la parte de arriba de los vídeos */
html[data-yl~="chips"] #frosted-glass:is(.with-chipbar, .loading-with-chipbar) { height: 56px !important; }
/* Y en el esqueleto, que la dibuja con dos líneas. Los huecos quedan donde luego van los vídeos */
html[data-yl~="chips"] #home-page-skeleton #home-chips { display: none !important; }
html[data-yl~="chips"] #home-page-skeleton #home-container-media { margin-top: 24px !important; }

/* Botones que salen sobre la miniatura al pasar el ratón (siguen en los tres puntos) */
html[data-yl~="botones-miniatura"] :is(yt-thumbnail-hover-overlay-toggle-actions-view-model, ytd-thumbnail-overlay-toggle-button-renderer) { display: none !important; }

/* Resaltado al pasar el ratón: blanco suave en vez del color de la miniatura */
html[data-yl~="hover-blanco"] :is(yt-lockup-view-model, ytd-rich-item-renderer) .ytSpecTouchFeedbackShapeHoverEffect { background: var(--yl-hover) !important; }
html[data-yl~="hover-blanco"] :is(yt-lockup-view-model, ytd-rich-item-renderer) .ytSpecTouchFeedbackShapeFill { background-color: var(--yl-hover) !important; }
html[data-yl~="hover-blanco"] :is(yt-lockup-view-model, ytd-rich-item-renderer) .ytSpecTouchFeedbackShapeStroke { border-color: var(--yl-hover) !important; }
/* En las listas con flechas, el brillo sobresale por los lados y la lista lo cortaba. Hay dos
   tipos: la de "Tú" y la de los canales (ahí el brillo sobresale menos) */
html[data-yl~="hover-blanco"] [class*="HorizontalShelfViewModelHorizontalContainer"] { margin-inline: -12px !important; }
html[data-yl~="hover-blanco"] [class*="HorizontalShelfViewModelHorizontalContainer"] > [class*="HorizontalShelfViewModelItems"] { padding-inline: 12px !important; }
html[data-yl~="hover-blanco"] yt-horizontal-list-renderer:has(yt-lockup-view-model) #scroll-container { margin-inline: -12px !important; }
html[data-yl~="hover-blanco"] yt-horizontal-list-renderer:has(yt-lockup-view-model) #scroll-container > #items { padding-inline: 12px !important; }
html[data-yl~="hover-blanco"] ytd-browse[page-subtype="channels"] yt-horizontal-list-renderer:has(yt-lockup-view-model) #scroll-container { margin-inline: -8px !important; }
html[data-yl~="hover-blanco"] ytd-browse[page-subtype="channels"] yt-horizontal-list-renderer:has(yt-lockup-view-model) #scroll-container > #items { padding-inline: 8px !important; }
html[data-yl~="hover-blanco"] yt-lockup-view-model .ytLockupViewModelHost { --yt-lockup-metadata-themed-menu-button-additive-background: var(--yl-hover) !important; }
html[data-yl~="hover-blanco"] yt-lockup-view-model :is(.ytContentMetadataViewModelMetadataRow, .ytContentMetadataViewModelMetadataText) { color: var(--yl-gris) !important; }

html.yl-descripcion-espera ytd-watch-metadata ytd-text-inline-expander { visibility: hidden; }

/* Los títulos que YouTube ha traducido no se ven hasta tener el original. Si tarda, a
   los 1,5 segundos salen como estén. "pp=ugU" es la marca de los traducidos. */
@keyframes yl-tapar { from, to { visibility: hidden; } }
html[data-yl~="titulos-originales"] a[href*="pp=ugU"]:is(.ytLockupMetadataViewModelTitle, #video-title, #video-title-link):not([data-yl-titulo]),
html[data-yl~="titulos-originales"] ytd-watch-metadata #title h1 yt-formatted-string:not([data-yl-titulo]) { animation: yl-tapar 1.5s; }

html[data-yl~="nombre-canal"] .ytLockupMetadataViewModelAvatar ~ .ytLockupMetadataViewModelTextContainer .ytContentMetadataViewModelMetadataRow:first-child > .ytContentMetadataViewModelMetadataText:first-of-type:hover,
html[data-yl~="nombre-canal"] yt-lockup-view-model:has([class*="AvatarStack"]) .ytContentMetadataViewModelMetadataRow:first-child > .ytContentMetadataViewModelMetadataText:not(:is(.ytContentMetadataViewModelDelimiter, .ytContentMetadataViewModelLeadingIcon) ~ *):hover {
  text-decoration: underline; cursor: pointer; color: var(--yl-texto) !important;
}
html[data-yl~="nombre-canal"] yt-lockup-view-model .ytContentMetadataViewModelMetadataText.yl-varios:hover { text-decoration: none; }
.yl-raya { position: fixed; z-index: 2000; height: 1px; background: var(--yl-texto); pointer-events: none; }

/* ---------- Menús ---------- */
html[data-yl~="menu"] :is(
  :is(ytd-guide-entry-renderer, yt-sheet-view-model yt-list-item-view-model):has(
    a[href^="/premium"], a[href^="https://music.youtube.com"], a[href*="youtubekids.com"],
    a[href^="/labs"], a[href^="/feed/storefront"], a[href^="/feed/charts"], a[href^="/feed/trending"],
    a[href^="/gaming"], a[href^="/podcasts"], a[href^="/playables"],
    a[href^="/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ"], a[href^="/channel/UC4R8DWoMoI7CAwX8_LjQHig"]
  ),
  ytd-guide-renderer #footer
),
html[data-yl~="crear"] ytd-masthead #end ytd-button-renderer:has(
  [aria-label="Crear"], [aria-label="Create"]
),
html[data-yl~="crear"] ytd-masthead #end ytd-button-renderer:has(~ ytd-notification-topbar-button-renderer),
html[data-yl~="voz"] #voice-search-button,
html[data-yl~="campana"] ytd-notification-topbar-button-renderer {
  display: none !important;
}

/* Orden del menú abierto */
html[data-yl~="menu-ordenado"] ytd-guide-renderer #items:has(> .yl-guia) { display: flex !important; flex-direction: column; }
html[data-yl~="menu-ordenado"] .yl-guia { order: 2; }
html[data-yl~="menu-ordenado"] .yl-guia ~ * { order: 4; }
html[data-yl~="menu-ordenado"] .yl-guia ~ :has(a[href="/feed/subscriptions"], a[title="Suscripciones"], a[title="Subscriptions"]) { order: 3; }
html[data-yl~="menu-ordenado"] .yl-guia ~ :last-child { order: 5; }
/* "Tú" pasa a estar dentro de "Más", así que fuera sobra */
html[data-yl~="menu-ordenado"] ytd-guide-renderer #items:has(.yl-sub) > :has(a:is([href="/feed/you"], [href="/feed/history"], [title="Tú"], [title="You"])):not(.yl-guia, :has(.yl-sub)) { display: none !important; }

/* Cabecera provisional mientras carga: las 3 barras con su grosor final y solo
   los dos círculos que luego hay (campana y foto) */
html[data-yl]:not([data-yl=""]) ytd-masthead.shell #menu-icon path {
  d: path("M20 5H4a1 1 0 0 0 0 2h16a1 1 0 1 0 0-2Zm0 6H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2Zm0 6H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2Z");
}
html[data-yl]:not([data-yl=""]) #masthead-skeleton-icons .masthead-skeleton-icon:nth-child(n + 3) { display: none !important; }

/* YouTube tarda en traer los iconos de la izquierda: mientras, se pinta uno igual */
:is(ytd-mini-guide-entry-renderer, ytd-guide-renderer) { --yl-icono: linear-gradient(transparent, transparent); }
ytd-mini-guide-entry-renderer yt-icon:not(:has(svg)),
ytd-guide-renderer yt-icon.guide-icon:not(:has(svg)) { position: relative; }
ytd-mini-guide-entry-renderer yt-icon:not(:has(svg))::before,
ytd-guide-renderer yt-icon.guide-icon:not(:has(svg))::before {
  content: ""; position: absolute; top: 0; left: 0; width: 24px; height: 24px; background: var(--yl-texto);
  mask: var(--yl-icono) center / 24px no-repeat;
}
:is(ytd-mini-guide-entry-renderer:last-child, ytd-guide-renderer a:is([title="Más"], [title="More"])) { --yl-icono: ${mascara("mas", TRAZO_GRUESO)}; }
:is(ytd-mini-guide-entry-renderer, ytd-guide-renderer) a[href="/"] { --yl-icono: ${mascara("inicio")}; }
/* En Inicio, YouTube usa la casa rellena */
:is(ytd-mini-guide-entry-renderer[is-active], ytd-guide-entry-renderer[active]) a[href="/"] { --yl-icono: ${mascara("inicioRelleno", "")}; }
:is(ytd-mini-guide-entry-renderer, ytd-guide-renderer) a:is([href="/feed/subscriptions"], [title="Suscripciones"], [title="Subscriptions"]) { --yl-icono: ${mascara("suscripciones")}; }
:is(ytd-mini-guide-entry-renderer, ytd-guide-renderer) a:is([href="/feed/you"], [title="Tú"], [title="You"]) { --yl-icono: ${mascara("tu")}; }

/* ---------- Reproductor ---------- */
html[data-yl~="final"] :is(
  .ytp-endscreen-content,
  .html5-endscreen,
  .ytp-fullscreen-grid
),
html[data-yl~="tarjetas"] :is(
  .ytp-ce-element,
  .ytp-cards-teaser,
  .ytp-cards-button
),
html[data-yl~="marca"] .iv-branding,
html[data-yl~="botones-completa"] #movie_player .ytp-fullscreen-quick-actions,
html[data-yl~="promo-video"] #movie_player :is(.ytp-paid-content-overlay, ytm-paid-content-overlay-renderer),
html[data-yl~="autoplay"] .ytp-autonav-endscreen-countdown-overlay,
html[data-yl~="ambiente"] #cinematics {
  display: none !important;
}

html[data-yl~="capitulos"] .ytp-chapter-container,
html[data-yl~="play"] .ytp-left-controls .ytp-play-button,
html[data-yl~="siguiente"] .ytp-left-controls :is(.ytp-prev-button, .ytp-next-button),
html[data-yl~="auto-derecho"] .ytp-autonav-toggle,
html[data-yl~="subs-derecho"] .ytp-subtitles-button,
html[data-yl~="cine-derecho"] .ytp-size-button,
html[data-yl~="luz-derecho"] .ytp-ambientlight-settings-button,
html[data-yl~="barra-izquierda"] ytd-mini-guide-entry-renderer:not(:last-child):not(:has(a[href="/"])),
.ytp-settings-menu .yl-fuera {
  display: none !important;
}

/* Aviso de adelantar y retroceder, como era antes */
html[data-yl~="salto-clasico"] #movie_player.yl-saltando .ytp-unified-seek-wrapper { display: none !important; }
html[data-yl~="salto-clasico"] #movie_player.yl-saltando .ytp-scrubber-button { background-color: #f03 !important; }
html:not([data-yl~="salto-clasico"]) .yl-gran-salto { display: none !important; }
.yl-gran-salto {
  position: absolute; z-index: 60; top: 50%; left: 80%; margin: -62px 0 0 -62px; width: 124px; height: 124px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  border-radius: 50%; background: rgba(28, 28, 28, .72); color: #fff; font: 500 13px/18px Roboto, Arial, sans-serif;
  pointer-events: none; opacity: 0; transition: opacity .15s;
}
.yl-gran-salto.yl-atras { left: 20%; }
.yl-gran-salto.yl-visible { opacity: 1; }
.yl-flechas { display: flex; gap: 2px; }
.yl-atras .yl-flechas { transform: scaleX(-1); }
.yl-flechas i { width: 0; height: 0; border: 8px solid transparent; border-left: 13px solid #fff; border-right: 0; animation: yl-flecha .6s infinite; }
.yl-flechas i + i { animation-delay: .18s; }
@keyframes yl-flecha { 0%, 100% { opacity: .45; } 40% { opacity: 1; } }

/* Invisible, no quitado: si se corta su animación, YouTube no saca los siguientes */
.yl-aviso-fuera, .yl-aviso-fuera * { opacity: 0 !important; pointer-events: none !important; }

/* El menú del clic derecho crece con las opciones añadidas */
.ytp-contextmenu.yl-alto,
.ytp-contextmenu.yl-alto :is(.ytp-popup-content, .ytp-panel, .ytp-panel-menu) { height: var(--yl-alto) !important; }

/* En pantalla completa el menú va dentro del reproductor y YouTube lo pinta con
   otro estilo: sin desenfoque y con un óvalo vacío en vez del tic. Aquí queda
   igual que en ventana. */
#movie_player .ytp-contextmenu { background: rgba(0, 0, 0, .7) !important; backdrop-filter: blur(16px) !important; border-radius: 12px !important; }
#movie_player .ytp-contextmenu .ytp-menuitem-label { font-size: 13px !important; font-weight: 500 !important; }
#movie_player .ytp-contextmenu .ytp-menuitem .ytp-menuitem-toggle-checkbox { width: 24px !important; height: 24px !important; border-radius: 0 !important; background: none !important; }
#movie_player .ytp-contextmenu .ytp-menuitem .ytp-menuitem-toggle-checkbox::after { content: none !important; }
#movie_player .ytp-contextmenu .ytp-menuitem[aria-checked="true"] .ytp-menuitem-toggle-checkbox { background: ${mascara("tic", " fill='white'")} center / 24px no-repeat !important; }

/* El menú se encoge al tener menos idiomas */
.ytp-settings-menu.yl-corto,
.ytp-settings-menu.yl-corto .ytp-popup-content,
.ytp-settings-menu .ytp-panel.yl-corto { height: var(--yl-alto) !important; }
.ytp-settings-menu .ytp-panel.yl-corto { overflow: hidden !important; }
/* Al pasar de un apartado a otro: el menú crece o encoge y todas las filas salen a la vez */
.ytp-settings-menu.yl-cambio,
.ytp-settings-menu.yl-cambio .ytp-popup-content { width: var(--yl-anchura) !important; min-width: 0 !important; }
.ytp-settings-menu.yl-cambio.yl-moviendo,
.ytp-settings-menu.yl-cambio.yl-moviendo .ytp-popup-content { transition: width .2s cubic-bezier(.2, 0, 0, 1), height .2s cubic-bezier(.2, 0, 0, 1) !important; }
.ytp-settings-menu.yl-cambio .ytp-panel { transform: none !important; transition: opacity .07s linear !important; }
.ytp-settings-menu.yl-cambio .ytp-panel:not(.yl-entra) { opacity: 0 !important; }
.ytp-settings-menu.yl-cambio .ytp-panel.yl-entra { animation: yl-aparecer .14s linear .08s backwards; }
.ytp-settings-menu .ytp-panel.yl-corto .ytp-panel-menu { height: auto !important; }
/* Con "Más" abierto la lista es larga: se desplaza */
.ytp-settings-menu .ytp-panel.yl-corto.yl-largo { overflow-y: auto !important; }
/* Sitio para el idioma y su nota en una sola línea */
.ytp-settings-menu.yl-corto.yl-ancho,
.ytp-settings-menu.yl-corto.yl-ancho .ytp-panel.yl-corto { min-width: 330px !important; }
.ytp-settings-menu.yl-ancho .ytp-menuitem-label { white-space: nowrap; }
.yl-ver-mas .ytp-menuitem-label::after { content: "▾"; display: inline-block; margin-left: 8px; }
.yl-ver-mas[aria-expanded="true"] .ytp-menuitem-label::after { transform: rotate(180deg); }
.yl-titulo { pointer-events: none; }
.yl-titulo .ytp-menuitem-label { font-size: 12px !important; opacity: .7; }
/* El idioma de verdad en el menú principal, cuando se está traduciendo */
.ytp-menuitem-content[data-yl-idioma] { font-size: 0 !important; }
.ytp-menuitem-content[data-yl-idioma]::before { content: attr(data-yl-idioma); font-size: 14px; }

/* Subtítulos traducidos por el script, en el sitio de los de YouTube */
#movie_player.yl-traduciendo .ytp-caption-window-container { opacity: 0 !important; }
#movie_player:not(.yl-traduciendo) .yl-subs { display: none; }
.yl-subs {
  position: absolute; z-index: 40; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; justify-content: flex-end;
  width: max-content; max-width: 72%; max-height: 4.05em; overflow: hidden; pointer-events: none;
  color: #fff; font-family: "YouTube Noto", Roboto, Arial, sans-serif; line-height: 1.35; text-align: center;
}
.yl-subs span { pointer-events: auto; cursor: move; user-select: none; touch-action: none; display: inline; align-self: center; padding: 0 .35em; background: rgba(8, 8, 8, .75); }

/* El pie que YouTube pone debajo no cabe y solo se veía su línea */
.ytp-settings-menu .ytp-panel.yl-corto > .ytp-panel-menu ~ * { display: none !important; }
/* En pequeño, al lado del idioma: "Doblaje normal", "Doblaje por IA" o
   "Traducido automáticamente" */
html[data-yl~="tipo-doblaje"] .ytp-menuitem-label[data-yl-doblaje]::after { content: attr(data-yl-doblaje); }
.ytp-menuitem-label[data-yl-nota]::after { content: attr(data-yl-nota); }
.ytp-menuitem-label:is([data-yl-doblaje], [data-yl-nota])::after {
  margin-left: 10px; font-size: 12px; font-weight: 400; opacity: .7; white-space: nowrap;
}

/* ---------- Un solo Short ---------- */
html[data-yl~="shorts-uno"] ytd-shorts #shorts-container { overflow: hidden !important; }
html[data-yl~="shorts-uno"] ytd-shorts #shorts-inner-container > .reel-video-in-sequence-new:not([id="0"]),
html[data-yl~="shorts-uno"] ytd-shorts :is(#navigation-button-up, #navigation-button-down) { visibility: hidden !important; }
/* Fuera guardar, compartir, remix y el icono del canal. Conservan su hueco, para
   que likes y comentarios sigan a su altura de siempre. */
html[data-yl~="shorts-limpio"] ytd-shorts reel-action-bar-view-model > :not(like-button-view-model, :has([aria-label*="coment" i], [aria-label*="comment" i]), :is(like-button-view-model, dislike-button-view-model) + :not(dislike-button-view-model)) { visibility: hidden !important; }
/* Y fuera también el botón de reproducir */
html[data-yl~="shorts-limpio"] ytd-shorts #play-pause-button-shape { display: none !important; }
/* Flecha de volver, debajo del logo */
.yl-volver {
  position: fixed; z-index: 5; top: 68px; left: 60px; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px;
  padding: 0; border: 0; border-radius: 50%; background: var(--yl-hover); color: var(--yl-texto); cursor: pointer; transition: left .2s;
}
ytd-app[mini-guide-visible] .yl-volver { left: 84px; }
/* Con el menú abierto se aparta a su derecha */
ytd-app:has(tp-yt-app-drawer#guide[opened]) .yl-volver { left: 256px; }
.yl-volver:hover { background: rgba(128, 128, 128, .35); }
.yl-volver:is(:hover, :focus-visible) .yl-etiqueta { opacity: .9; }
html:not([data-yl~="shorts-volver"]) .yl-volver { display: none; }

/* ---------- Página del vídeo ---------- */
html[data-yl~="comentarios-todos"] .yl-aviso-comentarios { display: none !important; }
/* Traducir un comentario: el botón propio ocupa el sitio del de YouTube */
html[data-yl~="comentarios-idioma"] .translate-button.yl-otro-idioma,
.translate-button:is([hidden], :not(.yl-otro-idioma)) + .yl-traducir,
html:not([data-yl~="comentarios-idioma"]) :is(.yl-traducir, .yl-comentario),
html[data-yl~="comentarios-idioma"] #content-text:has(> .yl-comentario) > :not(.yl-comentario) { display: none !important; }
.yl-traducir { display: block; width: fit-content; margin: 4px 0 0; text-align: start; align-self: flex-start; padding: 0; border: 0; background: none; color: var(--yl-gris); font: 500 14px/20px Roboto, Arial, sans-serif; cursor: pointer; }
.yl-traducir:hover { text-decoration: underline; } /* sin cambiar de color, como el de YouTube */
.yl-comentario { white-space: pre-wrap; }
ytd-text-inline-expander:not([is-expanded]) > .yl-traducir-descripcion, .yl-traducir[hidden] { display: none; }
.yl-traducir-descripcion { position: relative; z-index: 1; margin: 12px 0 4px; }
/* No se ven hasta que están todos: así no salen primero unos y luego otros */
html[data-yl~="comentarios-todos"]:not(.yl-comentarios-listos) :is(ytd-comments, [target-id="engagement-panel-comments-section"]) ytd-item-section-renderer > #contents { visibility: hidden !important; }
html[data-yl~="clasica"] #fixed-side-menu,
html[data-yl~="clasica"] ytd-watch-flexy ytd-engagement-panel-section-list-renderer:is(
  [target-id="engagement-panel-structured-description"],
  :has(ytd-structured-description-content-renderer)
),
html[data-yl~="preguntar-desc"] ytd-structured-description-content-renderer #items > :is(
  .yl-preguntar, :has(button:is([aria-label="Hacer preguntas"], [aria-label="Ask questions"]))
),
html[data-yl~="previa-muda"] ytd-video-preview :is(
  .ytInlinePlayerControlsTopRightControlsCircleButton:has(yt-mute-toggle-button, yt-closed-captions-toggle-button),
  yt-mute-toggle-button, yt-closed-captions-toggle-button, .ytp-caption-window-container,
  ytm-paid-content-overlay-renderer, .ytp-paid-content-overlay
),
html[data-yl~="compartir"] ytd-watch-metadata yt-button-view-model:has(
  button:is([aria-label^="Compartir"], [aria-label^="Share"])
),
html[data-yl~="compartir"] ytd-watch-metadata [data-yl-boton="compartir"],
html[data-yl~="gracias"] ytd-watch-metadata [data-yl-boton="gracias"],
html[data-yl~="clip"] ytd-watch-metadata [data-yl-boton="clip"],
html[data-yl~="preguntar"] ytd-watch-metadata [data-yl-boton="preguntar"],
html[data-yl~="unirse"] ytd-watch-metadata #sponsor-button,
html[data-yl~="sin-descargar"] ytd-watch-metadata :is(ytd-download-button-renderer, [data-yl-boton="sin-descargar"]),
html[data-yl~="gracias"] ytd-watch-metadata :is(yt-button-view-model, ytd-button-renderer):has(
  [aria-label="Gracias"], [aria-label="Thanks"]
),
html[data-yl~="clip"] ytd-watch-metadata :is(yt-button-view-model, ytd-button-renderer):has(
  [aria-label="Clip"], [aria-label="Recortar"]
),
html[data-yl~="preguntar"] ytd-watch-metadata :is(yt-button-view-model, ytd-button-renderer):has(
  [aria-label="Preguntar"], [aria-label="Ask"]
),
html[data-yl~="resumen"] :is(
  ytd-expandable-metadata-renderer[has-video-summary],
  video-summary-content-view-model
),
html[data-yl~="tienda"] :is(
  ytd-merch-shelf-renderer,
  ytd-watch-metadata #offer-module,
  ytd-watch-metadata #ticket-shelf,
  .ytp-suggested-action
),
html[data-yl~="relacionados"] ytd-watch-flexy #related,
html[data-yl~="comentarios"] ytd-watch-flexy #comments,
html[data-yl~="chat"] ytd-watch-flexy :is(#chat, #chat-container) {
  display: none !important;
}

/* Visualizaciones y antigüedad: la línea la escribe el script al principio de la
   descripción, y se esconden las de YouTube (una u otra, según el diseño). */
.yl-visitas { position: relative; z-index: 1; width: fit-content; color: var(--yl-texto); font: 500 14px/20px Roboto, Arial, sans-serif; white-space: pre-wrap; cursor: text; user-select: text; }
html[data-yl~="visitas-descripcion"] ytd-watch-metadata:has(.yl-visitas) ytd-watch-info-text { display: none !important; }

html[data-yl~="texto-fijo"] ytd-watch-metadata :is(#title h1, ytd-watch-info-text, #info-container),
html[data-yl~="texto-fijo"] ytd-watch-metadata :is(#title h1, ytd-watch-info-text, #info-container) *:not(a, a *, button, button *, [role="button"], [role="button"] *, #categoryPill, #categoryPill *, [class*="sponsor" i], [class*="sponsor" i] *, [class*="categoryPill" i], [class*="categoryPill" i] *) {
  cursor: text !important;
  user-select: text !important;
}

/* Sigue en su sitio, invisible, para que la ventana de guardar salga bien colocada */
html[data-yl~="hype"] ytd-watch-metadata #actions :is(#top-level-buttons-computed, #flexible-item-buttons) > :is(.yl-hype, :has(button[aria-label*="hype" i])),
html[data-yl~="guardar"] ytd-watch-metadata yt-button-view-model:has(
  button:is([aria-label^="Añadir a"], [aria-label^="Guardar"], [aria-label^="Save"])
),
html[data-yl~="guardar"] ytd-watch-metadata [data-yl-boton="guardar"] {
  position: absolute !important;
  visibility: hidden !important;
}

/* Número de dislikes */
.yl-dislikes { margin-left: 6px; font: 500 14px/36px Roboto, Arial, sans-serif; white-space: nowrap; }
html:not([data-yl~="dislikes"]) .yl-dislikes { display: none; }
html[data-yl~="dislikes"] dislike-button-view-model button:has(.yl-dislikes) { width: auto !important; padding: 0 16px 0 12px !important; }

/* ---------- Elementos que añade el script ---------- */
.yl-fila, .yl-lateral, .yl-guia, .yl-sub { color: var(--yl-texto) !important; text-decoration: none; cursor: pointer; }
.yl-fila { display: flex; align-items: center; gap: 12px; height: 40px; padding: 0 36px 0 16px; font: 400 14px/20px Roboto, Arial, sans-serif; white-space: nowrap; }
.yl-lateral { position: relative; display: flex; align-items: center; justify-content: center; width: 48px; height: 40px; margin-bottom: 2px; border-radius: 20px; }
/* Igual que la etiqueta que saca YouTube al pasar por Inicio */
.yl-etiqueta {
  position: absolute; z-index: 1002; left: calc(100% + 8px); top: 50%; transform: translateY(-50%); padding: 8px; border-radius: 4px;
  background: #616161; color: #fff; font: 400 12px/18px Roboto, Arial, sans-serif; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .15s;
}
.yl-lateral:is(:hover, :focus-visible) .yl-etiqueta { opacity: .9; }
/* La de YouTube a veces se quedaba puesta: solo se ve con el ratón (o el teclado) encima */
ytd-mini-guide-entry-renderer:not(:hover, :has(:focus-visible)) tp-yt-paper-tooltip { display: none !important; }
.yl-guia, .yl-sub { display: flex; align-items: center; gap: 24px; box-sizing: border-box; width: 100%; height: 40px; margin-bottom: 2px; padding: 0 12px; border-radius: 20px; font: 400 14px/20px Roboto, Arial, sans-serif; }
:is(.yl-guia, .yl-sub) { width: calc(100% - 12px); } /* como las filas de YouTube */
:is(.yl-guia, .yl-sub) svg { flex: none; }
:is(.yl-guia, .yl-sub) span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Al abrir y cerrar el menú, la misma animación que las filas de YouTube: se usan
   sus propios valores, así van siempre a la vez */
.yl-guia { max-width: var(--ytd-guide-collapse-entry-max-width, 100%); }
.yl-guia span, .yl-sub { opacity: var(--ytd-guide-collapse-label-opacity, 1); transition: opacity var(--ytd-guide-collapse-label-transition, 0s); }
/* Las flechas de los desplegables, todas iguales: se ilumina la fila y, encima de la flecha, un círculo */
html[data-yl~="menu-ordenado"] ytd-guide-collapsible-section-entry-renderer[is-collapsible] #expander-collapser-button { pointer-events: none !important; border-radius: 50% !important; background: transparent !important; box-shadow: 0 0 0 4px transparent !important; transition: opacity var(--ytd-guide-collapse-label-transition, 0s), background-color .1s, box-shadow .1s !important; }
html[data-yl~="menu-ordenado"] ytd-guide-collapsible-section-entry-renderer[is-collapsible][data-yl-encima] #header:hover #expander-collapser-button { background: var(--yl-flecha) !important; box-shadow: 0 0 0 4px var(--yl-flecha) !important; }
/* Un desplegable que no has abierto tú no se ve nunca, ni mientras se pliega */
html[data-yl~="recoger"] ytd-guide-renderer ytd-guide-collapsible-section-entry-renderer[is-collapsible]:not([data-yl-abierto]) #section-items-wrapper { display: none !important; }
html[data-yl~="recoger"] ytd-guide-renderer ytd-guide-collapsible-section-entry-renderer[is-collapsible]:not([data-yl-abierto]) #expander-collapser-icon { transform: rotate(180deg) !important; transition: none !important; }
/* La primera vez que se abre, el menú no se ve hasta que está ordenado */
ytd-guide-renderer #sections { transition: opacity .15s linear; }
html.yl-menu-nuevo ytd-guide-renderer #sections { opacity: 0; }
html.yl-menu-nuevo ytd-guide-renderer :is(#sections, #sections *) { transition: none !important; } /* si no, se ve cómo se pliegan */
/* Al cerrar el menú, YouTube deja los iconos puestos hasta que acaba la animación y
   entonces los quita de golpe. Aquí se desvanecen a la vez que el texto, con la
   barra estrecha ya debajo. Al abrirlo, los que no estaban aparecen poco a poco. */
@keyframes yl-aparecer { from { opacity: 0; } }
html[data-yl~="barra-izquierda"] tp-yt-app-drawer#guide[mini-guide-transition="collapse"] ytd-guide-renderer { opacity: 0; transition: opacity .12s linear; }
html[data-yl~="barra-izquierda"] tp-yt-app-drawer#guide[mini-guide-transition="collapse"] ~ ytd-mini-guide-renderer { visibility: visible; }
html[data-yl~="barra-izquierda"] tp-yt-app-drawer#guide[mini-guide-transition="collapse"] ~ ytd-mini-guide-renderer ytd-mini-guide-entry-renderer:last-child { animation: yl-aparecer .12s linear; }
html[data-yl~="barra-izquierda"] tp-yt-app-drawer#guide[mini-guide-transition="expand"] ytd-guide-renderer #items > :not(:has(a[href="/"])):not(.yl-guia) { animation: yl-aparecer .2s linear; }
:is(.yl-fila, .yl-lateral, .yl-guia, .yl-sub):is(:hover, .yl-activa) { background: rgba(128, 128, 128, .25); }
html:not([data-yl~="barra-izquierda"]) .yl-lateral,
html:not([data-yl~="menu-ordenado"]) :is(.yl-guia, .yl-sub) { display: none; }
yt-sheet-view-model:has(.yl-fila) { max-height: none !important; }
ytd-menu-popup-renderer:has(.yl-fila) { max-width: none !important; max-height: none !important; }
`;

const CSS_PANEL = `
#yl-panel { --fondo: #fff; --texto: #1f1f1f; --suave: #6b6b6b; --linea: #dcdcdc; --barra: #909090; --acento: #e0002d; --marca: #e0002d;
  box-sizing: border-box; width: 400px; max-width: calc(100vw - 24px); max-height: 85vh; margin: auto; padding: 0; border: 0; border-radius: 16px;
  background: var(--fondo); color: var(--texto); font: 15px/1.35 "YouTube Sans", Roboto, Arial, sans-serif; overflow: hidden; outline: none; }
#yl-panel[open] { display: flex; flex-direction: column; }
html[dark] #yl-panel { --fondo: #282828; --texto: #f1f1f1; --suave: #aaa; --linea: #474747; --barra: #ababab; --acento: #ff5c6c; --marca: #ff3350; color-scheme: dark; }
#yl-panel::backdrop { background: rgba(0, 0, 0, .5); }
#yl-panel button { font: inherit; background: none; border: 0; padding: 0; color: var(--acento); cursor: pointer; }
/* Título, versión y X */
#yl-panel header { display: flex; align-items: center; gap: 10px; flex: none; padding: 14px 24px 8px; }
#yl-panel h1 { margin: 0; font-size: 19px; font-weight: 500; line-height: 1.3; color: var(--texto); }
#yl-panel .yl-version { flex: 1; font-size: 14px; color: var(--suave); }
#yl-panel .yl-cerrar { display: flex; margin-inline-end: -8px; padding: 6px; border-radius: 50%; color: var(--texto); }
#yl-panel .yl-cerrar:hover { background: var(--yl-hover); }
/* Lista: idioma y activar y, debajo, un bloque por grupo con su línea */
#yl-panel .yl-cuerpo { flex: 1; min-height: 0; padding: 0 24px 14px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--barra) transparent !important; } /* fijo: si no, cambia con la página */
#yl-panel label { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 6px 0; cursor: pointer; }
#yl-panel .yl-principal { padding: 12px 0 6px; font-weight: 700; }
#yl-panel section { margin-top: 14px; border-top: 1px solid var(--linea); padding-top: 14px; }
#yl-panel .yl-apagada section { opacity: .45; }
#yl-panel h2 { margin: 0 0 4px; font-size: 13px; font-weight: 500; line-height: 1.3; color: var(--acento); }
#yl-panel input { width: 18px; height: 18px; margin: 0; flex: none; accent-color: var(--marca); cursor: pointer; }
#yl-panel select { box-sizing: border-box; flex: none; width: 170px; padding: 6px 8px; border: 1px solid var(--linea); border-radius: 8px; background: var(--fondo); color: var(--texto); font: inherit; }
#yl-panel .yl-cedida { margin: 0; padding: 5px 0; color: var(--suave); }
#yl-panel .yl-copiar { display: block; margin-top: 10px; }
#yl-panel .yl-copia { box-sizing: border-box; width: 100%; height: 90px; margin-top: 8px; }
`;

/* ========== Ajustes guardados ========== */
let ajustes = { ...VALORES_INICIALES, ...GM_getValue("ajustes", {}) };

/* Improve YouTube escribe su configuración en la etiqueta <html> como atributos
   it-*, así que se puede leer al momento y sin permisos. */
const NEUTROS = ["", "false", "normal", "default", "do_not_change", "/", "null", "undefined"];

function yaPuesto(regla) {
  const [nombre, valor] = regla.split("=");
  const actual = document.documentElement.getAttribute("it-" + nombre);
  if (actual === null) return false;
  if (valor === "*") return true; // cualquier elección hecha allí manda
  return valor ? actual === valor : !NEUTROS.includes(actual);
}

const loHaceImprove = (o) => o.improve.length > 0 && o.improve.every(yaPuesto);

function activa(id) {
  return ajustes.encendida && ajustes[id] && !loHaceImprove(OPCION.get(id));
}

function aplicar() {
  const ids = OPCIONES.filter((o) => activa(o.id)).map((o) => o.id);
  document.documentElement.setAttribute("data-yl", ids.join(" "));
  document.documentElement.toggleAttribute("data-yl-letras", ajustes.encendida && GM_getValue("letrasLogo", "") === "CAT");
  alNavegar();
}

function guardar(cambios) {
  ajustes = { ...ajustes, ...cambios };
  GM_setValue("ajustes", ajustes);
  aplicar();
}

/* ========== Herramientas ========== */
// En Firefox el script puede ejecutarse aislado de la página; esto da acceso
// a las funciones del reproductor en ambos casos.
const real = (el) => (el && el.wrappedJSObject) || el;

// Firefox no deja que la página lea los datos del script: hay que pasarle una copia.
const paraYouTube = (datos) => (typeof cloneInto === "function" ? cloneInto(datos, document.defaultView) : datos);

const enShort = () => location.pathname.startsWith("/shorts/");
const reproductor = () => real(document.getElementById(enShort() ? "shorts-player" : "movie_player"));
const enVideo = () => location.pathname === "/watch";
const videoActual = () => (enShort() ? location.pathname.split("/")[2] : new URLSearchParams(location.search).get("v"));

// Si esta página se ha cargado al recargar, y no al entrar.
const alRecargar = performance.getEntriesByType("navigation")[0]?.type === "reload";

// Lo que se ha pulsado, si está dentro de "selector".
const dentroDe = (e, selector) => (e.target.closest ? e.target.closest(selector) : null);

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function icono(trazo) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  const path = document.createElementNS(NS, "path");
  const atributos = { viewBox: "0 0 24 24", width: 24, height: 24, fill: "none", stroke: "currentColor", "stroke-width": 1.8 };
  for (const [k, v] of Object.entries(atributos)) svg.setAttribute(k, v);
  path.setAttribute("d", trazo);
  svg.append(path);
  return svg;
}

// Repite una comprobación cada poco hasta que devuelve true o se agota.
// Devuelve la tarea, por si hay que cancelarla antes con clearInterval.
function esperar(comprobar, veces = 30, cada = 50) {
  let n = 0;
  const tarea = setInterval(() => { if (comprobar() || ++n >= veces) clearInterval(tarea); }, cada);
  return tarea;
}

// Llama a "alCambiar" cada vez que cambia el contenido de un elemento. Si ya se
// estaba vigilando, no hace nada.
const vigilados = new WeakSet();

function vigilar(el, alCambiar) {
  if (vigilados.has(el)) return;
  vigilados.add(el);
  new MutationObserver(alCambiar).observe(el, { childList: true, characterData: true, subtree: true });
  alCambiar();
}

function leerCookie(nombre) {
  const c = document.cookie.split("; ").find((x) => x.startsWith(nombre + "="));
  return c ? c.slice(nombre.length + 1) : "";
}

// En la cookie PREF guarda YouTube sus preferencias (ubicación, menú abierto...).
const leerPref = () => new URLSearchParams(leerCookie("PREF"));

function guardarPref(pref) {
  document.cookie = "PREF=" + pref + "; domain=.youtube.com; path=/; max-age=31536000; secure";
}

/* ========== Modo oscuro desde el principio ========== */
// La primera vez, YouTube no sabe si tu sistema va en oscuro: carga en claro, lo
// comprueba y vuelve a cargar entero en oscuro. Aquí se le da ya hecho.
const sistemaOscuro = () => matchMedia("(prefers-color-scheme: dark)").matches;

function oscuroDirecto() {
  if (!activa("oscuro-directo") || !sistemaOscuro()) return;
  // Dentro de "f6" va el tema: si ya hay uno (oscuro, claro o el del sistema), no se toca.
  const pref = leerPref();
  const f6 = parseInt(pref.get("f6") || "0", 16);
  if (Number.isNaN(f6) || f6 & (0x400 | 0x80000 | 0x40000000)) return;
  pref.set("f6", (f6 | 0x40000000).toString(16));
  guardarPref(pref);
  document.documentElement.setAttribute("dark", "");

  // Lo demás que cambia YouTube en su versión oscura, según va llegando.
  const pagina = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const repasar = () => {
    document.querySelector("ytd-masthead.shell")?.classList.add("dark");
    const cliente = pagina.ytcfg?.data_?.INNERTUBE_CONTEXT?.client;
    if (cliente) cliente.userInterfaceTheme = "USER_INTERFACE_THEME_DARK";
  };
  const vigia = new MutationObserver(repasar);
  vigia.observe(document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => { repasar(); vigia.disconnect(); }, { once: true });
  repasar();
}

/* ========== Cookies ========== */
// Sin una elección guardada, YouTube manda el aviso dentro de los datos de la página.
// Se quita de ahí antes de que lo dibuje y se guarda lo mismo que guardaría él al
// pulsar "Rechazar todo".
function rechazarCookies(aviso) {
  const boton = JSON.stringify(aviso?.disableP13nButton) || "";
  const eleccion = boton.match(/"socsCookie":"([\w-]+)"/)?.[1];
  const direccion = boton.match(/"savePreferenceUrl":("[^"]+")/)?.[1];
  // "set_eom=true" es lo que distingue rechazar de aceptar.
  if (!eleccion || !direccion || !direccion.includes("set_eom=true")) return false;
  document.cookie = "SOCS=" + eleccion + "; domain=.youtube.com; path=/; max-age=34128000; secure; samesite=lax";
  const avisar = (url) => fetch(url, { method: "POST", mode: "no-cors", credentials: "include" }).catch(() => {});
  avisar("https://www.youtube.com/upgrade_visitor_cookie?eom=1");
  avisar(JSON.parse(direccion));
  return true;
}

function quitarAvisoCookies() {
  if (!activa("cookies")) return;
  const pagina = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const cabecera = pagina.ytInitialData?.topbar?.desktopTopbarRenderer;
  const aviso = cabecera?.interstitial?.consentBumpV2Renderer;
  if (aviso && rechazarCookies(aviso)) delete cabecera.interstitial;
}

function vigilarCookies() {
  const vigia = new MutationObserver(quitarAvisoCookies);
  vigia.observe(document, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => { quitarAvisoCookies(); vigia.disconnect(); }, { once: true });
  quitarAvisoCookies();
}

// Red de seguridad: si el aviso llega a existir está oculto, pero deja el vídeo en
// pausa. Se rechaza y se recarga una sola vez; si no se puede, se enseña.
function revisarCookies() {
  const aviso = activa("cookies") && document.querySelector("ytd-consent-bump-v2-lightbox");
  if (!aviso || document.documentElement.classList.contains("yl-cookies-a-mano")) return;
  let repetido = true;
  try {
    repetido = sessionStorage.getItem("yl-cookies") === "1";
    sessionStorage.setItem("yl-cookies", "1");
  } catch { /* sin almacenamiento no se recarga, por si se repite sin fin */ }
  if (!repetido && rechazarCookies(real(aviso).data)) location.reload();
  else document.documentElement.classList.add("yl-cookies-a-mano");
}

// A veces YouTube manda antes a consent.youtube.com, una página solo para esto. Se
// deja vacía y se envía su formulario de rechazar, que devuelve a YouTube.
function rechazarEnSuPagina() {
  if (!activa("cookies")) return;
  let intento = 0;
  try { intento = Number(sessionStorage.getItem("yl-cookies")); } catch { /* se prueba igualmente */ }
  if (Date.now() - intento < 15000) return; // acaba de probarse y ha vuelto: que se vea
  const raiz = document.documentElement;
  GM_addStyle(`html.yl-espera { background: ${sistemaOscuro() ? "#0f0f0f" : "#fff"} !important; } html.yl-espera body { visibility: hidden !important; }`);
  raiz.classList.add("yl-espera");
  const enviar = () => {
    const formulario = document.querySelector('form input[name="set_eom"][value="true"]')?.form;
    if (!formulario) return false;
    try { sessionStorage.setItem("yl-cookies", Date.now()); } catch { /* da igual */ }
    formulario.submit();
    return true;
  };
  const ensenar = () => raiz.classList.remove("yl-espera");
  const alEstar = () => { if (!enviar()) ensenar(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", alEstar, { once: true });
  else alEstar();
  setTimeout(ensenar, 8000); // si no responde, que se pueda usar
}

if (location.hostname === "consent.youtube.com") {
  rechazarEnSuPagina();
  return; // el resto del script es para YouTube
}

/* ========== Navegación ========== */

/* ---------- Un solo Short ---------- */
// Se ve el Short que has abierto y no se pasa a otros. Los demás siguen ocupando su
// sitio, invisibles: si se quitan, YouTube pierde la cuenta y salta a otro vídeo.
const moverShorts = (e) => enShort() && activa("shorts-uno") && !dentroDe(e, "input, textarea, [contenteditable], #shorts-panel-container");

function frenarTeclas(e) {
  if (!/^(Arrow(Up|Down)|Page(Up|Down))$/.test(e.key) || !moverShorts(e)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

// Al cambiar deprisa de Short, YouTube a veces no coloca la lista en su sitio (se ve
// la pantalla vacía, sin vídeo ni iconos) o deja el vídeo parado.
function colocarShort() {
  if (!enShort() || !activa("shorts-uno")) return;
  const caja = document.querySelector("ytd-shorts #shorts-container");
  const short = caja && caja.querySelector('#shorts-inner-container > [id="0"]');
  if (!short || !caja.offsetHeight || !short.offsetHeight) return;
  const desvio = short.getBoundingClientRect().top - caja.getBoundingClientRect().top;
  if (Math.abs(desvio) > 1) caja.scrollTop += desvio;
}

// Vigila que el Short avance. Si se queda parado sin que lo hayas pausado tú, prueba
// por pasos: darle al play, volver a cargar el vídeo y, al final, recargar la página.
const estadoShort = { video: null };

function animarShort() {
  const e = estadoShort;
  const video = videoActual();
  const ahora = Date.now();
  if (!video) return;
  if (e.video !== video) Object.assign(e, { video, desde: ahora, avance: ahora, segundo: 0, cargado: 0, arrancado: false, tocado: false, cargas: 0 });
  // Con la pestaña oculta no se mira: al volver, la cuenta empieza de cero.
  if (ahora - e.visto > 2000) e.avance = ahora;
  e.visto = ahora;

  const rep = reproductor();
  const suyo = !!rep?.getPlayerState && rep.getVideoData?.()?.video_id === video;
  const estado = suyo ? rep.getPlayerState() : null;
  const segundo = suyo ? rep.getCurrentTime() : 0;
  const cargado = (suyo && rep.getVideoLoadedFraction?.()) || 0;
  // Va bien si se mueve, o si sigue descargando (con una conexión lenta tarda).
  if ((estado === 1 && segundo !== e.segundo) || (estado === 3 && cargado > e.cargado)) e.avance = ahora;
  if (estado === 1 && segundo > 0.3) e.arrancado = true;
  Object.assign(e, { segundo, cargado });
  // En pausa porque lo has pausado tú.
  if (estado === 2 && e.arrancado && (e.tocado || ahora - e.desde > 12000)) e.avance = ahora;

  const parado = ahora - e.avance;
  if (parado < 1500) return;
  if ([-1, 0, 2, 5].includes(estado)) rep.playVideo();
  if (navigator.onLine === false) return;
  // Descargado y en pausa: el navegador no lo deja sonar hasta que pulses. Recargar no ayuda.
  const imagen = suyo && rep.querySelector("video");
  const esperaClic = !!imagen && imagen.paused && imagen.readyState >= 3;
  if (rep?.loadVideoById && e.cargas < (esperaClic ? 1 : 2) && parado > 3500 * (e.cargas + 1)) {
    e.cargas++;
    rep.loadVideoById(video, segundo);
  } else if (parado > 12000 && !esperaClic) recargarShort(video);
}

// Lo mismo que harías tú, pero una sola vez por Short y nunca si estás escribiendo.
function recargarShort(video) {
  if (document.activeElement?.matches("input, textarea, [contenteditable]")) return;
  try {
    if (sessionStorage.getItem("yl-short-recargado") === video) return;
    sessionStorage.setItem("yl-short-recargado", video);
  } catch { return; }
  location.reload();
}

// Solo cuenta como tuyo si ya se estaba viendo: pulsar en uno atascado no es pausarlo.
function alTocarShort(e) {
  if (enShort() && estadoShort.arrancado && (e.type === "keydown" || dentroDe(e, "ytd-shorts"))) estadoShort.tocado = true;
}

// La flecha vuelve a la página desde la que abriste el Short. Si no la hay (lo has
// abierto en otra pestaña, por ejemplo), va al canal.
let rutaAnterior = enShort() ? null : location.pathname;

function recordarOrigenShort() {
  if (enShort() && rutaAnterior && !rutaAnterior.startsWith("/shorts/")) {
    try { sessionStorage.setItem("yl-short", videoActual()); } catch { /* irá al canal */ }
  }
  rutaAnterior = location.pathname;
}

function volverDelShort() {
  let desdeYouTube = false;
  try { desdeYouTube = sessionStorage.getItem("yl-short") === videoActual(); } catch { /* al canal */ }
  const canal = document.querySelector('ytd-shorts [id="0"] :is(a[href^="/@"], a[href^="/channel/"])')?.getAttribute("href");
  if (desdeYouTube || !canal) return history.back();
  location.assign("/" + canal.split("/").filter(Boolean).slice(0, canal.startsWith("/channel/") ? 2 : 1).join("/") + "/shorts");
}

function ponerFlecha() {
  const pagina = document.querySelector("ytd-shorts");
  if (!pagina || pagina.querySelector(".yl-volver")) return;
  const flecha = crear("button", "yl-volver");
  flecha.setAttribute("aria-label", enYouTube("Volver"));
  flecha.append(icono(TRAZOS.volver), crear("span", "yl-etiqueta", enYouTube("Volver")));
  flecha.addEventListener("click", volverDelShort);
  pagina.append(flecha);
}

function cuidarShort() {
  if (!enShort()) {
    estadoShort.video = null;
    return;
  }
  colocarShort();
  animarShort();
  ponerFlecha();
}

function frenarRueda(e) {
  if (!moverShorts(e) || !dentroDe(e, "ytd-shorts #shorts-container")) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

/* ---------- Inicio siempre es Inicio ---------- */
// Al pulsar muy rápido, YouTube a veces cambia la dirección pero deja en
// pantalla la página anterior. Si no coinciden, se carga Inicio de nuevo.
let ultimaNavegacion = 0;

function comprobarInicio() {
  const esta = ++ultimaNavegacion;
  setTimeout(() => {
    if (esta !== ultimaNavegacion || location.pathname !== "/") return;
    const visible = document.querySelector("ytd-browse:not([hidden])");
    const tipo = visible && visible.getAttribute("page-subtype");
    if (tipo && tipo !== "home") location.reload();
  }, 800);
}

/* ---------- Búsqueda vacía dentro de un vídeo ---------- */
// Al volver atrás, YouTube vuelve a escribir la búsqueda él solo.
let escribiendo = false;

function vaciarBusqueda() {
  escribiendo = false;
  if (!activa("vaciar-busqueda")) return;
  esperar(() => {
    if (escribiendo || !enVideo()) return true;
    for (const caja of document.querySelectorAll('ytd-masthead input[name="search_query"], ytd-masthead input.ytSearchboxComponentInput')) {
      if (!caja.value || document.activeElement === caja) continue;
      caja.value = "";
      caja.dispatchEvent(new Event("input", { bubbles: true }));
    }
    return false;
  }, 12, 150);
}

function alEscribir(e) {
  if (e.isTrusted && dentroDe(e, "ytd-masthead")) escribiendo = true;
}

/* ---------- Canales: abrir en Vídeos ---------- */
const PORTADA_CANAL = /^\/(@[^/]+|(?:channel|c|user)\/[^/]+)\/?$/;

function rutaVideos(ruta) {
  const m = activa("canal-videos") && ruta.match(PORTADA_CANAL);
  return m ? "/" + m[1] + "/videos" : null;
}

function canalAVideos() {
  const destino = rutaVideos(location.pathname);
  if (!destino) return;
  // Evita dar vueltas si un canal no tiene pestaña de vídeos.
  const [ultimo, hora] = (sessionStorage.getItem("yl-canal") || "").split(" ");
  if (ultimo === destino && Date.now() - hora < 5000) return;
  sessionStorage.setItem("yl-canal", destino + " " + Date.now());
  location.replace(destino);
}

// Va directo a Vídeos al pulsar un canal, sin pasar antes por su portada.
function alPulsar(e) {
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const pulsado = dentroDe(e, "a[href]");
  if (!pulsado || pulsado.hostname !== location.hostname || pulsado.target === "_blank") return;
  const destino = rutaVideos(pulsado.pathname);
  if (!destino) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  location.assign(destino);
}

/* ---------- Nombre del canal como enlace ---------- */
// En los vídeos compartidos, YouTube a veces parte los nombres en dos trozos ("Uno" y
// "y Otro"). Valen los dos; en los demás vídeos, solo el primero. En la portada van en
// la misma fila las visitas y la fecha, detrás de un separador o de un icono: esas no.
const FILA_CANAL = ".ytContentMetadataViewModelMetadataRow:first-child > .ytContentMetadataViewModelMetadataText";
const NOMBRE_CANAL = `yt-lockup-view-model:has([class*='AvatarStack']) ${FILA_CANAL}:not(:is(.ytContentMetadataViewModelDelimiter, .ytContentMetadataViewModelLeadingIcon) ~ *), yt-lockup-view-model:has(.ytLockupMetadataViewModelAvatar) ${FILA_CANAL}:first-of-type`;

// Busca en los datos del vídeo los canales, con su nombre y su dirección.
function canalesDe(tarjeta) {
  const crudo = real(tarjeta).rawProps;
  if (!crudo || !crudo.data) return [];
  const datos = typeof crudo.data === "function" ? crudo.data() : crudo.data;
  const vistos = new Set();
  const recorrer = (v, elegir, fondo = 0) => {
    if (!v || typeof v !== "object" || fondo > 40 || vistos.has(v)) return;
    vistos.add(v);
    if (elegir(v)) return;
    for (const clave of Object.keys(v)) recorrer(v[clave], elegir, fondo + 1);
  };
  const direccion = (v) => {
    let ruta = null;
    recorrer(v, (x) => {
      const b = x.browseEndpoint;
      if (!ruta && b && /^UC/.test(b.browseId || "")) ruta = b.canonicalBaseUrl || "/channel/" + b.browseId;
      return !!ruta;
    });
    return ruta;
  };
  const canales = [];
  recorrer(datos, (x) => {
    const fila = x.listItemViewModel;
    if (!fila || !fila.title) return false;
    const ruta = direccion(fila);
    if (ruta) canales.push({ nombre: String(fila.title.content).trim(), ruta });
    return !!ruta;
  });
  if (canales.length) return canales;
  vistos.clear();
  const ruta = direccion(datos);
  return ruta ? [{ nombre: "", ruta }] : [];
}

// Los canales que se leen en ese texto, cada uno con el rectángulo que ocupa su nombre.
// De más largo a más corto, por si un nombre contiene al otro.
function nombresEscritos(nombre, canales) {
  const paseo = document.createTreeWalker(nombre, NodeFilter.SHOW_TEXT);
  const escritos = [];
  const ocupado = [];
  const trozos = [];
  while (paseo.nextNode()) trozos.push(paseo.currentNode);
  for (const canal of [...canales].sort((a, b) => b.nombre.length - a.nombre.length)) {
    if (!canal.nombre) continue;
    for (const trozo of trozos) {
      let inicio = trozo.data.indexOf(canal.nombre);
      while (inicio >= 0 && ocupado.some((x) => x.trozo === trozo && inicio < x.fin && inicio + canal.nombre.length > x.inicio)) inicio = trozo.data.indexOf(canal.nombre, inicio + 1);
      if (inicio < 0) continue;
      const fin = inicio + canal.nombre.length;
      ocupado.push({ trozo, inicio, fin });
      const zona = document.createRange();
      zona.setStart(trozo, inicio);
      zona.setEnd(trozo, fin);
      escritos.push({ canal, zona });
      break;
    }
  }
  return escritos;
}

// Si hay varios canales ("Uno y Otro"), el que está bajo el ratón. En la "y" de en medio,
// el más cercano; en "y 2 más", ninguno.
function canalPulsado(nombre, canales, e) {
  if (canales.length < 2) return { canal: canales[0] };
  const escritos = nombresEscritos(nombre, canales);
  let mejor = null;
  for (const x of escritos) {
    for (const caja of x.zona.getClientRects()) {
      const lejos = Math.max(caja.left - e.clientX, e.clientX - caja.right, 0) + Math.max(caja.top - e.clientY, e.clientY - caja.bottom, 0);
      if (!mejor || lejos < mejor.lejos) mejor = { canal: x.canal, zona: x.zona, lejos };
    }
  }
  // "Uno y 2 más" en un solo texto: fuera del nombre, son los demás.
  const faltan = /\d/.test(escritos.reduce((texto, x) => texto.replace(x.canal.nombre, ""), nombre.textContent));
  return mejor && (mejor.lejos < 2 || !faltan) ? mejor : {};
}

// Subraya solo el nombre señalado, con una raya propia para no tocar el texto de YouTube.
const raya = crear("div", "yl-raya");

function alSenalarNombre(e) {
  const nombre = activa("nombre-canal") && dentroDe(e, NOMBRE_CANAL);
  const tarjeta = nombre && nombre.closest("yt-lockup-view-model");
  const canales = tarjeta && tarjeta.querySelector("[class*='AvatarStack']") ? canalesDe(tarjeta) : [];
  const varios = canales.length > 1 && nombresEscritos(nombre, canales).length > 1;
  if (nombre && nombre.classList.contains("yl-varios") !== varios) nombre.classList.toggle("yl-varios", varios);
  const caja = varios && canalPulsado(nombre, canales, e).zona?.getClientRects()[0];
  if (!caja) return raya.remove();
  Object.assign(raya.style, { left: caja.left + "px", top: caja.bottom - 2 + "px", width: caja.width + "px" });
  if (!raya.isConnected) document.body.append(raya);
}

function alPulsarNombre(e) {
  if (e.button > 1 || !activa("nombre-canal")) return;
  const nombre = dentroDe(e, NOMBRE_CANAL);
  if (!nombre || dentroDe(e, "a[href]")) return;
  const tarjeta = nombre.closest("yt-lockup-view-model");
  const canales = canalesDe(tarjeta);
  const foto = tarjeta.querySelector("[class*='AvatarStack'] :is([role='button'], button)") || tarjeta.querySelector("[class*='AvatarStack'][role='button']");
  if (!canales.length && !foto) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (e.type === "mousedown") return;
  const { canal } = canalPulsado(nombre, canales, e);
  if (!canal) {
    // "Uno y 2 más": se abre la lista de canales de YouTube.
    if (foto) foto.click();
    return;
  }
  const ruta = rutaVideos(canal.ruta) || canal.ruta;
  if (e.button === 1 || e.ctrlKey || e.metaKey) window.open(ruta, "_blank", "noopener");
  else location.assign(ruta);
}

/* ---------- Títulos en su idioma original ---------- */
// YouTube traduce los títulos a tu idioma. El que puso el autor lo da su servicio para
// incrustar vídeos (/oembed). Se pide una vez por vídeo y se guarda para esta pestaña.
const titulos = new Map(); // vídeo -> título, o "" mientras llega o si no lo hay
const colaTitulos = [];
let pidiendoTitulos = 0;
try {
  for (const [video, titulo] of JSON.parse(sessionStorage.getItem("yl-titulos")) || []) titulos.set(video, titulo);
} catch { /* se vuelven a pedir */ }

async function pedirTitulos() {
  if (pidiendoTitulos >= 6 || !colaTitulos.length) return;
  pidiendoTitulos++;
  const video = colaTitulos.shift();
  try {
    const respuesta = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent("https://www.youtube.com/watch?v=" + video), { credentials: "omit" });
    const { title } = respuesta.ok ? await respuesta.json() : {};
    if (title) titulos.set(video, title.trim());
  } catch { /* se queda el de YouTube */ }
  titulosFallidos[titulos.get(video) ? "delete" : "add"](video);
  pidiendoTitulos--;
  pedirTitulos();
  ponerTitulos();
  try {
    sessionStorage.setItem("yl-titulos", JSON.stringify([...titulos].filter((x) => x[1]).slice(-400)));
  } catch { /* sin sitio: no se guardan */ }
}
const titulosFallidos = new Set();

// Cambia las letras sin tocar los elementos, para que YouTube los pueda reutilizar.
function escribirTitulo(el, titulo) {
  if (el.textContent.replace(/\s+/g, " ").trim() === titulo.replace(/\s+/g, " ")) return;
  const trozos = [];
  const paseo = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (paseo.nextNode()) trozos.push(paseo.currentNode);
  const principal = trozos.find((x) => x.data.trim());
  if (!principal) return;
  for (const x of trozos) if (x !== principal && x.data) x.data = "";
  principal.data = titulo;
  for (const x of [el, el.closest("h3")]) if (x?.title) x.title = titulo;
}

function ponerTitulo(el, video) {
  const titulo = titulos.get(video);
  if (titulo) escribirTitulo(el, titulo);
  if (titulo || titulosFallidos.has(video)) {
    if (el.dataset.ylTitulo !== video) el.dataset.ylTitulo = video;
    return;
  }
  delete el.dataset.ylTitulo; // YouTube ha puesto aquí otro vídeo
  if (titulos.has(video) || el.getBoundingClientRect().top > innerHeight * 2) return;
  titulos.set(video, "");
  colaTitulos.push(video);
  pedirTitulos();
}

/* --- Descripción --- */
// Pregunta algo a YouTube como lo hace su propia página, en el idioma que se le diga.
async function preguntarAYouTube(que, video, hl) {
  const pagina = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const clientVersion = pagina.ytcfg?.data_?.INNERTUBE_CONTEXT?.client?.clientVersion;
  if (!clientVersion) throw new Error("sin versión");
  const respuesta = await fetch("https://www.youtube.com/youtubei/v1/" + que + "?prettyPrint=false", {
    method: "POST", credentials: "omit", headers: { "content-type": "application/json" },
    body: JSON.stringify({ context: { client: { clientName: "WEB", clientVersion, hl } }, videoId: video })
  });
  if (!respuesta.ok) throw new Error("sin respuesta");
  return respuesta.json();
}

// YouTube no traduce al islandés: si se le pide en islandés, manda el original, con sus
// enlaces y hashtags en su sitio.
const SIN_TRADUCIR = "is";
const descripcion = { video: null, original: null };

async function buscarDescripcion(video) {
  Object.assign(descripcion, { video, original: null });
  const raiz = document.documentElement;
  const ensenar = () => { if (descripcion.video === video) raiz.classList.remove("yl-descripcion-espera"); };
  raiz.classList.add("yl-descripcion-espera");
  setTimeout(ensenar, 2000);
  try {
    const datos = await preguntarAYouTube("next", video, SIN_TRADUCIR);
    const partes = datos.contents.twoColumnWatchNextResults.results.results.contents;
    const original = partes.find((x) => x.videoSecondaryInfoRenderer)?.videoSecondaryInfoRenderer.attributedDescription;
    if (original?.content && descripcion.video === video) descripcion.original = original;
  } catch { /* se queda la de YouTube */ }
  ponerDescripcion();
  ensenar();
}

function ponerDescripcion() {
  const video = videoActual();
  if (!enVideo() || document.querySelector("ytd-watch-flexy")?.getAttribute("video-id") !== video) return;
  if (traducida.video !== video) Object.assign(traducida, { video, base: null, texto: null });
  if (activa("titulos-originales") && TU_IDIOMA !== SIN_TRADUCIR && descripcion.video !== video) return void buscarDescripcion(video);
  const original = descripcion.video === video && descripcion.original;
  const debe = traducida.texto || original || traducida.base;
  if (debe) {
    for (const el of document.querySelectorAll("ytd-watch-flexy ytd-text-inline-expander")) {
      const caja = real(el);
      if (caja.text?.content && caja.text.content !== debe.content) caja.text = paraYouTube(debe);
    }
  }
  ponerBotonDescripcion();
}

/* --- Traducirla --- */
const traducida = { video: null, base: null, texto: null };

// Los enlaces, hashtags y minutos no se traducen: se traduce lo que hay entre ellos y se
// vuelven a colocar en su nuevo sitio, para que sigan funcionando.
async function traducirDescripcion(base) {
  const { content } = base;
  const fijos = [...(base.commandRuns || []), ...(base.decorationRuns || []).map((x) => x.textDecorator?.highlightTextDecorator)]
    .filter((x) => x?.length > 0).map((x) => [x.startIndex || 0, (x.startIndex || 0) + x.length]).sort((a, b) => a[0] - b[0]);
  const partes = []; // trozos seguidos: { desde, hasta, fijo }
  let fin = 0;
  for (const [desde, hasta] of fijos) {
    if (desde > fin) partes.push({ desde: fin, hasta: desde });
    if (hasta > fin) partes.push({ desde: Math.max(desde, fin), hasta, fijo: true });
    fin = Math.max(fin, hasta);
  }
  if (fin < content.length) partes.push({ desde: fin, hasta: content.length });

  const lineas = [];
  for (const x of partes) {
    x.texto = content.slice(x.desde, x.hasta);
    if (x.fijo) continue;
    x.lineas = x.texto.split("\n");
    x.primera = lineas.length;
    lineas.push(...x.lineas);
  }
  const hechas = await traducirLineas(lineas);
  let texto = "";
  for (const x of partes) {
    x.nuevo = texto.length;
    texto += x.fijo ? x.texto : hechas.slice(x.primera, x.primera + x.lineas.length).join("\n");
    x.nuevoFin = texto.length;
  }
  const mover = (i) => {
    const x = partes.find((y) => i < y.hasta) || partes.at(-1);
    if (x.fijo) return x.nuevo + i - x.desde;
    return i <= x.desde ? x.nuevo : x.nuevoFin;
  };
  const copia = JSON.parse(JSON.stringify(base));
  const recolocar = (x) => {
    if (!x || typeof x !== "object") return;
    if (typeof x.length === "number" && !Array.isArray(x)) {
      const inicio = x.startIndex || 0;
      const final = inicio + x.length;
      x.startIndex = mover(inicio);
      x.length = x.length && (final >= content.length ? texto.length : mover(final)) - x.startIndex;
    }
    for (const clave of ["textDecorator", "highlightTextDecorator"]) recolocar(x[clave]);
  };
  for (const lista of ["commandRuns", "styleRuns", "attachmentRuns", "decorationRuns"]) (copia[lista] || []).forEach(recolocar);
  copia.content = texto;
  return copia;
}

async function alTraducirDescripcion(boton, caja) {
  const video = videoActual();
  if (traducida.texto) {
    traducida.texto = null;
    return ponerDescripcion();
  }
  boton.disabled = true;
  try {
    const base = JSON.parse(JSON.stringify(real(caja).text));
    const texto = await traducirDescripcion(base);
    if (traducida.video === video && videoActual() === video) Object.assign(traducida, { base, texto });
  } catch { /* sin conexión: se puede volver a pulsar */
  } finally {
    boton.disabled = false;
  }
  ponerDescripcion();
}

// Si la descripción ya está en el idioma elegido. Google lo dice al traducir un trozo; si
// no lo reconoce pero lo devuelve igual, tampoco hay nada que traducir.
const idiomaTexto = { contenido: null, esMio: true };

async function mirarIdiomaTexto(contenido) {
  Object.assign(idiomaTexto, { contenido, esMio: true });
  // Sin enlaces, hashtags ni menciones, que no son de ningún idioma.
  const muestra = contenido.replace(/https?:\/\/\S+|[#@]\S+/g, " ").replace(/\s+/g, " ").trim().slice(0, 400);
  if (!/\p{L}{2}/u.test(muestra)) return; // nada que traducir
  let esMio;
  try {
    const [traducido, idioma] = [(await traducirFrases([muestra], "auto", IDIOMA_COMENTARIOS))[0]].flat();
    esMio = idiomaBase(idioma || "") === IDIOMA_COMENTARIOS || traducido.trim() === muestra;
  } catch {
    esMio = idiomaOriginal() === IDIOMA_COMENTARIOS; // sin conexión: por el idioma en que hablan
  }
  if (idiomaTexto.contenido !== contenido) return; // ya es otro vídeo
  idiomaTexto.esMio = esMio;
  ponerBotonDescripcion();
}

// Al final del texto y antes de los capítulos. Si ya está en tu idioma, no sale.
function ponerBotonDescripcion() {
  const caja = document.querySelector("ytd-watch-metadata ytd-text-inline-expander");
  const final = caja?.querySelector(":scope > #expanded");
  if (!final) return;
  let boton = caja.querySelector(":scope > .yl-traducir-descripcion");
  if (!boton) {
    boton = crear("button", "yl-traducir yl-traducir-descripcion");
    boton.addEventListener("click", (e) => {
      e.stopPropagation();
      alTraducirDescripcion(boton, caja);
    });
    final.after(boton);
  }
  const texto = enYouTube(traducida.texto ? "Ver original (traducido por Google)" : TRADUCIR);
  if (boton.textContent !== texto) boton.textContent = texto;
  const contenido = real(caja).text?.content;
  const buscable = activa("descripcion-traducir") && contenido && !traducida.texto && !document.documentElement.classList.contains("yl-descripcion-espera");
  if (buscable && idiomaTexto.contenido !== contenido) mirarIdiomaTexto(contenido);
  const sobra = !activa("descripcion-traducir") || !contenido || (!traducida.texto && idiomaTexto.esMio);
  if (boton.hidden !== sobra) boton.hidden = sobra;
}

const TITULOS = ".ytLockupMetadataViewModelTitle, a#video-title, a #video-title, #video-title-link, shorts-lockup-view-model h3 a, .ytp-title-link";
let ultimosTitulos = 0;
let repasoTitulos = null;

function ponerTitulos() {
  clearTimeout(repasoTitulos);
  repasoTitulos = null;
  ultimosTitulos = Date.now();
  if (!activa("titulos-originales")) return;
  for (const el of document.querySelectorAll(TITULOS)) {
    const direccion = el.closest("a").getAttribute("href") || "";
    // Con "list" y sin "index" es una lista, y su título no es el del vídeo.
    if (/[?&]list=/.test(direccion) && !/[?&]index=/.test(direccion)) continue;
    const video = direccion.match(/(?:[?&]v=|\/shorts\/)([\w-]{11})/)?.[1];
    if (video) ponerTitulo(el, video);
  }
  const video = videoActual();
  if (enShort()) {
    const el = document.querySelector('ytd-shorts [id="0"] yt-shorts-video-title-view-model h2');
    if (el) ponerTitulo(el, video);
  } else if (!enVideo() || document.querySelector("ytd-watch-flexy")?.getAttribute("video-id") !== video) return;
  else {
    const el = document.querySelector("ytd-watch-metadata #title h1 yt-formatted-string");
    if (el) ponerTitulo(el, video);
  }
  // El de la pestaña: "(3) Título - YouTube".
  const titulo = titulos.get(video);
  const partes = titulo && document.title.match(/^(\(\d+\+?\) )?(.+)( - YouTube)$/);
  if (partes && partes[2] !== titulo) document.title = (partes[1] || "") + titulo + partes[3];
}

// Cada cambio de la página puede traer títulos nuevos, pero basta con mirarlo a ratos.
function repasarTitulos() {
  if (!repasoTitulos) repasoTitulos = setTimeout(ponerTitulos, Math.max(0, 100 - (Date.now() - ultimosTitulos)));
}

/* ---------- Banner del canal ---------- */
// Algunos banners son un vídeo: si se queda parado, YouTube solo enseña un
// fondo liso. Se reanuda y, por si no arranca, detrás va una imagen fija.
let tareaBanner = null;

function cuidarBanner() {
  clearInterval(tareaBanner);
  if (!activa("banner") || !/^\/(@|channel\/|c\/|user\/)/.test(location.pathname)) return;
  let intentos = 0;
  tareaBanner = setInterval(() => {
    if (document.hidden) return;
    const pagina = document.querySelector("ytd-browse[page-subtype='channels']:not([hidden])");
    const rep = real(document.getElementById("channel-banner-player"));
    if (pagina) ponerImagenBanner(pagina, rep);
    if (!rep || !rep.playVideo || intentos >= 15) return;
    const estado = rep.getPlayerState();
    if (estado === 1 || estado === 3) return;
    intentos++;
    rep.mute();
    if (estado === 0) rep.seekTo(0);
    rep.playVideo();
  }, 1000);
}

function ponerImagenBanner(pagina, rep) {
  const capa = pagina.querySelector(".ytCinematicContainerViewModelSeamlessVideoBannerOverlay");
  if (!capa) return;
  let id;
  try {
    id = real(pagina).data.header.pageHeaderRenderer.content.pageHeaderViewModel.background
      .cinematicContainerViewModel.videoBannerViewModel.videoBannerViewModel
      .playbackCommand.innertubeCommand.watchEndpoint.videoId;
  } catch {
    id = rep && rep.getVideoData && rep.getVideoData().video_id;
  }
  if (!id || capa.dataset.ylBanner === id) return;
  capa.dataset.ylBanner = id;
  const probar = (nombres) => {
    if (!nombres.length) return;
    const img = new Image();
    const url = "https://i.ytimg.com/vi/" + id + "/" + nombres[0] + ".jpg";
    img.onload = () => {
      if (img.naturalWidth <= 120) return probar(nombres.slice(1));
      if (capa.dataset.ylBanner === id) capa.style.background = 'center / cover no-repeat url("' + url + '")';
    };
    img.onerror = () => probar(nombres.slice(1));
    img.src = url;
  };
  probar(["maxresdefault", "hq720", "hqdefault"]);
}

/* ---------- Botón de Premium en la página Tú ---------- */
// Botón "Suscribirse a Premium" de la página Tú. Se oculta con su hueco entero.
function quitarPremium() {
  const enTu = activa("promos") && /^\/feed\/(you|library)/.test(location.pathname);
  const huecos = new Set();
  if (enTu) {
    for (const b of document.querySelectorAll("ytd-browse yt-page-header-view-model :is(button, a)")) {
      const texto = b.textContent.trim() || b.getAttribute("aria-label") || "";
      if (texto.length > 45 || !/premium/i.test(texto) || b.textContent.trim().startsWith("@")) continue;
      let hueco = b;
      while (hueco.parentElement && hueco.parentElement.children.length === 1 && !hueco.parentElement.matches("yt-page-header-view-model")) hueco = hueco.parentElement;
      huecos.add(hueco);
    }
  }
  for (const x of document.querySelectorAll(".yl-premium")) if (!huecos.has(x)) x.classList.remove("yl-premium");
  for (const x of huecos) x.classList.add("yl-premium");
}

/* ---------- Promociones entre los vídeos de la derecha ---------- */
// "Prueba YouTube Premium" y parecidas: lo que no lleva a ningún vídeo ni lista y va
// firmado por YouTube. Se mira cada vez que cambia la columna, porque YouTube la reutiliza.
function quitarPromos() {
  for (const x of document.querySelectorAll("ytd-watch-flexy #related :is(#contents, #items) > *")) {
    const promo = !x.querySelector('a[href*="/watch"], a[href*="/shorts/"], a[href*="list="]') &&
      /YouTube (Premium|Music|TV|Kids)|Destacado de YouTube|Featured by YouTube/i.test(x.textContent);
    x.classList.toggle("yl-promo", promo);
  }
}

// Vídeos "Destacado de YouTube": se quita ese texto y la oferta que va detrás, y se
// ponen las visualizaciones, que en esos no salen.
const FILA_DATOS = ".ytContentMetadataViewModelMetadataRow";

function limpiarDestacados() {
  for (const tarjeta of document.querySelectorAll("yt-lockup-view-model")) {
    const filas = [...tarjeta.querySelectorAll(FILA_DATOS)];
    // Canal, visitas y antigüedad y, a veces, etiquetas. Otra fila de texto es el anuncio.
    const desde = filas.findIndex((x, i) => /Destacado de YouTube|Featured by YouTube/i.test(x.textContent) ||
      (i >= 2 && !x.matches(FILA_DATOS + "WrapBadges") && /YouTube/.test(x.textContent)));
    filas.forEach((x, i) => { if (x.classList.contains("yl-destacado") !== (desde > 0 && i >= desde)) x.classList.toggle("yl-destacado"); });
    const video = tarjeta.querySelector('a[href*="/watch?v="]')?.getAttribute("href").match(/v=([\w-]{11})/)?.[1];
    const puestas = tarjeta.querySelector(".yl-vistas");
    if (puestas && (desde < 1 || puestas.dataset.video !== video)) puestas.remove();
    if (desde < 2 || !video || tarjeta.querySelector(".yl-vistas") || filas[1].querySelector(FILA_DATOS.replace("MetadataRow", "LeadingIcon"))) continue;
    const vistas = crear("span", "yl-vistas");
    vistas.dataset.video = video;
    filas[1].prepend(vistas);
    preguntarAYouTube("updated_metadata", video, REGION_YOUTUBE).then((datos) => {
      const cuenta = (datos.actions || []).find((x) => x.updateViewershipAction)?.updateViewershipAction.viewCount.videoViewCountRenderer;
      const texto = textoDe(cuenta?.extraShortViewCount) || textoDe(cuenta?.viewCount);
      if (texto) vistas.append(icono(TRAZOS.vistas), texto);
    }).catch(() => {}); // sin visualizaciones, como estaba
  }
}

function vigilarPromos() {
  const columna = document.querySelector("ytd-watch-flexy #related");
  if (columna) vigilar(columna, () => { quitarPromos(); if (activa("promos")) limpiarDestacados(); });
}

/* ========== Publicaciones en el centro ========== */

// Lo que hay que correrlas para que queden en el centro de la pantalla.
function centrarPublicaciones() {
  if (!activa("posts-centrados") && !activa("comentarios-posts")) return;
  const lista = [...document.querySelectorAll('ytd-browse[page-subtype="channels"] ytd-section-list-renderer > #contents:has(> ytd-backstage-items)')].find((x) => x.offsetWidth);
  if (!lista) return;
  const { left, width } = lista.getBoundingClientRect();
  const hueco = Math.max(0, (width - lista.querySelector("ytd-backstage-items").offsetWidth) / 2);
  const mover = Math.max(-hueco, Math.min(hueco, window.innerWidth / 2 - (left + width / 2)));
  const valor = Math.round(mover) + "px";
  const raiz = document.documentElement.style;
  if (raiz.getPropertyValue("--yl-centro") !== valor) raiz.setProperty("--yl-centro", valor);
}

/* ========== Arrastrar con el ratón ========== */

// YouTube solo deja deslizarlas con el dedo. Aquí, con el ratón: la imagen lo sigue y al
// soltar encaja. Las mueve YouTube, así las flechas saben siempre por cuál vas.
let arrastre = null;
let finArrastre = 0;

function empezarArrastre(e) {
  arrastre = null;
  if (e.button !== 0 || e.pointerType !== "mouse" || !activa("arrastrar-imagenes")) return;
  const lista = !dentroDe(e, "button") && dentroDe(e, FILAS_DE_VIDEOS);
  if (lista) arrastre = arrastreDeFila(e, lista);
  const caja = dentroDe(e, "ytd-post-multi-image-renderer #scroll-container");
  const fila = caja && caja.querySelector("#items");
  if (!fila || fila.childElementCount < 2) return;
  const carrusel = real(caja.closest("ytd-post-multi-image-renderer"));
  const mando = [carrusel.polymerController, carrusel.inst, carrusel].find((x) => x && x.scrollItemsTo);
  if (!mando || mando.isClickDragScrollEnabled?.()) return; // si un día lo trae YouTube, sobra
  const desde = Math.abs(caja.getBoundingClientRect().left - fila.getBoundingClientRect().left);
  arrastre = {
    mando, fila, desde, x: e.clientX, y: e.clientY, cuando: e.timeStamp, activo: false,
    ancho: fila.firstElementChild.getBoundingClientRect().width,
    sentido: getComputedStyle(caja).direction === "rtl" ? -1 : 1
  };
}

// Las filas de vídeos con flechas: "Tú" y las de los canales.
const FILAS_DE_VIDEOS = '[class*="HorizontalShelfViewModelHorizontalContainer"], yt-horizontal-list-renderer #scroll-container';

function arrastreDeFila(e, caja) {
  const fila = caja.querySelector('#items, [class*="HorizontalShelfViewModelItems"]');
  if (!fila?.childElementCount) return null;
  // En los canales solo están los que caben: se le pide a YouTube que ponga los demás.
  const lista = real(caja.closest("yt-horizontal-list-renderer"));
  const perezosa = [lista?.polymerController, lista?.inst, lista].find((x) => x?.ytLazyListBehavior);
  perezosa?.ytLazyListBehavior.fillRemainingListItems?.();
  const tope = () => {
    const primero = fila.firstElementChild.getBoundingClientRect();
    const ultimo = fila.lastElementChild.getBoundingClientRect();
    const { paddingLeft, paddingRight } = getComputedStyle(fila);
    return Math.max(ultimo.right, primero.right) - Math.min(primero.left, ultimo.left) + parseFloat(paddingLeft) + parseFloat(paddingRight) - caja.clientWidth;
  };
  if (tope() < 20 && !flechasDeFila(caja)[1]?.offsetWidth) return null; // ya se ven todos
  const sentido = getComputedStyle(caja).direction === "rtl" ? -1 : 1;
  const antes = fila.style.transform;
  const desde = Math.abs(new DOMMatrixReadOnly(getComputedStyle(fila).transform).m41);
  return {
    fila, desde, sentido, x: e.clientX, y: e.clientY, cuando: e.timeStamp, activo: false,
    mando: { scrollItemsTo: (sitio) => { fila.style.transform = `translateX(${-sentido * Math.max(0, Math.min(sitio, tope()))}px)`; } },
    // Al soltar se pulsa su flecha: así YouTube sabe siempre por dónde vas.
    alSoltar(dx, rapido) {
      const flecha = (rapido || Math.abs(dx) > 80) && flechasDeFila(caja)[dx < 0 ? 1 : 0];
      if (flecha && !flecha.disabled && flecha.getAttribute("aria-disabled") !== "true") flecha.click();
      else fila.style.transform = antes; // no había más, o ha sido poco: vuelve a su sitio
    }
  };
}

// [anterior, siguiente]. En "Tú" están arriba, después de "Ver todo".
function flechasDeFila(caja) {
  const lista = caja.closest("horizontal-shelf-view-model, yt-horizontal-list-renderer") || caja.parentElement.parentElement;
  const arriba = [...lista.querySelectorAll('[class*="HorizontalShelfViewModelHeader"] button')].filter((x) => !x.textContent.trim());
  if (arriba.length >= 2) return arriba.slice(-2);
  return ["Left", "Right"].map((lado) => lista.querySelector(`[class*="HorizontalShelfViewModel${lado}Arrow"] button, #${lado.toLowerCase()}-arrow button`));
}

function seguirArrastre(e) {
  if (!arrastre) return;
  if (!(e.buttons & 1)) return void soltarArrastre(e);
  const dx = (e.clientX - arrastre.x) * arrastre.sentido;
  if (!arrastre.activo) {
    if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - arrastre.y)) return;
    arrastre.activo = true;
    arrastre.fila.style.transition = "none";
    document.documentElement.classList.add("yl-arrastrando");
  }
  e.preventDefault();
  arrastre.mando.scrollItemsTo(arrastre.desde - dx);
}

function soltarArrastre(e) {
  const a = arrastre;
  arrastre = null;
  if (!a || !a.activo) return;
  finArrastre = Date.now();
  document.documentElement.classList.remove("yl-arrastrando");
  a.fila.style.transition = "";
  const dx = (e.clientX - a.x) * a.sentido;
  // Un gesto rápido, o una cuarta parte de la imagen, basta para pasar.
  const rapido = Math.abs(dx) > 30 && e.timeStamp - a.cuando < 300;
  if (a.alSoltar) return void a.alSoltar(dx, rapido);
  const actual = Math.round(a.desde / a.ancho);
  const destino = rapido ? actual - Math.sign(dx) : Math.round((a.desde - dx) / a.ancho - Math.sign(dx) * 0.25);
  const final = Math.max(0, Math.min(destino, a.fila.childElementCount - 1));
  a.mando.scrollItemsTo(final * a.ancho);
  if (a.mando.ytdHorizontalListBehavior) a.mando.ytdHorizontalListBehavior.scrollCount = final;
}

// Al soltar no cuenta como un clic en la imagen.
function sinClicAlArrastrar(e) {
  if (!e.isTrusted || Date.now() - finArrastre > 100 || !dentroDe(e, `ytd-post-multi-image-renderer, ${FILAS_DE_VIDEOS}`)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

// Sin esto, el navegador arrastraría el enlace de la imagen.
function sinArrastrarEnlace(e) {
  if (arrastre) e.preventDefault();
}

/* ========== Resaltado entero ========== */

// Por si YouTube estrena otro tipo de lista: al señalar un vídeo se mira si alguna caja
// le recorta el brillo por los lados y, si lo hace, se le da el hueco que le falta.
const BRILLO = 12; // lo que crece hacia fuera, en píxeles
let ultimaTarjeta = null;
function brilloEntero(e) {
  const tarjeta = e.target.closest?.("ytd-browse yt-lockup-view-model");
  if (!tarjeta || tarjeta === ultimaTarjeta || !activa("hover-blanco")) return;
  ultimaTarjeta = tarjeta;
  const sitio = tarjeta.getBoundingClientRect();
  for (let caja = tarjeta.parentElement; caja && caja.localName !== "ytd-browse"; caja = caja.parentElement) {
    const estilo = getComputedStyle(caja);
    const recorta = estilo.overflowX !== "visible" || /paint|strict|content/.test(estilo.contain) || estilo.contentVisibility === "auto";
    if (!recorta || caja.dataset.ylHueco) continue;
    const borde = caja.getBoundingClientRect();
    const falta = Math.ceil(BRILLO - Math.min(sitio.left - borde.left, borde.right - sitio.right) - 0.5);
    // Los vídeos a medio salir por un lado están así a propósito.
    if (falta <= 0 || sitio.left < borde.left - 1 || sitio.right > borde.right + 1) continue;
    darHueco(caja, estilo, falta, borde.width);
  }
}

function darHueco(caja, estilo, falta, ancho) {
  caja.dataset.ylHueco = falta;
  const mas = (valor, suma) => (parseFloat(valor) || 0) + suma + "px";
  // En las listas con flechas el hueco va en la fila que se mueve: así llega bien al final.
  const dentro = caja.childElementCount === 1 && caja.firstElementChild;
  const fila = dentro && /flex/.test(getComputedStyle(dentro).display) ? dentro : caja;
  const deFila = getComputedStyle(fila);
  const relleno = [deFila.paddingLeft, deFila.paddingRight];
  const margen = [estilo.marginLeft, estilo.marginRight];
  fila.style.setProperty("transition", "none");
  caja.style.setProperty("margin-left", mas(margen[0], -falta), "important");
  caja.style.setProperty("margin-right", mas(margen[1], -falta), "important");
  fila.style.setProperty("padding-left", mas(relleno[0], falta), "important");
  fila.style.setProperty("padding-right", mas(relleno[1], falta), "important");
  if (caja.offsetWidth < ancho + falta) caja.style.setProperty("width", `calc(100% + ${falta * 2}px)`, "important");
  setTimeout(() => fila.style.removeProperty("transition"), 50);
}

/* ========== Pantalla de carga ========== */
// Un esqueleto propio tapa la página hasta que está todo listo, y entonces sale de una vez.
// Aprende: cuando una página termina de cargar se apunta dónde está cada cosa, y la
// próxima vez que se abre una de ese tipo se pinta justo eso.
const carga = { capa: null, desde: 0, bien: 0, retenido: null };
const ESPERA_MAXIMA = 8000;

function tipoPagina() {
  const [, uno = "", dos = "", tres = ""] = location.pathname.split("/");
  if (!uno) return "portada";
  if (uno === "watch") return new URLSearchParams(location.search).has("list") ? "video-lista" : "video";
  if (uno === "feed") return "feed-" + dos;
  const canal = uno.startsWith("@") ? dos : ["channel", "c", "user"].includes(uno) ? tres : null;
  return canal === null ? uno : "canal-" + (canal || "featured");
}

// La de esta página y este tamaño de ventana. De un apartado de un canal que no se ha
// abierto nunca vale la cabecera de otro: arriba son iguales.
function plantillaDe(tipo) {
  const plantillas = GM_getValue("plantillasPagina", {});
  const sirve = (x) => x && Math.abs(x.ancho - window.innerWidth) <= 20;
  if (sirve(plantillas[tipo])) return plantillas[tipo];
  if (!tipo.startsWith("canal-")) return null;
  const otra = Object.keys(plantillas).find((x) => x.startsWith("canal-") && sirve(plantillas[x]));
  if (!otra) return null;
  const { huecos } = plantillas[otra];
  const foto = huecos.find(([, y, ancho, alto]) => y > 60 && ancho > 100 && Math.abs(ancho - alto) < 3);
  return foto ? { huecos: huecos.filter(([, y, , alto]) => y + alto < foto[1] + foto[3] + 60) } : null;
}

function taparCarga() {
  if (!activa("esqueletos") || location.hostname !== "www.youtube.com" || carga.capa) return;
  const tipo = tipoPagina();
  const guardada = plantillaDe(tipo);
  carga.capa = crear("div");
  carga.capa.id = "yl-carga";
  for (const [x, y, ancho, alto, radio] of guardada?.huecos || huecosIniciales(tipo)) {
    const hueco = crear("i");
    hueco.style.cssText = `left:${x}px;top:${y}px;width:${ancho}px;height:${alto}px;border-radius:${radio}px`;
    carga.capa.append(hueco);
  }
  document.documentElement.append(carga.capa);
  ponerLogo();
  carga.desde = Date.now();
  const tarea = setInterval(() => {
    carga.bien = todoListo() ? carga.bien + 1 : 0;
    // Tres veces seguidas, para no fiarse de un momento suelto.
    if (carga.bien < 3 && Date.now() - carga.desde < ESPERA_MAXIMA) return;
    clearInterval(tarea);
    destapar();
  }, 60);
}

function destapar() {
  const { capa, retenido } = carga;
  capa.classList.add("yl-lista");
  Object.assign(carga, { capa: null, retenido: null });
  if (retenido) retenido.playVideo();
  setTimeout(() => capa.remove(), 250);
  // Pronto, por si te vas enseguida, y otra vez cuando ya está quieta.
  setTimeout(medirPagina, 500);
  setTimeout(medirPagina, 2500);
}

// El vídeo no empieza hasta que se ve: si no, se perdería el principio.
function retenerVideo(e) {
  if (!carga.capa || !e.target.closest?.("#movie_player, #shorts-player")) return;
  const rep = reproductor();
  if (!rep?.pauseVideo) return;
  carga.retenido = rep;
  rep.pauseVideo();
}

const paginaVisible = () => [...document.querySelectorAll("ytd-page-manager > *")].find((x) => x.offsetHeight);

// Si está dentro de lo que se ve de la pantalla.
function enPantalla(el) {
  const { left, top, right, bottom, width, height } = el.getBoundingClientRect();
  return width > 0 && height > 0 && bottom > 0 && right > 0 && top < window.innerHeight && left < window.innerWidth;
}

const MINIATURAS = "yt-thumbnail-view-model, ytd-thumbnail:not(.player-container-background-image), ytd-playlist-thumbnail";
const imagenLista = (img) => img.complete && !!img.currentSrc;

function todoListo() {
  const pagina = document.body && paginaVisible();
  if (!pagina) return false;
  // Arriba: el logo y tu foto. Los dibujos de los botones, si tardan, los pinta el script.
  const logo = [...document.querySelectorAll("ytd-masthead :is(ytd-logo svg, ytd-yoodle-renderer img)")];
  if (!logoGuardado.dibujo && !logo.some((x) => enPantalla(x) && (x.localName !== "img" || imagenLista(x)))) return false;
  if ([...document.querySelectorAll("ytd-masthead #avatar-btn img")].some((x) => !imagenLista(x))) return false;
  // La página: lo que se ve sin bajar.
  if ([...pagina.querySelectorAll("img")].some((x) => x.currentSrc && !x.complete && enPantalla(x))) return false;
  const miniaturas = [...pagina.querySelectorAll(MINIATURAS)].filter(enPantalla);
  if (miniaturas.some((x) => ![...x.querySelectorAll("img")].some(imagenLista))) return false;
  if (enVideo() || enShort()) {
    const rep = reproductor();
    const video = rep?.querySelector?.("video");
    if (!video || video.readyState < 2) return false;
    if (enShort()) return true;
    const titulo = pagina.querySelector("ytd-watch-metadata #title");
    const foto = pagina.querySelector("ytd-watch-metadata #owner img");
    if (!titulo?.textContent.trim() || !foto || !imagenLista(foto)) return false;
    return activa("relacionados") || window.innerWidth < 1000 || !!pagina.querySelector("#related :is(yt-lockup-view-model, ytd-compact-video-renderer)");
  }
  return miniaturas.length > 0 || !!pagina.querySelector("ytd-message-renderer, ytd-feed-nudge-renderer, ytd-background-promo-renderer, ytd-backstage-post-thread-renderer, ytd-channel-renderer");
}

/* ---------- El logo ---------- */
// YouTube lo dibuja el último, segundos después que los vídeos. Se guarda el tuyo la
// primera vez, y desde entonces sale a la vez que todo lo demás.
let logoGuardado = GM_getValue("logo", {});

function ponerLogo() {
  if (!logoGuardado.dibujo || !activa("esqueletos")) return;
  const raiz = document.documentElement;
  const { dibujo, x, y, ancho, alto, oscuro } = logoGuardado;
  if (oscuro !== raiz.hasAttribute("dark")) return void (logoGuardado = {}); // era para el otro tema
  raiz.style.setProperty("--yl-logo", `url("data:image/svg+xml,${encodeURIComponent(dibujo)}")`);
  raiz.style.setProperty("--yl-logo-sitio", `${y}px auto auto ${x}px`);
  raiz.style.setProperty("--yl-logo-ancho", ancho + "px");
  raiz.style.setProperty("--yl-logo-alto", alto + "px");
  raiz.classList.add("yl-logo");
}

function guardarLogo() {
  const caja = document.querySelector("ytd-masthead ytd-topbar-logo-renderer ytd-logo");
  const svg = caja && [...caja.querySelectorAll("svg")].find((x) => x.getBoundingClientRect().height);
  if (!svg) return;
  const copia = svg.cloneNode(true);
  const originales = [svg, ...svg.querySelectorAll("*")];
  // Los colores vienen de la página: se dejan escritos en el dibujo.
  [copia, ...copia.querySelectorAll("*")].forEach((x, i) => {
    x.setAttribute("fill", getComputedStyle(originales[i]).fill);
    x.removeAttribute("style");
    x.removeAttribute("class");
  });
  const a = caja.getBoundingClientRect();
  const b = svg.getBoundingClientRect();
  copia.setAttribute("width", b.width);
  copia.setAttribute("height", b.height);
  const nuevo = {
    dibujo: new XMLSerializer().serializeToString(copia), x: b.left - a.left, y: b.top - a.top,
    ancho: b.width, alto: b.height, oscuro: document.documentElement.hasAttribute("dark")
  };
  if (nuevo.dibujo.length > 20000 || JSON.stringify(nuevo) === JSON.stringify(GM_getValue("logo", {}))) return;
  GM_setValue("logo", nuevo);
}

/* ---------- Tarjetas grises al bajar ---------- */
// Si la última fila está a medias (porque se han quitado mezclas o anuncios), YouTube
// mete todas las tarjetas en el hueco que queda, encogidas. Aquí ocupan la fila entera y
// suben hasta la que está a medias: las que caen encima de un vídeo no se ven.
const listasVigiladas = new WeakSet();

function alinearTarjetas() {
  if (!activa("esqueletos")) return;
  const lista = paginaVisible()?.querySelector("ytd-rich-grid-renderer > #contents");
  if (!lista) return;
  if (!listasVigiladas.has(lista)) {
    listasVigiladas.add(lista);
    new MutationObserver(alinearTarjetas).observe(lista, { childList: true });
  }
  const espera = lista.querySelector(":scope > ytd-continuation-item-renderer");
  if (!espera) return;
  const porFila = parseInt(getComputedStyle(lista).getPropertyValue("--ytd-rich-grid-items-per-row"), 10) || 0;
  let ultimo = espera.previousElementSibling;
  while (ultimo && !ultimo.offsetHeight) ultimo = ultimo.previousElementSibling;
  let puestos = 0;
  if (ultimo?.localName === "ytd-rich-item-renderer") {
    for (let x = ultimo; x; x = x.previousElementSibling) {
      if (!x.offsetHeight) continue;
      if (Math.abs(x.offsetTop - ultimo.offsetTop) > 5) break;
      puestos++;
    }
  }
  if (puestos >= porFila) puestos = 0;
  const subir = puestos ? ultimo.offsetHeight + parseFloat(getComputedStyle(ultimo).marginBottom) : 0;
  if (espera.dataset.ylPuestos !== String(puestos)) espera.dataset.ylPuestos = puestos;
  if (espera.style.getPropertyValue("--yl-subir") !== `-${subir}px`) espera.style.setProperty("--yl-subir", `-${subir}px`);
}

/* ---------- Aprender dónde va cada cosa ---------- */
// [qué se busca, cómo se pinta]. Lo que cae dentro de algo ya apuntado se salta.
const PIEZAS = [
  ["ytd-masthead #guide-button yt-icon, ytd-mini-guide-renderer yt-icon, .yl-lateral svg", "redondo"],
  ["ytd-masthead ytd-topbar-logo-renderer ytd-logo", "logo"],
  ["ytd-masthead yt-searchbox", "pastilla"],
  ["#full-bleed-container, #shorts-player, #movie_player", "bloque"],
  [MINIATURAS, "bloque"],
  ["yt-image-banner-view-model, ytd-watch-metadata #description, ytd-backstage-image-renderer, ytd-post-multi-image-renderer, ytd-live-chat-frame", "bloque"],
  ["ytd-page-header-renderer yt-avatar-shape, yt-avatar-shape, yt-img-shadow#avatar, #avatar-btn img, #author-thumbnail img, #owner #avatar", "redondo"],
  ["button, a.ytSpecButtonShapeNextHost", "boton"],
  ["h1, h3, #video-title, yt-content-metadata-view-model, ytd-watch-metadata #title, #owner #channel-name, #owner #owner-sub-count, ytd-comments-header-renderer #count, yt-tab-shape, #content-text", "texto"]
];
const SIN_BOTONES = "yt-searchbox, #movie_player, #shorts-player, yt-lockup-view-model, ytd-rich-item-renderer, ytd-comment-thread-renderer, ytd-watch-metadata #description, #yl-carga";

// Al cambiar de página, la dirección cambia antes que lo que se ve: sin esto se podía
// apuntar la portada como si fuera un canal.
let cambiandoPagina = false;

function esDeEstaDireccion(pagina) {
  if (cambiandoPagina) return false;
  const tipo = tipoPagina();
  const clase = pagina.getAttribute("page-subtype");
  if (tipo.startsWith("video")) return pagina.localName === "ytd-watch-flexy";
  if (tipo === "shorts") return pagina.localName === "ytd-shorts";
  if (tipo === "results") return pagina.localName === "ytd-search";
  if (tipo === "portada") return clase === "home";
  if (tipo.startsWith("canal-") || tipo === "post") return clase === "channels";
  return pagina.localName === "ytd-browse" && clase !== "home" && clase !== "channels";
}

function medirPagina() {
  if (carga.capa || document.hidden || !activa("esqueletos") || window.scrollY > 5 || document.fullscreenElement) return;
  if (document.querySelector("tp-yt-app-drawer#guide[opened]")) return;
  guardarLogo();
  const pagina = paginaVisible();
  if (!pagina || !pagina.querySelector("img") || !esDeEstaDireccion(pagina)) return;
  const huecos = [];
  const dentroDeOtro = (x, y, ancho, alto) => huecos.some(([a, b, c, d]) => x >= a - 2 && y >= b - 2 && x + ancho <= a + c + 2 && y + alto <= b + d + 2);
  for (const [selector, forma] of PIEZAS) {
    for (const el of document.querySelectorAll(selector)) {
      if (huecos.length >= 150) break;
      if (!enPantalla(el) || !(pagina.contains(el) || el.closest("ytd-masthead, ytd-mini-guide-renderer"))) continue;
      const hueco = medirPieza(el, forma);
      if (hueco && !dentroDeOtro(...hueco)) huecos.push(hueco.map(Math.round));
    }
  }
  if (huecos.length < 8) return;
  const plantillas = GM_getValue("plantillasPagina", {});
  const tipo = tipoPagina();
  const nueva = { ancho: window.innerWidth, huecos };
  if (JSON.stringify(plantillas[tipo]) === JSON.stringify(nueva)) return;
  GM_setValue("plantillasPagina", { ...plantillas, [tipo]: nueva });
}

function medirPieza(el, forma) {
  const { left: x, top: y, width: ancho, height: alto } = el.getBoundingClientRect();
  if (ancho < 8 || alto < 8 || getComputedStyle(el).visibility === "hidden") return null;
  if (forma === "redondo") return [x, y, ancho, alto, alto / 2];
  if (forma === "pastilla") return [x, y, ancho, alto, 20];
  if (forma === "logo") return [x + 16, y + alto / 2 - 10, Math.min(ancho - 32, 110), 20, 10];
  if (forma === "bloque") return [x, y, ancho, alto, el.matches("#full-bleed-container, #movie_player") ? 0 : 12];
  if (forma === "boton") return alto < 30 || alto > 60 || ancho < 30 || el.closest(SIN_BOTONES) ? null : [x, y, ancho, alto, alto / 2];
  // De los textos, una barra en la primera línea, tan larga como ella.
  const linea = [];
  const paseo = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (paseo.nextNode()) {
    if (!paseo.currentNode.data.trim()) continue;
    const tramo = document.createRange();
    tramo.selectNodeContents(paseo.currentNode);
    linea.push(...[...tramo.getClientRects()].filter((r) => r.width > 4 && r.height > 8));
  }
  if (!linea.length) return null;
  const arriba = linea[0].top;
  const mismas = linea.filter((r) => Math.abs(r.top - arriba) < 6);
  const izquierda = Math.min(...mismas.map((r) => r.left));
  const largo = Math.min(Math.max(...mismas.map((r) => r.right)), x + ancho) - izquierda;
  const grueso = Math.max(10, Math.min(20, linea[0].height * 0.6));
  return largo < 16 ? null : [izquierda, arriba + (linea[0].height - grueso) / 2, largo, grueso, grueso / 2];
}

// La primera vez que se abre un tipo de página todavía no hay nada apuntado.
function huecosIniciales(tipo) {
  const ancho = window.innerWidth - 16; // sin la barra de desplazamiento
  const alto = window.innerHeight;
  const buscador = Math.min(652, ancho * 0.45);
  const huecos = [
    [24, 16, 24, 24, 12], [72, 18, 94, 20, 10],
    [(window.innerWidth - buscador) / 2, 8, buscador, 40, 20],
    [ancho - 111, 12, 32, 32, 16], [ancho - 53, 12, 32, 32, 16]
  ];
  const tarjeta = (x, y, w, h) => huecos.push([x, y, w, h, 12]);
  const barra = (x, y, w, h = 14) => huecos.push([x, y, w, h, h / 2]);
  if (tipo.startsWith("video")) {
    const imagen = Math.max(480, Math.min(window.innerWidth * 0.5625, alto - 169));
    const debajo = 56 + imagen;
    const lado = ancho >= 984 ? Math.max(320, (window.innerWidth - 30) * 0.275) : 0;
    const izquierda = ancho - 32 - (lado ? lado + 16 : 0);
    huecos.push([0, 56, ancho, imagen, 0]);
    barra(16, debajo + 16, Math.min(izquierda * 0.6, 560), 20);
    huecos.push([16, debajo + 48, 40, 40, 20]);
    barra(68, debajo + 53, 100);
    barra(68, debajo + 73, 70, 10);
    huecos.push([195, debajo + 48, 95, 40, 20], [izquierda - 265, debajo + 51, 185, 40, 20], [izquierda - 72, debajo + 51, 40, 40, 20], [izquierda - 24, debajo + 51, 40, 40, 20]);
    tarjeta(16, debajo + 103, izquierda, 104);
    const foto = lado * 0.625;
    for (let y = debajo + 24; lado && y < alto; y += foto * 0.5625 + 8) {
      tarjeta(ancho - 16 - lado, y, foto, foto * 0.5625);
      barra(ancho - 4 - lado + foto, y + 4, (lado - foto - 12) * 0.9);
      barra(ancho - 4 - lado + foto, y + 30, (lado - foto - 12) * 0.6);
    }
    return huecos;
  }
  const conBarra = window.innerWidth >= 792;
  if (conBarra) for (const y of [76, 118, 160]) huecos.push([24, y, 24, 24, 12]);
  if (tipo === "shorts") {
    const h = alto - 96;
    const x = ancho / 2 - 4 - h * 0.28125;
    tarjeta(x, 64, h * 0.5625, h);
    for (let n = 0; n < 5; n++) huecos.push([x + h * 0.5625 + 12, alto - 158 - n * 78, 48, 48, 24]);
    return huecos;
  }
  const inicio = (conBarra ? 72 : 0) + 16;
  const total = ancho - inicio - 16;
  // Vídeos en filas: "paso" es lo que hay de uno al siguiente.
  const rejilla = (izquierda, arriba, columnas, paso, conFoto) => {
    const foto = (paso - 16) * 0.5625;
    for (let y = arriba; y < alto; y += foto + (conFoto ? 108 : 88)) {
      for (let n = 0; n < columnas; n++) {
        const x = izquierda + n * paso;
        const texto = conFoto ? 44 : 0;
        tarjeta(x, y, paso - 16, foto);
        if (conFoto) huecos.push([x, y + foto + 12, 36, 36, 18]);
        barra(x + texto, y + foto + 16, (paso - 16 - texto) * 0.9);
        barra(x + texto, y + foto + 40, (paso - 16 - texto) * 0.6);
      }
    }
  };
  if (tipo === "portada" || tipo === "feed-subscriptions") {
    const columnas = total < 604 ? 1 : total < 890 ? 2 : 3;
    rejilla(inicio + 8, 80, columnas, total / columnas, true);
  } else if (tipo.startsWith("canal-")) {
    const lado = conBarra ? 72 : 0;
    const columnas = Math.max(1, Math.min(3, Math.floor((ancho - lado) / 436)));
    const x = lado + (ancho - lado - columnas * 436) / 2;
    const y = 220 + Math.min(1680, ancho - 106) * 0.121;
    huecos.push([x + 12, y, 160, 160, 80]);
    barra(x + 188, y, 115, 20);
    barra(x + 188, y + 40, 167, 10);
    huecos.push([x + 188, y + 131, 96, 40, 20], [x + 292, y + 131, 89, 40, 20]);
    [[15, 43], [85, 49], [158, 47], [230, 48], [305, 41]].forEach(([a, b]) => barra(x + a, y + 197, b, 10));
    if (/videos|streams/.test(tipo)) rejilla(x, y + 299, columnas, 436, false);
  }
  // En las demás, solo lo de arriba y la barra: mejor nada que algo que no es.
  return huecos;
}

/* ========== Menú de la izquierda ========== */

/* ---------- Inicio e Historial ---------- */
function irA(ruta, id) {
  const app = document.querySelector("ytd-app");
  if (!app) return location.assign(ruta);
  const pagina = ruta.startsWith("/playlist?") ? { webPageType: "WEB_PAGE_TYPE_PLAYLIST", rootVe: 5754 } : { webPageType: "WEB_PAGE_TYPE_BROWSE", rootVe: 6827 };
  let detail = { endpoint: {
    commandMetadata: { webCommandMetadata: { url: ruta, ...pagina } },
    browseEndpoint: { browseId: id }
  } };
  detail = paraYouTube(detail);
  // Si YouTube no responde, se abre como un enlace normal. En cuanto empieza a
  // navegar, o si pulsas otra cosa, se cancela para no devolverte aquí.
  const plan = setTimeout(() => location.assign(ruta), 2500);
  const cancelar = () => clearTimeout(plan);
  for (const ev of ["yt-navigate-start", "yt-navigate-finish"]) document.addEventListener(ev, cancelar, { once: true });
  setTimeout(() => document.addEventListener("click", cancelar, { once: true, capture: true }), 0);
  app.dispatchEvent(new CustomEvent("yt-navigate", { bubbles: true, composed: true, detail }));
}

function enlace(clase, nombre, trazo, ruta, id) {
  const texto = enYouTube(nombre);
  const a = crear("a", clase);
  a.href = ruta;
  a.setAttribute("aria-label", texto);
  a.dataset.ylNombre = nombre;
  a.append(icono(TRAZOS[trazo]));
  if (clase === "yl-lateral") a.append(crear("span", "yl-etiqueta", texto));
  else if (clase === "yl-fila") a.append(texto);
  else a.append(crear("span", "", texto));
  a.addEventListener("click", (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    irA(ruta, id);
  });
  return a;
}

// Añade Historial justo debajo de Inicio, en la barra estrecha y en el menú abierto.
function ponerHistorial(clase, inicio) {
  if (!inicio) return;
  const historial = document.querySelector("." + clase) ||
    enlace(clase, "Historial", "historial", "/feed/history", "FEhistory");
  if (inicio.nextElementSibling !== historial) inicio.after(historial);
  historial.classList.toggle("yl-activa", location.pathname === "/feed/history");
}

// Dentro de "Más", en el menú abierto, antes de lo que ponga YouTube.
const DENTRO_DE_MAS = [
  ["Listas de reproducción", "listas", "/feed/playlists", "FEplaylist_aggregation"],
  ["Ver más tarde", "masTarde", "/playlist?list=WL", "VLWL"],
  ["Tú", "tu", "/feed/you", "FElibrary"]
];

// "Más" se llama distinto en cada idioma: también se reconoce por lo que lleva dentro.
const SECCION_MAS = ["#header a:is([title='Más'], [title='More'])", "#section-items a:is([href^='/gaming'], [href^='/podcasts'], [href^='/playables'], [href^='/feed/storefront'])"]
  .map((x) => `ytd-guide-renderer ytd-guide-collapsible-section-entry-renderer:has(${x}) #section-items`).join(", ");

function ponerDentroDeMas() {
  const lista = document.querySelector(SECCION_MAS);
  if (!lista) return;
  let filas = [...lista.querySelectorAll(".yl-sub")];
  if (filas.length !== DENTRO_DE_MAS.length) {
    for (const fila of filas) fila.remove();
    filas = DENTRO_DE_MAS.map((datos) => enlace("yl-sub", ...datos));
  }
  if (lista.firstElementChild !== filas[0]) lista.prepend(...filas);
  const actual = location.pathname + location.search;
  filas.forEach((fila, i) => fila.classList.toggle("yl-activa", DENTRO_DE_MAS[i][2] === actual));
}

function barraIzquierda() {
  if (activa("barra-izquierda")) {
    ponerHistorial("yl-lateral", document.querySelector("ytd-mini-guide-entry-renderer:has(a[href='/'])"));
  }
  if (activa("menu-ordenado")) {
    ponerHistorial("yl-guia", document.querySelector("ytd-guide-renderer ytd-guide-entry-renderer:has(a[href='/'])"));
    ponerDentroDeMas();
    aprenderMenu();
  }
}

// En cuanto YouTube crea la barra o el menú, sin esperar al repaso periódico.
// Solo vigila unos segundos tras cargar o cambiar de página: dejarlo siempre
// encendido haría trabajar al navegador con cada cambio.
const vigiaBarra = new MutationObserver(() => {
  if (document.querySelector(".yl-lateral")) vigiaBarra.disconnect();
  else if (document.querySelector("ytd-mini-guide-entry-renderer")) barraIzquierda();
});
let finVigiaBarra = null;

function vigilarBarra() {
  clearTimeout(finVigiaBarra);
  if (!activa("barra-izquierda") || document.querySelector(".yl-lateral")) return;
  vigiaBarra.observe(document.documentElement, { childList: true, subtree: true });
  finVigiaBarra = setTimeout(() => vigiaBarra.disconnect(), 10000);
}

// Lo que añade el script se pone en cuanto el menú tiene contenido.
const menuListo = () => {
  barraIzquierda();
  return !!document.querySelector(".yl-guia") && !!document.querySelector(".yl-sub");
};

// YouTube no crea el menú hasta que lo abres por primera vez. Mientras lo rellena se
// ordena sin enseñarlo, y sale ya colocado cuando lleva un momento sin cambios.
let menuEstrenado = false;

function estrenarMenu() {
  const menu = document.querySelector("tp-yt-app-drawer#guide");
  if (menuEstrenado || !menu) return;
  menuEstrenado = true;
  if (menu.querySelector("ytd-guide-entry-renderer")) return; // ya estaba hecho
  const raiz = document.documentElement;
  let quieto = null;
  let tope = null;
  const vigia = new MutationObserver(() => ordenar());
  const ensenar = () => raiz.classList.remove("yl-menu-nuevo");
  const ordenar = () => {
    barraIzquierda();
    if (activa("recoger")) cerrarDesplegables();
    if (!menu.querySelector("ytd-guide-entry-renderer")) return;
    clearTimeout(quieto);
    quieto = setTimeout(ensenar, 120);
    // La cuenta empieza cuando llega el menú, que con mala conexión tarda.
    tope ||= setTimeout(() => {
      ensenar();
      setTimeout(() => vigia.disconnect(), 4000);
    }, 1200);
  };
  raiz.classList.add("yl-menu-nuevo");
  vigia.observe(menu, { childList: true, subtree: true, attributes: true, attributeFilter: ["is-expanded", "href", "title"] });
}

/* ---------- Los 3 puntos ---------- */
// Panel de los 3 puntos de la izquierda.
const PUNTOS_IZQUIERDA = "ytd-mini-guide-entry-renderer:last-child";

function panelMas() {
  for (const panel of document.querySelectorAll("ytd-popup-container yt-sheet-view-model")) {
    if (!panel.querySelector('a[href^="/gaming"], a[href^="/podcasts"], a[href^="/playables"], a[href^="/feed/storefront"]')) continue;
    const caja = panel.closest("tp-yt-iron-dropdown");
    if (!caja) continue;
    const { opened } = real(caja);
    return { panel, caja, abierto: typeof opened === "boolean" ? opened : caja.offsetHeight > 0 };
  }
  return null;
}

// YouTube abre el panel al pasar el ratón. Esa orden se cambia al clic, y así al
// pasar solo sale su etiqueta "Más".
function abrirSoloAlPulsar(puntos) {
  const { data } = real(puntos);
  if (!data || !data.mouseEnterEndpoint) return;
  if (!data.serviceEndpoint) data.serviceEndpoint = data.mouseEnterEndpoint;
  delete data.mouseEnterEndpoint;
}

function alSenalarMas(e) {
  const puntos = activa("barra-izquierda") && dentroDe(e, PUNTOS_IZQUIERDA);
  if (!puntos) return;
  abrirSoloAlPulsar(puntos);
  if (e.type === "click") completarMas();
}

// Mete Suscripciones y Tú. YouTube mide el panel antes de que estén, así que
// después se le pide que lo vuelva a medir.
function completarMas() {
  esperar(() => {
    const mas = panelMas();
    const lista = mas && mas.panel.querySelector("yt-list-view-model");
    if (!lista) return false;
    if (!lista.querySelector(".yl-fila")) lista.prepend(
      enlace("yl-fila", "Suscripciones", "suscripciones", "/feed/subscriptions", "FEsubscriptions"),
      enlace("yl-fila", "Tú", "tu", "/feed/you", "FElibrary")
    );
    if (!mas.abierto) return false;
    const medir = () => { if (mas.caja.offsetHeight && real(mas.caja).refit) real(mas.caja).refit(); };
    medir();
    setTimeout(medir, 200);
    setTimeout(medir, 600);
    return true;
  }, 40);
}

// Cada clic en los 3 puntos abre o cierra el panel. Abrirlo lo hace YouTube;
// cerrarlo, el script, porque YouTube no lo cierra al volver a pulsar.
let masQuerido = null; // cómo tiene que quedar
let ultimoClicMas = 0;
let repasoMas = null;

function ponerMas() {
  const mas = panelMas();
  if (!mas || masQuerido === null || mas.abierto === masQuerido) return;
  const caja = real(mas.caja);
  if (masQuerido && caja.open) {
    caja.open();
    completarMas();
  } else if (!masQuerido && caja.close) caja.close();
}

// Tras una ráfaga de clics, comprueba que lo que se ve es lo que toca.
function repasarMas() {
  const mas = panelMas();
  if (!mas || masQuerido === null) return;
  // Si ya has apartado el ratón, está bien que se haya cerrado.
  if (masQuerido && !document.querySelector(PUNTOS_IZQUIERDA + ":hover")) return;
  const visible = mas.caja.offsetHeight > 0;
  if (mas.abierto === masQuerido && visible !== masQuerido) {
    if (masQuerido) real(mas.caja).close();
    else real(mas.caja).open();
    setTimeout(ponerMas, 50);
  } else ponerMas();
}

function alternarMas(e) {
  if (e.button !== 0 || !activa("barra-izquierda") || !dentroDe(e, PUNTOS_IZQUIERDA)) return;
  clearTimeout(repasoMas);
  repasoMas = setTimeout(repasarMas, 400);
  const ahora = Date.now();
  const seguido = ahora - ultimoClicMas < 250; // clics muy seguidos: cuentan como uno
  if (!seguido) {
    ultimoClicMas = ahora;
    masQuerido = !panelMas()?.abierto;
    if (masQuerido) return; // el clic sigue su camino y YouTube lo abre
  }
  e.preventDefault();
  e.stopImmediatePropagation();
  if (!seguido) ponerMas();
}

/* ---------- Barra recogida al recargar ---------- */
function pulsarBotonMenu() {
  const boton = document.querySelector("ytd-masthead #guide-button button");
  if (boton) boton.click();
  return !!boton;
}

// YouTube recuerda en su cookie PREF si el menú estaba abierto. Se cambia antes
// de que la lea, así que carga ya recogido.
let menuTocado = false;

function guardarMenuCerrado() {
  if (!activa("recoger")) return;
  const pref = leerPref();
  const f4 = parseInt(pref.get("f4") || "0", 16);
  if (Number.isNaN(f4) || f4 & 0x10000) return;
  pref.set("f4", (f4 | 0x10000).toString(16));
  guardarPref(pref);
}

// Los desplegables que abres tú llevan la marca data-yl-abierto hasta que se cierra el menú.
const DESPLEGABLE = "ytd-guide-renderer ytd-guide-collapsible-section-entry-renderer";
let desplegablesVigilados = null;

function cerrarDesplegables(olvidar) {
  const secciones = document.querySelectorAll(DESPLEGABLE);
  for (const seccion of secciones) {
    if (olvidar) seccion.removeAttribute("data-yl-abierto");
    if (!seccion.hasAttribute("data-yl-abierto") && real(seccion).isExpanded) real(seccion).isExpanded = false;
  }
  return secciones.length > 0;
}

// La flecha no recibe el ratón, para que brille la fila: se mira si está encima.
const FLECHAS_IGUALES = "ytd-guide-collapsible-section-entry-renderer[is-collapsible] #header";
let conCirculo = null;
let repasoCirculo = null;

function sobreFlecha(e, fila) {
  const sitio = fila && fila.querySelector("#expander-collapser-button")?.getBoundingClientRect();
  return !!sitio?.width && e.clientX >= sitio.left - 8 && e.clientX <= sitio.right + 8;
}

function circuloFlecha(e) {
  // Con el ratón quieto, el menú puede aparecer debajo: se repasa cuando termina de salir.
  clearTimeout(repasoCirculo);
  if (e.type === "mouseover" && e.target.closest?.(FLECHAS_IGUALES)) repasoCirculo = setTimeout(() => ponerCirculo(e), 250);
  ponerCirculo(e);
}

function ponerCirculo(e) {
  const fila = e.target.closest?.(FLECHAS_IGUALES);
  const seccion = sobreFlecha(e, fila) ? fila.parentElement : null;
  if (seccion === conCirculo) return;
  if (conCirculo) conCirculo.removeAttribute("data-yl-encima");
  if (seccion) seccion.setAttribute("data-yl-encima", "");
  conCirculo = seccion;
}

// En "Suscripciones" la fila lleva a la página y la flecha despliega.
function alPulsarFlecha(e) {
  if (!e.isTrusted || !e.detail || !activa("menu-ordenado")) return;
  const fila = dentroDe(e, FLECHAS_IGUALES);
  if (!fila || fila.parentElement.hasAttribute("has-header-toggle-section") || !sobreFlecha(e, fila)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (e.type !== "click") return; // el botón central no abre nada
  fila.parentElement.setAttribute("data-yl-abierto", "");
  fila.querySelector("#expander-collapser-button").click();
}

// YouTube los recuerda abiertos de una vez para otra y a veces los abre solo. Cada vez
// que se abre el menú salen cerrados, y mientras no pulses uno se quedan así. Si rehace
// el menú, lo que añade el script se vuelve a poner antes de que se vea.
function recogerDesplegables() {
  const menu = document.querySelector("tp-yt-app-drawer#guide");
  if (!menu) return false;
  if (menu === desplegablesVigilados) return true;
  desplegablesVigilados = menu;
  let abierto = menu.hasAttribute("opened");
  const mirar = (cambios) => {
    if (cambios.some((c) => c.type === "childList" || c.attributeName === "href")) barraIzquierda();
    if (!activa("recoger")) return;
    const ahora = menu.hasAttribute("opened");
    if (ahora !== abierto) {
      abierto = ahora;
      // Al cerrarse, cuando ya no se ve: si no, se vería cómo se pliegan.
      if (!ahora) return void setTimeout(() => { if (!menu.hasAttribute("opened")) cerrarDesplegables(true); }, 400);
      cerrarDesplegables(true);
    } else cerrarDesplegables();
  };
  new MutationObserver(mirar).observe(menu, { childList: true, subtree: true, attributes: true, attributeFilter: ["opened", "is-expanded", "href"] });
  if (activa("recoger")) cerrarDesplegables();
  return true;
}

function recogerAlCargar() {
  esperar(recogerDesplegables, 200, 50);
  if (!activa("recoger")) return;
  // Si el script ha llegado tarde y el menú ya está abierto, se cierra.
  esperar(() => {
    if (menuTocado || document.querySelector("ytd-app[mini-guide-visible]")) return true;
    if (!document.querySelector("tp-yt-app-drawer#guide[opened]")) return false;
    return pulsarBotonMenu();
  }, 100, 50);
}

function alTocarMenu(e) {
  const abre = dentroDe(e, "#guide-button");
  if (abre) {
    recogerDesplegables();
    estrenarMenu();
  }
  if (abre && !menuListo()) esperar(menuListo, 80, 25);
  if (!e.isTrusted) return; // lo ha pulsado el script, no tú
  if (abre) menuTocado = true;
  dentroDe(e, "ytd-guide-collapsible-section-entry-renderer #header")?.parentElement.setAttribute("data-yl-abierto", "");
}

/* ---------- Cierre automático ---------- */
let abiertoDesde = 0;

function cerrarMenuSolo() {
  const menu = document.querySelector("tp-yt-app-drawer#guide[opened]");
  // Mientras el ratón está encima, la cuenta vuelve a empezar.
  if (!menu || !activa("cerrar-menu") || menu.matches(":hover")) return void (abiertoDesde = 0);
  if (!abiertoDesde) return void (abiertoDesde = Date.now());
  if (Date.now() - abiertoDesde < 10000) return;
  abiertoDesde = 0;
  pulsarBotonMenu();
}

/* ========== Reproductor ========== */

/* ---------- Reproducción automática ---------- */
// El reproductor tarda en aparecer, así que se busca durante unos segundos.
let tareaAutoplay = null;

function apagarAutoplay() {
  clearInterval(tareaAutoplay);
  if (!activa("autoplay") || !enVideo()) return;
  tareaAutoplay = esperar(() => {
    const boton = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]');
    if (boton) boton.click();
    return !!boton;
  }, 20, 500);
}

/* ---------- Modo cine al entrar en un vídeo ---------- */
// Solo al abrir un vídeo. Si luego lo quitas, se respeta hasta el siguiente, y al
// recargar la página se queda como estuviera (YouTube lo recuerda en una cookie).
let videoYaAbierto = alRecargar && enVideo() ? videoActual() : null;

function cineAlEntrar() {
  if (!enVideo()) {
    videoYaAbierto = null;
    return;
  }
  const video = videoActual();
  if (video === videoYaAbierto) return;
  videoYaAbierto = video;
  if (!activa("cine-al-entrar")) return;
  // Si el reproductor aún no existe, lo leerá de la cookie y saldrá ya en cine.
  document.cookie = "wide=1; domain=.youtube.com; path=/; max-age=31536000; secure";
  esperar(() => {
    if (videoYaAbierto !== video) return true;
    const pagina = document.querySelector("ytd-watch-flexy");
    const boton = document.querySelector("#movie_player .ytp-size-button");
    if (!pagina || !boton) return false;
    if (!pagina.hasAttribute("theater")) boton.click();
    return true;
  }, 100, 50);
}

/* ---------- Máxima calidad ---------- */
// Se vigila durante todo el vídeo. Lo que cuenta es la calidad elegida, no la que se ve:
// en "Auto" también puede verse a la máxima un rato, y luego bajar. "Auto" sigue en el
// menú: si eliges tú algo ahí, vale para ese vídeo.
const calidad = { video: null, puesta: "", seguidas: 0, cuando: 0, mejoras: 0, tuya: null };

function maximaCalidad() {
  if (!activa("calidad") || !(enVideo() || enShort())) return;
  const video = videoActual();
  const rep = reproductor();
  if (!video || !rep?.setPlaybackQualityRange || rep.getVideoData?.()?.video_id !== video || rep.classList.contains("ad-showing")) return;
  if (calidad.video !== video) Object.assign(calidad, { video, puesta: "", seguidas: 0, cuando: 0, mejoras: 0, tuya: null });

  const datos = Array.from(rep.getAvailableQualityData?.() || []).filter((q) => q.isPlayable);
  const maxima = datos.length ? datos[0].quality : Array.from(rep.getAvailableQualityLevels?.() || [])[0];
  const nivel = calidad.tuya || maxima;
  if (!nivel || nivel === "auto") return;
  // Con Premium hay dos versiones de la misma resolución: la buena es la de bitrate
  // mejorado. Sin Premium también sale en el menú, pero no se puede reproducir y ya no
  // está en estos datos.
  const deNivel = datos.filter((q) => q.quality === nivel);
  const mejor = deNivel.find((q) => q.paygatedQualityDetails || /premium/i.test(q.qualityLabel)) || deNivel[0];
  // Si aparece una mejor más tarde (pasa en los estrenos y directos), se cambia a ella.
  const clave = nivel + (mejor?.qualityLabel || "");
  const elegida = rep.getPreferredQuality?.() ?? rep.getPlaybackQuality();
  if (elegida === nivel && (calidad.tuya || clave === calidad.puesta)) {
    calidad.seguidas = 0;
    // La resolución es la misma en las dos versiones: se comprueba que se ve la buena.
    const falta = !calidad.tuya && deNivel.length > 1 && mejor.formatId && rep.getPlaybackQualityLabel?.() !== mejor.qualityLabel;
    if (!falta || calidad.mejoras >= 5 || Date.now() - calidad.cuando < 5000) return;
    calidad.mejoras++;
  }
  // Si el reproductor no hace caso, se sigue intentando, pero sin marearlo.
  if (calidad.seguidas >= 5 && Date.now() - calidad.cuando < 5000) return;
  Object.assign(calidad, { puesta: clave, seguidas: calidad.seguidas + 1, cuando: Date.now() });
  if (mejor?.formatId) rep.setPlaybackQualityRange(nivel, nivel, mejor.formatId);
  else rep.setPlaybackQualityRange(nivel, nivel);
}

// Has elegido tú una en el menú del engranaje. Se mira cuando YouTube ya la ha puesto.
function alElegirCalidad(e) {
  if (!e.isTrusted || !dentroDe(e, ".ytp-quality-menu .ytp-menuitem")) return;
  const video = videoActual();
  setTimeout(() => {
    const elegida = reproductor()?.getPreferredQuality?.();
    if (elegida && calidad.video === video) calidad.tuya = elegida;
  }, 0);
}

/* ---------- Audio original ---------- */
let videoConAudio = null;

// El identificador de cada pista lleva dentro, codificado, su idioma y de qué tipo
// es: "original", "dubbed" (doblaje normal) o "dubbed-auto" (hecho por IA).
function datosDePista(pista) {
  try {
    const clave = atob(pista.id.split(";")[1].replace(/-/g, "+").replace(/_/g, "/"));
    const tipo = clave.match(/original|dubbed-auto|dubbed/)?.[0] || "";
    return { tipo, clave: tipo + " " + (clave.match(/lang\W+([\w-]+)/)?.[1] || "") };
  } catch {
    return { tipo: "", clave: "" };
  }
}

// Si cambias el idioma a mano, se mantiene al recargar ese vídeo. En cualquier
// otro caso vuelve a salir el original.
let audioElegido = null;
try {
  if (alRecargar) audioElegido = JSON.parse(sessionStorage.getItem("yl-audio"));
} catch { /* sin almacenamiento, sale el original */ }

function recordarAudio() {
  const video = (enVideo() || enShort()) && videoActual();
  const pista = video && video === videoConAudio && reproductor()?.getAudioTrack?.();
  if (!pista) return;
  try {
    sessionStorage.setItem("yl-audio", JSON.stringify({ video, clave: datosDePista(pista).clave }));
  } catch { /* sin almacenamiento, al recargar saldrá el original */ }
}

/* --- Empezar ya en el original --- */
// Al arrancar, el reproductor mira qué pista elegiste la última vez (la guarda con
// la clave 484) y, si el vídeo no la tiene, pone el doblaje. Se le deja apuntada la
// original de cada vídeo justo antes, y así no se oye primero otro idioma.
const AJUSTES_REPRODUCTOR = "yt-player-user-settings";
const pistasOriginales = new Map(); // vídeo -> pista original
let proximoVideo = null;

function apuntarPista(video) {
  const pista = pistasOriginales.get(video);
  if (!pista || !activa("audio-original")) return;
  // Al recargar se respeta el idioma que hubieras puesto a mano.
  if (audioElegido?.video === video && !audioElegido.clave.startsWith("original")) return;
  for (const [caja, siempre] of [[() => localStorage, true], [() => sessionStorage, false]]) {
    try {
      const almacen = caja();
      const guardado = JSON.parse(almacen.getItem(AJUSTES_REPRODUCTOR)) || (siempre ? {} : null);
      if (!guardado) continue;
      const ajustesYT = JSON.parse(guardado.data || "{}");
      if (ajustesYT[484]?.stringValue === pista) continue;
      ajustesYT[484] = { stringValue: pista };
      const ahora = Date.now();
      almacen.setItem(AJUSTES_REPRODUCTOR, JSON.stringify({ data: JSON.stringify(ajustesYT), expiration: ahora + 2592e6, creation: ahora }));
    } catch { /* sin almacenamiento, ya lo cambia audioOriginal al empezar */ }
  }
}

// "texto" son los datos de un vídeo, tal y como los manda YouTube. Dice si estaban.
function mirarDatos(texto) {
  if (!texto.includes('"audioTrack"')) return false;
  const video = texto.match(/"videoDetails":\{"videoId":"([\w-]{11})"/)?.[1];
  const pista = texto.match(/"audioTrack":\{[^}]*"id":"([\w-]+\.4)"/)?.[1]; // las acabadas en .4 son las originales
  if (!video || !pista) return false;
  if (pistasOriginales.size > 200) pistasOriginales.clear();
  pistasOriginales.set(video, pista);
  // Algunos se cargan por adelantado: se apunta solo la del que se va a ver.
  if (video === (proximoVideo || videoActual())) apuntarPista(video);
  return true;
}

function alIrAVideo(e) {
  const punto = e.detail && real(e).detail?.endpoint;
  proximoVideo = e.type === "yt-navigate-start" ? punto?.watchEndpoint?.videoId || punto?.reelWatchEndpoint?.videoId || null : null;
  apuntarPista(proximoVideo || videoActual());
}

function vigilarDatos() {
  // Al cargar la página, los datos vienen escritos en ella.
  // Son largos y llegan a trozos: se vuelven a mirar cada vez que crecen.
  const vistos = new WeakMap(); // guion -> letras que tenía, o Infinity si ya está
  const mirarGuiones = () => {
    for (const guion of document.scripts) {
      const visto = vistos.get(guion) || 0;
      if (visto === Infinity || guion.src) continue;
      const texto = guion.textContent;
      if (texto.length === visto) continue;
      vistos.set(guion, texto.length);
      if (texto.includes("ytInitialPlayerResponse = {") && mirarDatos(texto)) vistos.set(guion, Infinity);
    }
  };
  const vigia = new MutationObserver(mirarGuiones);
  vigia.observe(document, { childList: true, characterData: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => { mirarGuiones(); vigia.disconnect(); }, { once: true });
  mirarGuiones();

  // Al pasar de un vídeo a otro llegan aparte, y YouTube los lee con JSON.parse.
  const pagina = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const original = pagina.JSON.parse;
  const leer = function (texto, ...mas) {
    if (typeof texto === "string" && texto.length > 5000) {
      try { mirarDatos(texto); } catch { /* que nunca estorbe a la página */ }
    }
    return original.call(pagina.JSON, texto, ...mas);
  };
  try {
    pagina.JSON.parse = typeof exportFunction === "function" ? exportFunction(leer, pagina) : leer;
  } catch { /* si no se puede, ya lo cambia audioOriginal al empezar */ }
}

// Por si acaso, se comprueba cuando empieza cada vídeo (los anuncios no cuentan).
// Mientras no sea el que toca se queda sin sonido, para que no se oiga otro idioma.
// En cuanto está bien, mandas tú.
const arranque = { video: null, desde: 0, cambio: 0, silencio: null };

function silenciar(video, si) {
  if (si && !arranque.silencio && !video.muted) {
    arranque.silencio = video;
    video.muted = true;
  } else if (!si && arranque.silencio) {
    const suyo = arranque.silencio;
    suyo.muted = false;
    setTimeout(() => { if (arranque.silencio === suyo) arranque.silencio = null; }, 100); // sus avisos llegan un poco después
  }
}

// El silencio es del script: que YouTube no lo guarde como si lo hubieras puesto tú.
function esconderSilencio(e) {
  if (arranque.silencio && e.target === arranque.silencio) e.stopImmediatePropagation();
}

function audioOriginal() {
  const video = videoActual();
  if (audioElegido && audioElegido.video !== video) audioElegido = null;
  if (arranque.video !== video) Object.assign(arranque, { video, desde: 0, cambio: 0 });
  if (!activa("audio-original") || !(enVideo() || enShort()) || video === videoConAudio) return void silenciar(null, false);
  const rep = reproductor();
  const imagen = rep?.querySelector?.("video");
  if (!rep?.getAvailableAudioTracks || rep.getVideoData().video_id !== video || rep.classList.contains("ad-showing")) return void silenciar(null, false);
  const pistas = Array.from(rep.getAvailableAudioTracks());
  const buscada = (audioElegido && pistas.find((x) => datosDePista(x).clave === audioElegido.clave)) ||
    pistas.find((x) => datosDePista(x).tipo === "original");
  if (!buscada) return void silenciar(null, false);
  arranque.desde ||= Date.now();
  if (datosDePista(rep.getAudioTrack()).clave === datosDePista(buscada).clave) {
    if (imagen) silenciar(imagen, false);
    // Se da por bueno cuando ya lleva un poco: YouTube puede cambiarlo al arrancar.
    if (!imagen || imagen.currentTime > 0.5) videoConAudio = video;
    return;
  }
  if (imagen) silenciar(imagen, Date.now() - arranque.desde < 4000);
  if (Date.now() - arranque.cambio < 400) return;
  arranque.cambio = Date.now();
  rep.setAudioTrack(buscada);
}

/* ---------- Engranaje: idiomas y opciones que sobran ---------- */
// Cómo puede venir escrito cada idioma: en el de YouTube, en inglés o en el suyo.
const NOMBRES_IDIOMA = [...new Set([IDIOMA_VIDEO, "en"])].map((codigo) => {
  const base = codigo.split("-")[0];
  return [codigo, [TU_IDIOMA, "en", base].map((x) => nombreEn(x, "language", base).toLowerCase())];
});
// Si el texto nombra tu idioma o el inglés, dice cuál.
const idiomaEscrito = (texto) => NOMBRES_IDIOMA.find(([, nombres]) => nombres.some((x) => texto.toLowerCase().includes(x)))?.[0] || "";

// Opciones que se quitan del engranaje. Las que son interruptores quedan apagadas.
const FUERA_ENGRANAJE = /^(volumen estable|stable volume|mejora de voz|voice boost|temporizador de|sleep timer)/i;
const ILUMINACION = /^(iluminaci[oó]n cinem[aá]tica|modo ambiente|ambient mode|cinematic lighting)/i;

const TEXTOS_CONOCIDOS = /^(es|en)$/.test(TU_IDIOMA); // los dos idiomas en los que se reconocen por su nombre

// YouTube las pone siempre en este orden: pista de audio, subtítulos, temporizador,
// velocidad y calidad. Las dos primeras solo salen si el vídeo las tiene.
function filasPrincipales(panel) {
  const filas = [...panel.querySelectorAll('.ytp-menuitem[aria-haspopup="true"]')];
  const audio = nombresAudio().length > 1 ? 1 : 0;
  const subs = pistasSubs().length ? 1 : 0;
  const sobra = filas.length - 2 - audio - subs;
  return { subtitulos: subs ? filas[audio] : null, temporizador: !TEXTOS_CONOCIDOS && sobra === 1 ? filas[audio + subs] : null };
}

// El interruptor de Anotaciones: por su icono, por su nombre o, si hay cuatro, el último.
function filaAnotaciones() {
  const filas = [...document.querySelectorAll("#movie_player .ytp-settings-menu .ytp-menuitem[aria-checked]:not([role='menuitemradio'], [aria-haspopup='true'])")];
  return filas.find((x) => x.querySelector("path")?.getAttribute("d")?.startsWith("M9.65 6.00L9.5 6H2.5")) ||
    filas.find((x) => /^(anotaciones|annotations)/i.test(x.textContent.trim())) || (!TEXTOS_CONOCIDOS && filas.length > 3 ? filas.at(-1) : null);
}

function limpiarEngranaje(panel) {
  let quitadas = 0;
  const { temporizador } = filasPrincipales(panel);
  const anotaciones = filaAnotaciones();
  for (const opcion of panel.querySelectorAll(".ytp-menuitem")) {
    const texto = opcion.textContent.trim();
    const luz = ILUMINACION.test(texto);
    // En otros idiomas: todos los interruptores y la fila del temporizador.
    const interruptor = !TEXTOS_CONOCIDOS && opcion.hasAttribute("aria-checked") && opcion.getAttribute("aria-haspopup") !== "true";
    const fuera = opcion === anotaciones ? activa("notas-derecho") : luz || interruptor || opcion === temporizador || FUERA_ENGRANAJE.test(texto) || opcion.classList.contains("ytp-drc-menu-item");
    opcion.classList.toggle("yl-fuera", fuera);
    if (fuera) quitadas++;
    // YouTube recuerda este ajuste: basta con apagarlo una vez.
    if (luz && opcion.getAttribute("aria-checked") === "true" && !opcion.dataset.ylApagada) {
      opcion.dataset.ylApagada = "1";
      setTimeout(() => opcion.click(), 0);
    }
  }
  return quitadas > 0;
}

let tareaSonido = null;

function sonidoSinEfectos() {
  clearInterval(tareaSonido);
  if (!activa("engranaje") || !enVideo()) return;
  tareaSonido = esperar(() => {
    const rep = reproductor();
    if (!rep || !rep.getPlayerState || rep.getPlayerState() < 1) return false;
    if (rep.getDrcUserPreference && rep.getDrcUserPreference() !== 0) rep.setDrcUserPreference(0);
    if (rep.getVoiceBoostUserPreference && rep.getVoiceBoostUserPreference() !== 0) rep.setVoiceBoostUserPreference(0);
    return true;
  }, 60, 500);
}

const DOBLAJES = { "dubbed": "Doblaje normal", "dubbed-auto": "Doblaje por IA" };

const fichaAudio = (pista) => Object.values(pista).find((x) => x && typeof x.name === "string");
const nombresAudio = () => Array.from(reproductor()?.getAvailableAudioTracks?.() || [], (x) => fichaAudio(x)?.name.trim()).filter(Boolean);

// Escribe al lado de cada idioma si el doblaje es normal o lo ha hecho una IA.
function marcarDoblajes(panel) {
  const doblajes = new Map();
  for (const pista of Array.from(reproductor()?.getAvailableAudioTracks?.() || [])) {
    const ficha = fichaAudio(pista);
    if (ficha) doblajes.set(ficha.name.trim(), DOBLAJES[datosDePista(pista).tipo]);
  }
  for (const nombre of panel.querySelectorAll(".ytp-menuitem-label")) {
    const doblaje = doblajes.get(nombre.textContent.trim());
    if (doblaje) nombre.dataset.ylDoblaje = enYouTube(doblaje);
    else delete nombre.dataset.ylDoblaje;
  }
  return doblajes;
}

/* --- "Más", al final de Subtítulos y de Pista de audio --- */
// Crea la fila (o la quita si no hay nada más que enseñar) y dice si está abierta.
function filaVerMas(panel, lista, hay) {
  let mas = lista.querySelector(".yl-ver-mas");
  if (!hay) {
    if (mas) mas.remove();
    return false;
  }
  const abierta = !!panel.dataset.ylTodo;
  if (!mas) {
    mas = crear("div", "ytp-menuitem yl-ver-mas");
    mas.setAttribute("role", "menuitemradio"); // como los idiomas, para que quede alineado
    mas.setAttribute("aria-checked", false);
    mas.tabIndex = 0;
    mas.append(crear("div", "ytp-menuitem-label", enYouTube("Más")));
    mas.addEventListener("click", (e) => {
      e.stopPropagation();
      if (panel.dataset.ylTodo) delete panel.dataset.ylTodo;
      else panel.dataset.ylTodo = "1";
      filtrarIdiomas(panel.closest(".ytp-settings-menu"));
    });
    lista.append(mas);
  }
  mas.setAttribute("aria-expanded", abierta);
  return abierta;
}

// Las demás van debajo de "Más", y solo se ven si está abierto.
function ponerDebajo(lista, filas, abierta) {
  const mas = lista.querySelector(".yl-ver-mas");
  for (const fila of filas) {
    fila.classList.toggle("yl-fuera", !abierta);
    if (abierta && !(mas.compareDocumentPosition(fila) & Node.DOCUMENT_POSITION_FOLLOWING)) lista.append(fila);
  }
}

// Orden de los idiomas en los dos menús: el original del vídeo, el tuyo, inglés y los demás.
function puestoIdioma(idioma) {
  const puesto = [idiomaOriginal(), IDIOMA_VIDEO, "en"].indexOf(idioma);
  return puesto < 0 ? 3 : puesto;
}

// En qué idioma está hablado el vídeo: lo dice su audio original o, si solo tiene uno,
// los subtítulos automáticos, que YouTube hace en el idioma que se habla.
function idiomaOriginal() {
  const original = Array.from(reproductor()?.getAvailableAudioTracks?.() || []).map(datosDePista).find((x) => x.tipo === "original");
  const idioma = original?.clave.split(" ")[1];
  if (idioma) return idiomaBase(idioma);
  const pistas = pistasSubs();
  return idiomaDe(pistas.find((x) => x.kind === "asr") || (pistas.length === 1 ? pistas[0] : null));
}

function ordenarFilas(lista, filas, puesto) {
  const ordenadas = [...filas].sort((a, b) => puesto(a) - puesto(b));
  if (ordenadas.some((fila, i) => fila !== filas[i])) lista.prepend(...ordenadas);
}

const estaMarcada = (fila) => fila.getAttribute("aria-checked") === "true";

function ordenarAudio(panel, doblajes) {
  const lista = panel.querySelector(".ytp-panel-menu");
  if (!lista) return;
  const demas = [];
  const originales = Array.from(reproductor()?.getAvailableAudioTracks?.() || []).filter((x) => datosDePista(x).tipo === "original").map((x) => fichaAudio(x)?.name.trim());
  for (const fila of lista.querySelectorAll(".ytp-menuitem:not(.yl-ver-mas)")) {
    const texto = fila.textContent.trim();
    const vale = !!idiomaEscrito(texto) || /original/i.test(texto) || originales.includes(texto) || estaMarcada(fila);
    if (vale) fila.classList.remove("yl-fuera");
    else if (!doblajes.size || doblajes.has(texto)) demas.push(fila);
    else fila.classList.add("yl-fuera"); // el título "Doblaje automático": ya lo dice cada fila
  }
  const abierta = filaVerMas(panel, lista, demas.length > 0);
  const filas = [...lista.children].filter((x) => !demas.includes(x) && !x.matches(".yl-fuera"));
  ordenarFilas(lista, filas, (fila) => {
    if (fila.matches(".yl-ver-mas")) return 9;
    const texto = fila.textContent.trim();
    if (/original/i.test(texto) || originales.includes(texto)) return -1;
    return puestoIdioma(idiomaEscrito(texto)) + (doblajes.get(texto) === DOBLAJES["dubbed-auto"] ? 0.5 : 0); // el de IA, después
  });
  ponerDebajo(lista, demas, abierta);
}

// En el menú principal, el idioma que se está viendo y no el de partida.
function marcarIdiomaSubs(menu) {
  const principal = [...menu.querySelectorAll(".ytp-panel")].find((x) => !x.querySelector(".ytp-panel-title")?.textContent);
  const suya = principal && filasPrincipales(principal).subtitulos;
  for (const fila of menu.querySelectorAll('.ytp-menuitem[aria-haspopup="true"]')) {
    const contenido = fila.querySelector(".ytp-menuitem-content");
    const nombre = fila.querySelector(".ytp-menuitem-label")?.textContent.trim() || "";
    if (!contenido || !(/^subt[ií]t/i.test(nombre) || (!TEXTOS_CONOCIDOS && fila === suya))) continue;
    if (traduccion.modo) contenido.dataset.ylIdioma = nombreIdioma(traduccion.destino);
    else delete contenido.dataset.ylIdioma;
  }
}

function filtrarIdiomas(menu) {
  let alto = 0;
  let ancho = false;
  marcarIdiomaSubs(menu);
  const pistasAudio = nombresAudio();
  const nombresSubs = pistasSubs().map((x) => x.displayName);
  // Lo más alto que lo pone YouTube, para que no se salga del vídeo.
  const tope = Math.max(180, (document.getElementById("movie_player")?.offsetHeight || 0) - 162);
  const paneles = [...menu.querySelectorAll(".ytp-panel")];
  const altos = new Map(); // los que mide el script
  for (const panel of paneles) {
    const titulo = panel.querySelector(".ytp-panel-title")?.textContent || "";
    // En otros idiomas el título no se reconoce, pero sí las filas que hay debajo.
    const filas = titulo ? [...panel.querySelectorAll(".ytp-menuitem-label")].map((x) => x.textContent.trim()) : [];
    const esAudio = /pista de audio|audio track/i.test(titulo) || (pistasAudio.length > 1 && pistasAudio.every((x) => filas.includes(x)));
    const doblajes = esAudio && marcarDoblajes(panel);
    const audio = activa("idiomas-audio") && esAudio;
    const traducir = activa("idiomas-subs") && /traduc|translat/i.test(titulo);
    const subs = (/subt[ií]t/i.test(titulo) && !/traduc|translat/i.test(titulo)) || (!esAudio && filas.some((x) => nombresSubs.includes(x)));
    if (subs) panel.dataset.ylSubs = "1";
    else delete panel.dataset.ylSubs;
    if (subs) ordenarSubs(panel);
    if (audio) ordenarAudio(panel, doblajes);
    const principal = activa("engranaje") && !titulo && limpiarEngranaje(panel);
    panel.classList.toggle("yl-corto", audio || traducir || subs || principal);
    panel.classList.toggle("yl-largo", (audio || subs) && !!panel.dataset.ylTodo);
    if (!audio && !traducir && !subs && !principal) continue;
    if (audio || subs) ancho = panel === paneles.at(-1);
    if (traducir) {
      for (const opcion of panel.querySelectorAll(".ytp-menuitem")) opcion.classList.toggle("yl-fuera", !idiomaEscrito(opcion.textContent));
    }
    const lista = panel.querySelector(".ytp-panel-menu");
    if (!lista) continue;
    alto = Math.min(lista.offsetTop + lista.offsetHeight + 8, tope);
    panel.style.setProperty("--yl-alto", alto + "px");
    altos.set(panel, alto);
  }
  if (alto) menu.style.setProperty("--yl-alto", alto + "px");
  menu.classList.toggle("yl-corto", alto > 0);
  menu.classList.toggle("yl-ancho", ancho);
  cambiarApartado(menu, paneles, altos, ancho);
}

// Mientras se pasa de un apartado a otro hay dos a la vez, y el nuevo es el último. El
// menú va desde el tamaño que tenía hasta el del nuevo.
let medidaMenu = null; // tamaño justo antes de pulsar
let panelEntrando = null;

function cambiarApartado(menu, paneles, altos, ancho) {
  const entra = paneles.length > 1 ? paneles.at(-1) : null;
  for (const panel of paneles) panel.classList.toggle("yl-entra", panel === entra);
  if (!entra) {
    panelEntrando = null;
    menu.classList.remove("yl-cambio", "yl-moviendo");
    return;
  }
  const poner = (alto, anchura) => {
    menu.style.setProperty("--yl-alto", alto + "px");
    menu.style.setProperty("--yl-anchura", anchura + "px");
  };
  menu.classList.add("yl-corto", "yl-cambio");
  if (panelEntrando !== entra) {
    panelEntrando = entra;
    menu.classList.remove("yl-moviendo");
    if (medidaMenu) poner(medidaMenu.alto, medidaMenu.ancho);
    void menu.offsetHeight; // que el navegador tome este tamaño como punto de partida
    menu.classList.add("yl-moviendo");
  }
  poner(altos.get(entra) || parseFloat(entra.style.height) || entra.offsetHeight,
    Math.max(parseFloat(entra.style.width) || entra.offsetWidth, ancho && altos.has(entra) ? 330 : 0));
}

// Antes de cambiar de panel se quita la altura forzada, para que el
// reproductor mida bien el siguiente; después se vuelve a aplicar.
function soltarAltura(e) {
  const abierto = dentroDe(e, ".ytp-settings-menu");
  if (abierto?.offsetHeight) medidaMenu = { alto: abierto.offsetHeight, ancho: abierto.offsetWidth };
  const menu = dentroDe(e, ".ytp-settings-menu.yl-corto");
  if (!menu || dentroDe(e, ".yl-ver-mas")) return;
  for (const el of [menu, ...menu.querySelectorAll(".yl-corto")]) el.classList.remove("yl-corto");
  setTimeout(() => filtrarIdiomas(menu), 350);
}

function vigilarMenus(e) {
  // Cada vez que se abre el menú, "Más" empieza cerrado.
  if (e.type === "click" && !dentroDe(e, ".yl-ver-mas")) {
    for (const panel of document.querySelectorAll(".ytp-panel[data-yl-todo]")) delete panel.dataset.ylTodo;
  }
  for (const menu of document.querySelectorAll(".ytp-settings-menu:not(.ytpa-ambientlight-settings-menu)")) {
    setTimeout(() => { if (menu.offsetHeight) filtrarIdiomas(menu); }, 50);
    vigilar(menu, () => filtrarIdiomas(menu));
  }
}

/* ---------- Subtítulos: tu idioma o inglés, traducidos si faltan ---------- */
// En el menú quedan Desactivados, tu idioma e Inglés, y los demás idiomas en "Más".
// El que falte se traduce:
// primero con el traductor de YouTube y, si no puede (en los directos no deja) o
// falla, con el de Google, según van saliendo los subtítulos.
const nombreIdioma = (codigo) => nombreEn(TU_IDIOMA, "language", codigo);
const IDIOMAS_SUBS = { [IDIOMA_VIDEO]: nombreIdioma(IDIOMA_VIDEO), en: nombreIdioma("en") };

let idiomaSubs = GM_getValue("idiomaSubs", IDIOMA_VIDEO); // el último que has elegido
if (!IDIOMAS_SUBS[idiomaSubs]) idiomaSubs = IDIOMA_VIDEO;
let subsAplicados = null; // vídeo en el que ya se ha puesto tu idioma
const traduccion = { destino: null, origen: null, modo: null, desde: 0, intentos: 0 };

const idiomaDe = (pista) => idiomaBase(pista?.languageCode || "");

function pistasSubs() {
  return Array.from(reproductor()?.getOption?.("captions", "tracklist", paraYouTube({ includeAsr: true })) || []);
}

// Mejor los subtítulos escritos a mano que los automáticos.
function mejorPista(pistas, idioma) {
  const suyas = pistas.filter((x) => idiomaDe(x) === idioma);
  return suyas.find((x) => x.kind !== "asr") || suyas[0];
}

function ponerPista(pista, destino) {
  const copia = JSON.parse(JSON.stringify(pista));
  delete copia.translationLanguage;
  if (destino) copia.translationLanguage = { languageCode: destino, languageName: nombreIdioma(destino) };
  reproductor().setOption("captions", "track", paraYouTube(copia));
}

function dejarDeTraducir() {
  pararTraductor();
  Object.assign(traduccion, { destino: null, origen: null, modo: null });
}

function usarTraductor() {
  traduccion.modo = "propio";
  ponerPista(traduccion.origen);
  arrancarTraductor(idiomaDe(traduccion.origen), traduccion.destino);
}

function ponerSubs(idioma) {
  const pistas = pistasSubs();
  if (!pistas.length) return;
  subsAplicados = videoActual();
  dejarDeTraducir();
  const directa = mejorPista(pistas, idioma);
  if (directa) {
    const actual = reproductor().getOption("captions", "track");
    if (idiomaDe(actual) !== idioma || actual.translationLanguage) ponerPista(directa);
    return;
  }
  const origen = (idioma !== "en" && mejorPista(pistas, "en")) || mejorPista(pistas, IDIOMA_VIDEO) || pistas[0];
  Object.assign(traduccion, { destino: idioma, origen: JSON.parse(JSON.stringify(origen)), modo: "youtube", desde: Date.now(), intentos: 1 });
  if (origen.is_translateable) ponerPista(origen, idioma);
  else usarTraductor();
}

function recordarIdiomaSubs(idioma) {
  idiomaSubs = idioma;
  GM_setValue("idiomaSubs", idioma);
}

// YouTube deja encendidos los subtítulos de un vídeo a otro. Aquí cada vídeo empieza
// sin ellos, hasta que los enciendes tú. Al recargar se quedan como estaban.
let subsRevisados = alRecargar && enVideo() ? videoActual() : null;
let repasosSubs = 0;

function apagarSubsAlEntrar(encendidos) {
  if (subsRevisados !== videoActual()) {
    subsRevisados = videoActual();
    repasosSubs = 40; // unos 12 segundos: YouTube a veces los pone un poco tarde
  }
  if (repasosSubs <= 0) return false;
  repasosSubs--;
  if (!encendidos || !activa("subs-apagados")) return false;
  const boton = document.querySelector("#movie_player .ytp-subtitles-button");
  const quedan = repasosSubs;
  if (boton && boton.getAttribute("aria-pressed") === "true") boton.click();
  else reproductor().setOption("captions", "track", paraYouTube({}));
  repasosSubs = quedan; // este clic lo da el script, no tú
  return true;
}

// En cuanto tocas algo que puede encenderlos, mandas tú.
function alTocarSubs(e) {
  const tecla = e.type === "keydown";
  if (tecla ? e.key?.toLowerCase() !== "c" || e.ctrlKey || e.metaKey || e.altKey : !dentroDe(e, ".ytp-settings-menu, .ytp-contextmenu, .ytp-subtitles-button")) return;
  subsRevisados = videoActual();
  repasosSubs = 0;
}

// Con los subtítulos encendidos, pone tu idioma y vigila que la traducción siga puesta.
function cuidarSubs() {
  const rep = reproductor();
  if (!rep || !rep.getOption) return;
  if (rep.classList.contains("ad-showing") || rep.getVideoData?.()?.video_id !== videoActual()) return;
  const actual = rep.getOption("captions", "track");
  if (apagarSubsAlEntrar(!!actual?.languageCode)) return;
  if (!activa("subs-traducidos")) {
    if (traduccion.modo) dejarDeTraducir();
    return;
  }
  if (!actual || !actual.languageCode) {
    subsAplicados = null; // apagados: al volver a encenderlos se pone tu idioma
    if (traduccion.modo) dejarDeTraducir();
    return;
  }
  if (subsAplicados !== videoActual()) return ponerSubs(idiomaSubs);
  const puesta = actual.translationLanguage?.languageCode;
  if (traduccion.modo === "propio" && puesta) ponerPista(traduccion.origen);
  if (traduccion.modo !== "youtube" || puesta === traduccion.destino || Date.now() - traduccion.desde < 2000) return;
  if (traduccion.intentos++ > 1) return usarTraductor();
  traduccion.desde = Date.now();
  ponerPista(traduccion.origen, traduccion.destino);
}

// Si YouTube rechaza la traducción o la devuelve vacía, la hace el script.
function alPedirTraduccion(lista) {
  for (const x of lista.getEntries()) {
    if (traduccion.modo !== "youtube" || !x.name.includes("/timedtext") || !x.name.includes("tlang=" + traduccion.destino)) continue;
    if (x.responseStatus >= 400 || (x.responseStatus >= 200 && !x.decodedBodySize)) usarTraductor();
  }
}

/* --- El menú --- */
function filaTraducida(idioma, nota) {
  const fila = crear("div", "ytp-menuitem yl-traducido");
  fila.setAttribute("role", "menuitemradio");
  fila.tabIndex = 0;
  fila.dataset.idioma = idioma;
  const nombre = crear("div", "ytp-menuitem-label", nombreIdioma(idioma));
  if (nota) nombre.dataset.ylNota = nota;
  fila.append(nombre);
  fila.addEventListener("click", (e) => {
    e.stopPropagation();
    // Los de "Más" valen para este vídeo; el que se recuerda es el tuyo o inglés.
    if (IDIOMAS_SUBS[idioma]) recordarIdiomaSubs(idioma);
    ponerSubs(idioma);
    document.querySelector("#movie_player .ytp-settings-button")?.click(); // cierra el menú
  });
  return fila;
}

function ordenarSubs(panel) {
  const lista = panel.querySelector(".ytp-panel-menu");
  if (!lista) return;
  const pistas = pistasSubs();
  const traducir = activa("subs-traducidos") && pistas.length > 0;
  const filtrar = activa("idiomas-subs");
  const suyas = [...lista.children].filter((x) => !x.matches(".yl-traducido, .yl-ver-mas, .yl-titulo"));
  // "Desactivados" es la primera que pone YouTube. Se marca, porque luego se mueve.
  const apagar = suyas.find((x) => x.dataset.ylApagar) || suyas[0];
  if (apagar) apagar.dataset.ylApagar = "1";
  const original = idiomaOriginal();
  const vistas = new Set(); // no repetir el mismo nombre
  const demas = [];
  for (const fila of suyas) {
    if (traduccion.modo && fila !== apagar) fila.setAttribute("aria-checked", false);
    const texto = fila.textContent.trim();
    const pista = pistas.find((x) => x.displayName === texto);
    const idioma = idiomaDe(pista);
    let vale = fila === apagar || !filtrar;
    if (pista) {
      const buena = (!!IDIOMAS_SUBS[idioma] || idioma === original) && (pista.kind !== "asr" || mejorPista(pistas, idioma).kind === "asr");
      vale = !filtrar || (!vistas.has(texto) && (buena || estaMarcada(fila)));
      if (!vale && !vistas.has(texto)) demas.push(fila);
      vistas.add(texto);
    } else if (fila !== apagar && filtrar) vale = !traducir; // "Traducir automáticamente" e "Inglés >> Español"
    fila.classList.toggle("yl-fuera", !vale);
  }

  // Tu idioma, inglés y, si has elegido otro en "Más", también ese.
  const arriba = Object.keys(IDIOMAS_SUBS).filter((idioma) => !mejorPista(pistas, idioma));
  if (traduccion.destino && !arriba.includes(traduccion.destino)) arriba.push(traduccion.destino);
  for (const fila of lista.querySelectorAll(".yl-traducido:not(.yl-extra)")) {
    if (!traducir || !arriba.includes(fila.dataset.idioma)) fila.remove();
  }
  for (const idioma of traducir ? arriba : []) {
    let fila = lista.querySelector(`.yl-traducido:not(.yl-extra)[data-idioma="${idioma}"]`);
    if (!fila) {
      fila = filaTraducida(idioma, enYouTube("Traducido automáticamente"));
      const mas = lista.querySelector(".yl-ver-mas");
      const ultima = [...lista.children].filter((x) => !x.matches(".yl-fuera")).pop();
      if (mas) mas.before(fila);
      else if (ultima) ultima.after(fila);
      else lista.append(fila);
    }
    fila.setAttribute("aria-checked", traduccion.destino === idioma);
  }

  const abierta = filaVerMas(panel, lista, traducir || demas.length > 0);
  if (filtrar) colocarSubs(lista, pistas, demas, apagar);
  if (lista.querySelector(".yl-ver-mas")) ponerDebajo(lista, demas, abierta);
  ponerTraducibles(lista, pistas, traducir && abierta);
}

// Los idiomas, después Desactivados y, al final, "Más".
function colocarSubs(lista, pistas, demas, apagar) {
  const filas = [...lista.children].filter((x) => !demas.includes(x) && !x.matches(".yl-fuera, .yl-extra, .yl-titulo"));
  ordenarFilas(lista, filas, (fila) => {
    if (fila === apagar) return 7;
    if (fila.matches(".yl-ver-mas")) return 9;
    if (fila.matches(".yl-traducido")) return puestoIdioma(fila.dataset.idioma);
    const pista = pistas.find((x) => x.displayName === fila.textContent.trim());
    return pista ? puestoIdioma(idiomaDe(pista)) : 8;
  });
}

// Todos los idiomas a los que se puede traducir, por orden alfabético.
function ponerTraducibles(lista, pistas, abierta) {
  const puestas = lista.querySelectorAll(".yl-extra, .yl-titulo");
  if (!abierta || puestas.length) {
    if (!abierta) for (const fila of puestas) fila.remove();
    return;
  }
  const deYouTube = Array.from(reproductor().getOption("captions", "translationLanguages") || [], (x) => x.languageCode);
  const titulo = crear("div", "ytp-menuitem yl-titulo");
  titulo.setAttribute("role", "menuitemradio");
  titulo.append(crear("div", "ytp-menuitem-label", enYouTube("Traducidos automáticamente")));
  const filas = (deYouTube.length ? deYouTube : ["es", ...OTROS_IDIOMAS])
    .filter((codigo) => !IDIOMAS_SUBS[codigo] && !mejorPista(pistas, idiomaBase(codigo)))
    .map((codigo) => [codigo, nombreIdioma(codigo)])
    .sort((a, b) => a[1].localeCompare(b[1], TU_IDIOMA))
    .map(([codigo]) => {
      const fila = filaTraducida(codigo);
      fila.classList.add("yl-extra");
      fila.setAttribute("aria-checked", traduccion.destino === codigo);
      return fila;
    });
  lista.append(titulo, ...filas);
}

// Al elegir una fila de YouTube, se recuerda el idioma y se deja de traducir.
function alElegirSubs(e) {
  const fila = dentroDe(e, ".ytp-settings-menu .ytp-menuitem");
  const titulo = fila?.closest(".ytp-panel")?.querySelector(".ytp-panel-title")?.textContent || "";
  if (!fila || fila.matches(".yl-traducido, .yl-ver-mas, .yl-titulo") || !(/subt[ií]t|traduc|translat/i.test(titulo) || fila.closest("[data-yl-subs]"))) return;
  const idioma = idiomaDe(pistasSubs().find((x) => x.displayName === fila.textContent.trim()));
  if (IDIOMAS_SUBS[idioma]) recordarIdiomaSubs(idioma);
  dejarDeTraducir();
  subsAplicados = videoActual();
}

/* --- Traducir según van saliendo --- */
let traductor = null;

const sinEspacios = (x) => x.replace(/\s+/g, "");

// Posición de "texto" tras contar n letras, sin contar los espacios.
function posicionTras(texto, n) {
  let i = 0;
  while (n > 0 && i < texto.length) if (/\S/.test(texto[i++])) n--;
  return i;
}

function letrasIguales(a, b) {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  return n;
}

// Los subtítulos crecen letra a letra y van perdiendo líneas por arriba. Con cada
// cambio se rehace el texto seguido, sin repetir lo que ya estaba.
function unirTexto(t, visto) {
  const antes = sinEspacios(t.visto);
  const ahora = sinEspacios(visto);
  const todo = sinEspacios(t.texto);
  const iguales = letrasIguales(antes, ahora);
  if (!iguales || iguales < Math.min(antes.length, ahora.length) - 12) {
    let inicio = todo.length;
    for (let i = Math.max(0, todo.length - ahora.length - 12); i < todo.length - 3; i++) {
      const n = letrasIguales(todo.slice(i), ahora);
      if (n >= 4 && n >= Math.min(todo.length - i, ahora.length) - 12) {
        inicio = i;
        break;
      }
    }
    t.inicio = inicio;
  }
  t.visto = visto;
  t.texto = (t.texto.slice(0, posicionTras(t.texto, t.inicio)) + " " + visto).trim();
}

// Separa las frases ya terminadas de la que se está diciendo.
function cortarFrases(t) {
  const frases = [];
  let resto = t.texto.slice(posicionTras(t.texto, t.cortado)).trim();
  for (;;) {
    let fin = resto.match(/^.{12,}?[.?!…]+["»)]*(?=\s+\S.{13})/)?.[0].length || 0;
    if (!fin && resto.length > 170) fin = resto.lastIndexOf(" ", 120);
    if (fin <= 0) break;
    const frase = resto.slice(0, fin);
    frases.push(frase.trim());
    t.cortado += sinEspacios(frase).length;
    resto = resto.slice(fin).trim();
  }
  return { frases, resto };
}

async function traducirFrases(frases, de, a) {
  const deGoogle = (codigo) => ({ "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" }[codigo] || codigo);
  const pregunta = new URLSearchParams({ client: "dict-chrome-ex", sl: deGoogle(de), tl: deGoogle(a) });
  for (const frase of frases) pregunta.append("q", frase);
  const respuesta = await fetch("https://clients5.google.com/translate_a/t?" + pregunta);
  if (!respuesta.ok) throw new Error("sin traducción");
  return respuesta.json();
}

function vaciarTraductor(t) {
  Object.assign(t, { texto: "", visto: "", inicio: 0, cortado: 0, frases: [], hecha: "", parcial: "", pedido: "" });
  t.vez = (t.vez || 0) + 1; // lo que se haya pedido antes ya no sirve
  t.cuadro.textContent = "";
}

// Se mueven con el ratón, como los de YouTube. El sitio se guarda en proporción al
// vídeo, para que valga con cualquier tamaño: x es el centro; y, el borde de abajo.
let sitioSubs = GM_getValue("sitioSubs", null);

function colocarCuadro(cuadro, caja, sitio) {
  const medio = cuadro.offsetWidth / 2 / (caja.offsetWidth || 1);
  const alto = cuadro.offsetHeight / (caja.offsetHeight || 1);
  // Sin salirse nunca del vídeo.
  const x = Math.min(Math.max(sitio.x, medio), Math.max(1 - medio, medio));
  const y = Math.min(Math.max(sitio.y, 0), Math.max(1 - alto, 0));
  cuadro.style.left = x * 100 + "%";
  cuadro.style.bottom = y * 100 + "%";
  return { x, y };
}

function hacerMovible(cuadro) {
  let inicio = null; // dónde estaban el ratón y los subtítulos al pulsar
  let movido = false;
  const parar = (e) => { e.preventDefault(); e.stopPropagation(); };
  cuadro.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    parar(e);
    const caja = cuadro.parentElement.getBoundingClientRect();
    const suyo = cuadro.getBoundingClientRect();
    inicio = { ratonX: e.clientX, ratonY: e.clientY, caja, x: suyo.left + suyo.width / 2 - caja.left, y: caja.bottom - suyo.bottom };
    movido = false;
    cuadro.setPointerCapture?.(e.pointerId);
  });
  cuadro.addEventListener("pointermove", (e) => {
    if (!inicio) return;
    const dx = e.clientX - inicio.ratonX;
    const dy = e.clientY - inicio.ratonY;
    if (!movido && Math.hypot(dx, dy) < 4) return; // un clic con algo de temblor
    movido = true;
    sitioSubs = colocarCuadro(cuadro, cuadro.parentElement, { x: (inicio.x + dx) / inicio.caja.width, y: (inicio.y - dy) / inicio.caja.height });
  });
  for (const fin of ["pointerup", "pointercancel"]) {
    cuadro.addEventListener(fin, () => {
      if (inicio && movido) GM_setValue("sitioSubs", sitioSubs);
      inicio = null;
    });
  }
  cuadro.addEventListener("mousedown", parar);
  cuadro.addEventListener("click", (e) => {
    parar(e);
    if (!movido) document.querySelector("#movie_player video")?.click(); // pausa, como en el resto del vídeo
  });
  // Con doble clic vuelven a su sitio.
  cuadro.addEventListener("dblclick", (e) => {
    parar(e);
    sitioSubs = null;
    GM_setValue("sitioSubs", null);
    cuadro.style.left = "";
  });
}

function pasoTraductor(t) {
  const caja = document.getElementById("movie_player");
  if (!caja || document.visibilityState === "hidden") return;
  const ahora = Date.now();
  const parado = caja.classList.contains("ad-showing") || ahora < t.pausa;
  caja.classList.toggle("yl-traduciendo", !parado);
  if (t.cuadro.parentElement !== caja) caja.append(t.cuadro);
  if (parado) return;

  const tiempo = caja.querySelector("video")?.currentTime || 0;
  if (Math.abs(tiempo - t.tiempo) > 4) vaciarTraductor(t); // has saltado a otro momento
  t.tiempo = tiempo;

  const visto = [...caja.querySelectorAll(".caption-window .caption-visual-line")].map((x) => x.textContent.trim()).filter(Boolean).join(" ");
  if (visto) {
    t.vacio = 0;
    if (visto !== t.visto) unirTexto(t, visto);
    // Mismo tamaño y misma altura que los de YouTube.
    const letra = caja.querySelector(".ytp-caption-segment");
    const ventana = caja.querySelector(".caption-window").getBoundingClientRect();
    t.cuadro.style.fontSize = getComputedStyle(letra).fontSize;
    if (sitioSubs) colocarCuadro(t.cuadro, caja, sitioSubs);
    else t.cuadro.style.bottom = Math.max(8, caja.getBoundingClientRect().bottom - ventana.bottom) + "px";
  } else if (t.texto) {
    t.vacio ||= ahora;
    if (ahora - t.vacio > 2500) vaciarTraductor(t);
  }

  if (t.ocupado || ahora - t.ultima < 1500) return;
  const { frases, resto } = cortarFrases(t);
  t.frases.push(...frases);
  const lista = [...t.frases, resto].filter(Boolean);
  const pedido = lista.join("\n");
  if (!pedido || pedido === t.pedido) return;
  const { vez } = t;
  const cuantas = t.frases.length;
  Object.assign(t, { ocupado: true, ultima: ahora, pedido });
  traducirFrases(lista, t.de, t.a).then((lineas) => {
    t.fallos = 0;
    if (vez !== t.vez) return;
    if (cuantas) t.hecha = lineas.slice(0, cuantas).slice(-2).join(" ");
    t.frases.splice(0, cuantas);
    t.parcial = lineas.slice(cuantas).join(" ");
    t.cuadro.replaceChildren(crear("span", "", [t.hecha, t.parcial].filter(Boolean).join(" ")));
  }).catch(() => {
    t.pedido = "";
    // Si el traductor no responde, se ven los originales y se prueba más tarde.
    if (++t.fallos >= 3) Object.assign(t, { fallos: 0, pausa: Date.now() + 30000 });
  }).finally(() => { t.ocupado = false; });
}

function arrancarTraductor(de, a) {
  pararTraductor();
  const t = { de, a, cuadro: crear("div", "yl-subs"), ultima: 0, pausa: 0, fallos: 0, vacio: 0, tiempo: 0, ocupado: false };
  vaciarTraductor(t);
  hacerMovible(t.cuadro);
  t.tarea = setInterval(() => pasoTraductor(t), 200);
  traductor = t;
}

function pararTraductor() {
  if (!traductor) return;
  clearInterval(traductor.tarea);
  traductor.vez++;
  traductor.cuadro.remove();
  document.getElementById("movie_player")?.classList.remove("yl-traduciendo");
  traductor = null;
}

/* ---------- Clic derecho en el vídeo ---------- */
function opcionMenu(texto, trazo, marcada, alElegir) {
  const opcion = crear("div", "ytp-menuitem yl-opcion");
  const dibujo = crear("div", "ytp-menuitem-icon");
  const contenido = crear("div", "ytp-menuitem-content");
  opcion.setAttribute("role", marcada === null ? "menuitem" : "menuitemcheckbox");
  if (marcada !== null) {
    opcion.setAttribute("aria-checked", marcada);
    contenido.append(crear("div", "ytp-menuitem-toggle-checkbox"));
  }
  opcion.tabIndex = 0;
  dibujo.append(icono(TRAZOS[trazo]));
  opcion.append(dibujo, crear("div", "ytp-menuitem-label", texto), contenido);
  opcion.addEventListener("click", (e) => {
    e.stopPropagation();
    document.body.click(); // cierra el menú
    setTimeout(alElegir, 150);
  });
  return opcion;
}

function completarMenu(menu) {
  const lista = [...menu.querySelectorAll(".ytp-panel-menu")].pop();
  if (!lista || lista.querySelector(".yl-opcion")) return;
  const nuevas = [];
  const auto = activa("auto-derecho") && document.querySelector("#movie_player .ytp-autonav-toggle-button");
  if (auto) {
    const encendida = () => auto.getAttribute("aria-checked") === "true";
    nuevas.push(opcionMenu(enYouTube("Reproducción automática"), "reproducir", encendida(), () => {
      const antes = encendida();
      auto.click();
      guardar({ autoplay: antes }); // recuerda la elección para los demás vídeos
    }));
  }
  const subs = activa("subs-derecho") && document.querySelector("#movie_player .ytp-subtitles-button");
  const respuesta = subs && reproductor().getPlayerResponse();
  if (subs && respuesta && respuesta.captions) {
    nuevas.push(opcionMenu(enYouTube("Subtítulos"), "subtitulos", subs.getAttribute("aria-pressed") === "true", () => subs.click()));
  }
  const cine = activa("cine-derecho") && !document.fullscreenElement && document.querySelector("#movie_player .ytp-size-button");
  if (cine) {
    const puesto = !!document.querySelector("ytd-watch-flexy[theater]");
    nuevas.push(opcionMenu(enYouTube("Modo cine"), "cine", puesto, () => cine.click()));
  }
  const luz = activa("luz-derecho") && document.querySelector("#movie_player .ytp-ambientlight-settings-button");
  if (luz) nuevas.push(opcionMenu(enYouTube("Luz ambiental"), "luz", null, () => luz.click()));
  const notas = activa("notas-derecho") && filaAnotaciones();
  if (notas) {
    const nombre = notas.querySelector(".ytp-menuitem-label").textContent.trim(); // ya viene en tu idioma
    nuevas.push(opcionMenu(nombre, "anotaciones", notas.getAttribute("aria-checked") === "true", () => filaAnotaciones()?.click()));
  }
  if (!nuevas.length) return;
  // Primero Bucle, después Copiar URL del vídeo y luego todo lo demás.
  const buscar = (patron) => [...lista.children].find((x) => patron.test(x.textContent.trim()));
  const primeras = [buscar(/^(bucle|loop)$/i), buscar(/^(copiar (la )?url del v[ií]deo|copy video url)$/i)].filter(Boolean);
  if (!primeras.length && lista.firstElementChild) primeras.push(lista.firstElementChild); // en otros idiomas, Bucle es la primera
  lista.prepend(...primeras, ...nuevas);

  const estilo = getComputedStyle(lista);
  let alto = (parseFloat(estilo.paddingTop) || 0) + (parseFloat(estilo.paddingBottom) || 0);
  for (const hija of lista.children) alto += hija.offsetHeight;
  menu.style.setProperty("--yl-alto", alto + "px");
  menu.classList.add("yl-alto");
  const sobra = menu.getBoundingClientRect().bottom - innerHeight + 8;
  if (sobra > 0) menu.style.top = Math.max(8, parseFloat(menu.style.top) - sobra) + "px";
}

// YouTube no crea las filas del engranaje hasta abrirlo. Se abre y se cierra en el
// mismo instante, así que no llega a verse.
function prepararEngranaje() {
  if (!activa("notas-derecho") || document.querySelector("#movie_player .ytp-settings-menu .ytp-menuitem")) return;
  const boton = document.querySelector("#movie_player .ytp-settings-button");
  boton?.click();
  boton?.click();
}

function alMenuDerecho(e) {
  if (!dentroDe(e, "#movie_player")) return;
  prepararEngranaje();
  for (const menu of document.querySelectorAll(".ytp-contextmenu")) {
    menu.classList.remove("yl-alto");
    menu.querySelectorAll(".yl-opcion").forEach((x) => x.remove());
  }
  // El reproductor rehace el menú al abrirlo, por eso se repasa un rato.
  esperar(() => {
    const menu = [...document.querySelectorAll(".ytp-contextmenu")].find((x) => x.offsetHeight);
    if (menu) completarMenu(menu);
    return false;
  }, 20);
}

/* ---------- Rueda sobre el altavoz ---------- */
// A pantalla completa, bajar con la rueda sube los controles y una rejilla de vídeos.
// Los menús del reproductor sí se pueden desplazar, y Ctrl + rueda sigue siendo el zoom.
function frenarCompleta(e) {
  if (!document.fullscreenElement || !activa("sin-bajar-completa") || e.ctrlKey) return;
  if (e.type === "keydown" ? !/^Page(Up|Down)$/.test(e.key) : !dentroDe(e, "ytd-player, #movie_player") || dentroDe(e, ".ytp-popup, .ytp-settings-menu, .ytp-contextmenu")) return;
  if (e.type === "keydown" && dentroDe(e, "input, textarea, [contenteditable]")) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

// Pulsa los botones "+" y "-" del panel de velocidad, de 0,05 en 0,05, sin pasar de los
// límites de su barra.
let ultimaVelocidad = 0;

function ruedaVelocidad(e) {
  const panel = e.deltaY && activa("rueda-velocidad") && dentroDe(e, "#movie_player .ytp-variable-speed-panel-content");
  if (!panel) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (Date.now() - ultimaVelocidad < 30) return; // los touchpads mandan muchísimos avisos
  ultimaVelocidad = Date.now();
  const barra = panel.querySelector("input.ytp-speedslider");
  const [menos, mas] = panel.querySelectorAll(".ytp-variable-speed-panel-increment-button");
  if (!barra || !mas) return;
  const subir = e.deltaY < 0;
  const actual = reproductor().getPlaybackRate?.() ?? Number(barra.value);
  if (subir ? actual < Number(barra.max) - 0.001 : actual > Number(barra.min) + 0.001) (subir ? mas : menos).click();
}

function ruedaVolumen(e) {
  if (!e.deltaY || !dentroDe(e, "#movie_player .ytp-mute-button") || !activa("rueda-volumen")) return;
  const rep = reproductor();
  if (!rep.setVolume) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  const subir = e.deltaY < 0;
  const actual = rep.isMuted() ? 0 : rep.getVolume();
  const volumen = Math.max(0, Math.min(100, actual + (subir ? 5 : -5)));
  if (subir && rep.isMuted()) rep.unMute();
  rep.setVolume(volumen);
  // Se guarda como lo hace YouTube, para el próximo vídeo.
  const ahora = Date.now();
  const valor = JSON.stringify({ data: JSON.stringify({ volume: volumen, muted: rep.isMuted() }), expiration: ahora + 2592e6, creation: ahora });
  try {
    localStorage.setItem("yt-player-volume", valor);
    sessionStorage.setItem("yt-player-volume", valor);
  } catch { /* sin almacenamiento, el volumen vale solo para esta página */ }
}

/* ---------- Adelantar y retroceder ---------- */
// YouTube escribe "+20" en una etiqueta de la barra y la borra al terminar.
// Se lee de ahí y se enseña en grande a un lado del vídeo.
let tareaSalto = null;
// YouTube suma y resta en una sola cuenta (+15, +10, +5, 0, -5). Aquí se mira
// cuánto cambia cada vez, para empezar de cero al cambiar de sentido.
let cuentaYT = 0;
let sentido = 0;
let suma = 0;

function vigilarSalto() {
  const etiqueta = document.querySelector("#movie_player .ytp-unified-seek-text");
  if (etiqueta) vigilar(etiqueta, () => mostrarSalto(etiqueta));
}

function mostrarSalto(etiqueta) {
  const caja = etiqueta.closest("#movie_player");
  const leido = activa("salto-clasico") && etiqueta.textContent.trim().match(/^([+\u2212-]?)\s*(\d+)$/);
  if (!caja) return;
  caja.classList.toggle("yl-saltando", !!leido);
  if (!leido) {
    cuentaYT = sentido = suma = 0;
    return;
  }
  const cuenta = leido[1] === "" || leido[1] === "+" ? Number(leido[2]) : -Number(leido[2]);
  const paso = cuenta - cuentaYT;
  cuentaYT = cuenta;
  if (!paso) return;
  suma = Math.sign(paso) === sentido ? suma + Math.abs(paso) : Math.abs(paso);
  sentido = Math.sign(paso);
  let aviso = caja.querySelector(".yl-gran-salto");
  if (!aviso) {
    aviso = crear("div", "yl-gran-salto");
    const flechas = crear("div", "yl-flechas");
    flechas.append(crear("i"), crear("i"));
    aviso.append(flechas, crear("span"));
    caja.append(aviso);
  }
  aviso.classList.toggle("yl-atras", sentido < 0);
  aviso.lastChild.textContent = suma + " " + enYouTube(suma === 1 ? "segundo" : "segundos");
  aviso.classList.add("yl-visible");
  clearTimeout(tareaSalto);
  tareaSalto = setTimeout(() => aviso.classList.remove("yl-visible"), 900);
}

/* ---------- Sin interrupciones ---------- */
// YouTube cuenta el tiempo sin actividad, avisa y pausa. Aquí se le indica cada
// poco que sigues ahí, así que no llega a avisar.
function seguirAhi() {
  if (!activa("sin-interrupciones")) return;
  const pagina = typeof unsafeWindow === "undefined" ? real(window) : unsafeWindow;
  pagina._lact = Date.now();
  const flexy = real(document.querySelector("ytd-watch-flexy"));
  if (!flexy) return;
  const vigilante = flexy.youThereManager_ || (flexy.polymerController && flexy.polymerController.youThereManager_);
  try {
    if (vigilante) vigilante.onUserActivity();
  } catch { /* si YouTube lo cambia, queda la red de seguridad de abajo */ }
}

// Red de seguridad: si el aviso sale igualmente, se acepta y el vídeo sigue.
const AVISO = /sigues ah[ií]|seguir vi[eé]ndo|se ha interrumpido|se interrumpir[aá]|se ha pausado|still (there|watching)|continue watching|will pause soon/i;

function quitarAviso() {
  if (!activa("sin-interrupciones") || !enVideo()) return;
  for (const aviso of document.querySelectorAll("ytd-popup-container :is(yt-confirm-dialog-renderer, yt-notification-action-renderer, tp-yt-paper-toast)")) {
    if (!aviso.offsetHeight || !AVISO.test(aviso.textContent)) continue;
    seguirAhi();
    const boton = aviso.querySelector("#confirm-button button, #action-button button") || aviso.querySelector("#confirm-button");
    if (boton) boton.click();
    const caja = aviso.closest("tp-yt-paper-dialog, tp-yt-paper-toast");
    if (caja && real(caja).close) real(caja).close();
    const rep = reproductor();
    if (rep && rep.getPlayerState && rep.getPlayerState() === 2) rep.playVideo();
  }
}

/* ---------- Aviso "¿El vídeo se interrumpe?" ---------- */
// YouTube lo saca cuando un vídeo se queda un momento cargando. Los demás avisos
// (guardado en una lista, enlace copiado...) usan el mismo sitio y siguen saliendo.
const AVISO_CARGA = /se interrumpe\?|interrupciones\?|interruptions\?/i;

function vigilarAvisos() {
  for (const caja of document.querySelectorAll("snackbar-container, ytd-popup-container tp-yt-paper-toast")) {
    vigilar(caja, () => {
      const fuera = activa("sin-interrupciones") && AVISO_CARGA.test(caja.textContent);
      caja.classList.toggle("yl-aviso-fuera", fuera);
    });
  }
}

/* ---------- Vista previa sin sonido ---------- */
function callarVistaPrevia(e) {
  const video = e.target;
  if (!video.muted && dentroDe(e, "#inline-preview-player") && activa("previa-muda")) video.muted = true;
}

/* ========== Página del vídeo ========== */

/* ---------- Descripción debajo y tamaño del vídeo ---------- */
// Sin los datos de la barra derecha, YouTube vuelve a su diseño de siempre.
function paginaClasica() {
  if (!activa("clasica")) return;
  for (const el of document.querySelectorAll("ytd-watch-flexy[show-fixed-side-menu]")) {
    real(el).fixedSideMenu = null;
  }
  ajustarVideo();
}

// Al quitar la barra derecha el hueco del vídeo crece, pero YouTube no siempre
// vuelve a medir la imagen y se queda pequeña. Aquí se le pide que lo haga.
let tareaAjuste = null;
let anchoMedido = 0;

function ajustarVideo() {
  clearTimeout(tareaAjuste);
  tareaAjuste = setTimeout(() => {
    const el = document.getElementById("movie_player");
    if (!el || document.fullscreenElement || !el.offsetWidth) return;
    const rep = real(el);
    if (rep.setSize) rep.setSize();
  }, 80);
}

// Se llama varias veces por segundo dentro de un vídeo: si el hueco ha cambiado
// de ancho, se vuelve a medir (y otra vez al poco, por si seguía cambiando).
function vigilarTamano() {
  const el = document.getElementById("movie_player");
  const ancho = el ? el.offsetWidth : 0;
  if (!ancho || ancho === anchoMedido) return;
  anchoMedido = ancho;
  ajustarVideo();
  setTimeout(ajustarVideo, 600);
}

/* ---------- Visualizaciones y antigüedad en la descripción ---------- */
const textoDe = (x) => (x ? x.simpleText || Array.from(x.runs || [], (r) => r.text).join("") : "");

function datosDeFicha(ficha) {
  const el = real(ficha);
  return el.videoPrimaryInfoRenderer || el.polymerController?.videoPrimaryInfoRenderer;
}

// "1,3 M de visualizaciones  hace 4 meses", sacado de los datos del vídeo.
function textoVisitas(ficha) {
  const datos = datosDeFicha(ficha);
  if (datos) {
    const cuenta = datos.viewCount?.videoViewCountRenderer;
    const visitas = textoDe(cuenta?.shortViewCount) || textoDe(cuenta?.viewCount);
    const hace = datos.relativeDateText?.accessibility?.accessibilityData?.label || textoDe(datos.relativeDateText) || textoDe(datos.dateText);
    if (visitas || hace) return [visitas, hace].filter(Boolean).join("  ");
  }
  // Si YouTube cambia los datos, se copia la línea que él tenga puesta.
  const suyas = [...ficha.querySelectorAll("ytd-watch-info-text #info")].map((x) => x.textContent.replace(/\s+/g, " ").trim());
  return suyas.find(Boolean) || "";
}

function ponerVisitas() {
  const ficha = document.querySelector("ytd-watch-metadata");
  const caja = ficha && (ficha.querySelector("#description-inner") || ficha.querySelector("#description"));
  if (!caja) return;
  let linea = ficha.querySelector(".yl-visitas");
  const texto = activa("visitas-descripcion") ? textoVisitas(ficha) : "";
  if (!texto) {
    if (linea) linea.remove();
    return;
  }
  if (!linea) linea = crear("div", "yl-visitas");
  if (caja.firstElementChild !== linea) caja.prepend(linea);
  if (linea.textContent !== texto) linea.textContent = texto;
}

/* ---------- Título y visualizaciones: solo texto ---------- */
const PULSABLE_EN_TITULO = "a[href], button, [role='button'], #categoryPill, [class*='sponsor' i], [class*='categoryPill' i]";

function bloquearClicTexto(e) {
  if (!activa("texto-fijo")) return;
  if (!dentroDe(e, "ytd-watch-metadata :is(#title h1, ytd-watch-info-text, #info-container, .yl-visitas)")) return;
  // Los enlaces y lo que añaden otras extensiones (la etiqueta de SponsorBlock,
  // con su X) sí se pueden pulsar.
  if (dentroDe(e, PULSABLE_EN_TITULO)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
}

/* ---------- Qué es cada botón, en cualquier idioma ---------- */
// El nombre de los botones cambia con el idioma, pero su icono no. En los datos del
// vídeo vienen los dos juntos: de ahí se aprende cómo se llama cada uno.
const ICONOS_BOTON = [
  ["compartir", /^SHARE/, /shareEntity/],
  ["guardar", /BOOKMARK|PLAYLIST_ADD|LIBRARY_ADD|^SAVE/, /addToPlaylist|get_add_to_playlist/i],
  ["clip", /CONTENT_CUT|^CLIP/, /engagement-panel-clip/],
  ["sin-descargar", /DOWNLOAD/, /offlineVideoEndpoint/],
  ["gracias", /MONEY|THANKS/, /super_?thanks/i],
  ["preguntar", /SPARK|GEMINI|^AI_/, /youchat/i],
  ["hype", /HYPE/, /hype/i]
];
const nombresBoton = new Map(); // "Condividi" -> "compartir"
let nombresDe = null;

const textoSeguro = (x) => { try { return JSON.stringify(x) || ""; } catch { return ""; } };

function aprenderNombres(datos, fondo = 0) {
  if (!datos || typeof datos !== "object" || fondo > 25) return;
  const dibujo = datos.iconName || datos.icon?.iconType;
  if (typeof dibujo === "string" && !/LIKE|MORE|FLAG/.test(dibujo)) {
    const dentro = textoSeguro(datos);
    const tipo = (ICONOS_BOTON.find(([, trazos]) => trazos.test(dibujo)) || ICONOS_BOTON.find(([, , orden]) => orden.test(dentro)))?.[0];
    const nombres = [datos.accessibilityText, datos.title, datos.tooltip, textoDe(datos.text), datos.accessibility?.label, datos.accessibilityData?.accessibilityData?.label];
    if (tipo) for (const x of nombres) if (x && typeof x === "string") nombresBoton.set(x.trim(), tipo);
  }
  for (const clave of Object.keys(datos)) aprenderNombres(datos[clave], fondo + 1);
}

const tipoDeBoton = (b) => (b && (nombresBoton.get((b.getAttribute("aria-label") || "").trim()) || nombresBoton.get(b.textContent.trim()))) || "";

function marcarBotones() {
  const ficha = document.querySelector("ytd-watch-metadata");
  if (!ficha) return;
  if (nombresDe !== videoActual()) {
    const datos = datosDeFicha(ficha)?.videoActions;
    if (datos) {
      nombresDe = videoActual();
      aprenderNombres(datos);
    }
  }
  const sabeCompartir = [...nombresBoton.values()].includes("compartir");
  for (const hueco of ficha.querySelectorAll("#actions :is(#top-level-buttons-computed, #flexible-item-buttons) > *")) {
    let tipo = tipoDeBoton(hueco.querySelector("button"));
    // Si no se ha podido leer, Compartir es el que va detrás de like y dislike.
    if (!tipo && !sabeCompartir && hueco.previousElementSibling?.matches("segmented-like-dislike-button-view-model")) tipo = "compartir";
    if ((hueco.dataset.ylBoton || "") === tipo) continue;
    if (tipo) hueco.dataset.ylBoton = tipo;
    else delete hueco.dataset.ylBoton;
  }
}

/* ---------- Preguntar en la descripción ---------- */
function quitarPreguntar() {
  if (!activa("preguntar-desc")) return;
  for (const seccion of document.querySelectorAll("ytd-watch-metadata ytd-structured-description-content-renderer #items > *:not(.yl-preguntar)")) {
    const texto = seccion.textContent.trim();
    const botones = [...seccion.querySelectorAll("button")];
    if (texto.length > 400 || !botones.length) continue;
    const esIA = /^(Preguntar|Ask)\b/.test(texto) || botones.some((b) => tipoDeBoton(b) === "preguntar") || /youchat/i.test(textoSeguro(real(seccion).data));
    if (esIA) seccion.classList.add("yl-preguntar");
  }
}

/* ---------- Guardar y Hype en los 3 puntos ---------- */
const BOTON_GUARDAR = "ytd-watch-metadata yt-button-view-model button:is([aria-label^='Añadir a'], [aria-label^='Guardar'], [aria-label^='Save']), ytd-watch-metadata [data-yl-boton='guardar'] button";

// Hype solo sale en algunos vídeos y YouTube reutiliza los botones, así que se
// marca o desmarca según lo que ponga en cada momento.
function marcarHype() {
  let boton = null;
  for (const hueco of document.querySelectorAll("ytd-watch-metadata #actions :is(#top-level-buttons-computed, #flexible-item-buttons) > *")) {
    const b = hueco.querySelector("button");
    const es = !!b && (/^hype/i.test(b.textContent.trim()) || /hype/i.test(b.getAttribute("aria-label") || "") || tipoDeBoton(b) === "hype");
    hueco.classList.toggle("yl-hype", es);
    if (es) boton = b;
  }
  return boton;
}

let turnoMas = 0;

function alAbrirMas(e) {
  if (dentroDe(e, ".yl-fila")) return;
  // Si pulsas varias veces seguidas, solo cuenta la última.
  const turno = ++turnoMas;
  // El mismo desplegable sirve para todos los menús: se limpia en cada clic.
  document.querySelectorAll("ytd-menu-popup-renderer .yl-fila").forEach((x) => x.remove());
  if (!dentroDe(e, "ytd-watch-metadata #actions ytd-menu-renderer > :is(yt-button-shape, #button-shape, yt-icon-button)")) return;
  const extras = [
    ["Guardar", "guardar", activa("guardar") && document.querySelector(BOTON_GUARDAR), /^(guardar|save|añadir a)/i],
    ["Hype", "hype", activa("hype") && marcarHype(), /^hype/i]
  ].filter(([, , boton]) => boton);
  if (!extras.length) return;
  esperar(() => {
    if (turno !== turnoMas) return true;
    const menu = [...document.querySelectorAll("ytd-popup-container tp-yt-iron-dropdown")]
      .find((x) => x.offsetHeight && x.querySelector("ytd-menu-popup-renderer #items"));
    if (!menu) return false;
    const filas = extras.map(([texto, trazo, boton]) => {
      const fila = crear("div", "yl-fila");
      fila.append(icono(TRAZOS[trazo]), enYouTube(texto));
      fila.setAttribute("role", "menuitem");
      fila.tabIndex = 0;
      fila.addEventListener("click", (ev) => {
        ev.stopPropagation();
        real(menu).close();
        setTimeout(() => boton.click(), 150);
      });
      return fila;
    });
    const lista = menu.querySelector("ytd-menu-popup-renderer #items");
    lista.querySelectorAll(".yl-fila").forEach((x) => x.remove());
    lista.prepend(...filas);
    // Si falta sitio, YouTube mete aquí sus propios botones, a veces un poco
    // después. Cuando ya está el suyo, se quita el nuestro.
    const quitarRepetidas = () => {
      const deYT = [...lista.children].filter((x) => !x.classList.contains("yl-fila") && x.offsetHeight);
      extras.forEach(([, , , patron], i) => {
        if (!filas[i].isConnected || !deYT.some((x) => patron.test(x.textContent.trim()) || nombresBoton.get(x.textContent.trim()) === extras[i][1])) return;
        filas[i].remove();
        real(menu).refit();
      });
      return false;
    };
    quitarRepetidas();
    esperar(quitarRepetidas, 30);
    real(menu).refit();
    return true;
  });
}

/* ---------- Dislikes ---------- */
// El número lo da el servicio público returnyoutubedislikeapi.com: YouTube ya
// no lo enseña. Solo se le envía el identificador del vídeo.
let dislikesDe = { video: null, total: null };

function abreviar(n) {
  const [divisor, letra] = n >= 1e6 ? [1e6, " M"] : n >= 1e3 ? [1e3, " K"] : [1, ""];
  const valor = n / divisor;
  return (divisor > 1 && valor < 100 ? Math.floor(valor * 10) / 10 : Math.floor(valor)).toLocaleString(REGION_YOUTUBE) + letra;
}

function pintarDislikes() {
  const video = enVideo() && videoActual();
  if (!video || !activa("dislikes")) return;
  if (dislikesDe.video !== video) {
    dislikesDe = { video, total: null };
    document.querySelectorAll(".yl-dislikes").forEach((x) => x.remove());
    fetch("https://returnyoutubedislikeapi.com/votes?videoId=" + encodeURIComponent(video), { credentials: "omit", referrerPolicy: "no-referrer" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || dislikesDe.video !== video || typeof d.dislikes !== "number") return;
        dislikesDe.total = d.dislikes;
        pintarDislikes();
      })
      .catch(() => {}); // si el servicio falla, simplemente no sale el número
  }
  if (dislikesDe.total === null) return;
  const boton = document.querySelector("ytd-watch-metadata dislike-button-view-model button");
  if (!boton) return;
  let numero = boton.querySelector(".yl-dislikes");
  // Otra extensión ya lo está poniendo.
  if (!numero && /\d/.test(boton.textContent)) return;
  if (!numero) boton.append((numero = crear("span", "yl-dislikes")));
  const texto = abreviar(dislikesDe.total);
  if (numero.textContent !== texto) numero.textContent = texto;
}

/* ---------- Todos los comentarios ---------- */
// YouTube los ordena por "Mejores", que esconde una parte. Se pasa a "Más
// recientes", que los enseña todos. En las publicaciones de los canales se quedan
// en "Mejores". Si eliges tú otro orden, se respeta.
const ZONA_COMENTARIOS = ':is(ytd-comments, [target-id="engagement-panel-comments-section"])';
const AVISO_COMENTARIOS = /se ha seleccionado|comentarios destacados|featured comments/i;
const ORDEN_NUEVO = { elegido: false, clics: 0, ultimo: 0, vistos: 0, seguidas: 0 };
const orden = { video: null, elegido: false, clics: 0, ultimo: 0, pulsando: false, listo: false, vistos: 0, seguidas: 0 };
let tareaOrden = null;

// El vídeo, Short o publicación que tiene los comentarios que se ven.
function duenoComentarios() {
  if (enVideo() || enShort()) return videoActual();
  const { pathname, search } = location;
  return pathname.match(/^\/post\/([^/]+)/)?.[1] || (/\/(community|posts)$/.test(pathname) && new URLSearchParams(search).get("lb")) || null;
}

function ensenarComentarios(si) {
  orden.listo = si;
  document.documentElement.classList.toggle("yl-comentarios-listos", si);
}

// El primer comentario que ya es de este vídeo. Al cambiar de vídeo, los del
// anterior siguen ahí un momento: se distinguen por su enlace.
function primerComentario() {
  const hilos = `${ZONA_COMENTARIOS} ytd-comment-thread-renderer`;
  return document.querySelector(`${hilos} a[href*="${orden.video}"]`) ||
    (!document.querySelector(hilos + ' a[href*="lc="]') && document.querySelector(hilos));
}

function comentariosTodos() {
  if (!activa("comentarios-todos")) return;
  const video = duenoComentarios();
  if (orden.video !== video) {
    clearInterval(tareaOrden);
    Object.assign(orden, ORDEN_NUEVO, { video });
    ensenarComentarios(!video); // en una página que no se conoce, nunca se esconden
  }
  if (!video) return;
  // El aviso "Se ha seleccionado Mejores, por lo que verás los comentarios destacados".
  // En cualquier idioma: un mensaje de YouTube cuando sí hay comentarios.
  const hayHilos = !!document.querySelector(`${ZONA_COMENTARIOS} ytd-comment-thread-renderer`);
  for (const x of document.querySelectorAll(`${ZONA_COMENTARIOS} :is(ytd-message-renderer, #contents > :not(ytd-comment-thread-renderer, ytd-continuation-item-renderer))`)) {
    if (!x.querySelector("ytd-comment-thread-renderer")) x.classList.toggle("yl-aviso-comentarios", AVISO_COMENTARIOS.test(x.textContent) || (hayHilos && x.matches("ytd-message-renderer")));
  }
  // En cuanto aparece el primer comentario se mira más a menudo, para tardar lo mínimo.
  if (!orden.vistos && primerComentario()) {
    orden.vistos = Date.now();
    clearInterval(tareaOrden);
    tareaOrden = esperar(() => {
      ordenarComentarios();
      return orden.listo || orden.video !== duenoComentarios();
    }, 200, 30);
  }
  ordenarComentarios();
}

function ordenarComentarios() {
  const lleva = orden.vistos ? Date.now() - orden.vistos : 0;
  // Con un enlace a un comentario concreto no se toca, o dejaría de salir el primero.
  if (orden.elegido || new URLSearchParams(location.search).has("lc")) return orden.listo || ensenarComentarios(true);
  if (!orden.vistos) return;
  if (!orden.listo && lleva > 5000) ensenarComentarios(true); // pase lo que pase, que se vean
  const suyo = primerComentario();
  if (!suyo) return;
  const zona = suyo.closest('ytd-comments, [target-id="engagement-panel-comments-section"]');
  const [mejores, recientes] = zona.querySelectorAll("yt-sort-filter-sub-menu-renderer tp-yt-paper-listbox > a");
  if (!recientes) {
    if (!orden.listo && lleva > 1500) ensenarComentarios(true); // no se pueden ordenar
    return;
  }
  // En los vídeos, "Más recientes"; en las publicaciones, "Mejores".
  const enPublicacion = !enVideo() && !enShort();
  const [quiero, sobra] = enPublicacion ? [mejores, recientes] : [recientes, mejores];
  if (sobra.getAttribute("aria-selected") === "true") {
    orden.seguidas = 0;
    if (orden.clics >= 5 || Date.now() - orden.ultimo < 2000) return;
    orden.clics++;
    orden.ultimo = Date.now();
    orden.pulsando = true;
    quiero.click();
    orden.pulsando = false;
    return;
  }
  orden.clics = 0;
  if (!orden.listo) {
    const cargando = zona.querySelector("ytd-item-section-renderer[continuation-is-reloading]");
    orden.seguidas = cargando ? 0 : orden.seguidas + 1;
    if (orden.seguidas >= 3) ensenarComentarios(true);
  }
}

function alOrdenarComentarios(e) {
  if (!orden.pulsando && dentroDe(e, `${ZONA_COMENTARIOS} yt-sort-filter-sub-menu-renderer tp-yt-paper-listbox > a`)) {
    orden.elegido = true;
    ensenarComentarios(true);
  }
}

/* ---------- Traducir comentarios al idioma que quieras ---------- */
// YouTube los traduce al idioma de tu cuenta. Cuando no es el que has elegido en las
// opciones (o el de la página), se pone un botón igual que traduce al tuyo.
const BOTON_TRADUCIR = "ytd-tri-state-button-view-model.translate-button";

// El texto del comentario, con sus emojis (que son imágenes).
function textoComentario(contenido) {
  let texto = "";
  const paseo = document.createTreeWalker(contenido, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  while (paseo.nextNode()) {
    const nodo = paseo.currentNode;
    if (nodo.parentElement.closest(".yl-comentario")) continue;
    texto += nodo.nodeType === Node.TEXT_NODE ? nodo.data : nodo.localName === "img" ? nodo.alt : "";
  }
  return texto;
}

// Traduce una lista de textos al idioma elegido, respetando los vacíos y los espacios.
async function traducirLineas(textos) {
  const lineas = [...textos];
  // De pocas en pocas, para que la petición no sea demasiado larga.
  for (let i = 0; i < lineas.length;) {
    const tanda = [];
    let letras = 0;
    while (i < lineas.length && (!tanda.length || (tanda.length < 30 && letras + lineas[i].length < 1500))) {
      letras += lineas[i].length;
      tanda.push(i++);
    }
    const conTexto = tanda.filter((n) => /\p{L}/u.test(lineas[n]));
    if (!conTexto.length) continue;
    const hechas = await traducirFrases(conTexto.map((n) => lineas[n].trim()), "auto", IDIOMA_COMENTARIOS);
    conTexto.forEach((n, k) => {
      const hecha = [hechas[k]].flat()[0];
      if (hecha) lineas[n] = lineas[n].match(/^\s*/)[0] + hecha + lineas[n].match(/\s*$/)[0];
    });
  }
  return lineas;
}

async function traducirComentario(boton, contenido) {
  const puesta = contenido.querySelector(".yl-comentario");
  if (puesta) {
    puesta.remove();
    boton.textContent = enYouTube(TRADUCIR);
    return;
  }
  const original = textoComentario(contenido);
  boton.disabled = true;
  try {
    const lineas = await traducirLineas(original.split("\n"));
    if (textoComentario(contenido) !== original) return; // ya es otro comentario
    const caja = crear("span", "yl-comentario", lineas.join("\n"));
    caja.dataset.ylDe = original;
    contenido.append(caja);
    boton.textContent = enYouTube("Ver original (traducido por Google)");
  } catch { /* sin conexión: se queda como estaba y se puede volver a pulsar */
  } finally {
    boton.disabled = false;
  }
}

let valeElDeYouTube = false;

function cuidarTraducir() {
  if (!activa("comentarios-idioma")) return;
  const miIdioma = nombreIdioma(IDIOMA_COMENTARIOS.split("-")[0]).toLowerCase();
  for (const suyo of document.querySelectorAll(BOTON_TRADUCIR)) {
    const contenido = suyo.closest("ytd-comment-view-model")?.querySelector("#content-text");
    const nombre = suyo.textContent.trim().toLowerCase();
    if (!contenido) continue;
    // YouTube reutiliza los comentarios: si ya es otro, fuera la traducción anterior.
    const puesta = contenido.querySelector(".yl-comentario");
    let boton = suyo.nextElementSibling?.matches(".yl-traducir") ? suyo.nextElementSibling : null;
    if (puesta && puesta.dataset.ylDe !== textoComentario(contenido)) {
      puesta.remove();
      if (boton) boton.textContent = enYouTube(TRADUCIR);
    }
    if (suyo.hidden || !nombre) continue;
    // Al pulsarlo, YouTube cambia su botón por "Ver original": se deja como estuviera.
    const estado = suyo.getAttribute("state");
    if (estado && estado !== "untoggled") continue;
    // El idioma de tu cuenta es uno: si el suyo ya sirve en un comentario, sirve en todos.
    if (nombre.includes(miIdioma)) valeElDeYouTube = true;
    const distinto = !valeElDeYouTube;
    if (suyo.classList.contains("yl-otro-idioma") !== distinto) suyo.classList.toggle("yl-otro-idioma", distinto);
    if (!distinto || boton) continue;
    boton = crear("button", "yl-traducir", enYouTube(TRADUCIR));
    boton.addEventListener("click", (e) => {
      e.stopPropagation();
      traducirComentario(e.currentTarget, contenido);
    });
    suyo.after(boton);
  }
}

/* ---------- Chat en directo con todos los mensajes ---------- */
// YouTube empieza en "Chat destacado", que esconde mensajes. Se elige la segunda
// opción (el chat completo) y se quita el desplegable, que ya no hace falta.
const SELECTOR_CHAT = "yt-live-chat-header-renderer #view-selector";
const CSS_CHAT = `
${SELECTOR_CHAT} { pointer-events: none; }
${SELECTOR_CHAT} #label-icon { display: none !important; }
`;
let ultimoCambioChat = 0;

function chatCompleto() {
  // El chat es una página aparte metida dentro del vídeo, o en su propia ventana.
  const marco = document.querySelector("ytd-live-chat-frame iframe");
  const chat = marco ? marco.contentDocument : location.pathname.startsWith("/live_chat") && document;
  if (!chat || !chat.head) return;
  const estilo = chat.getElementById("yl-chat");
  if (!activa("chat-completo")) {
    if (estilo) estilo.remove();
    return;
  }
  const [destacado, completo] = chat.querySelectorAll(SELECTOR_CHAT + " tp-yt-paper-listbox > a");
  if (!completo) return;
  if (!estilo) {
    const nuevo = chat.createElement("style");
    nuevo.id = "yl-chat";
    nuevo.textContent = CSS_CHAT;
    chat.head.append(nuevo);
  }
  // Tras elegirlo se le da un momento, para no insistir mientras carga.
  if (destacado.getAttribute("aria-selected") !== "true" || Date.now() - ultimoCambioChat < 2000) return;
  ultimoCambioChat = Date.now();
  completo.click();
}

/* ========== Al cargar y al cambiar de página ========== */
function alNavegar() {
  canalAVideos();
  apagarAutoplay();
  audioOriginal();
  paginaClasica();
  maximaCalidad();
  sonidoSinEfectos();
  vigilarTamano();
  for (const ms of [0, 500, 1500]) setTimeout(ajustarVideo, ms);
  cuidarBanner();
  barraIzquierda();
  vigilarBarra();
}

/* ========== Panel de opciones ========== */

/* ---------- Ubicación ---------- */
const PAISES = "AF AL DE AD AO AG SA DZ AR AM AW AU AT AZ BS BD BB BH BE BZ BJ BY BO BA BW BR BN BG BF BI BT CV KH CM CA QA TD CZ CL CN CY VA CO KM KP KR CI CR HR CU CW DK DM EC EG SV AE ER SK SI ES US EE ET PH FI FJ FR GA GM GE GH GI GD GR GL GP GU GT GF GN GQ GW GY HT HN HK HU IN ID IQ IR IE IS KY CK FO MV VI SB VG IL IT JM JP JO KZ KE KG KI KW LA LS LV LB LR LY LI LT LU MO MG MY MW ML MT MA MQ MU MR YT MX FM MD MC MN ME MZ MM NA NR NP NI NE NG NO NC NZ NL OM PK PS PA PG PY PE PF PL PT PR GB CF CG CD DO RE RW RO RU WS KN SM VC LC ST SN RS SC SL SG SX SY SO LK SZ ZA SD SS SE CH SR TH TW TZ TJ TL TG TO TT TN TR TM UA UG UY UZ VU VE VN YE DJ ZM ZW".split(" ");

function ubicacionActual() {
  return leerPref().get("gl") || leerCookie("s_gl") || "";
}

// De normal la decide Google según dónde estés. Las versiones anteriores podían haber
// dejado un país puesto: se quita una vez y vuelve a ser automática.
function ubicacionDeGoogle() {
  if (GM_getValue("ubicacionLibre", false)) return;
  GM_setValue("ubicacionLibre", true);
  const pref = leerPref();
  if (!GM_getValue("ajustes", null) || !pref.has("gl")) return;
  pref.delete("gl");
  guardarPref(pref);
}

// Además de los países de YouTube: que no salga ninguna letra junto al logo, o que ponga
// CAT. Cambian solo las letras; la ubicación de YouTube sigue siendo la que era.
const OTRAS_UBICACIONES = { "yl-none": "Ninguno", "yl-cat": "Cataluña" };

function ubicacionElegida() {
  if (ajustes["pais-logo"]) return "yl-none";
  return GM_getValue("letrasLogo", "") ? "yl-cat" : ubicacionActual();
}

function elegirLetras(cual) {
  GM_setValue("letrasLogo", cual === "yl-cat" ? "CAT" : "");
  guardar({ "pais-logo": cual === "yl-none" });
}

const datosDeFila = (fila) => real(fila).data || real(fila).polymerController?.data || real(fila).inst?.data;
const paisDeFila = (fila) => datosDeFila(fila)?.serviceEndpoint?.signalServiceEndpoint?.actions?.[0]?.selectCountryCommand?.gl;

// El menú del perfil. La fila de la ubicación se reconoce por su icono y la lista de
// países por lo que hace cada uno: así vale para cualquier idioma.
function retocarMenuPerfil() {
  const elegida = ubicacionElegida();
  for (const fila of document.querySelectorAll("ytd-multi-page-menu-renderer ytd-compact-link-renderer")) {
    const datos = fila.querySelector("#subtitle") && datosDeFila(fila);
    if (datos?.icon?.iconType !== "LANGUAGE") continue;
    const texto = OTRAS_UBICACIONES[elegida] ? enYouTube(OTRAS_UBICACIONES[elegida]) : datos.subtitle?.simpleText;
    const sitio = fila.querySelector("#subtitle");
    if (texto && sitio.textContent.trim() !== texto) sitio.textContent = texto;
  }
  const listas = new Set([...document.querySelectorAll("ytd-multi-page-menu-renderer ytd-compact-link-renderer")].map((x) => x.parentElement));
  for (const lista of listas) {
    const primera = lista.querySelector(":scope > ytd-compact-link-renderer");
    const mias = [...lista.querySelectorAll(":scope > .yl-pais")];
    if (!paisDeFila(primera)) {
      mias.forEach((x) => x.remove());
      lista.removeAttribute("data-yl-sin-marca");
      continue;
    }
    if (!mias.length) {
      for (const [codigo, nombre] of Object.entries(OTRAS_UBICACIONES)) {
        const boton = crear("button", "yl-pais");
        boton.type = "button";
        boton.setAttribute("role", "menuitemradio");
        boton.dataset.codigo = codigo;
        boton.append(icono(TRAZOS.puesto), crear("span", "", enYouTube(nombre)));
        boton.addEventListener("click", () => { elegirLetras(codigo); retocarMenuPerfil(); });
        lista.append(boton);
        mias.push(boton);
      }
    }
    // "Ninguno", el primero; Cataluña, en orden alfabético con los demás. Se mira cada vez
    // porque YouTube va poniendo los países por tandas.
    const paises = [...lista.querySelectorAll(":scope > ytd-compact-link-renderer")];
    for (const x of mias) {
      if (x.dataset.codigo === "yl-none") {
        if (lista.firstElementChild !== x) lista.prepend(x);
      } else {
        const despues = paises.find((y) => (datosDeFila(y)?.title?.simpleText || "").localeCompare(x.textContent, TU_IDIOMA) > 0) || null;
        if (x.nextElementSibling !== despues) lista.insertBefore(x, despues);
      }
      const puesto = String(x.dataset.codigo === elegida);
      if (x.getAttribute("aria-checked") !== puesto) x.setAttribute("aria-checked", puesto);
    }
    lista.toggleAttribute("data-yl-sin-marca", elegida in OTRAS_UBICACIONES);
  }
}

// El menú se crea la primera vez que se abre: se vigila desde entonces.
let menuPerfilVigilado = false;

function alAbrirMenuPerfil(e) {
  if (!ajustes.encendida) return;
  // Un país de los de YouTube manda sobre lo que hubiera puesto el script.
  const fila = dentroDe(e, "ytd-multi-page-menu-renderer ytd-compact-link-renderer");
  if (fila && paisDeFila(fila) && ubicacionElegida() in OTRAS_UBICACIONES) elegirLetras("");
  const menus = document.querySelector("ytd-popup-container");
  if (menuPerfilVigilado || !menus || !dentroDe(e, "ytd-masthead #end")) return;
  menuPerfilVigilado = true;
  new MutationObserver(retocarMenuPerfil).observe(menus, { childList: true, subtree: true });
}

// Es el mismo ajuste que "Ubicación" en el menú de la cuenta.
function cambiarUbicacion(pais) {
  elegirLetras(pais);
  if (pais in OTRAS_UBICACIONES) return;
  const pref = leerPref();
  if (pais) pref.set("gl", pais);
  else pref.delete("gl");
  guardarPref(pref);
  document.cookie = "s_gl=; domain=.youtube.com; path=/; max-age=0"; // la que dejaba Improve YouTube
  location.reload();
}

function filaLista(texto, opciones, valor, alElegir) {
  const fila = crear("label", "", enPanel(texto));
  const lista = crear("select");
  for (const [codigo, nombre] of opciones) {
    const opcion = crear("option", "", nombre);
    opcion.value = codigo;
    lista.append(opcion);
  }
  lista.value = valor;
  lista.addEventListener("change", () => alElegir(lista.value, lista));
  fila.append(lista);
  return fila;
}

function filaUbicacion(alElegir) {
  const paises = [...PAISES.map((c) => [c, nombreEn(idiomaAjustes, "region", c)]), ["yl-cat", enPanel("Cataluña")]].sort((a, b) => a[1].localeCompare(b[1], idiomaAjustes));
  return filaLista("Ubicación de YouTube", [["", enPanel("Automática")], ["yl-none", enPanel("Ninguno")], ...paises], ubicacionElegida(), (pais) => { cambiarUbicacion(pais); alElegir(); });
}

/* ---------- Idioma del panel ---------- */
// Cada idioma sale con su propio nombre, para que lo encuentre quien lo habla.
const listaIdiomas = () => ["es", ...OTROS_IDIOMAS].map((c) => [c, nombreEn(c, "language", c)]).sort((a, b) => a[1].localeCompare(b[1], "en"));

// Los de los subtítulos y los comentarios se aplican al recargar la página.
function filaOtroIdioma(texto, clave) {
  const opciones = [["", enPanel("El de YouTube")], ["en", "English"], ...listaIdiomas()];
  return filaLista(texto, opciones, GM_getValue(clave, ""), (idioma) => {
    GM_setValue(clave, idioma);
    if (clave === "idiomaVideo") GM_setValue("idiomaSubs", idioma || TU_IDIOMA);
    location.reload();
  });
}

function filaIdioma() {
  return filaLista("Idioma", [["en", "English"], ...listaIdiomas()], idiomaAjustes, async (idioma, lista) => {
    const aviso = crear("p", "yl-cedida", enPanel("Traduciendo..."));
    lista.disabled = true;
    lista.parentElement.after(aviso);
    const bien = await prepararIdioma(idioma);
    if (!bien && !traducidos[idioma]?.[INGLES.Cerrar]) { // no ha llegado casi nada
      aviso.textContent = enPanel("No se ha podido traducir");
      lista.value = idiomaAjustes;
      lista.disabled = false;
      return;
    }
    idiomaAjustes = idioma;
    GM_setValue("idiomaAjustes", idioma);
    if (!lista.isConnected) return; // has cerrado el panel mientras tanto
    document.getElementById("yl-panel").remove();
    abrirPanel();
  });
}

/* ---------- Copiar ajustes de Improve YouTube ---------- */
// Lista lo que hay puesto en Improve YouTube, para poder revisarlo. No incluye
// claves ni textos largos.
function ajustesDeImprove() {
  return [...document.documentElement.attributes]
    .filter((a) => a.name.startsWith("it-") && a.value.length <= 60 && !/key|password|token|secret|pin$/i.test(a.name))
    .map((a) => a.name.slice(3) + " = " + a.value)
    .sort();
}

async function copiarAjustes(boton) {
  const lista = ajustesDeImprove();
  const texto = "Improve YouTube settings (" + lista.length + ")\n" + lista.join("\n");
  try {
    await navigator.clipboard.writeText(texto);
    boton.textContent = enPanel("Copiado: ya puedes pegarlo");
  } catch {
    const caja = crear("textarea", "yl-copia");
    caja.value = texto;
    boton.after(caja);
    caja.focus();
    caja.select();
    boton.textContent = enPanel("Pulsa Ctrl+C para copiarlo");
  }
}

/* ---------- Ventana ---------- */
function abrirPanel() {
  if (document.getElementById("yl-panel")) return;
  const panel = crear("dialog");
  panel.id = "yl-panel";
  panel.lang = idiomaAjustes;
  panel.dir = /^(ar|fa|iw|ps|ur)$/.test(idiomaAjustes) ? "rtl" : "ltr";
  panel.tabIndex = -1;
  const lista = crear("div", "yl-cuerpo");
  const casillas = {};

  const fila = (id, texto, clase) => {
    const etiqueta = crear("label", clase, texto);
    const casilla = crear("input");
    casilla.type = "checkbox";
    casilla.addEventListener("change", () => {
      guardar({ [id]: casilla.checked });
      pintar();
    });
    casillas[id] = casilla;
    etiqueta.append(casilla);
    return etiqueta;
  };

  const pintar = () => {
    for (const id in casillas) casillas[id].checked = ajustes[id];
    ubicacion.querySelector("select").value = ubicacionElegida();
    lista.classList.toggle("yl-apagada", !ajustes.encendida);
  };

  const bloque = (titulo) => {
    const seccion = crear("section");
    seccion.append(crear("h2", "", enPanel(titulo)));
    lista.append(seccion);
    return seccion;
  };

  const ubicacion = filaUbicacion(pintar);
  lista.append(filaIdioma(), fila("encendida", enPanel("Activar el script"), "yl-principal"));
  bloque("Idiomas y ubicación").append(
    filaOtroIdioma("Subtítulos y audio en", "idiomaVideo"),
    filaOtroIdioma("Traducir comentarios y descripción al", "idiomaComentarios"),
    ubicacion
  );
  const cedidas = OPCIONES.filter(loHaceImprove);
  const bloques = {};
  for (const o of OPCIONES) {
    if (cedidas.includes(o)) continue;
    bloques[o.grupo] ??= bloque(o.grupo);
    bloques[o.grupo].append(fila(o.id, enPanel(o.texto)));
  }
  if (cedidas.length) bloque("Ya lo hace Improve YouTube").append(...cedidas.map((o) => crear("p", "yl-cedida", enPanel(o.texto))));

  const pie = crear("section");
  const restaurar = crear("button", "", enPanel("Restaurar valores iniciales"));
  restaurar.addEventListener("click", () => { GM_setValue("letrasLogo", ""); guardar(VALORES_INICIALES); pintar(); });
  pie.append(restaurar);
  if (ajustesDeImprove().length) {
    const copiar = crear("button", "yl-copiar", enPanel("Copiar ajustes de Improve YouTube"));
    copiar.addEventListener("click", () => copiarAjustes(copiar));
    pie.append(copiar);
  }
  lista.append(pie);

  const cabecera = crear("header");
  const cerrar = crear("button", "yl-cerrar");
  cerrar.setAttribute("aria-label", enPanel("Cerrar"));
  cerrar.append(icono(TRAZOS.cerrar));
  cerrar.addEventListener("click", () => panel.close());
  cabecera.append(crear("h1", "", "YouTube Debloated"), crear("span", "yl-version", "v" + GM_info.script.version), cerrar);

  panel.append(cabecera, lista);
  // Evita que las teclas pulsadas en el panel controlen el vídeo.
  panel.addEventListener("keydown", (e) => e.stopPropagation());
  panel.addEventListener("click", (e) => { if (e.target === panel) panel.close(); });
  panel.addEventListener("close", () => panel.remove());
  document.body.append(panel);
  pintar();
  panel.showModal();
  panel.focus(); // si no, al abrir sale marcada la X
}

/* ========== Arranque ========== */
function escuchar(donde, eventos, accion, opciones = true) {
  for (const evento of eventos.split(" ")) donde.addEventListener(evento, accion, opciones);
}

function cadaSegundo() {
  if (!document.documentElement.hasAttribute("data-yl")) aplicar();
  barraIzquierda();
  quitarPreguntar();
  vigilarSalto();
  quitarAviso();
  vigilarAvisos();
  revisarCookies();
}

// Lo que tiene que notarse enseguida. Con la pestaña oculta no hace falta.
function cadaPoco() {
  if (document.visibilityState === "hidden") return;
  chatCompleto();
  audioOriginal();
  maximaCalidad();
  centrarPublicaciones();
  alinearTarjetas();
  comentariosTodos();
  cuidarTraducir();
  cuidarShort();
  if (!enVideo()) {
    subsRevisados = null;
    if (traduccion.modo) dejarDeTraducir();
    return quitarPremium();
  }
  cuidarSubs();
  vigilarPromos();
  ponerVisitas();
  ponerDescripcion();
  marcarBotones();
  marcarHype();
  vigilarTamano();
  pintarDislikes();
}

GM_addStyle(CSS_LIMPIEZA + CSS_PANEL);
GM_registerMenuCommand(enPanel("Abrir opciones"), abrirPanel);

// Clics. El orden importa: los de "window" pasan antes que los de "document".
escuchar(window, "click", bloquearClicTexto);
escuchar(window, "click", alternarMas);
escuchar(window, "click auxclick", alPulsarNombre);
escuchar(window, "mousedown", (e) => { if (e.button === 1) alPulsarNombre(e); });
escuchar(document, "mousemove", alSenalarNombre);
escuchar(window, "scroll", () => raya.remove());
escuchar(document, "click", alPulsar);
escuchar(document, "click", alAbrirMas);
escuchar(document, "mouseover focusin click", alSenalarMas);
escuchar(document, "mouseover", brilloEntero);
window.addEventListener("resize", centrarPublicaciones);
escuchar(document, "pointerdown", empezarArrastre);
escuchar(document, "pointermove", seguirArrastre);
escuchar(document, "pointerup pointercancel", soltarArrastre);
escuchar(document, "click", sinClicAlArrastrar);
escuchar(document, "dragstart", sinArrastrarEnlace);
escuchar(document, "click auxclick", alPulsarFlecha);
escuchar(document, "mousemove mouseover", circuloFlecha);
escuchar(document, "click", alTocarMenu);
escuchar(document, "click", alAbrirMenuPerfil);
escuchar(document, "click", alElegirCalidad);
escuchar(document, "click", alElegirSubs);
escuchar(document, "click", alOrdenarComentarios);
escuchar(document, "click keydown", alTocarSubs);
escuchar(document, "click focusin", vigilarMenus); // engranaje, también con teclado
escuchar(document, "click", soltarAltura);
escuchar(document, "contextmenu", alMenuDerecho);

// Rueda, teclado y vídeo.
escuchar(window, "wheel", ruedaVolumen, { capture: true, passive: false });
escuchar(window, "wheel", ruedaVelocidad, { capture: true, passive: false });
escuchar(window, "wheel", frenarRueda, { capture: true, passive: false });
escuchar(window, "wheel", frenarCompleta, { capture: true, passive: false }); // después de las otras, que usan la rueda
escuchar(window, "keydown", frenarCompleta);
escuchar(window, "keydown", frenarTeclas);
escuchar(window, "pointerdown keydown", alTocarShort);
escuchar(document, "keydown", vigilarSalto);
escuchar(document, "input", alEscribir);
escuchar(window, "volumechange", esconderSilencio);
escuchar(document, "loadeddata playing timeupdate", (e) => { if (e.target.closest?.("#movie_player, #shorts-player")) { audioOriginal(); maximaCalidad(); } });
escuchar(document, "play playing volumechange", callarVistaPrevia);
escuchar(document, "pause", () => setTimeout(quitarAviso, 200));
escuchar(document, "playing", retenerVideo);

// Cambios de página.
escuchar(document, "yt-navigate-start", () => { ultimaNavegacion++; }, false);
escuchar(document, "yt-navigate-start yt-navigate-finish", alIrAVideo, false);
escuchar(document, "yt-navigate-start yt-navigate-finish", cineAlEntrar, false);
escuchar(document, "yt-navigate-start yt-navigate-finish", comentariosTodos, false);
for (const accion of [recordarOrigenShort, () => esperar(colocarShort, 20, 100), alNavegar, comprobarInicio, vaciarBusqueda]) escuchar(document, "yt-navigate-finish", accion, false);
escuchar(window, "pagehide", recordarAudio);
escuchar(document, "yt-navigate-start", () => { cambiandoPagina = true; }, false);
escuchar(document, "yt-navigate-finish", () => { cambiandoPagina = false; setTimeout(medirPagina, 1500); setTimeout(medirPagina, 4000); }, false);

// Repasos periódicos.
setInterval(cadaPoco, 300);
setInterval(cerrarMenuSolo, 500);
setInterval(cadaSegundo, 1000);
setInterval(seguirAhi, 30000);

// Cambios en la página que hay que atender al momento.
new MutationObserver(paginaClasica).observe(document.documentElement, {
  subtree: true, attributes: true, attributeFilter: ["show-fixed-side-menu"]
});
new MutationObserver(repasarTitulos).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href", "video-id"] });
new MutationObserver(aplicar).observe(document.documentElement, {
  attributes: true,
  attributeFilter: [...new Set(OPCIONES.flatMap((o) => o.improve.map((regla) => "it-" + regla.split("=")[0])))]
});

if (typeof PerformanceObserver === "function") new PerformanceObserver(alPedirTraduccion).observe({ type: "resource" });

ubicacionDeGoogle();
oscuroDirecto();
vigilarCookies();
vigilarDatos();
guardarMenuCerrado();
cineAlEntrar();
aplicar();
taparCarga();
recogerAlCargar();
esperar(menuListo, 200, 50);
prepararIdioma(TU_IDIOMA); // para lo que añade el script; en español e inglés no pide nada
})();
