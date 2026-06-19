import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://kersencafe.com",
    defaultLocale: "es",
  },
  business: {
    name: "Kersen Coffeeroasters",
    legalName: "Kersen Coffeeroasters",
    logoText: "KERSEN",
    logo: "/kersen-logo.jpg",
    phone: "+54 9 223 668-0996",
    whatsapp: "5492236680996",
    address: "Güemes y Playa Grande, Mar del Plata",
    mapUrl: "https://maps.google.com/?q=Kersen+Cafe+Guemes+Mar+del+Plata",
    instagram: "kersencafe",
    hours: {
      es: "Todos los días de 8 a 20 hs",
      en: "Every day, 8am to 8pm",
    },
  },
  brand: {
    headingFont: "Fraunces",
    bodyFont: "DM Sans",
  },
  sections: ["hero", "offerings", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Café de especialidad",
      en: "Specialty coffee",
    },
    title: {
      es: "Cada taza, tostada con intención",
      en: "Every cup, roasted with intention",
    },
    subtitle: {
      es: "Café de especialidad tostado por nosotros, brunch que enamora y un espacio para quedarte. Te esperamos en Mar del Plata, Recoleta y Tucumán.",
      en: "House-roasted specialty coffee, brunch worth lingering over, and a space to stay a while. Find us in Mar del Plata, Recoleta and Tucumán.",
    },
    ctaText: {
      es: "Escribinos",
      en: "Message us",
    },
    backgroundImage: "/latte-pour.jpg",
  },
  offerings: {
    kind: "services",
    eyebrow: {
      es: "La experiencia Kersen",
      en: "The Kersen experience",
    },
    title: {
      es: "Café que se siente, comida que enamora",
      en: "Coffee you feel, food you'll love",
    },
    subtitle: {
      es: "Tostamos en casa y cuidamos cada detalle, del grano al plato.",
      en: "We roast in-house and obsess over every detail, from bean to plate.",
    },
    image: "/cafe-comida.png",
    imageCaption: {
      es: "Tostados de autor y espresso recién hecho.",
      en: "Signature toasties and freshly pulled espresso.",
    },
    items: [
      {
        name: { es: "Espresso & métodos", en: "Espresso & methods" },
        description: {
          es: "Cortados, flat white y filtrados que resaltan el origen de cada grano.",
          en: "Cortados, flat whites and filters that highlight each bean's origin.",
        },
      },
      {
        name: { es: "Tostado propio", en: "House roast" },
        description: {
          es: "Roasteamos en pequeñas tandas para una taza fresca, dulce y limpia.",
          en: "We roast in small batches for a fresh, sweet and clean cup.",
        },
      },
      {
        name: { es: "Brunch & tostados", en: "Brunch & toasties" },
        description: {
          es: "Tostados crocantes, bowls y opciones para acompañar tu café.",
          en: "Crispy toasties, bowls and bites to go with your coffee.",
        },
      },
      {
        name: { es: "Pastelería artesanal", en: "Artisan pastries" },
        description: {
          es: "Hecha en casa, todos los días, para el dulce de la tarde.",
          en: "Homemade every day, for that sweet afternoon moment.",
        },
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Quiénes somos",
      en: "Who we are",
    },
    title: {
      es: "Un café hecho de gente",
      en: "A café made of people",
    },
    body: {
      es: [
        "Kersen nació de una obsesión simple: que un buen café no sea un lujo, sino parte de tu día. Empezamos tostando en pequeñas tandas, probando orígenes y afinando cada perfil hasta dar con tazas dulces, limpias y memorables.",
        "Hoy somos un equipo que abre temprano y pone el alma en cada barra. Atrás de cada espresso hay manos que conocen el grano, su tueste y su historia. Eso es lo que servimos: cercanía, oficio y un lugar al que querés volver.",
      ],
      en: [
        "Kersen started from a simple obsession: that great coffee shouldn't be a luxury, but part of your day. We began roasting in small batches, exploring origins and tuning each profile until we landed on sweet, clean, memorable cups.",
        "Today we're a team that opens early and pours its heart into every bar. Behind each espresso are hands that know the bean, its roast and its story. That's what we serve: warmth, craft and a place you'll want to come back to.",
      ],
    },
    highlights: [
      { value: "3", label: { es: "Sucursales", en: "Locations" } },
      { value: "100%", label: { es: "Tostado propio", en: "House roasted" } },
      { value: "20+", label: { es: "Orígenes", en: "Origins" } },
    ],
    image: "/equipo.jpg",
  },
  locations: {
    eyebrow: {
      es: "Dónde encontrarnos",
      en: "Where to find us",
    },
    title: {
      es: "Tres ciudades, un mismo café",
      en: "Three cities, one coffee",
    },
    subtitle: {
      es: "Pasá a tomar algo rico estés donde estés.",
      en: "Drop by for something good wherever you are.",
    },
    image: "/interior.jpg",
    items: [
      {
        city: { es: "Mar del Plata", en: "Mar del Plata" },
        detail: {
          es: "Zona Güemes · Mitre · Playa Grande",
          en: "Güemes · Mitre · Playa Grande area",
        },
        mapUrl: "https://maps.google.com/?q=Kersen+Cafe+Guemes+Mar+del+Plata",
      },
      {
        city: { es: "Recoleta, CABA", en: "Recoleta, Buenos Aires" },
        detail: { es: "Juncal 2481", en: "Juncal 2481" },
        mapUrl: "https://maps.google.com/?q=Juncal+2481+Recoleta+CABA",
      },
      {
        city: { es: "Yerba Buena, Tucumán", en: "Yerba Buena, Tucumán" },
        detail: { es: "Florida Sur 343", en: "Florida Sur 343" },
        mapUrl: "https://maps.google.com/?q=Florida+Sur+343+Yerba+Buena+Tucuman",
      },
    ],
  },
  contact: {
    title: {
      es: "Pasá a tomar un café",
      en: "Come have a coffee",
    },
    subtitle: {
      es: "Reservas, eventos o simplemente saludar: escribinos y te respondemos al toque.",
      en: "Bookings, events or just to say hi: message us and we'll reply right away.",
    },
    whatsappMessage: {
      es: "¡Hola Kersen! Quería hacer una consulta.",
      en: "Hi Kersen! I'd like to make an inquiry.",
    },
  },
  seo: {
    title: {
      es: "Kersen Coffeeroasters — Café de especialidad en Mar del Plata, Recoleta y Tucumán",
      en: "Kersen Coffeeroasters — Specialty coffee in Mar del Plata, Recoleta & Tucumán",
    },
    description: {
      es: "Café de especialidad tostado por nosotros, brunch y pastelería artesanal. Kersen Coffeeroasters en Mar del Plata, Recoleta (CABA) y Yerba Buena (Tucumán).",
      en: "House-roasted specialty coffee, brunch and artisan pastries. Kersen Coffeeroasters in Mar del Plata, Recoleta (Buenos Aires) and Yerba Buena (Tucumán).",
    },
    keywords: [
      "café de especialidad",
      "coffeeroasters",
      "café Mar del Plata",
      "café Recoleta",
      "café Tucumán",
      "brunch",
      "Kersen",
    ],
    ogImage: "/latte-pour.jpg",
  },
};
