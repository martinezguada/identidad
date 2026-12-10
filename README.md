# IDENTIDAD — sitio web + demo p5.js

## Archivos
- `index.html`: estructura de la página y navegación entre PROYECTO y DEMO.
- `styles.css`: diseño visual y adaptación a pantallas pequeñas.
- `sketch.js`: experiencia interactiva hecha con p5.js y p5.sound.

## Probar en tu computadora
La forma más sencilla es abrir `index.html` en un navegador con conexión a internet. Las bibliotecas p5.js y p5.sound se cargan desde CDN.

Si el navegador bloquea alguna función al abrir el archivo directamente, ejecutá un servidor local (por ejemplo, la extensión Live Server de Visual Studio Code).

## Publicar con GitHub Pages
1. Creá un repositorio en GitHub.
2. Subí los tres archivos (`index.html`, `styles.css`, `sketch.js`) a la raíz del repositorio.
3. Entrá en Settings → Pages.
4. En Build and deployment, elegí Deploy from a branch.
5. Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
6. GitHub te va a mostrar la URL pública cuando termine de publicar.

## Personalización
- Cambiá los textos de presentación en `index.html`.
- Cambiá colores, tipografías y espaciados en `styles.css`.
- Cambiá frecuencias, formas de onda y colores de los módulos en `sketch.js`, dentro de `squareData`.

La demo usa audio generado por osciladores, no archivos de audio externos. El navegador requiere una interacción del usuario para habilitar el sonido.
