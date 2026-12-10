# Consulta de grupos · Exámenes a Título de Suficiencia (FEPZM)

Página web sencilla para que los alumnos encuentren su **materia, profesor y grupo** y los copien tal como están en el sistema escolar antes de llenar el formulario de inscripción.

## Qué hay en esta carpeta

```
consulta-titulos/
├── grupos.xls      ← exportación del sistema escolar (PRIVADA: no se publica)
├── convertir.py    ← convierte grupos.xls en sitio/datos.json
├── README.md       ← este instructivo
└── sitio/          ← SOLO esta carpeta se publica en internet
    ├── index.html  ← la página
    ├── estilos.css ← colores y diseño
    ├── app.js      ← el buscador
    ├── config.js   ← enlace prellenado del formulario (sección 4)
    └── datos.json  ← los grupos (sin RPE, capacidad ni inscritos)
```

> **Importante:** `grupos.xls` trae datos privados (RPE de los profesores, capacidad e inscritos). **Nunca lo subas a internet.** Publica únicamente el contenido de la carpeta `sitio`. El archivo `datos.json` ya viene limpio.

---

## Antes de empezar: instalar Python (solo una vez)

Python sirve para ver la página en tu computadora y para actualizar los datos. No hay que instalar nada más.

- **Windows:** entra a <https://www.python.org/downloads/>, descarga la versión más reciente e instálala. En la primera pantalla del instalador **marca la casilla "Add python.exe to PATH"** antes de pulsar *Install Now*.
- **Mac:** entra a <https://www.python.org/downloads/> y descarga el instalador para macOS. En Mac el comando se escribe `python3` en lugar de `python`.

Para comprobarlo, abre una terminal (ver abajo) y escribe `python --version`. Debe aparecer algo como `Python 3.13.1`.

### Cómo abrir una terminal en una carpeta

- **Windows:** abre la carpeta en el Explorador de archivos, haz clic en la barra de dirección (donde aparece la ruta), escribe `cmd` y pulsa Enter. Se abrirá una ventana negra ya ubicada en esa carpeta.
- **Mac:** abre la app *Terminal*, escribe `cd ` (con un espacio al final), arrastra la carpeta a la ventana y pulsa Enter.

---

## 1. Ver la página en tu computadora

Si abres `index.html` con doble clic, la página dirá que no pudo cargar los datos. Es normal: el navegador no deja leer `datos.json` así. Hay que usar un pequeño servidor local:

1. Abre una terminal **en la carpeta `sitio`**.
2. Escribe este comando y pulsa Enter:

   ```
   python -m http.server 8000
   ```

3. Abre tu navegador y entra a: <http://localhost:8000>
4. Para ver cómo se ve en celular: en Chrome o Edge pulsa `F12` y luego el ícono del teléfono (o `Ctrl + Shift + M`).
5. Cuando termines, vuelve a la terminal y pulsa `Ctrl + C` para detener el servidor.

---

## 2. Actualizar la página con una nueva exportación

Cada periodo:

1. Descarga del sistema escolar la nueva exportación de grupos. **No la abras ni la guardes en Excel**: úsala tal como se descarga.
2. Cámbiale el nombre a `grupos.xls` y colócala en la carpeta `consulta-titulos`, reemplazando la anterior.
3. Abre una terminal **en la carpeta `consulta-titulos`** y escribe:

   ```
   python convertir.py
   ```

4. Si todo salió bien verás algo así:

   ```
   Listo. Se generó sitio/datos.json
     Ciclo:      2026-2027 - AGOSTO - DICIEMBRE
     Fecha:      10/12/2026
     Grupos:     299
     Materias:   199
     Profesores: 103
     Datos privados (RPE, capacidad, inscritos): eliminados
   ```

   Revisa que el ciclo, la fecha y los números tengan sentido. El ciclo y la fecha aparecen solos en el pie de la página.

5. Si aparece **`*** ERROR: no se generó datos.json ***`**, lee el mensaje: dice qué pasó (por ejemplo, que falta una columna porque el sistema cambió el formato). En ese caso la página sigue con los datos anteriores; no se rompe nada.
6. Si aparecen **AVISOS**, la página sí se generó, pero conviene revisar lo que se indica (por ejemplo, un grupo sin profesor).
7. Revisa la página en tu computadora (paso 1) y luego súbela de nuevo (paso 3, apartado "Actualizar"). Normalmente solo cambia `datos.json`.

### Cambiar qué grupos pertenecen a cada carrera

El alumno primero elige su carrera y solo ve las materias de los grupos de esa carrera. La lista está al inicio de `convertir.py` (ábrelo con el Bloc de notas):

```python
CARRERAS = [
    ("Ingeniería Agroindustrial", ["6"], "Ingeniería Agroindustrial"),
    ("Ingeniería Mecatrónica", ["12"], "Ingenieria Mecatrónica"),
    ...
]
```

Cada línea tiene tres datos: el nombre que ve el alumno en la página, los grupos de esa carrera y el **texto exacto de la opción en Microsoft Forms** (por ejemplo, en Forms "Ingenieria Mecatrónica" no lleva acento en "Ingenieria"; si el texto no es idéntico, Forms no marca la carrera). Un grupo puede estar en varias carreras: Mercadotecnia y TSU comparten los grupos 5 y 13.

Cambia los números o los nombres respetando comillas, corchetes y comas, guarda y vuelve a ejecutar `python convertir.py`. Si en una nueva exportación aparece un grupo que no está en la lista, el script lo avisa y esas materias aparecen en la opción "Otras materias".

### Cambiar las fechas clave, los avisos o el enlace del formulario

Están escritos directamente en `sitio/index.html`. Ábrelo con el Bloc de notas (Windows) o TextEdit (Mac) y busca:

- `Fechas clave`: las fechas de pago, inscripción y exámenes, y los avisos.
- `https://u.uaslp.mx/titulosFEPZM`: el enlace del botón del formulario.

Cambia solo el texto entre las etiquetas, guarda y vuelve a subir `index.html`.

### Poner el logotipo

1. Copia la imagen a la carpeta `sitio` (por ejemplo `logo.png`).
2. En `index.html` busca la línea `<div class="logo" aria-hidden="true">Logo</div>` y reemplázala por:

   ```html
   <img class="logo" src="logo.png" alt="Logotipo de la Facultad">
   ```

---

## 3. Publicar en GitHub Pages (gratis), paso a paso

### Primera vez

1. Crea una cuenta en <https://github.com> (si no tienes).
2. Arriba a la derecha pulsa **+** → **New repository**.
   - *Repository name:* por ejemplo `titulos-fepzm` (será parte de la dirección).
   - Elige **Public** (GitHub Pages gratis requiere repositorio público; por eso nunca subas `grupos.xls`).
   - Marca **Add a README file** y pulsa **Create repository**.
3. En el repositorio pulsa **Add file** → **Upload files**.
4. Abre la carpeta `sitio` en tu computadora, selecciona **los archivos que hay dentro** (`index.html`, `estilos.css`, `app.js`, `config.js`, `datos.json` y tu logotipo si lo agregaste) y arrástralos a la página de GitHub. No arrastres la carpeta `sitio` completa, ni `grupos.xls`, ni `convertir.py`.
5. Abajo pulsa **Commit changes**.
6. Ve a **Settings** (Configuración) → en el menú izquierdo **Pages**.
7. En *Build and deployment* → *Source* elige **Deploy from a branch**. En *Branch* elige **main** y la carpeta **/ (root)**. Pulsa **Save**.
8. Espera uno o dos minutos y recarga esa pantalla. Aparecerá la dirección de tu página, parecida a:
   `https://tu-usuario.github.io/titulos-fepzm/`
9. Ábrela en tu celular y prueba una búsqueda. Esa es la dirección que compartes con los alumnos (puedes acortarla con u.uaslp.mx si tienes acceso).

### Actualizar

1. Genera el nuevo `datos.json` (sección 2).
2. En tu repositorio de GitHub pulsa **Add file** → **Upload files**, arrastra el nuevo `datos.json` (y cualquier otro archivo que hayas cambiado) y pulsa **Commit changes**. GitHub reemplaza el archivo anterior.
3. En uno o dos minutos la página se actualiza. Si no ves el cambio, recarga con `Ctrl + F5`.

### Alternativa: Netlify Drop

Entra a <https://app.netlify.com/drop>, crea una cuenta y arrastra la carpeta `sitio` completa. Te da una dirección al instante. Para actualizar, vuelve a arrastrar la carpeta en la sección *Deploys* de tu sitio.

---

## 4. Botón "Inscribirme a esta materia" (formulario prellenado)

Cada tarjeta tiene el botón **Inscribirme a esta materia**. Abre el formulario de Microsoft Forms con los datos del alumno (nombre, apellidos, clave única) y los de la materia (materia, profesor, grupo y, si existe la pregunta, carrera) ya escritos.

Para que funcione hay que configurarlo **una sola vez** (y otra vez solo si cambias de formulario):

1. Abre tu formulario en Microsoft Forms (modo edición).
2. Pulsa los **tres puntos (…)** arriba a la derecha → **Obtener vínculo prellenado** (*Get pre-filled URL*).
3. Se abre el formulario en modo de vista previa. En cada pregunta escribe **exactamente** estas palabras (en mayúsculas, sin acentos ni espacios):

   | Pregunta del formulario | Escribe |
   |---|---|
   | Nombre | `NOMBRE` |
   | Primer apellido | `APELLIDO1` |
   | Segundo apellido | `APELLIDO2` |
   | Clave única | `CLAVEUNICA` |
   | Carrera (opción múltiple) | marca **cualquier** carrera |
   | Materia | `MATERIA` |
   | Profesor | `PROFESOR` |
   | Grupo | `GRUPO` |
   | Clave de la materia | `CLAVEMATERIA` |

4. Pulsa **Obtener vínculo** y luego **Copiar**.
5. En el enlace copiado busca el nombre de la carrera que marcaste, que aparece entre `%22` (por ejemplo `%22Ingenier%C3%ADa%20Agroindustrial%22`), y cámbialo por `%22CARRERA%22`.
6. Abre `sitio/config.js` con el Bloc de notas y pega el enlace entre las comillas de `enlacePrellenado: "..."` (reemplaza el que ya está). Guarda.
7. Sube `config.js` a GitHub (como en "Actualizar").

Prueba: busca una materia, pulsa **Inscribirme a esta materia** y revisa que el formulario aparezca con todo escrito.

Notas:
- Las preguntas de **texto** se prellenan con las palabras de ejemplo. La de **carrera** (opción múltiple) se marca con el texto que pusiste como tercer dato en `CARRERAS` de `convertir.py`. Si agregas o cambias una opción de carrera en Forms, actualiza también esa lista y vuelve a ejecutar `python convertir.py`.
- La carrera que se marca en el formulario es la que el alumno eligió en el paso 2 de la página.
- Si el formulario no tiene pregunta para el segundo apellido (no se escribió `APELLIDO2`), los dos apellidos se escriben juntos en la pregunta del primer apellido.
- Mientras `enlacePrellenado` esté vacío, el botón abre el formulario normal y le pide al alumno que use los botones **Copiar**.
- Los datos del alumno se guardan solo en su navegador mientras tenga abierta la pestaña. La página no los envía a ningún lado: solo viajan al formulario cuando el alumno pulsa el botón y él mismo lo envía.

---

## Preguntas frecuentes

**¿Los alumnos pueden ver el RPE, la capacidad o los inscritos?**
No. `convertir.py` los elimina y comprueba que `datos.json` solo tenga clave, grupo, materia, profesor, horario y salón. Mientras no subas `grupos.xls`, esos datos no están en internet.

**¿Por qué algunas materias tienen acento y otras no?**
Se muestran exactamente como vienen del sistema escolar, para que lo que el alumno copie coincida. El buscador ignora los acentos: "diseno" encuentra "DISEÑO".

**¿Qué significa el aviso "Hay más de un grupo con este número"?**
Que existe la misma materia con el mismo número de grupo pero con otro profesor u horario (por ejemplo INGENIERIA DE PLANTA, grupo 6). El alumno debe fijarse en el profesor y el horario.

**¿Puedo compartir una búsqueda ya hecha?**
Sí: la dirección cambia mientras escribes, por ejemplo `.../?q=costos castillo`. Puedes copiarla y enviarla.
