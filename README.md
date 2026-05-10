# De Picos Pardos

Proyecto multimedia premium centrado en la experiencia de cinco cafeterías de Santiago de Compostela.

## Descripción

"De Picos Pardos" es una propuesta visual y sensorial que explora cómo la luz, el ambiente y la experiencia transforman la manera de vivir las cafeterías compostelanas. La página combina una estética editorial con una narrativa cinematográfica y un diseño elegante inspirado en tonos piedra, verde musgo, marrones café y beige cálido.

## Cafeterías analizadas

- Cáscara Café
- La Garita
- Rua Bella
- La Cuca
- Espacio X

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript moderno
- Leaflet para el mapa interactivo
- Google Fonts: Playfair Display y Poppins

## Estructura del proyecto

```
Cafeterías Santiago/
├── index.html
├── style.css
├── script.js
├── FOTOS/
│   ├── Cascara cafe.jpeg
│   ├── La Cuca.jpeg
│   └── Espacio X.jpeg
└── VIDEOS/
    ├── Cáscara Café.mp4
    ├── La Garita.mp4
    ├── Rua Bella.mp4
    ├── La Cuca.mp4
    └── Espacio X.mp4
```

## Cómo abrir el proyecto

1. Abre Visual Studio Code.
2. Abre la carpeta `Cafeterías Santiago`.
3. Abre `index.html`.
4. Usa Live Server para ver el sitio en el navegador.

## Cómo publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub llamado `cafeterias-santiago`.
2. Copia y ejecuta los comandos en la terminal de VS Code:

```bash
git init
git remote add origin https://github.com/TUUSUARIO/cafeterias-santiago.git
git add .
git commit -m "Proyecto cafeterias Santiago"
git branch -M main
git push -u origin main
```

3. En GitHub, abre el repositorio.
4. Ve a `Settings` > `Pages`.
5. Selecciona `Deploy from a branch`.
6. Elige la rama `main` y carpeta `/root`.
7. Haz clic en `Save`.

## Nota

Este proyecto usa rutas relativas para imágenes y videos, lo que asegura compatibilidad con GitHub Pages. Mantiene una experiencia responsive para móvil, tablet y computador, con un estilo visual sensorial y editorial.
