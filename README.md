# ENCOSER Maritime Solutions — SPA

Rediseño moderno del sitio corporativo de ENCOSER Maritime Solutions: una single-page application estática con estética **"Abyssal Depth"** (azul abismal + acentos cyan bioluminiscentes), tipografía editorial *Fraunces + Manrope*, animaciones CSS y JS vanilla.

Cero dependencias. Cero build step. **Lista para GitHub Pages.**

---

## 🗂️ Estructura

```
encoser/
├── index.html      # Marcado completo (SPA, single page con secciones ancla)
├── styles.css      # Sistema de diseño completo
├── script.js       # Preloader, partículas, scroll reveal, menú móvil, idioma, form
└── README.md
```

## 🚀 Despliegue en GitHub Pages

### Opción A — Repositorio nuevo

1. Crea un repositorio público en GitHub (ej. `encoser-maritime-web`).
2. Sube los tres archivos (`index.html`, `styles.css`, `script.js`) a la rama `main`.
   ```bash
   git init
   git add .
   git commit -m "Initial deploy"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/encoser-maritime-web.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages**.
   - Source: `Deploy from a branch`
   - Branch: `main` · folder: `/ (root)`
   - **Save**.
4. En 1–2 minutos el sitio estará disponible en:
   ```
   https://<tu-usuario>.github.io/encoser-maritime-web/
   ```

### Opción B — Dominio personalizado (`encosermaritime.com`)

1. En **Settings → Pages → Custom domain** escribe `encosermaritime.com` y guarda.
2. En tu proveedor DNS, agrega:
   ```
   A     @     185.199.108.153
   A     @     185.199.109.153
   A     @     185.199.110.153
   A     @     185.199.111.153
   CNAME www   <tu-usuario>.github.io
   ```
3. Activa **Enforce HTTPS** una vez que el certificado se haya emitido.

### Opción C — Rama `gh-pages`

Si prefieres separar el código del sitio publicado:
```bash
git checkout --orphan gh-pages
git rm -rf .
# copiar index.html, styles.css, script.js
git add .
git commit -m "Publish"
git push origin gh-pages
```
Y en **Settings → Pages** elige la rama `gh-pages`.

---

## ✨ Highlights de diseño

- **Estética "Abyssal Depth"**: gradientes oceánicos profundos, *light beams* animados que sugieren la columna de agua, y partículas bioluminiscentes flotando hacia la superficie en el hero.
- **Tipografía expresiva**: *Fraunces* (serif editorial moderno con itálicas en cursiva) para titulares + *Manrope* (sans geométrico técnico) para cuerpo. Sin Inter ni Arial.
- **Sistema de tokens** con CSS variables (`--abyss`, `--accent`, `--ocean-mid`, etc.) — un punto único para cambiar marca o tema.
- **Glassmorphism medido**: navegación con backdrop-filter al hacer scroll, tarjetas con `rgba` + blur. Sin abusar.
- **Microinteracciones**:
  - Hero con líneas que aparecen escalonadas (animation-delay).
  - Partículas que ascienden con drift aleatorio.
  - Beams del hero con parallax sutil al mover el mouse.
  - Cards de servicios con highlight inferior animado al hover.
  - Anemómetro animado en la sección de aliados (BARANI Design).
- **Reveal on scroll** con IntersectionObserver — sin librerías externas.
- **Form con fallback `mailto:`** — funciona perfecto en GitHub Pages sin backend; si necesitas almacenamiento real, ver más abajo.
- **Mobile-first responsive** con menú hamburguesa drawer.
- **Soporte `prefers-reduced-motion`** para accesibilidad.
- **Conmutador ES/EN** preparado (estructura i18n base).

---

## 📝 Personalización rápida

| Cambio | Dónde |
|---|---|
| Colores | `styles.css` → `:root` (variables `--accent`, `--ocean`, etc.) |
| Tipografía | `index.html` (link de Google Fonts) + `styles.css` (variables `--font-display`, `--font-body`) |
| Textos | `index.html` directamente |
| Servicios (íconos SVG) | `index.html` → bloques `<article class="service">` |
| Teléfono / email | `index.html` (en hero meta y sección Contact + footer) |
| Idiomas | `script.js` → objeto `I18N` (extender claves) |

---

## 📡 Conectar el formulario a un backend real

El form usa `mailto:` como fallback (perfecto para GitHub Pages estático). Para recibir mensajes sin abrir el cliente del usuario, sustituye el bloque `form.addEventListener('submit', ...)` en `script.js` por una llamada `fetch` a:

- **[Formspree](https://formspree.io)** (gratis hasta cierto volumen): `<form action="https://formspree.io/f/<tu-id>" method="POST">`
- **[Web3Forms](https://web3forms.com)** (gratis): incluir `access_key` oculto.
- **[Getform](https://getform.io)** o **[Basin](https://usebasin.com)** — similares.
- Función serverless propia: Cloudflare Workers, Vercel/Netlify Functions.

---

## 🧭 Roadmap sugerido

- [ ] Subpáginas individuales por servicio (actualmente todo es ancla).
- [ ] Blog con archivos `.md` y un static site generator (Eleventy / Astro) si se requiere CMS-light.
- [ ] Imagery real de operaciones de buceo (reemplazar patrones SVG decorativos por fotografía).
- [ ] Galería de proyectos con casos de éxito.
- [ ] Integración con Google Maps embebido en sección Contacto.
- [ ] Schema.org JSON-LD para SEO local.

---

## 📜 Licencia

Código del template: MIT — úsalo libremente.
Marca, contenido textual y logos: © ENCOSER Maritime Solutions.
