/* =====================================================================
   CONFIGURACIÓN DEL FORMULARIO DE INSCRIPCIÓN (Microsoft Forms)
   Este es el único archivo que hay que editar para el botón
   "Inscribirme a esta materia". Instrucciones en el README, sección 4.
   ===================================================================== */
window.CONFIG_FORMULARIO = {

  // Enlace general del formulario (botón fijo de abajo).
  enlaceGeneral: "https://u.uaslp.mx/titulosFEPZM",

  // Enlace PRELLENADO de ejemplo, obtenido en Forms con
  // "… > Obtener vínculo prellenado", escribiendo en cada pregunta
  // estas palabras exactas (en mayúsculas, sin acentos):
  //
  //   NOMBRE      → pregunta del nombre
  //   APELLIDO1   → primer apellido
  //   APELLIDO2   → segundo apellido
  //   CLAVEUNICA  → clave única
  //   CARRERA     → carrera. Es de opción múltiple: en Forms marca cualquier
  //                 carrera y, en el enlace copiado, cambia ese nombre por
  //                 CARRERA, dejando las %22 de cada lado.
  //                 Ej.: ...=%22Ingenier%C3%ADa%20Agroindustrial%22  →  ...=%22CARRERA%22
  //                 El texto que se envía es el tercer dato de CARRERAS en convertir.py.
  //   MATERIA     → materia
  //   PROFESOR    → profesor
  //   GRUPO       → grupo
  //   CLAVEMATERIA → clave de la materia (ej. 9101185)
  //
  // Si el formulario no tiene pregunta para el segundo apellido (APELLIDO2),
  // los dos apellidos se escriben juntos en la pregunta de APELLIDO1.
  //
  // Pega aquí el enlace completo entre las comillas. Mientras esté vacío,
  // el botón "Inscribirme a esta materia" abre el formulario sin prellenar.
  enlacePrellenado: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=WBZoYC0PTkqq8W_V8tujP7ynQyszmJ5HlU12mCNIgC9UNjNBSlpJRjQwVEExMVNNUU8wTU5KMllSSi4u&r3da1f8c6c5d54718bc80d854d83d430c=APELLIDO1&rfb7710ed3cf84ed8861504fd9ffbd1bc=NOMBRE&re2449303b0554668aa29bae5bd88c958=CLAVEUNICA&r390ebff10d464fa0a5519d060954fd60=%22CARRERA%22&rcc94784a74394f90960ddad001fc94e5=MATERIA&r8a66c309474b4fc5a7a426705647b250=GRUPO&r927c205193584b4599f0b3034731564f=PROFESOR&rda232eed265942b9885d69b7eda139e9=CLAVEMATERIA"
};
