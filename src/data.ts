import { ServiceCategory, Testimonial, HighlightItem } from "./types";

export const SALON_INFO = {
  name: "LAYERS UNISEX SALON & MAKEUP STUDIO",
  tagline: "Unleash Your Inner Glamour – Premium Hair, Makeup, Skin & Nails",
  ownerTitle: "Premium Unisex Salon",
  category: "Artist | Salon | Makeup Studio",
  phone: "8090717149",
  whatsappFormatted: "918090717149",
  address: "Indira Nagar, Sector 14, Lucknow, Uttar Pradesh, India",
  googleMapsLink: "https://maps.app.goo.gl/dP3NNvUTVl1ZBvfT9",
  instagramLink: "https://www.instagram.com/layers_unisexsalon/",
  instagramUsername: "layers_unisexsalon",
  bioNotes: [
    "Venue & Out Station Makeup Available",
    "Professional Hair Treatments & Styling",
    "Advanced Skin Aesthetics & Custom Nail Art",
    "A Luxury Unisex Experience in Lucknow"
  ]
};
import heroImg from "./assets/images/salon_hero_1781586888239.jpg";
import bridalImg from "./assets/images/bridal1.jpg";
import hairImg from "./assets/images/Hair_style.jpg";
import nailImg from "./assets/images/Nail_art.jpg";
import nailImg from "./assets/images/Nail_art.jpg";c

export const IMAGES = {
  hero: heroImg,
  bridal: bridalImg,
  hair: hairImg,
  nail: nailImg,
  skinPlaceholder:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAECNdJSVz4vRhDtLv8bIcNfSMgMMMuUKEEtwoPZXUD0EnN4XBnmnqmxS4eZAQ2ZkhpNhz_pSeFHVz6cJ2AB50NVZUisSFE7xFK3XhQ5Vw01Ii04p87JgHXZmUxPfKArRe0eH7fg=s1360-w1360-h1020-rw"
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    title: "Venue & Outstation Makeup",
    description: "Travel available for luxury makeup sessions and hair treatments directly at your wedding or event venue.",
    iconName: "Truck"
  },
  {
    title: "Elite Unisex Services",
    description: "Customized premium grooming, cuts, styling, and treatments tailored perfectly for both Men and Women.",
    iconName: "Sparkles"
  },
  {
    title: "Located in Indira Nagar",
    description: "Centrally modern and luxurious flagship salon situated in Sec-14 Indira Nagar, Lucknow.",
    iconName: "MapPin"
  },
  {
    title: "WhatsApp Booking Info",
    description: "Real-time updates and quick slot reservation inquiries directly connected to our official customer care.",
    iconName: "MessageCircle"
  }
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "makeup",
    title: "Makeup & Bridal Studio",
    description: "Stunning HD, Airbrush and traditional makeup masterpieces, curated for weddings, special celebrations, and photoshoot events. Venue and outstation travel available.",
    iconName: "Sparkles",
    image: IMAGES.bridal,
    services: [
      {
        id: "m1",
        name: "Premium HD Bridal Makeup",
        description: "Flawless HD make-up with long-lasting premium international products, trial, contouring, and eyelashes.",
        price: "Inquire on WhatsApp",
        popular: true
      },
      {
        id: "m2",
        name: "Venues & Outstation Bridal Service",
        description: "Our bridal expert team travels to your wedding location/outstation venue for seamless styling.",
        price: "Custom Quote on WA"
      },
      {
        id: "m3",
        name: "Airbrush Luxury Bridal Makeup",
        description: "Ultra-lightweight premium airbrush technique, perfectly blended, sweat-proof, and photo-ready.",
        price: "Request Pricing"
      },
      {
        id: "m4",
        name: "Reception & Engagement Glam",
        description: "Sophisticated occasion-specific look with detailed hair buns/styling and elegant draping.",
        price: "Best Rates"
      },
      {
        id: "m5",
        name: "Party & Occasion Makeup",
        description: "Chic, glowy makeup ideal for cocktail parties, sangeet, anniversaries, or guest styling.",
        price: "Inquire Now",
        popular: true
      }
    ]
  },
  {
    id: "hair",
    title: "Hair Color & Treatments",
    description: "From global shades to advanced luxury therapies. Experience high-end Keratin, Botox, Nano-Plastia, and hair spas for luscious, breathtaking hair.",
    iconName: "Scissors",
    image: IMAGES.hair,
    services: [
      {
        id: "h1",
        name: "Global Premium Hair Color",
        description: "Full-head premium ammonia-free color with ultra shine lock technology.",
        price: "Starts at ₹3,499",
        popular: true
      },
      {
        id: "h2",
        name: "Adanced Balayage / Highlights",
        description: "Custom hand-painted French balayage or dimensional highlights suited to your hair texture.",
        price: "Tailored Quote"
      },
      {
        id: "h3",
        name: "Nano-Plastia Silk Therapy",
        description: "Premium hair straightening and restorative amino-acid treatment for smooth, healthy glass hair.",
        price: "Premium Service",
        popular: true
      },
      {
        id: "h4",
        name: "Hair Botox & Keratin Infusion",
        description: "Intense frizz control, strengthening, and deep repair system for damaged hair.",
        price: "Book Slot"
      },
      {
        id: "h5",
        name: "Unisex Designer Haircuts",
        description: "Precision customized hair makeover from our style directors for both men and women.",
        price: "Starts at ₹499"
      }
    ]
  },
  {
    id: "nails",
    title: "Nail Art & Extensions",
    description: "Elevate your look with gorgeous nails. Choose from gel overlays, durable extensions, and high-fashion nail art options.",
    iconName: "Feather",
    image: IMAGES.nail,
    services: [
      {
        id: "n1",
        name: "Acrylic Nail Extensions",
        description: "Superior long-lasting acrylic tips, masterfully shaped and set with base shine.",
        price: "Starts at ₹1,499",
        popular: true
      },
      {
        id: "n2",
        name: "Gel Polish Overlay",
        description: "Vibrant high-gloss chip-resistant gel polish cured under UV LED, lasting up to 4 weeks.",
        price: "Starts at ₹799"
      },
      {
        id: "n3",
        name: "Custom / Chrome Nail Art",
        description: "Intricate hand-painted themes, modern chrome shine, stone studs, and glitter accents.",
        price: "Custom Designs"
      },
      {
        id: "n4",
        name: "Luxury Manicure + Pedicure Spa",
        description: "Deep relaxation massage, scrubbing, nail shaping, cuticle therapy, and nourishing wraps.",
        price: "Starts at ₹1,199"
      }
    ]
  },
  {
    id: "skin",
    title: "Skin Aesthetics & Facials",
    description: "Nourish, brighten, and revitalize. Highly specialized skin facials, de-tanning systems, and hydra treatments for an instant, healthy glow.",
    iconName: "Sparkles",
    image: IMAGES.skinPlaceholder,
    services: [
      {
        id: "s1",
        name: "Advanced Hydrafacial Treatment",
        description: "Deep pore cleaning, peeling, blackhead extraction, and rich antioxidant serum infusion for stellar glow.",
        price: "Inquire Now",
        popular: true
      },
      {
        id: "s2",
        name: "O3+ Premium Facial Spa",
        description: "Luxury bright complexion formulation to reduce blemishes, tan, and pigment instantly.",
        price: "Starts at ₹2,199"
      },
      {
        id: "s3",
        name: "De-Tan & Skin Polishing",
        description: "Effective sun tan removal therapy with hydrating organic elements leaving skin soft and radiant.",
        price: "Starts at ₹999"
      },
      {
        id: "s4",
        name: "Organic Glow & Hydra Boost Facial",
        description: "A combination of botanical powerhouses and collagen boosts for mature and dry skin.",
        price: "Starts at ₹1,499"
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aakriti Mishra",
    rating: 5,
    text: "Layers did my wedding makeup in Lucknow, and they also travelled with our group outstation to Kanpur! The HD bridal look stayed fresh the entire day and photgraphed so cleanly. Everyone loved it!",
    source: "Google Review",
    date: "May 2026",
    serviceReceived: "Bridal Makeup & Styling"
  },
  {
    id: "t2",
    name: "Rohan Verma",
    rating: 5,
    text: "Excellent service! I got a hair makeover with Nanoplastia treatment. My hair feels incredibly soft and straight without heavy chemicals. The stylists are highly professional and gentle. Highly recommend for hair treatments in Indira Nagar.",
    source: "Instagram DM",
    date: "June 2026",
    serviceReceived: "Nanoplastia Silk Therapy"
  },
  {
    id: "t3",
    name: "Priya Sharma",
    rating: 5,
    text: "In love with my nail extensions! This is the only place in Indira Nagar sec14 that handles intricate chrome designs with absolute perfection. Staff is warm and the luxury interior makes the experience feel elite.",
    source: "Google Maps",
    date: "April 2026",
    serviceReceived: "Acrylic Nail Extensions + Nail Art"
  },
  {
    id: "t4",
    name: "Anjali Gupta",
    rating: 5,
    text: "Superb HydraFacial treatment today! Very clean machinery, sterile tools, and the calming massage at the end was therapeutic. Looking forward to my next session.",
    source: "WhatsApp feedback",
    date: "June 2026",
    serviceReceived: "Hydrafacial Service"
  }
];

export const INSTAGRAM_POSTS_MOCK = [
  {
    id: "p1",
    imageUrl: IMAGES.bridal,
    caption: "Magnificent bridal glam for our lovely client. ✨ Book your dates!",
    likes: "245",
    type: "Makeup"
  },
  {
    id: "p2",
    imageUrl: IMAGES.hair,
    caption: "Flawless balayage hair transformation. Fresh, healthy, and stylish!",
    likes: "189",
    type: "Hair"
  },
  {
    id: "p3",
    imageUrl: IMAGES.nail,
    caption: "Shining chrome nail art with extensions. 💅 Perfect style matching.",
    likes: "212",
    type: "Nail"
  },
  {
    id: "p4",
    imageUrl: IMAGES.hero,
    caption: "Experience modern unisex grooming at Sec-14, Indira Nagar Lucknow! 📍",
    likes: "310",
    type: "Salon"
  }
];
