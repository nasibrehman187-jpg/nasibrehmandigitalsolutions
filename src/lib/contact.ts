export const CONTACT_INFO = {
  name: "Nasib Rehman",
  brand: "Digital Solution",
  phone: "+92 306 2320099",
  phoneRaw: "923062320099",
  phoneTel: "+923062320099",
  whatsappUrl: "https://wa.me/923062320099",
  email: "nasibrehman187@gmail.com",
  location: "Khairpur, Sindh, Pakistan",
  mapsUrl: "https://maps.google.com/?q=Khairpur,+Sindh,+Pakistan",
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) return CONTACT_INFO.whatsappUrl;
  return `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
