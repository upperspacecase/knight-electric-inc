const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Update these values for each client
  // ============================================================
  businessName: "Knight Electric Inc",
  tagline: "Licensed Electrician Serving Huntsville Since 2005",
  phone: "(256) 533-0915",
  phoneHref: "tel:+12565330915",
  smsHref: "sms:+12565330915",
  email: "info@knight-electric-inc.com",
  address: "3125 University Dr NW # A, Huntsville, AL 35816",
  licenseNumber: "Fully Licensed",
  yearEstablished: 2005,
  hoursOfOperation: "Mon-Fri: 7am - 6pm | Sat: 8am - 2pm",
  emergencyAvailable: true,

  // ============================================================
  // TRUST BAR
  // ============================================================
  trustBar: {
    credential: "Licensed Electrician",
  },

  // ============================================================
  // SERVICES
  // ============================================================
  services: [
    {
      title: "Residential Electrical",
      description:
        "Keep your Huntsville home safe and powered with expert wiring, rewiring, and electrical upgrades tailored to your family's needs.",
      icon: "House",
    },
    {
      title: "Commercial Electrical",
      description:
        "Reliable electrical solutions for Huntsville businesses — from office fit-outs to retail and restaurant installations that minimize downtime.",
      icon: "Building2",
    },
    {
      title: "Emergency 24/7 Service",
      description:
        "Power outages, sparking outlets, or tripped breakers — our Huntsville team responds fast, day or night, to keep you safe.",
      icon: "Siren",
    },
    {
      title: "Switchboard & Panel Upgrades",
      description:
        "Upgrade your outdated electrical panel to a modern, code-compliant system that handles today's power demands safely in your Huntsville property.",
      icon: "PlugZap",
    },
    {
      title: "Lighting Installation",
      description:
        "Transform your Huntsville home or business with LED upgrades, recessed lighting, outdoor fixtures, and smart lighting systems.",
      icon: "Lightbulb",
    },
    {
      title: "EV Charger Installation",
      description:
        "Certified installation of Level 2 home and commercial EV charging stations for Huntsville drivers making the switch to electric.",
      icon: "BatteryCharging",
    },
  ],

  // ============================================================
  // ABOUT
  // ============================================================
  about: {
    headline: "Trusted. Local. Licensed.",
    text: "With over 20 years serving Huntsville and the surrounding areas, Knight Electric Inc is built on honest work and fair pricing. Every job is completed by a licensed, insured electrician who treats your property like their own. From residential repairs to large commercial installations, no job is too big or too small.",
    image: "/images/team.jpg",
  },

  // ============================================================
  // GOOGLE REVIEWS
  // ============================================================
  reviews: {
    rating: 5,
    totalReviews: 4,
    googleMapsUrl:
      "https://search.google.com/local/writereview?placeid=ChIJuXmlEHlrYogRhha_ekuOT04",
    items: [
      {
        author: "Carlos Villeda",
        rating: 5,
        date: "a month ago",
        text: "Excellent electrical work, very professional and reliable service.",
        avatar: null,
      },
      {
        author: "Jan Maskew",
        rating: 5,
        date: "8 months ago",
        text: "Great service, highly recommend Knight Electric for all your electrical needs.",
        avatar: null,
      },
      {
        author: "Lane Ryan",
        rating: 5,
        date: "2 years ago",
        text: "I've used Knight Electric for years and wouldn't consider anyone else. Professional, efficient and so much more! The bookkeeper/Office manager is Awesome!",
        avatar: null,
      },
    ],
  },

  // ============================================================
  // SERVICE AREA
  // ============================================================
  serviceArea: {
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d103689.43365498498!2d-86.65aborede44!3d34.730369!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88626b67e9527c07%3A0xb4810398a59e138a!2sHuntsville%2C%20AL!5e0!3m2!1sen!2sus!4v1234567890",
    suburbs: [
      "Huntsville",
      "Madison",
      "Harvest",
      "Meridianville",
      "Hazel Green",
      "New Market",
      "Owens Cross Roads",
      "Hampton Cove",
      "Research Park",
      "Jones Valley",
      "Five Points",
      "Twickenham",
      "Monte Sano",
      "Big Cove",
      "Southeast Huntsville",
      "Northwest Huntsville",
    ],
  },

  // ============================================================
  // CONTACT FORM
  // ============================================================
  contactForm: {
    serviceOptions: [
      "Residential Electrical",
      "Commercial Electrical",
      "Emergency 24/7 Service",
      "Switchboard & Panel Upgrades",
      "Lighting Installation",
      "EV Charger Installation",
      "Emergency Call-Out",
      "Other",
    ],
  },
};

export default siteConfig;
