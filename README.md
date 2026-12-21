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
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/zasa-launcher/`.

Si llamas al repositorio `TU-USUARIO.github.io`, la dirección es directamente `https://TU-USUARIO.github.io/`.

## Cambiar cosas

Casi todo está al principio de `app.js`:

| Qué | Dónde |
|---|---|
| Versión y tamaño que se muestran | `CONFIG.version` y `CONFIG.downloadSize` (cámbialos al publicar una versión nueva del launcher) |
| Enlace de los botones **Descargar** | `CONFIG.downloadUrl`: descarga directa del instalador, sin abrir Google Drive. No hay que tocarlo: Zasa Admin reemplaza el archivo en cada actualización y el enlace sigue siendo el mismo. Si algún día cambia, cópialo en Zasa Admin → **Actualizar launcher** → **Enlace de descarga directa**. |
| Huecos de **Próximamente** en modpacks | `CONFIG.modpackSlots` |
| Modpacks (nombre, versión, descripción, etiquetas) | `MODPACKS` |
| Publicar **Zasa Autos RTX** | en `MODPACKS`, cambia su `status` de `'proximamente'` a `'disponible'` y pon su `version` |
| Autos del garaje | `AUTOS` (la foto de cada uno es `assets/autos/<id>.jpg`) |

Etiquetas de los modpacks para los filtros: `autos`, `rtx`, `optimizacion`.

### Imágenes

Puedes reemplazar cualquier imagen por otra **con el mismo nombre**:

| Archivo | Dónde sale | Tamaño recomendado |
|---|---|---|
| `assets/bg-hero.jpg` | fondo de la portada | 1920×1080 |
| `assets/bg-modpacks.jpg` | fondo de Modpacks | 1920×1080 |
| `assets/bg-autos-std.jpg` | fondo del garaje, modo Estándar | 1920×1080 |
| `assets/bg-autos-rtx.jpg` | fondo del garaje, modo RTX | 1920×1080 |
| `assets/bg-downloads.jpg` | fondo de Descargas | 1920×1080 |
| `assets/launcher-inicio.jpg`, `assets/launcher-login.jpg` | capturas del launcher | 1240×780 |
| `assets/logo.png`, `assets/favicon.png` | logo y icono de la pestaña | 160×160 y 64×64 |
| `assets/autos/*.jpg` | fotos de los autos | 640×400 |
| `assets/og-image.jpg` | vista previa al compartir el enlace | 1200×630 |

Usa JPG de menos de 300 KB para que cargue rápido. Para que la vista previa al compartir funcione en todas las redes, cambia en `index.html` `content="assets/og-image.jpg"` por la dirección completa, por ejemplo `https://TU-USUARIO.github.io/zasa-launcher/assets/og-image.jpg`.

## Notas

- La sección **Configuración del cliente** es una vista previa interactiva: lo que se guarda ahí queda solo en el navegador de cada visitante.
- Si el visitante tiene activado "reducir movimiento" en su sistema, se desactivan el parallax, las partículas y las animaciones.
