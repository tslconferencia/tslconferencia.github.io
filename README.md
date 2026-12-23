# Conferencias

Una app web para escuchar conferencias, que se instala en el celular como cualquier app. Los MP3 se guardan en **GitHub Releases**, que es gratis, aguanta archivos de hasta 2 GB y está hecho para descargas. La app vive en **GitHub Pages**: https://tslconferencia.github.io

## Cómo agregar conferencias

Cada **Release** del repositorio es una **colección**.

**Para una colección nueva:**
1. Entra a `github.com/tslconferencia/tslconferencia.github.io/releases/new`.
2. **Choose a tag:** escribe un nombre corto sin espacios (por ejemplo `lanello`) y haz clic en **Create new tag**.
3. **Release title:** el nombre que verás en la app (por ejemplo `Conferencias Lanello`).
4. Arrastra los MP3 y la portada `cover.jpg` al recuadro *Attach binaries*.
5. Haz clic en **Publish release**. No uses *Save draft*: los borradores no se ven en la app.

**Para agregar audios a una colección que ya existe:**
Releases → abre la colección → ícono del lápiz (**Edit**) → arrastra los MP3 nuevos → **Update release**.

**Dictados:** igual que las conferencias, pero con una etiqueta (*tag*) que empiece por `dictados` (por ejemplo `dictados2` o `dictados-saint-germain`). Salen en la sección **Dictados**.

**Música por temáticas:**
Funciona igual, pero la etiqueta (*tag*) debe empezar por `musica` (por ejemplo `musica2`, `musica-relajacion` o `musica-mantras`). Esas colecciones salen en la sección **Música**. Ahí la app no guarda el minuto donde ibas, reproduce siempre a velocidad normal y tiene botón **Aleatorio**.

**Otro repositorio solo de música (opcional):**
Si tus álbumes están en otro repositorio, escribe su nombre en `config.js`, en `MUSICA_REPO` (por ejemplo `"honArevalo855/musica"`). Todos sus Releases salen como álbumes en **Música**, con cualquier tag.

**Títulos con tildes (opcional):**
GitHub cambia los espacios de los nombres de archivo por puntos y a veces quita las tildes. La app limpia los puntos sola. Si quieres que un título se vea exacto, escríbelo en la **descripción** del Release, una línea por audio, con el número del archivo:
```
1. La idolatría y la prueba de fuego
2. Los Cinco Budas Dhyani
```

Notas:
- Pon números al inicio de los nombres (`01 - ...`, `02 - ...`) para que salgan en orden.
- La app revisa si hay novedades cada 15 minutos. Para verlas de una vez, toca **↻**.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app |
| `config.js` | El título y el nombre del repositorio |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Permiten instalarla como app |
| `diagnostico.html` | Página de pruebas: `…/conferencias/diagnostico.html` |

## Límites

- GitHub permite 60 consultas de la lista por hora desde cada conexión. La app guarda la lista en el aparato, así que el uso normal no se acerca a ese límite.
- Cada archivo puede pesar hasta 2 GB.
- El repositorio es público: cualquiera que tenga el enlace puede escuchar los audios. Compártelo solo con tu familia.

## Escuchar sin internet
En cualquier colección, Favoritos o playlist toca **Descargar**. Los audios se descargan a través del puente gratuito de Cloudflare (`PUENTE` en `config.js`) y quedan guardados en ese aparato. Las canciones descargadas muestran ⬇︎. Sin internet, la app reproduce solo esas.
