import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// El plan gratuito de EmailJS permite solo 2 plantillas, así que se comparten:
// - Aviso interno: una sola plantilla para Contacto y Libro de Reclamaciones.
//   Usa {{asunto}}, {{titulo}}, {{contenido}} y {{correo}} (Reply-To).
// - Confirmación: correo que recibe el cliente. Usa {{asunto}}, {{nombre}}, {{mensaje}}
//   y {{correo}}, para que cada formulario mande su propio texto.
const TEMPLATE_AVISO_INTERNO = 'template_x86i8im';
const TEMPLATE_CONFIRMACION = 'template_38hq7n2';

// Convierte [['Etiqueta', valor], ...] en líneas "Etiqueta: valor".
// La plantilla usa white-space: pre-line, así que los saltos de línea se respetan.
const formatearCampos = (campos) =>
  campos
    .map(([etiqueta, valor]) => `${etiqueta}: ${valor ? String(valor).trim() : 'No especificado'}`)
    .join('\n');

export function enviarAvisoInterno({ asunto, titulo, campos, correo }) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_AVISO_INTERNO,
    { asunto, titulo, contenido: formatearCampos(campos), correo },
    PUBLIC_KEY
  );
}

export function enviarConfirmacion({ nombre, correo, asunto, mensaje }) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_CONFIRMACION,
    { nombre, correo, asunto, mensaje, name: nombre, email: correo },
    PUBLIC_KEY
  );
}
