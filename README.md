# Ryomixed

> Descarga contenido de redes sociales de forma rápida y sin marca de agua.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

---

## Acerca del proyecto

**Ryomixed** es una aplicación web construida con Next.js que permite a los usuarios pegar enlaces de contenido de redes sociales (inicialmente enfocado en TikTok) para obtener una vista previa y descargar el archivo directamente, sin marca de agua.

El flujo es sencillo: el usuario pega la URL, el sistema valida la plataforma, consulta la API externa correspondiente, muestra una vista previa del contenido y permite descargarlo mediante un proxy seguro que respeta los límites de tamaño y los encabezados de rango.

## Autor

**Elaehtdv**

---

## Características

- ✅ Pegar y descargar enlaces de TikTok sin marca de agua
- ✅ Vista previa de video y galería de imágenes (posts tipo carrusel)
- ✅ Descarga directa de MP4 y audio MP3
- ✅ Validación de URLs y detección automática de plataforma
- ✅ Protección contra SSRF con allowlist de hosts de medios permitidos
- ✅ Rate limiting por IP y deduplicación de peticiones en vuelo
- ✅ Caché de respuestas con TTL acotado para evitar llamadas innecesarias a APIs externas
- ✅ Manejo de enlaces expirados con mensaje accionable al usuario
- ✅ Barra de progreso simulada durante la descarga
- ✅ Interfaz responsiva y adaptada a móviles

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Lenguaje | TypeScript (strict mode) |
| Estilos | CSS Modules / Tailwind-like utilities |
| Iconos | Lucide React |
| Despliegue | Vercel (recomendado) |
| Linter | ESLint |
| Tipos | `tsc --noEmit` |

---

## Rutas de la API

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/tiktok` | `POST` | Valida una URL de TikTok, consulta la API externa y normaliza la respuesta (título, autor, portada, URL de descarga, duración, etc.) |
| `/api/proxy` | `GET` / `HEAD` | Proxy seguro para descargar medios externos (tiktokcdn, etc.) con soporte de encabezados `Range`, límite de 500 MB y `Content-Disposition` opcional |

---

## Instalación y desarrollo

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd Ryomixed

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

### Scripts disponibles

```bash
npm run dev     # Servidor de desarrollo con Hot Reload
npm run build   # Build de producción (Next.js)
npm run start   # Servidor de producción
npm run lint    # Linter con ESLint
```

---

## Variables de entorno

Copia `.env.example` a `.env.local` y ajusta los valores:

```bash
cp .env.example .env.local
```

| Variable | Requerida | Descripción |
|----------|-----------|-------------|
| `ALLOWED_DEV_ORIGINS` | Opcional | Orígenes permitidos en modo desarrollo (para acceso desde red local). Separados por comas. |

> **Nota:** Para el MVP actual (soporte TikTok) no se requieren variables de entorno obligatorias en producción. Todas las llamadas a APIs externas se resuelven desde las rutas API del propio servidor.

---

## Despliegue en Vercel

La forma más sencilla de desplegar Ryomixed es usando [Vercel](https://vercel.com):

1. Sube el código a un repositorio Git.
2. Conecta el repositorio en [Vercel](https://vercel.com/new).
3. Configura las variables de entorno si es necesario (opcional para el MVP actual).
4. Despliega.

Más información: [Documentación de despliegue de Next.js](https://nextjs.org/docs/app/building-your-application/deploying)

---

## Estado del proyecto

- ✅ **MVP funcional**: descarga de contenido de TikTok
- 🚧 **En roadmap**: soporte para más plataformas (Instagram, YouTube, Pinterest)
- 📋 **Próximos pasos**: módulo de descarga de video HLS mediante yt-dlp + ffmpeg para pines de Pinterest

---

## Licencia

MIT License. Ver [LICENSE](LICENSE) para más detalles.

---

Desarrollado con ❤️ por **Elaehtdv**
