# Portfolio de Agustina · presentado por Charo 🐾

Web de una sola página: intro de Charo, carrusel de trabajos, "¿Por qué te cuento esto?" y ficha de adopción.

## Cómo subirla a GitHub Pages (sin comandos)

1. Entrá a [github.com](https://github.com) y creá una cuenta (o iniciá sesión).
2. Arriba a la derecha: **+ → New repository**.
3. En **Repository name** poné exactamente: `TU-USUARIO.github.io`
   (cambiando TU-USUARIO por tu nombre de usuario de GitHub). Así la web queda en `https://TU-USUARIO.github.io`.
4. Dejalo en **Public** y tocá **Create repository**.
5. En la página que aparece, tocá el link **uploading an existing file**.
6. Descomprimí el .zip y **arrastrá todo lo que hay ADENTRO de la carpeta** (no la carpeta en sí): `index.html`, `styles.css`, `script.js`, `trabajos.js`, `404.html`, `.nojekyll`, `README.md` y las carpetas `img` y `cv`.
   - El archivo `.nojekyll` puede estar oculto. En Windows: en el Explorador, **Vista → Mostrar → Elementos ocultos**.
7. Abajo, tocá **Commit changes**.
8. Andá a **Settings → Pages**. En **Branch** elegí `main` y la carpeta `/ (root)`, y tocá **Save**.
9. Esperá uno o dos minutos y entrá a `https://TU-USUARIO.github.io`. ¡Listo!

## Cómo completar o cambiar cosas

**Textos de los trabajos, LinkedIn y mail:** están todos en `trabajos.js`. En GitHub, abrí el archivo, tocá el lápiz ✏️, cambiá lo que dice `[COMPLETAR]` y tocá **Commit changes**. La web se actualiza sola en uno o dos minutos.

**Fotos de los trabajos:** entrá a `img/trabajos/<nombre-del-trabajo>/` → **Add file → Upload files** y subí:
- `portada.jpg` → la tarjeta del carrusel
- `1.jpg`, `2.jpg`, `3.jpg`… → las imágenes de adentro del case, en orden

La web las encuentra sola (también acepta `.png` y `.webp`). Si un trabajo no tiene fotos todavía, muestra un aviso de Charo.

**Videos:** pegá el link de YouTube o Vimeo en `video: ""` del trabajo en `trabajos.js`.

**Sello "En el horno":** en `trabajos.js`, `enElHorno: true` lo muestra y `false` lo saca.

**CV:** subí tu PDF a la carpeta `cv` con el nombre `cv-agustina.pdf`. Hasta que no esté, el link de descarga no aparece.

**Foto tuya en la ficha (opcional):** subí `img/agustina.jpg` y aparece sola en la ficha de adopción.

Tamaño recomendado de las fotos: hasta 1600 px de ancho, comprimidas con squoosh.app o tinypng.com.
