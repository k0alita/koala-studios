# Koala Studios — Web Oficial

Web oficial del estudio indie Android **Koala Studios**, diseñada siguiendo la identidad visual de **Vialix** (`#141634`, `Fredoka`, `Nunito` y botones táctiles 3D).

## Estructura

- `index.html`: Portada del estudio, catálogo de juegos, escaparate Vialix V2 y filosofía del estudio (con Open Graph y JSON-LD).
- `privacy.html`: Política de privacidad de Vialix integrada con el diseño del estudio.
- `app-ads.txt`: Archivo de verificación de Google AdMob (`pub-7969879364272688`).
- `js/games.js`: Catálogo escalable de juegos (`STUDIO_GAMES`).
- `js/i18n.js`: Traducciones ES / EN.
- `js/main.js`: Filtros, carrusel de capturas, modal de detalle y lightbox.
- `css/style.css`: Sistema de estilos y responsive móvil/escritorio.
- `assets/vialix/`: Icono, gráfico de funciones y capturas promocionales V2.

## Añadir un nuevo juego

Abre `js/games.js` y añade un nuevo objeto al array `STUDIO_GAMES` (puedes copiar el de `vialix` o alguno de los proyectos `coming-soon`). Se renderizará automáticamente en la web con soporte ES/EN y modal de detalle.

## Vista previa en local

Al usar módulos ES (`type="module"`), ábrela con cualquier servidor estático local:

```powershell
npx serve .
```

## Despliegue

Es una web estática pura sin paso de build: puedes subir la carpeta directamente a **Vercel** o **GitHub Pages**.
