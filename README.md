# Sitio Web Corporativo — Procesadora Perú S.A.C.

> **Demo en vivo:** [procesadora-peru.vercel.app](https://web-procesadora-peru.vercel.app/) *(próximamente)*

Sitio web corporativo de Procesadora Perú S.A.C., empresa agroindustrial peruana. Desarrollado con React 19 + Vite + Tailwind CSS.

## Páginas

- **Inicio** — Hero, propuesta de valor y productos destacados
- **Nosotros** — Historia y misión de la empresa
- **Productos** — Catálogo de productos agroindustriales
- **Contacto** — Formulario con EmailJS y validación reCAPTCHA
- **Libro de Reclamaciones** — Formulario oficial de reclamaciones
- **Términos y Condiciones**

## Tecnologías

- React 19 + Vite 8
- Tailwind CSS v4
- React Router DOM v7
- i18next (internacionalización ES/EN)
- EmailJS (formulario de contacto sin backend)
- React Hook Form + Zod (validación)
- Framer Motion (animaciones)
- Google reCAPTCHA v2

## Instalación local

```bash
git clone https://github.com/AlonsoUSAT/web-procesadora-peru.git
cd web-procesadora-peru
npm install
```

Crea un archivo `.env` basado en `.env.example` con tus propias claves de EmailJS y reCAPTCHA.

```bash
npm run dev
```

## Variables de entorno

Ver `.env.example`. Las claves de EmailJS y reCAPTCHA son públicas por diseño (se exponen en el frontend), pero cada desarrollador debe usar las suyas propias.

## Despliegue

Configurado para Vercel. El archivo `vercel.json` maneja el routing de React Router para que las rutas como `/productos` o `/contacto` no den 404 al refrescar.

## Parte de un ecosistema mayor

Este sitio es uno de tres sistemas integrados desarrollados para Procesadora Perú:

- **App Android** (offline-first, toma de inventario en campo) → [inventory_taking_app](https://github.com/ProgramadorZ007/inventory_taking_app)
- **Intranet Web GIS** (monitoreo en tiempo real) → [intranet-procesadora-peru](https://github.com/AlonsoUSAT/intranet-procesadora-peru)
- **Sitio web corporativo** (este repositorio)
