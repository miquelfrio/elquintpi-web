// Contacto centralizado. Los datos vienen de config.json (los inyecta build.mjs).
/* global __SITE_CONFIG__ */
export const SITE = __SITE_CONFIG__;

// Envía una solicitud: WhatsApp si hay número, si no correo, si no la página de contacto.
export function sendRequest(text) {
  const msg = encodeURIComponent(text);
  if (SITE.whatsapp) {
    window.open(`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${msg}`, "_blank", "noopener");
  } else if (SITE.email) {
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Solicitud desde la web")}&body=${msg}`;
  } else {
    window.location.href = "/contacto/";
  }
}

export function goReserve(params = {}) {
  const q = new URLSearchParams(params).toString();
  window.location.href = `/reservas/${q ? "?" + q : ""}#checkout`;
}
