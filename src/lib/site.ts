// Verified facts only (sources: Google Maps listing, med.tn profile, tabibi.tn), checked 2026-12-10.
export type Locale = "fr" | "ar";

export const site = {
  name: "Dr Haithem Elleuch",
  nameAr: "د. هيثم العش",
  title: "Chirurgien orthopédiste et traumatologue",
  phone: "50801481",
  /** Cabinet (secretariat) line, from his business card. */
  phone2: "23508550",
  whatsapp: "50801481",
  /** On his business card (med.tn image). */
  email: "dr.haithem.elleuch@gmail.com",
  address: "Violette Medical Center, cabinet A2-1 (2e étage), avenue Hédi Nouira, Ennasr 2",
  addressAr: undefined as string | undefined,
  city: "Ariana",
  postcode: "2037",
  mapsUrl: "https://maps.google.com/?cid=10937057432893458757",
  medtnUrl: "https://www.med.tn/medecin/chirurgien-orthopediste-traumatologue/ariana/dr-haithem-elleuch-226362.html",
  geo: { lat: 36.8672095, lng: 10.1709061 },
  hours: ["Mo-Fr 08:00-18:00", "Sa 08:00-14:00"],
  rating: { value: "5,0", count: 147 },
  social: {
    facebook: undefined as string | undefined,
    instagram: undefined as string | undefined,
  },
  schemaType: "Physician",
  isPreview: true,
};

export const intlPhone = (local: string) => `+216${local.replace(/\D/g, "").replace(/^216/, "")}`;
export const displayPhone = (local: string) =>
  local.replace(/\D/g, "").replace(/^216/, "").replace(/(\d{2})(\d{3})(\d{3})/, "$1 $2 $3");
export const waLink = (local: string, text?: string) =>
  `https://wa.me/${intlPhone(local).slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
