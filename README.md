# Fiore Studio Creativo — Web

Sitio multipágina (HTML, CSS y JavaScript, sin dependencias ni build): Inicio, Proyectos, Servicios, Sobre mí y Contacto, con navegación compartida para **Fiorella Rospigliosi · Fiore Studio Creativo**, diseñadora de interiores en Lima, Perú.

## Ver el sitio

Abre `index.html` directamente en el navegador o levanta un servidor local:

```bash
python -m http.server 8080
```

Luego visita `http://localhost:8080`.

## Estructura

```
site/
├── index.html          # Inicio: hero, destacados, servicios, proceso, testimonios
├── proyectos.html      # Portafolio completo con filtros y lightbox
├── servicios.html      # Servicios, proceso, Aliada Creativa, cursos y FAQ
├── sobre-mi.html       # Sobre Fiorella y testimonios
├── contacto.html       # Formulario que compone el mensaje de WhatsApp + FAQ
├── assets/
│   ├── styles.css      # Estilos, animaciones y responsive
│   ├── app.js          # Enlaces, filtros, lightbox, menú, animaciones
│   ├── hero.webp
│   ├── fiorella.webp
│   ├── proyecto-*.webp # Portafolio
│   └── og.jpg          # Imagen para compartir en redes
└── README.md
```

## Configurar enlaces y redes

Todos los enlaces externos viven en `assets/app.js`, en el objeto `LINKS`:

```js
const LINKS = {
  whatsapp: "https://wa.me/51902452891?text=...",
  curso: "https://elerarose.gumroad.com/l/esucq",
  tiktok: "https://www.tiktok.com/@fiore.studiocreativo",
  instagram: "https://www.instagram.com/fiore.studiocreativo",
  linkedin: "https://www.linkedin.com/in/fiorella-rospigliosi-4140161a6/"
};
```

Los elementos del HTML usan `data-link="whatsapp"`, `data-link="curso"`, etc. Si cambias una URL aquí, se actualiza en toda la web (cabecera, menú móvil, secciones, CTA, footer y botón flotante).

> **Pendiente de confirmar:** los usuarios de TikTok e Instagram son una referencia. Reemplázalos por los reales en `LINKS`.

## Editar contenido

- **Textos, secciones y proyectos:** `index.html`.
- **Datos del lightbox** (título, categoría, descripción y ruta de cada proyecto): arreglo `PROJECTS` en `assets/app.js`.
- **Colores y tipografía:** variables al inicio de `assets/styles.css` (`--paper`, `--ink`, `--lime`, etc.).
- **Imágenes:** reemplaza los `.webp` manteniendo el mismo nombre, o actualiza las rutas en `index.html` y `app.js`. Se recomienda WebP de 1200–1600 px de ancho y menos de 200 KB.

## Publicar

El sitio es estático: sube el contenido de `site/` a cualquier hosting.

- **Netlify / Vercel:** arrastra la carpeta `site` o conéctala a un repositorio. Sin comando de build; directorio de publicación: `site`.
- **GitHub Pages:** sube el contenido a la rama `gh-pages`.
- **Hosting tradicional (cPanel, etc.):** copia los archivos a `public_html`.

### Antes de publicar

1. Actualiza `og:image` en `index.html` con la URL absoluta final (por ejemplo `https://tudominio.com/assets/og.jpg`).
2. Añade la etiqueta `canonical` con el dominio definitivo.
3. Verifica los enlaces de TikTok e Instagram.
4. Si cambias de dominio, actualiza también `sameAs` en el JSON-LD de `index.html`.

## Accesibilidad y rendimiento

- Navegación por teclado, foco visible, `skip link`, `aria-*` en menú, filtros, FAQ y lightbox.
- Respeta `prefers-reduced-motion`.
- Imágenes con dimensiones declaradas, `loading="lazy"` y formatos WebP.
- Sin librerías externas; solo Google Fonts (Fraunces + Manrope).
