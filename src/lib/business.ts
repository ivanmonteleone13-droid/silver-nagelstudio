export const business = {
  name: "Silver Nagelstudio",
  tagline: "Certifierad nagelterapeut i Råby, Uppsala",
  description:
    "Hej mitt namn är Beatrix, jag är Diplomerad/Certifierad nagelterapeut/nagelteknolog. Jag har många års erfarenhet inom branchen. Hos mig kan du alltid känna dig välkommen och väl omhändertagen — Råbyvägen 63, Uppsala.",
  category: "Nagelstudio",
  address: {
    street: "Råbyvägen 63",
    postalCode: "754 29",
    city: "Uppsala",
    country: "Sverige",
  },
  phone: "070-624 42 83",
  phoneLink: "tel:+46706244283",
  email: "eatrix.92@gmail.com" as string | null,
  emailLink: "mailto:eatrix.92@gmail.com" as string | null,
  bookingUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
  bookingLabel: "Boka på Bokadirekt",
  websiteUrl: null as string | null,
  logoImage: "/images/logo.jpg" as string | null,
  heroImage: "/images/hero.jpg",
  aboutImage: "/images/gallery-2.jpg",
  facebookUrl: null as string | null,
  instagramUrl: null as string | null,
  owner: "Beatrix",
  rating: 4.8,
  reviewCount: 213,
  foundedYear: 2015,
  coordinates: { lat: 59.8773, lng: 17.66 },
  hours: {
    note: "Ring gärna innan besök.",
    regular: [
      { day: "Måndag", hours: "10:00 – 17:00" },
      { day: "Tisdag", hours: "10:00 – 17:00" },
      { day: "Onsdag", hours: "10:00 – 17:00" },
      { day: "Torsdag", hours: "10:00 – 17:00" },
      { day: "Fredag", hours: "10:00 – 17:00" },
      { day: "Lördag", hours: "Stängt" },
      { day: "Söndag", hours: "Stängt" },
    ],
  },
  trustBadges: [
    { label: "4,8 på Bokadirekt", icon: "star" },
    { label: "213+ verifierade omdömen", icon: "reviews" },
    { label: "Certifierad nagelterapeut", icon: "location" },
    { label: "Råby, Uppsala", icon: "student" },
  ],
  usps: [
    {
      title: "Certifierad Beatrix",
      description: "Utbildad nagelterapeut med fokus på hållbara och vackra resultat.",
    },
    {
      title: "Gel & akryl",
      description: "Både gelénaglar och akrylnaglar — vi hjälper dig välja rätt metod.",
    },
    {
      title: "Fotbehandling",
      description: "Komplett fotvård och manikyr under samma tak.",
    },
    {
      title: "Handmassage ingår",
      description: "Avslappnande handmassage som bonus till din manikyr.",
    },
    {
      title: "Lokal favorit i Råby",
      description: "Nära hemmet för boende i Råby, Gottsunda och närområdet.",
    },
    {
      title: "Personlig service",
      description: "Varje kund får tid och uppmärksamhet — inga löpande band.",
    },
  ],
  services: [
    {
      id: "gel-naglar",
      name: "Gelénaglar",
      icon: "💅",
      description: "Gelénaglar hos Silver Nagelstudio — noggrant utfört med premiumprodukter och personlig service.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "akrylnaglar",
      name: "Akrylnaglar",
      icon: "💎",
      description: "Akrylnaglar hos Silver Nagelstudio — noggrant utfört med premiumprodukter och personlig service.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "fotbehandling",
      name: "Fotbehandling",
      icon: "🦶",
      description: "Fotbehandling hos Silver Nagelstudio — noggrant utfört med premiumprodukter och personlig service.",
      duration: "30–90 min",
      priceFrom: 650,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "manikyr-med-gellack",
      name: "Manikyr med gellack",
      icon: "✨",
      description: "Manikyr med gellack hos Silver Nagelstudio — noggrant utfört med premiumprodukter och personlig service.",
      duration: "30–90 min",
      priceFrom: 420,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "handmassage",
      name: "Handmassage",
      icon: "💆",
      description: "Handmassage hos Silver Nagelstudio — noggrant utfört med premiumprodukter och personlig service.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
  ],
  gallery: [
    { id: 1, label: "Gelénaglar", image: "/images/gallery-1.jpg" },
    { id: 2, label: "Akryl design", image: "/images/gallery-2.jpg" },
    { id: 3, label: "Nageldesign", image: "/images/gallery-3.jpg" },
    { id: 4, label: "Manikyr", image: "/images/gallery-4.jpg" },
    { id: 5, label: "Resultat", image: "/images/gallery-5.jpg" },
    { id: 6, label: "Studio", image: "/images/gallery-6.jpg" },
  ],
  testimonials: [
    {
      text: "🌟🌟🌟",
      author: "Anna E.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
      rating: 5,
      date: "2026-06-02",
    },
    {
      text: "Mycket fint arbete! Beatrix jobbar noggrant och är mycket lyhörd för kundens önskemål och har kundens bästa i åtanke hela tiden.",
      author: "Amelie B.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
      rating: 5,
      date: "2026-05-02",
    },
    {
      text: "Alltid bra service och naglar som gör att jag alltid säger wow!",
      author: "Emilia F.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
      rating: 5,
      date: "2026-04-28",
    },
    {
      text: "Nöjd med mina naglar.Jag kommer definitivt tillbaka, trevlig bemötande ,tack",
      author: "Selam F.",
      source: "Bokadirekt",
      sourceUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
      rating: 4,
      date: "2026-03-24",
    },
  ],
  about: {
    headline: "Certifierad nagelvård i Råby",
    paragraphs: [
      "Hej mitt namn är Beatrix, jag är Diplomerad/Certifierad nagelterapeut/nagelteknolog. Jag har många års erfarenhet inom branchen. Du kan vara säkert att du får bästa behandling. Hos mig kan du alltid känna dig välkommen och väl omhändertagen.",
      "Silver Nagelstudio på Råbyvägen 63 erbjuder gelénaglar, akrylnaglar, fotbehandling, manikyr och handmassage — med 4,8 i snittbetyg och 213 recensioner på Bokadirekt.",
      "Boka via Bokadirekt eller ring 070-624 42 83. Varmt välkommen! Mvh / Beatrix",
    ],
  },
  faq: [
    {
      question: "Var ligger Silver Nagelstudio?",
      answer: "Vi finns på Råbyvägen 63, 754 29 Uppsala. Enkelt att hitta — se karta på vår kontaktsida.",
    },
    {
      question: "Hur bokar jag tid hos Silver Nagelstudio?",
      answer: "Enklast bokar du via Bokadirekt på vår profilsida. Du kan också ringa 070-624 42 83 för personlig hjälp.",
    },
    {
      question: "Vad säger andra kunder om Silver Nagelstudio?",
      answer: "Vi har 4,8 i snittbetyg baserat på 213+ recensioner på Bokadirekt — ett förtroende vi värnar om.",
    },
    {
      question: "Vilka öppettider har ni?",
      answer: "Se aktuella öppettider på Bokadirekt eller kontaktsidan. Vi rekommenderar att boka tid i förväg.",
    },
    {
      question: "Kan jag avboka eller omboka min tid?",
      answer: "Ja, via Bokadirekt kan du hantera din bokning. Kontakta oss vid frågor så hjälper vi dig.",
    },
    {
      question: "Hur länge håller gelénaglar?",
      answer: "Gelénaglar håller normalt 2–3 veckor utan att chip:a. Påfyllning rekommenderas var 2–3:e vecka.",
    },
    {
      question: "Vad kostar nagelförlängning?",
      answer: "Priset varierar beroende på metod (gel/akryl) och design. Se Bokadirekt för aktuella priser eller ring oss.",
    },
    {
      question: "Kan jag ta med egen design?",
      answer: "Absolut! Visa en bild eller beskriv din idé så anpassar vi designen efter dina önskemål.",
    },
    {
      question: "Skadar nagelförlängning den naturliga nageln?",
      answer: "Med korrekt applicering och skonsam borttagning påverkas den naturliga nageln minimalt. Vi prioriterar nagelns hälsa.",
    },
  ],
  seoKeywords: [
    "nagelstudio Råby",
    "gelénaglar Uppsala",
    "fotvård Uppsala",
    "manikyr Uppsala",
    "Silver Nagelstudio",
    "Beatrix nagelterapeut",
  ],
  brandColors: {
    primary: "#546E7A",
    secondary: "#B0BEC5",
    accent: "#ECEFF1",
    dark: "#37474F",
  },
} as const;

export function getFullAddress() {
  const { street, postalCode, city } = business.address;
  return `${street}, ${postalCode} ${city}`;
}

export function getMapsEmbedUrl() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

export function getMapsLink() {
  const query = encodeURIComponent(getFullAddress());
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function formatPrice(amount: number | null) {
  if (amount === null) return "Pris på förfrågan";
  return `från ${amount} kr`;
}
