# Zasa Launcher · página web

Página de **Zasa Launcher** (ZickGamerrr Client). Es HTML, CSS y JavaScript sin dependencias, lista para GitHub Pages.

```
index.html      la página
styles.css      estilos y animaciones
app.js          datos (versión, modpacks, autos) y animaciones
assets/         imágenes (fondos, logo, fotos de los autos)
.nojekyll       le dice a GitHub Pages que publique los archivos tal cual
```

## Publicarla en GitHub Pages

1. Crea un repositorio **público** en GitHub, por ejemplo `zasa-launcher`.
2. Descomprime el `.zip`. En el repositorio pulsa **Add file → Upload files** y arrastra **todo el contenido** de la carpeta (`index.html`, `styles.css`, `app.js`, `README.md`, `.nojekyll` y la carpeta `assets`). Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En **Source** elige **Deploy from a branch**, rama **main** y carpeta **/(root)**. Pulsa **Save**.
   Si ya tenías una versión anterior subida, sube los archivos nuevos encima y borra del repositorio la carpeta `assets/autos` y los `.jpg` de `assets/` (menos `og-image.jpg`): ya no se usan.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/zasa-launcher/`.

Si llamas al repositorio `TU-USUARIO.github.io`, la dirección es directamente `https://TU-USUARIO.github.io/`.

## Cambiar cosas

Casi todo está al principio de `app.js`:

| Qué | Dónde |
|---|---|
| Botones **Descargar** | No hay que tocar nada. Bajan `ZasaLauncher-Setup.exe` de la última release de GitHub del mismo repositorio de la web (`https://github.com/usuario/repositorio/releases/latest/download/ZasaLauncher-Setup.exe`). Zasa Admin lo sube allí al publicar cada versión. |
| Versión y tamaño que se muestran | Se leen solos de la última release. `CONFIG.version` y `CONFIG.downloadSize` solo se ven si GitHub no responde. |
| Repositorio | `CONFIG.github`: vacío funciona en `usuario.github.io/repositorio`. Ponlo (`usuario/repositorio`) solo si usas un dominio propio. |
| Huecos de **Próximamente** en modpacks | `CONFIG.modpackSlots` |
| Modpacks (nombre, versión, descripción, etiquetas) | `MODPACKS` |
| Publicar **Zasa Autos RTX** | en `MODPACKS`, cambia su `status` de `'proximamente'` a `'disponible'` y pon su `version` |
| Autos del garaje | `AUTOS` (la foto de cada uno es `assets/auto-<id>.webp`) |

Etiquetas de los modpacks para los filtros: `autos`, `rtx`, `optimizacion`.

### Imágenes

Puedes reemplazar cualquier imagen por otra **con el mismo nombre**:

| Archivo | Dónde sale | Tamaño recomendado |
|---|---|---|
| `assets/bg-hero.webp` | fondo de la portada | 1920×1080 |
| `assets/bg-modpacks.webp` | fondo de Modpacks | 1920×1080 |
| `assets/bg-autos-std.webp` | fondo del garaje, modo Estándar | 1920×1080 |
| `assets/bg-autos-rtx.webp` | fondo del garaje, modo RTX | 1920×1080 |
| `assets/bg-downloads.webp` | fondo de Descargas | 1920×1080 |
| `assets/launcher-inicio.webp`, `assets/launcher-login.webp` | capturas del launcher | 1240×780 |
| `assets/logo.png`, `assets/favicon.png` | logo y icono de la pestaña | 160×160 y 64×64 |
| `assets/auto-<id>.webp` | fotos de los autos (por ejemplo `auto-gt3.webp`) | 640×400 |
| `assets/og-image.jpg` | vista previa al compartir el enlace | 1200×630 |

Las imágenes están en **WebP** (pesan un 40 % menos que en JPG). Si cambias una, guárdala como .webp con el mismo nombre; puedes convertirla gratis en https://squoosh.app. Todas van directamente dentro de `assets/`, sin subcarpetas.

Mientras una imagen carga se ve un fondo animado y luego aparece con un fundido. Si no carga, se reintenta una vez y, si sigue fallando, se muestra un recuadro con el nombre en lugar de una imagen rota.

Para que la vista previa al compartir funcione en todas las redes, cambia en `index.html` `content="assets/og-image.jpg"` por la dirección completa, por ejemplo `https://TU-USUARIO.github.io/zasa-launcher/assets/og-image.jpg`.

## Si después de subir cambios la web se ve igual

GitHub Pages tarda 1 o 2 minutos en publicar y el navegador guarda los archivos unos minutos. Recarga con **Ctrl + F5**. Si cambias `app.js` o `styles.css`, sube también el número `?v=` que aparece en `index.html` (por ejemplo de `20261221-3` a `20261221-4`): así todos los visitantes reciben la versión nueva al momento.

## Notas

- La sección **Configuración del cliente** es una vista previa interactiva: lo que se guarda ahí queda solo en el navegador de cada visitante.
- Si el visitante tiene activado "reducir movimiento" en su sistema, se desactivan el parallax, las partículas y las animaciones.

## Botón de descarga (GitHub Releases)

Google Drive muestra una página de aviso con archivos grandes, así que el instalador se descarga desde las **Releases** del mismo repositorio de la web. Lo sube **Zasa Admin**:

1. En Zasa Admin → **Actualizar launcher** → **Descarga desde tu página web**, pulsa **Crear token**.
2. En GitHub: **Repository access** → *Only select repositories* → el repositorio de la web. **Permissions** → **Contents**: *Read and write*. Genera el token y cópialo.
3. Pega el repositorio y el token en Zasa Admin y pulsa **Guardar y comprobar**.
4. Pulsa **Subir vX.Y.Z a GitHub** para subir la versión actual. Las siguientes se suben solas al pulsar **Publicar actualización**.

El repositorio necesita tener los archivos de la web subidos antes (una release no se puede crear en un repositorio vacío).
