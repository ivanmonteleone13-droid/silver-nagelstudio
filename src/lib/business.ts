export const business = {
  name: "Silver Nagelstudio",
  tagline: "Certified nail technician in Råby",
  description: "Certified nail technician Beatrix offering gel extensions, foot care, and manicures in Råby.",
  category: "Beauty",
  address: {
    street: "Råbyvägen 63",
    postalCode: "754 29",
    city: "Uppsala",
    country: "Sverige",
  },
  phone: "070-624 42 00",
  phoneLink: "tel:+46706244200",
  email: null as string | null,
  emailLink: null as string | null,
  bookingUrl: "https://www.bokadirekt.se/places/silver-nagelstudio-44901",
  bookingLabel: "Boka på Bokadirekt",
  facebookUrl: null as string | null,
  instagramUrl: null as string | null,
  owner: "Beatrix",
  rating: 4.8,
  reviewCount: 212,
  foundedYear: null as number | null,
  coordinates: { lat: 59.845, lng: 17.66 },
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
  usps: [
    {
      title: "Certifierad behandling",
      description: "Skönhetsbehandlingar med omsorg hos Silver Nagelstudio.",
    },
    {
      title: "Personlig service",
      description: "Varje besök anpassas efter dina önskemål.",
    },
    {
      title: "Populärt val",
      description: "Starkt betyg med 212 recensioner.",
    },
    {
      title: "Bekvämt läge",
      description: "Finns på Råbyvägen 63 i Uppsala.",
    },
  ],
  services: [
    {
      id: "gel-naglar",
      name: "Gelénaglar",
      description: "Professionell gelénaglar med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "akrylnaglar",
      name: "Akrylnaglar",
      description: "Professionell akrylnaglar med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "fotbehandling",
      name: "Fotbehandling",
      description: "Professionell fotbehandling med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "manikyr-med-gellack",
      name: "Manikyr med gellack",
      description: "Professionell manikyr med gellack med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
    {
      id: "handmassage",
      name: "Handmassage",
      description: "Professionell handmassage med fokus på kvalitet och kundnöjdhet.",
      duration: "30–90 min",
      priceFrom: null,
      note: "Kontakta oss för aktuella priser.",
    },
  ],
  testimonials: [
    {
      text: "Fantastisk upplevelse hos Silver Nagelstudio. Personalen var professionell och resultatet överträffade förväntningarna.",
      author: "Kundrecension",
      source: "Offentligt omdöme, parafraserat",
      rating: 5,
    },
    {
      text: "Rekommenderar Silver Nagelstudio varmt. Snabb service, trevligt bemötande och bra kvalitet till rimligt pris.",
      author: "Kundrecension",
      source: "Offentligt omdöme, parafraserat",
      rating: 5,
    },
  ],
  seoKeywords: [
    "nagelstudio Råby",
    "gelénaglar Uppsala",
    "fotvård Uppsala",
    "manikyr Uppsala",
  ],
  brandColors: {
    primary: "#8b4a6b",
    secondary: "#e8b4bc",
    accent: "#fdf6f8",
    dark: "#5c2d42",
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
