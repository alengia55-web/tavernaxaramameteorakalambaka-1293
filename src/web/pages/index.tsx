import { useState, useEffect, useRef, useCallback } from "react";
import { useLang, LANGUAGES } from "../i18n/context";
import type { Lang } from "../i18n/translations";
import { translations } from "../i18n/translations";

// Mobile Video Landing Page Component - Only shown on mobile devices
const MobileVideoLanding = ({ onEnter, t }: { onEnter: () => void; t: typeof translations["en"] }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onEnter();
    }, 600);
  }, [onEnter]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black lg:hidden transition-all duration-600 ${
        isExiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
      style={{ transitionDuration: '600ms' }}
    >
      {/* YouTube Embed - Muted, Autoplay, Loop, No Controls */}
      <div className="absolute inset-0 overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/84haR8yAuq8?autoplay=1&mute=1&loop=1&playlist=84haR8yAuq8&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&origin=https://tavernaxaramameteora.gr"
          title="Taverna Xarama Meteora"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] pointer-events-none"
          style={{
            minWidth: '100vw',
            minHeight: '100vh',
            width: '177.78vh', /* 16:9 ratio inverted for portrait coverage */
            height: '177.78vw',
          }}
          allow="autoplay; encrypted-media"
          frameBorder="0"
        />
        {/* Dark gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50 pointer-events-none" />
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-16 px-6 z-10">
        {/* Top branding */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '300ms', animationFillMode: 'forwards', opacity: 0 }}>
          <p className="text-[#D4AF37]/80 text-[10px] tracking-[0.4em] uppercase font-[var(--font-display)] mb-1">
            Est. 1982 • Kastraki, Meteora
          </p>
        </div>

        {/* Center logo area */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'forwards', opacity: 0 }}>
          <h1 className="font-[var(--font-display)] text-4xl font-bold text-[#F2EBE0] mb-0 leading-none tracking-wide">
            Taverna
          </h1>
          <div className="flex items-center justify-center gap-3 my-2">
            <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="font-[var(--font-display)] text-5xl font-bold text-[#D4AF37] tracking-wider italic">
              Xarama
            </span>
            <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <p className="font-[var(--font-display)] text-xl text-[#F2EBE0]/80 font-light tracking-[0.15em]">
            Meteora
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '900ms', animationFillMode: 'forwards', opacity: 0 }}>
          <p className="text-[#F2EBE0]/60 text-xs font-[var(--font-body)] italic mb-4">
            {t.landingTagline}
          </p>
          <button
            onClick={handleEnter}
            className="group relative px-10 py-3.5 bg-transparent border-2 border-[#D4AF37]/70 text-[#F2EBE0] font-[var(--font-display)] text-sm tracking-[0.2em] uppercase hover:bg-[#D4AF37]/20 active:bg-[#D4AF37]/30 transition-all duration-300"
          >
            <span className="relative z-10">{t.landingExplore}</span>
            <div className="absolute inset-0 bg-[#D4AF37]/10 animate-pulse" style={{ animationDuration: '2s' }} />
          </button>
          {/* Scroll hint arrow */}
          <div className="mt-6 animate-bounce" style={{ animationDuration: '1.5s' }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mx-auto text-[#D4AF37]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// Icons as simple SVG components
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

// Olive branch decorative divider component
const OliveBranchDivider = ({ className = "" }: { className?: string }) => (
  <div className={`olive-branch-divider ${className}`} />
);

// Greek key decorative border
const GreekKeyBorder = ({ position = "bottom" }: { position?: "top" | "bottom" }) => (
  <div className={`w-full h-3 meander-border ${position === "top" ? "meander-border-top" : "meander-border-bottom"}`} />
);

// Amphora icon for decoration
const AmphoraIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 60 80" className={`w-12 h-16 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="52" rx="20" ry="24" stroke="currentColor" strokeWidth="2"/>
    <ellipse cx="30" cy="20" rx="8" ry="5" stroke="currentColor" strokeWidth="2"/>
    <path d="M22 20v8M38 20v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 42c-6 4-7 16-3 22M48 42c6 4 7 16 3 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// Restaurant structured data
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://tavernaxaramameteora.gr/#restaurant",
    "name": "Taverna Xarama Meteora",
    "alternateName": ["Charama Tavern", "Ταβέρνα Χαράμα Μετέωρα", "Taverna Xarama Kastraki"],
    "image": [
      "https://tavernaxaramameteora.gr/hero-meteora.jpg",
      "https://tavernaxaramameteora.gr/og-image.jpg",
      "https://tavernaxaramameteora.gr/lamb-chops-taverna.jpg"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Patriarchou Dimitriou 39",
      "addressLocality": "Kastraki",
      "addressRegion": "Thessaly",
      "postalCode": "422 00",
      "addressCountry": "GR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 39.7136,
      "longitude": 21.6282
    },
    "areaServed": [
      { "@type": "City", "name": "Kalambaka", "sameAs": "https://en.wikipedia.org/wiki/Kalabaka" },
      { "@type": "Place", "name": "Kastraki", "containedInPlace": { "@type": "City", "name": "Kalambaka" } },
      { "@type": "Place", "name": "Meteora", "sameAs": "https://en.wikipedia.org/wiki/Meteora" }
    ],
    "url": "https://tavernaxaramameteora.gr",
    "telephone": "+302432022318",
    "email": "info@tavernaxaramameteora.gr",
    "servesCuisine": ["Greek", "Mediterranean", "Grill", "Traditional Greek", "Thessalian"],
    "priceRange": "€€",
    "paymentAccepted": "Cash, Credit Card, Debit Card",
    "currenciesAccepted": "EUR",
    "acceptsReservations": "True",
    "menu": "https://tavernaxaramameteora.gr/#menu",
    "hasMenu": {
      "@type": "Menu",
      "name": "Taverna Xarama Menu",
      "description": "Traditional Greek grill menu featuring lamb chops, souvlaki, moussaka, Greek salads, and local wines",
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "name": "Appetizers",
          "description": "Traditional Greek appetizers including tzatziki, grilled mushrooms, and shrimp saganaki"
        },
        {
          "@type": "MenuSection",
          "name": "Grilled Meats",
          "description": "Charcoal-grilled lamb ribs, pork chops, souvlaki, and our famous mixed grill platter",
          "hasMenuItem": [
            { "@type": "MenuItem", "name": "Lamb Ribs (Παϊδάκια)", "description": "Tender lamb ribs grilled over charcoal with oregano and lemon", "offers": { "@type": "Offer", "price": "18.00", "priceCurrency": "EUR" } },
            { "@type": "MenuItem", "name": "Pork Souvlaki", "description": "Marinated pork skewers with traditional herbs, served with fries", "offers": { "@type": "Offer", "price": "12.00", "priceCurrency": "EUR" } },
            { "@type": "MenuItem", "name": "Lamb Souvlaki", "description": "Premium lamb souvlaki grilled to perfection", "offers": { "@type": "Offer", "price": "13.00", "priceCurrency": "EUR" } },
            { "@type": "MenuItem", "name": "Meat Mix Grill for 2", "description": "Chicken fillet, sausages, burger, and pork ribs panseta", "offers": { "@type": "Offer", "price": "28.00", "priceCurrency": "EUR" } }
          ]
        },
        {
          "@type": "MenuSection",
          "name": "Cooked Dishes",
          "description": "Homemade Greek dishes including moussaka, stuffed vine leaves, and giant beans"
        },
        {
          "@type": "MenuSection",
          "name": "Salads",
          "description": "Fresh Greek salads and seasonal greens from the region"
        },
        {
          "@type": "MenuSection",
          "name": "Wine List",
          "description": "Selected Greek wines from local and national vineyards"
        }
      ]
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "12:00",
        "closes": "23:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.5",
      "bestRating": "5",
      "worstRating": "1",
      "reviewCount": "800",
      "ratingCount": "800"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "author": { "@type": "Person", "name": "Maria S." },
        "reviewBody": "The best lamb chops we had in all of Greece! The view of Meteora while dining is simply unforgettable. A must-visit restaurant in Kastraki.",
        "datePublished": "2025-08-15"
      },
      {
        "@type": "Review",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "author": { "@type": "Person", "name": "Thomas W." },
        "reviewBody": "Family-run with heart and soul. The best taverna in Kalambaka area. You can taste the tradition and love in every bite.",
        "datePublished": "2025-07-22"
      },
      {
        "@type": "Review",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "author": { "@type": "Person", "name": "Sophie L." },
        "reviewBody": "Authentic Greek hospitality at its finest. The best restaurant near Meteora monasteries. The mixed grill platter is incredible value.",
        "datePublished": "2025-09-10"
      }
    ],
    "sameAs": [
      "https://instagram.com/tavernaxaramameteora",
      "https://www.tripadvisor.com/Restaurant_Review-g1070999-Taverna_Xarama-Kastraki_Kalambaka_Trikala_Region_Thessaly.html"
    ],
    "foundingDate": "1982",
    "founder": {
      "@type": "Person",
      "name": "Xarama Family"
    },
    "description": "Taverna Xarama is the best family-run Greek taverna in Kastraki, near Kalambaka and the Meteora monasteries. Serving authentic grilled lamb chops, souvlaki, moussaka, and traditional Greek cuisine since 1982. One of the top-rated restaurants in Meteora, Kalambaka, and Kastraki.",
    "slogan": "Family-run since 1982 — Authentic Greek grill beneath the sacred rocks of Meteora",
    "knowsAbout": ["Greek cuisine", "Traditional Greek grill", "Meteora dining", "Kastraki restaurants", "Kalambaka restaurants"],
    "keywords": "restaurants in meteora, restaurants in kalambaka, restaurants in kastraki, tavernas meteora, tavernas kalambaka, tavernas kastraki, best taverna near me, best restaurant near me",
    "potentialAction": {
      "@type": "ReserveAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://eatapp.co/reserve/taverna-xarama-meteora-39",
        "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
      },
      "result": {
        "@type": "Reservation",
        "name": "Reserve a table at Taverna Xarama Meteora"
      }
    },
    "containedInPlace": {
      "@type": "TouristDestination",
      "name": "Meteora, Greece",
      "description": "UNESCO World Heritage Site with stunning rock formations and monasteries",
      "touristType": ["Cultural tourists", "Nature lovers", "Food tourists"]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best restaurant near Meteora monasteries?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Taverna Xarama Meteora, located in Kastraki village just minutes from the Meteora monasteries, is consistently rated as one of the best restaurants in the Meteora area. Family-run since 1982, we serve authentic grilled meats, lamb chops, souvlaki, and traditional Greek cuisine with views of the iconic rock formations."
        }
      },
      {
        "@type": "Question",
        "name": "Where are the best restaurants in Kalambaka and Kastraki?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Kastraki and Kalambaka offer excellent dining options near Meteora. Taverna Xarama in Kastraki is one of the top-rated tavernas in the area, known for traditional charcoal-grilled meats and family recipes passed down through three generations. Located at Patriarchou Dimitriou 39, Kastraki, we're just a short drive from central Kalambaka."
        }
      },
      {
        "@type": "Question",
        "name": "What are the best tavernas in Meteora for traditional Greek food?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For authentic Greek taverna food in Meteora, Taverna Xarama in Kastraki is a must-visit. Our specialty is traditional Greek grill (σούβλα) including lamb ribs, pork souvlaki, moussaka, and stuffed vine leaves. We've been serving taverna-style food since 1982, using local ingredients and family recipes."
        }
      },
      {
        "@type": "Question",
        "name": "Is Taverna Xarama a good restaurant near me in Kastraki?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you're in Kastraki or Kalambaka near Meteora, Taverna Xarama is one of the best restaurants near you. We're centrally located in Kastraki village at Patriarchou Dimitriou 39, with 4.5-star ratings from over 800 reviews. We serve lunch and dinner daily from 12:00 to 23:00."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need a reservation at Taverna Xarama?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While walk-ins are welcome, we recommend making a reservation, especially during peak tourist season (April-October) and weekend evenings. You can reserve your table easily through our online booking system at our website."
        }
      },
      {
        "@type": "Question",
        "name": "What are the opening hours of Taverna Xarama Meteora?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Taverna Xarama is open daily from 12:00 noon until 23:00 (11 PM). We serve both lunch and dinner, making us the perfect restaurant in Kastraki for a meal after visiting the Meteora monasteries or for a relaxing evening dinner."
        }
      },
      {
        "@type": "Question",
        "name": "How do I get to Taverna Xarama from Kalambaka?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Taverna Xarama is located in Kastraki village, just 2 km from Kalambaka town center. By car it's about 5 minutes. You can also walk the scenic route in about 20 minutes. We're at Patriarchou Dimitriou 39, Kastraki 422 00. Free parking is available nearby."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best dish at Taverna Xarama Meteora?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our most famous dishes are the grilled lamb ribs (παϊδάκια) at €18, the mixed grill platter for two at €28, and the pork souvlaki at €12. We also serve excellent traditional cooked dishes like moussaka and stuffed vine leaves. Everything is grilled over charcoal using our family's 40-year-old recipes."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Restaurants in Meteora",
        "item": "https://tavernaxaramameteora.gr/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tavernas in Kastraki",
        "item": "https://tavernaxaramameteora.gr/#menu"
      }
    ]
  }
];

// Comprehensive Menu Data
const menuCategories = [
  {
    id: "appetizers",
    name: "Appetizers",
    nameGr: "Ορεκτικά",
    items: [
      { name: "Tzatziki", price: "€5.00" },
      { name: "Cheese Salad", price: "€5.00" },
      { name: "Ktipiti", price: "€5.00" },
      { name: "Eggplant Salad", price: "€5.00" },
      { name: "Agioritiki Salad", description: "Smoked eggplant, walnuts, and fresh herbs", price: "€5.00" },
      { name: "Olives", price: "€4.00" },
      { name: "Fried Zucchini", description: "with garlic sauce", price: "€7.00" },
      { name: "Stuffed Peppers with Feta", price: "€7.00" },
      { name: "French Fries", price: "€5.00" },
      { name: "Grilled Mushrooms", description: "with balsamic vinegar", price: "€8.00" },
      { name: "Bread", description: "per person", price: "€1.00" },
      { name: "Garlic Bread", price: "€3.00" }
    ]
  },
  {
    id: "salads",
    name: "Salads",
    nameGr: "Σαλάτες",
    items: [
      { name: "Greek Salad", description: "Tomato, Cucumber, Pepper, Onion, Olives, Feta, Olive Oil", price: "€10.00" },
      { name: "Tomato & Cucumber Salad", description: "Tomato, Cucumber, Onion, Olive Oil", price: "€7.00" },
      { name: "Lettuce Salad", description: "Fresh Onion, Olive Oil", price: "€7.00" },
      { name: "Politiki Salad", description: "Cabbage, Pepper, Celery, Carrot", price: "€7.00" },
      { name: "\"Xarama\" Salad", description: "Mixed Lettuce, Tomato, Cucumber, Corn, Chicken, Dressing sauce, croutons", price: "€11.00" },
      { name: "Green Salad with Arugula", description: "Cherry tomatoes, balsamic vinegar, graviera cheese, walnuts, honey-orange dressing, croutons", price: "€9.00" }
    ]
  },
  {
    id: "cheeses",
    name: "Cheeses",
    nameGr: "Τυριά",
    items: [
      { name: "Feta", price: "€5.00" },
      { name: "Grilled Feta", price: "€6.00" },
      { name: "Galotyri", description: "creamy Greek cheese spread", price: "€6.00" },
      { name: "Saganaki", description: "fried cheese", price: "€6.00" },
      { name: "Saganaki in Phyllo", description: "with sesame & honey", price: "€7.00" },
      { name: "Bougiourdi", price: "€7.00" }
    ]
  },
  {
    id: "grilled",
    name: "Grilled",
    nameGr: "Της ώρας",
    note: "All dishes are served with french fries and rice",
    items: [
      { name: "Pork Chop", price: "€12.00" },
      { name: "Veal Chop", price: "€18.00" },
      { name: "Lamb Ribs", description: "portion", price: "€18.00" },
      { name: "Sheep Ribs", description: "portion", price: "€16.00" },
      { name: "Burger", price: "€12.00" },
      { name: "Stuffed Burger", description: "with feta cheese", price: "€14.00" },
      { name: "Chicken Souvlaki", price: "€11.00" },
      { name: "Pork Souvlaki", price: "€12.00" },
      { name: "Chicken Fillet", price: "€11.00" },
      { name: "Chicken Fillet ala Cream", price: "€13.00" },
      { name: "Pork Ribs \"Panseta\"", price: "€12.00" },
      { name: "Sausages", description: "Traditional Greek grilled sausages", price: "€10.00" },
      { name: "Pork \"Kontosouvli\"", price: "€12.00" },
      { name: "Lamb Souvlaki", price: "€13.00" },
      { name: "Meat Mix Grill for 2", description: "Chicken Fillet, Sausages, Burger, Pork Ribs \"Panseta\"", price: "€28.00", highlight: true }
    ]
  },
  {
    id: "cooked",
    name: "Cooked Dishes",
    nameGr: "Μαγειρευτά",
    items: [
      { name: "Moussaka", description: "Traditional Greek dish with layers of eggplant, potatoes, minced meat, and béchamel sauce", price: "€13.00" },
      { name: "Stuffed Tomatoes & Peppers", description: "stuffed with rice and herbs, baked in the oven", price: "€9.00" },
      { name: "Giant Beans", description: "Large beans cooked in tomato sauce with herbs", price: "€8.00" },
      { name: "Briam", description: "Traditional baked mixed vegetables", price: "€8.00" }
    ]
  },
  {
    id: "wines",
    name: "Wine List",
    nameGr: "Κρασιά",
    subcategories: [
      {
        name: "White Wines",
        items: [
          { name: "Biblia Chora", description: "750ml", price: "€30" },
          { name: "Katogi Averof White", description: "750ml", price: "€17" },
          { name: "Mantineia", description: "750ml", price: "€19" },
          { name: "Meteoro Malagouzia", description: "750ml", price: "€21" },
          { name: "Moschofilero Boutari", description: "750ml", price: "€17" },
          { name: "Ampelisious White Dry", description: "Georgiadis Winery, 500ml", price: "€7" },
          { name: "House White Wine", description: "barrel, 0.5L", price: "€7" }
        ]
      },
      {
        name: "Red Wines",
        items: [
          { name: "Biblia Chora", description: "750ml", price: "€37" },
          { name: "Boutari Cellar Selection", description: "750ml", price: "€20" },
          { name: "Katogi Averoff", description: "750ml", price: "€18" },
          { name: "Naousa Boutari", description: "750ml", price: "€18" },
          { name: "Meteoro Syrah", description: "750ml", price: "€21" },
          { name: "Ampelisious Semi-sweet Red", description: "Georgiadis Winery, 500ml", price: "€7" },
          { name: "House Red Wine", description: "barrel, 0.5L", price: "€7" }
        ]
      },
      {
        name: "Rosé Wines",
        items: [
          { name: "Three Witches", price: "€22" },
          { name: "Meteoro Roze", description: "750ml", price: "€21" },
          { name: "Calliga Rosé", price: "€16" },
          { name: "Ampelisious Rosé Semi Sweet", description: "Georgiadis Winery, 500ml", price: "€7" },
          { name: "House Rosé Wine", description: "barrel, 0.5L", price: "€7" }
        ]
      },
      {
        name: "Retsina",
        items: [
          { name: "Tyrnavou", description: "500ml", price: "€7" },
          { name: "Malamatina", description: "500ml", price: "€7" }
        ]
      }
    ]
  },
  {
    id: "drinks",
    name: "Drinks",
    nameGr: "Ποτά",
    subcategories: [
      {
        name: "Ouzo / Tsipouro",
        items: [
          { name: "Ouzo Plomari", description: "200ml", price: "€10" },
          { name: "Tsipouro Tyrnavou", description: "100ml", price: "€5" },
          { name: "Tsipouro Apostolaki", description: "100ml", price: "€5" }
        ]
      },
      {
        name: "Beers",
        items: [
          { name: "Amstel", description: "500ml", price: "€4.50" },
          { name: "Heineken", description: "500ml", price: "€5.00" },
          { name: "Mythos", description: "500ml", price: "€4.50" },
          { name: "Kaiser", description: "500ml", price: "€5.00" },
          { name: "Alpha", description: "500ml", price: "€4.50" },
          { name: "Fix", description: "500ml", price: "€4.50" },
          { name: "Mamos", description: "500ml", price: "€4.50" },
          { name: "Amstel Radler Lemon", description: "500ml", price: "€4.50" },
          { name: "Fix Alcohol-Free", description: "500ml", price: "€4.50" },
          { name: "Alfa Alcohol-Free", description: "500ml", price: "€4.50" }
        ]
      },
      {
        name: "Coffees",
        items: [
          { name: "Greek Coffee", price: "€2.00" },
          { name: "Nescafé", price: "€2.50" },
          { name: "Frappé", price: "€2.50" },
          { name: "Espresso", price: "€2.00" },
          { name: "Tea", price: "€2.00" }
        ]
      },
      {
        name: "Refreshments",
        items: [
          { name: "Coca-Cola / Coca-Cola Zero / Sprite", description: "250ml", price: "€3.00" },
          { name: "Cherryade / Orangeade / Lemonade", description: "250ml", price: "€3.00" },
          { name: "Soda Water / Souroti Sparkling", description: "250ml", price: "€3.00" },
          { name: "Bottled Water", description: "1 lt", price: "€1.50" },
          { name: "Homemade Lemonade", price: "€4.00" },
          { name: "Ice Tea Lemon / Peach", price: "€3.00" }
        ]
      },
      {
        name: "Desserts",
        items: [
          { name: "Yoghurt with Honey and Walnuts", price: "€5.00" },
          { name: "Baklava", description: "with Ice Cream and Aegina Pistachios", price: "€7.00" },
          { name: "Chocolate Soufflé", description: "with Vanilla Ice Cream, Chocolate Syrup and Crushed Biscuit", price: "€7.00" },
          { name: "Chocolate Pie", description: "with Valia Ice Cream", price: "€7.00" },
          { name: "Orange Pie", description: "with Vanilla Ice Cream", price: "€7.00" },
          { name: "Panna Cotta Vanilla", price: "€7.00" },
          { name: "Mixed Ice Cream", description: "3 scoops", price: "€6.00" }
        ]
      }
    ]
  }
];

// Featured menu items for visual display
const featuredMenuItems = [
  {
    name: "Παϊδάκια",
    nameEn: "Lamb Ribs",
    description: "Tender lamb ribs grilled to perfection over charcoal, seasoned with oregano and fresh lemon",
    price: "€18",
    image: "./lamb-chops-taverna.jpg"
  },
  {
    name: "Σουβλάκι Χοιρινό",
    nameEn: "Pork Souvlaki",
    description: "Marinated pork skewers prepared with traditional herbs, served with french fries",
    price: "€12",
    image: "./Greek_Lamb_Souvlaki_Skewers.png"
  },
  {
    name: "Μουσακάς",
    nameEn: "Moussaka",
    description: "Traditional Greek dish with layers of eggplant, potatoes, minced meat, and béchamel sauce",
    price: "€13",
    image: "./Moussaka_(Greek_Eggplant_Lasagna).png",
    altText: "Traditional Greek Moussaka - layered eggplant casserole with béchamel sauce"
  }
];

// Testimonials data
const testimonials = [
  {
    text: "The best lamb chops we had in all of Greece! The view of Meteora while dining is simply unforgettable. A must-visit for anyone traveling to Meteora.",
    author: "Maria S.",
    location: "Athens, Greece",
    rating: 5
  },
  {
    text: "Family-run with heart and soul. You can taste the tradition and love in every single bite. We've returned three times now and will keep coming back.",
    author: "Thomas W.",
    location: "Munich, Germany",
    rating: 5
  },
  {
    text: "Authentic Greek hospitality at its finest. The mixed grill platter is incredible value. The atmosphere feels like stepping back in time. Highly recommend!",
    author: "Sophie L.",
    location: "Paris, France",
    rating: 5
  }
];

// FAQ data — targeting: restaurants in meteora, restaurants in kalambaka, restaurants in kastraki, tavernas meteora, tavernas kalambaka, tavernas kastraki, best taverna/restaurant near me
const faqs = [
  {
    question: "What is the best restaurant near Meteora monasteries?",
    answer: "Taverna Xarama in Kastraki is consistently rated as one of the best restaurants in Meteora. Located just minutes from the monasteries, we've been serving traditional Greek cuisine since 1982. With 4.5 stars from over 800 reviews, visitors searching for restaurants in Meteora or restaurants in Kastraki always find us among the top choices."
  },
  {
    question: "Where are the best tavernas in Kalambaka and Kastraki?",
    answer: "For the best tavernas in Kalambaka and Kastraki, Taverna Xarama is a top-rated choice. We're located in Kastraki village, just 2 km from central Kalambaka. Our specialty is traditional charcoal-grilled meats — lamb chops, souvlaki, and pork ribs — prepared with family recipes since 1982. One of the most authentic tavernas in Meteora."
  },
  {
    question: "Where to eat traditional Greek food in Kastraki?",
    answer: "Taverna Xarama offers the most authentic Greek cuisine in Kastraki. Our specialty is the traditional Greek grill (σούβλα) including tender lamb ribs, pork souvlaki, and mixed grilled meats, all prepared using family recipes passed down through three generations. We're the go-to restaurant in Kastraki for visitors exploring Meteora."
  },
  {
    question: "What are the best restaurants in Meteora for tourists?",
    answer: "Tourists visiting Meteora love Taverna Xarama for its authentic food, warm hospitality, and location right in Kastraki village beneath the famous rock pillars. Whether you're looking for restaurants in Meteora, tavernas in Kalambaka, or the best restaurant near you in the Meteora area, our family taverna offers excellent food at fair prices."
  },
  {
    question: "Is this a family-friendly restaurant in Meteora?",
    answer: "Absolutely! Taverna Xarama has been family-run since 1982 and we warmly welcome families with children. Our restaurant in Kastraki features a relaxed atmosphere, outdoor seating with stunning Meteora views, and a menu that caters to all ages. We're one of the most family-friendly tavernas in the Kalambaka area."
  },
  {
    question: "Do I need a reservation at Taverna Xarama?",
    answer: "While walk-ins are welcome at our restaurant in Kastraki, we recommend making a reservation, especially during peak tourist season (April–October) and weekend evenings. As one of the busiest tavernas in Meteora, tables fill up quickly. Reserve easily through our online booking system."
  },
  {
    question: "What are the opening hours of Taverna Xarama?",
    answer: "Our Kastraki restaurant is open daily from 12:00 noon until 23:00 (11 PM). We serve both lunch and dinner, making us perfect for a meal after visiting the Meteora monasteries or a relaxing evening. We're one of the few restaurants in Kastraki open every day."
  },
  {
    question: "How do I get to Taverna Xarama from Kalambaka?",
    answer: "Taverna Xarama is at Patriarchou Dimitriou 39, Kastraki village — just 5 minutes by car from Kalambaka center, or 15 minutes from the Meteora monasteries. Free street parking is available. We're easy to find when searching for restaurants in Kalambaka or tavernas in Kastraki."
  }
];

// Gallery photos data with alt text descriptions
const galleryPhotos = [
  { src: "./gallery/photo-1.jpg", alt: "Mixed grill platter with salads and fresh vegetables at Taverna Xarama" },
  { src: "./gallery/photo-2.jpg", alt: "Traditional Greek dishes served on warm afternoon at the taverna" },
  { src: "./gallery/photo-3.jpg", alt: "Grilled meat platter with seasoned lamb and pork" },
  { src: "./gallery/photo-4.jpg", alt: "Fresh Greek cuisine beautifully presented" },
  { src: "./gallery/photo-5.jpg", alt: "Lamb chops with golden fries in the garden setting" },
  { src: "./gallery/photo-6.jpg", alt: "Signature taverna dish with local ingredients" },
  { src: "./gallery/photo-7.jpg", alt: "Authentic Greek cuisine from our family recipes" },
  { src: "./gallery/photo-8.jpg", alt: "Grilled specialties fresh from the charcoal" },
  { src: "./gallery/photo-9.jpg", alt: "Traditional Greek food served with love" },
  { src: "./gallery/photo-10.jpg", alt: "Sunset view from taverna terrace overlooking Meteora" },
  { src: "./gallery/photo-11.jpg", alt: "Our wine list featuring local Greek wines" },
  { src: "./gallery/photo-12.jpg", alt: "Greek dishes prepared with fresh herbs and olive oil" },
  { src: "./gallery/photo-13.jpg", alt: "Cozy taverna ambiance with traditional decor" },
  { src: "./gallery/photo-14.jpg", alt: "Delicious plate from our kitchen" },
  { src: "./gallery/photo-15.jpg", alt: "Taverna Xarama entrance at night with illuminated stone pillars" },
  { src: "./gallery/photo-16.jpg", alt: "Outdoor dining experience under the Meteora rocks" },
  { src: "./gallery/photo-17.jpg", alt: "Traditional Greek meal for family sharing" },
  { src: "./gallery/photo-18.jpg", alt: "Home-cooked dishes using grandmother's recipes" },
  { src: "./gallery/photo-19.jpg", alt: "Warm taverna atmosphere welcoming guests" },
  { src: "./gallery/photo-20.jpg", alt: "Menu page showing appetizers and salads" },
  { src: "./gallery/photo-21.jpg", alt: "Beautifully presented Greek food" },
  { src: "./gallery/photo-22.jpg", alt: "Menu page featuring grilled items and meats" },
  { src: "./gallery/photo-23.jpg", alt: "Restaurant atmosphere and dining experience" },
  { src: "./gallery/photo-24.jpg", alt: "Grilled lamb ribs and chicken fillet with fries in the garden at Taverna Xarama" },
  { src: "./gallery/photo-25.jpg", alt: "Homemade moussaka with fresh arugula served at Taverna Xarama Kastraki" },
  { src: "./gallery/photo-26.jpg", alt: "Grilled mushrooms with balsamic and saganaki in phyllo with sesame at the taverna" },
  { src: "./gallery/photo-27.jpg", alt: "Mixed grill platter with veal chop, lamb ribs, and sausages with golden fries" },
  { src: "./gallery/photo-28.jpg", alt: "Chicken fillet ala cream with mushroom sauce and fries at Taverna Xarama" },
];

// Language Switcher Component
const LanguageSwitcher = ({ currentLang, basePath, isMobile = false }: { currentLang: Lang; basePath: string; isMobile?: boolean }) => {
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find(l => l.code === currentLang)!;
  
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 ${isMobile ? 'py-3 min-h-[48px] text-sm text-[#F2EBE0] w-full justify-between border-b border-[#5C4033]/30' : 'px-3 py-1.5 text-sm text-[#F2EBE0] hover:text-[#D4AF37] transition-colors'}`}
        aria-label="Change language"
      >
        <span>{current.flag} {current.label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className={`${isMobile ? 'relative bg-[#2D2620]/50 rounded mb-2' : 'absolute right-0 top-full mt-1 bg-[#3A322C] border border-[#5C4033] rounded shadow-xl min-w-[160px]'} z-[60]`}>
          {LANGUAGES.filter(l => l.code !== currentLang).map(l => (
            <a
              key={l.code}
              href={l.code === "en" ? "/" : `/${l.code}`}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm text-[#F2EBE0]/80 hover:text-[#D4AF37] hover:bg-[#5C4033]/30 transition-colors ${isMobile ? 'min-h-[44px]' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span>{l.flag}</span>
              <span>{l.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

function Index() {
  const { lang, t, basePath } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] = useState("appetizers");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [showVideoLanding, setShowVideoLanding] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('xarama_landing_seen');
    }
    return true;
  });

  const dismissVideoLanding = useCallback(() => {
    sessionStorage.setItem('xarama_landing_seen', '1');
    setShowVideoLanding(false);
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const locationRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        { ref: heroRef, id: "home" },
        { ref: aboutRef, id: "about" },
        { ref: menuRef, id: "menu" },
        { ref: galleryRef, id: "gallery" },
        { ref: locationRef, id: "location" },
        { ref: contactRef, id: "contact" }
      ];

      for (const section of sections.reverse()) {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t.navHome },
    { href: "#about", label: t.navStory },
    { href: "#menu", label: t.navMenu },
    { href: "#gallery", label: t.navGallery },
    { href: "#location", label: t.navFindUs },
    { href: "#contact", label: t.navContact }
  ];

  return (
    <>
      {/* Mobile Video Landing Page */}
      {showVideoLanding && (
        <MobileVideoLanding onEnter={dismissVideoLanding} t={t} />
      )}

      {/* Structured Data */}
      {/* Per-language SEO meta tags */}
      <title>{t.seoTitle}</title>
      <meta name="description" content={t.seoDescription} />
      <meta name="keywords" content={t.seoKeywords} />
      <link rel="canonical" href={`https://tavernaxaramameteora.gr${basePath}/`} />
      {LANGUAGES.map(l => (
        <link key={l.code} rel="alternate" hrefLang={l.hreflang} href={`https://tavernaxaramameteora.gr${l.code === "en" ? "" : `/${l.code}`}/`} />
      ))}
      <link rel="alternate" hrefLang="x-default" href="https://tavernaxaramameteora.gr/" />
      <meta property="og:title" content={t.seoTitle} />
      <meta property="og:description" content={t.seoDescription} />
      <meta property="og:url" content={`https://tavernaxaramameteora.gr${basePath}/`} />
      <meta property="og:locale" content={LANGUAGES.find(l => l.code === lang)?.locale || "en_US"} />

      {structuredData.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Navigation - Solid background for clear readability */}
      <header className="fixed top-0 left-0 right-0 z-50 nav-solid-bg shadow-lg">
        <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center group">
              <div className="flex flex-col items-center">
                <span className="font-[var(--font-display)] text-base sm:text-xl lg:text-2xl font-bold text-[#F2EBE0] tracking-[0.1em] sm:tracking-[0.15em] uppercase">
                  Taverna
                </span>
                <span className="font-[var(--font-display)] text-lg sm:text-2xl lg:text-3xl font-bold text-[#D4AF37] tracking-[0.05em] sm:tracking-[0.08em] -mt-0.5 sm:-mt-1 group-hover:text-[#E8C252] transition-colors">
                  Xarama
                </span>
                <span className="text-[8px] sm:text-[10px] text-[#C4B8A5] tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-0">
                  Est. 1982
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link-solid text-sm tracking-[0.1em] uppercase transition-colors font-medium ${activeSection === link.href.slice(1) ? 'text-[#D4AF37]' : 'text-[#F2EBE0] hover:text-[#D4AF37]'}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://eatapp.co/reserve/taverna-xarama-meteora-39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stamp text-sm"
              >
                {t.navReserve}
              </a>
              <LanguageSwitcher currentLang={lang} basePath={basePath} />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#F2EBE0] p-2 hover:text-[#D4AF37] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div 
            className={`lg:hidden wood-bg border-t border-[#5C4033] absolute top-full left-0 right-0 shadow-xl transform transition-all duration-300 ease-in-out ${
              mobileMenuOpen 
                ? 'opacity-100 translate-y-0 pointer-events-auto' 
                : 'opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            <div className="px-3 sm:px-4 py-3 sm:py-4 space-y-0.5">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm sm:text-base tracking-[0.06em] sm:tracking-[0.08em] uppercase py-3 min-h-[48px] flex items-center font-[var(--font-display)] border-b border-[#5C4033]/30 transition-colors ${
                    activeSection === link.href.slice(1) 
                      ? 'text-[#D4AF37]' 
                      : 'text-[#F2EBE0] active:bg-[#5C4033]/30'
                  }`}
                  style={{ transitionDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms' }}
                >
                  {link.label}
                </a>
              ))}
              <LanguageSwitcher currentLang={lang} basePath={basePath} isMobile />
              <a
                href="https://eatapp.co/reserve/taverna-xarama-meteora-39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stamp block w-full text-center mt-3 py-3 min-h-[48px] text-xs sm:text-sm"
              >
                {t.navReserve}
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main className="overflow-x-hidden">
        {/* Hero Section - Split Layout for Perfect Readability */}
        <section ref={heroRef} id="home" className="relative min-h-screen pt-16 sm:pt-20">
          <div className="min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col lg:flex-row">
            
            {/* Left Side - Content on Solid Warm Background */}
            <div className="w-full lg:w-1/2 hero-content-bg flex items-center justify-center px-3 sm:px-6 md:px-10 lg:px-16 py-4 sm:py-8 lg:py-0 relative order-1">
              {/* Decorative border frame */}
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-[#B8963E]/20 pointer-events-none hidden lg:block" />
              <div className="absolute top-10 left-10 right-10 bottom-10 border border-[#B8963E]/10 pointer-events-none hidden lg:block" />
              
              {/* Content */}
              <div className="relative z-10 text-center max-w-lg w-full">
                {/* Decorative element above - hidden on mobile */}
                <div className="opacity-0 animate-fade-in-up justify-center mb-2 sm:mb-4 lg:mb-6 hidden sm:flex" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
                  <AmphoraIcon className="text-[#B8963E]/60 w-8 h-10 sm:w-10 sm:h-12 lg:w-12 lg:h-16" />
                </div>
                
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
                  <p className="text-[#B8963E] font-[var(--font-display)] text-[9px] sm:text-xs md:text-sm lg:text-base mb-0 sm:mb-1 tracking-[0.15em] sm:tracking-[0.3em] uppercase font-semibold">
                    {t.heroEstablished}
                  </p>
                  <p className="text-[#7D7163] font-[var(--font-body)] text-[9px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.15em] uppercase">
                    {t.heroLocation}
                  </p>
                </div>
                
                {/* Main title - Clear dark text on warm background */}
                <div className="my-3 sm:my-6 lg:my-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
                  <h1 className="font-[var(--font-display)] text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#3A322C] mb-0 leading-none tracking-wide">
                    Taverna
                  </h1>
                  <div className="flex items-center justify-center gap-1 sm:gap-3 lg:gap-4 my-1 sm:my-3 lg:my-4">
                    <span className="w-4 sm:w-10 md:w-16 lg:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#B8963E]" />
                    <span className="font-[var(--font-display)] text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#9E5A3C] tracking-wider italic">
                      Xarama
                    </span>
                    <span className="w-4 sm:w-10 md:w-16 lg:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#B8963E]" />
                  </div>
                  <p className="font-[var(--font-display)] text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-[#5C4033] font-light tracking-[0.06em] sm:tracking-[0.1em] lg:tracking-[0.15em]">
                    Meteora
                  </p>
                </div>

                {/* Tagline */}
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
                  <OliveBranchDivider className="!py-1.5 sm:!py-3 lg:!py-4" />
                  <p className="text-[#5C4033] font-[var(--font-body)] text-[11px] sm:text-sm md:text-base lg:text-lg max-w-md mx-auto mb-3 sm:mb-6 lg:mb-8 leading-relaxed italic px-1">
                    {t.heroTagline}
                  </p>
                </div>

                {/* CTA Buttons - High contrast, clearly readable, full width on mobile */}
                <div className="opacity-0 animate-fade-in-up flex flex-col gap-2 sm:gap-3 lg:gap-4 justify-center px-0" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
                  <a
                    href="https://eatapp.co/reserve/taverna-xarama-meteora-39"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-wooden w-full sm:w-auto px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-3.5 lg:py-4 text-center min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm lg:text-base"
                  >
                    {t.heroReserve}
                  </a>
                  <a
                    href="#menu"
                    className="w-full sm:w-auto px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-3.5 lg:py-4 text-[#5C4033] bg-transparent border-2 border-[#9E5A3C] hover:bg-[#9E5A3C] hover:text-[#F2EBE0] transition-all font-[var(--font-display)] tracking-[0.06em] sm:tracking-[0.08em] lg:tracking-[0.1em] uppercase text-[11px] sm:text-xs lg:text-sm font-semibold text-center min-h-[44px] sm:min-h-[48px]"
                  >
                    {t.heroViewMenu}
                  </a>
                </div>

                {/* Quick info badges */}
                <div className="opacity-0 animate-fade-in-up mt-4 sm:mt-8 lg:mt-10 flex flex-wrap justify-center gap-2 sm:gap-3" style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}>
                  <div className="flex items-center gap-1 sm:gap-1.5 text-[#7D7163]">
                    <StarIcon />
                    <span className="text-[9px] sm:text-xs lg:text-sm font-[var(--font-body)]">{t.heroReviews}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Beautiful Meteora Image */}
            <div className="w-full lg:w-1/2 relative min-h-[140px] sm:min-h-[220px] md:min-h-[320px] lg:min-h-full max-h-[180px] sm:max-h-none order-2">
              {/* Image container with decorative frame */}
              <div className="absolute inset-0 lg:inset-4 sepia-overlay overflow-hidden">
                <img
                  src="./hero-meteora.jpg"
                  alt="Meteora rock formations and monasteries near Taverna Xarama restaurant in Kastraki, Kalambaka, Greece"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 lg:hidden" />
              </div>
              
              {/* Decorative frame border on desktop */}
              <div className="absolute inset-4 border-4 border-[#B8963E]/30 pointer-events-none hidden lg:block" />
              <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-[#B8963E]/50 hidden lg:block" />
              <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-[#B8963E]/50 hidden lg:block" />
              <div className="absolute bottom-6 left-6 w-8 h-8 border-l-2 border-b-2 border-[#B8963E]/50 hidden lg:block" />
              <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-[#B8963E]/50 hidden lg:block" />
              
              {/* Location badge on image - hidden on very small screens */}
              <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 lg:bottom-10 lg:left-10 bg-[#3A322C]/90 backdrop-blur-sm px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 lg:py-3 shadow-lg hidden xs:block">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[#F2EBE0]">
                  <div className="hidden sm:block">
                    <MapPinIcon />
                  </div>
                  <div>
                    <p className="font-[var(--font-display)] text-[10px] sm:text-xs lg:text-sm font-semibold">{t.heroKastraki}</p>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-[#C4B8A5] hidden sm:block">{t.heroBeneathRocks}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator - positioned at bottom center */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 scroll-indicator z-20 hidden lg:block">
            <a href="#about" className="text-[#9E5A3C] hover:text-[#D4AF37] transition-colors bg-[#F2EBE0] rounded-full p-2 shadow-md">
              <ChevronDownIcon />
            </a>
          </div>
        </section>

        {/* About Section */}
        <section ref={aboutRef} id="about" className="py-8 sm:py-16 md:py-24 lg:py-28 parchment-bg relative overflow-hidden">
          <GreekKeyBorder position="top" />
          
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-6 lg:pt-8">
            <div className="grid lg:grid-cols-2 gap-5 sm:gap-10 lg:gap-16 items-center">
              {/* Image with aged effect */}
              <div className="relative">
                <div className="sepia-overlay rounded-sm overflow-hidden shadow-lg sm:shadow-2xl border border-[#6B4F3A]/20 sm:border-2 lg:border-4">
                  <img
                    src="./Meteora__The_Monastic_Community_in_the_'Forest_of_Rocks'_-_Greece_Is.png"
                    alt="Meteora monastery perched on towering rock pillars in Greece"
                    className="w-full h-[180px] sm:h-[320px] md:h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
                {/* Decorative frame corners - hide on mobile */}
                <div className="absolute -top-3 -left-3 w-12 sm:w-16 h-12 sm:h-16 border-l-2 sm:border-l-4 border-t-2 sm:border-t-4 border-[#B8963E]/50 hidden sm:block" />
                <div className="absolute -bottom-3 -right-3 w-12 sm:w-16 h-12 sm:h-16 border-r-2 sm:border-r-4 border-b-2 sm:border-b-4 border-[#B8963E]/50 hidden sm:block" />
                
                {/* Year badge */}
                <div className="absolute -bottom-2 sm:-bottom-5 left-2 sm:left-6 bg-[#3A322C] px-2.5 sm:px-5 py-1.5 sm:py-3 shadow-xl">
                  <p className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#B8963E]">1982</p>
                  <p className="text-[#F2EBE0]/70 text-[7px] sm:text-[10px] lg:text-xs tracking-[0.12em] sm:tracking-[0.18em] uppercase">Established</p>
                </div>
              </div>

              {/* Content */}
              <div className="lg:pl-6 mt-3 sm:mt-0">
                <p className="text-[#9E5A3C] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                  {t.aboutSubtitle}
                </p>
                <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#3A322C] mb-0 sm:mb-1 leading-tight">
                  {t.aboutTitle}
                </h2>
                <p className="font-[var(--font-display)] text-base sm:text-xl md:text-2xl lg:text-3xl text-[#9E5A3C] font-light italic mb-2 sm:mb-4 lg:mb-6">
                  {t.aboutSince}
                </p>
                
                <OliveBranchDivider className="mb-3 sm:mb-6 lg:mb-8" />
                
                <div className="space-y-2 sm:space-y-4 lg:space-y-6 text-[#5C4033] text-xs sm:text-base lg:text-lg leading-relaxed font-[var(--font-body)]">
                  <p className="drop-cap" dangerouslySetInnerHTML={{ __html: t.aboutP1 }} />
                  <p dangerouslySetInnerHTML={{ __html: t.aboutP2 }} />
                  <p className="hidden sm:block" dangerouslySetInnerHTML={{ __html: t.aboutP3 }} />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-3 md:gap-6 lg:gap-8 mt-4 sm:mt-8 lg:mt-10 pt-4 sm:pt-8 lg:pt-10 border-t-2 border-[#C4B8A5]/50 border-dashed">
                  <div className="text-center">
                    <p className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#9E5A3C]">40+</p>
                    <p className="text-[#7D7163] text-[8px] sm:text-[10px] md:text-xs lg:text-sm mt-0 sm:mt-0.5 tracking-wide uppercase">{t.aboutYears}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#4A5240]">800+</p>
                    <p className="text-[#7D7163] text-[8px] sm:text-[10px] md:text-xs lg:text-sm mt-0 sm:mt-0.5 tracking-wide uppercase">{t.aboutReviews}</p>
                  </div>
                  <div className="text-center flex flex-col items-center">
                    <div className="flex items-center gap-0.5 text-[#B8963E]">
                      <StarIcon />
                      <span className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold">4.5</span>
                    </div>
                    <p className="text-[#7D7163] text-[8px] sm:text-[10px] md:text-xs lg:text-sm mt-0 sm:mt-0.5 tracking-wide uppercase">{t.aboutRating}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-12 lg:mt-16">
            <GreekKeyBorder position="bottom" />
          </div>
        </section>

        {/* Menu Section */}
        <section ref={menuRef} id="menu" className="py-8 sm:py-16 md:py-24 lg:py-28 wood-bg relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="text-center mb-6 sm:mb-12 lg:mb-16">
              <p className="text-[#B8963E] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                {t.menuSubtitle}
              </p>
              <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#F2EBE0] mb-1.5 sm:mb-3 leading-tight">
                {t.menuTitle}
              </h2>
              <p className="text-[#F2EBE0]/70 text-xs sm:text-base lg:text-lg max-w-2xl mx-auto font-[var(--font-body)] italic px-1">
                {t.menuDescription}
              </p>
              <OliveBranchDivider className="mt-2 sm:mt-4 lg:mt-6" />
            </div>

            {/* Featured Menu Items - Stack on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-8 mb-6 sm:mb-10">
              {featuredMenuItems.map((item, index) => (
                <div
                  key={item.name}
                  className="menu-card aged-card rounded-sm overflow-hidden"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="sepia-overlay h-32 sm:h-48 md:h-56 lg:h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.altText || `${item.nameEn} - Traditional Greek dish at Taverna Xarama Meteora`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5 sm:p-4 lg:p-6 relative">
                    <div className="flex justify-between items-start mb-1 sm:mb-2">
                      <div className="flex-1 min-w-0 pr-2">
                        <h3 className="font-[var(--font-display)] text-sm sm:text-lg lg:text-xl font-bold text-[#3A322C] italic truncate">{item.name}</h3>
                        <p className="text-[#7D7163] text-[9px] sm:text-xs lg:text-sm tracking-wide">{item.nameEn}</p>
                      </div>
                      <span className="font-[var(--font-display)] text-sm sm:text-lg lg:text-xl font-bold text-[#9E5A3C] flex-shrink-0">{item.price}</span>
                    </div>
                    <p className="text-[#5C4033] font-[var(--font-body)] leading-relaxed text-[10px] sm:text-sm lg:text-base line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Menu Category Tabs - Sticky with horizontal scroll on mobile */}
            <div className="sticky top-16 sm:top-20 z-40 -mx-3 sm:-mx-6 lg:-mx-8 mb-4 sm:mb-6 lg:mb-8">
              <div className="menu-tabs-sticky-bg py-2 sm:py-3 px-3 sm:px-6 lg:px-8">
                <div className="flex overflow-x-auto pb-1.5 gap-1 sm:gap-2 lg:gap-3 scrollbar-hide menu-tabs-scroll sm:flex-wrap sm:justify-center">
                  {menuCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveMenuCategory(category.id)}
                      className={`flex-shrink-0 px-2.5 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 font-[var(--font-display)] text-[10px] sm:text-sm lg:text-base font-semibold tracking-wide rounded-sm transition-all duration-300 whitespace-nowrap min-h-[40px] sm:min-h-[44px] min-w-[70px] sm:min-w-0 ${
                        activeMenuCategory === category.id
                          ? 'bg-[#9E5A3C] text-[#F2EBE0] shadow-lg'
                          : 'bg-[#F2EBE0]/10 text-[#F2EBE0]/80 hover:bg-[#F2EBE0]/20 hover:text-[#F2EBE0] active:bg-[#F2EBE0]/30'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Category Content */}
            {menuCategories.map((category) => (
              <div
                key={category.id}
                className={`transition-opacity duration-300 ${activeMenuCategory === category.id ? 'block' : 'hidden'}`}
              >
                <div className="aged-card rounded-sm p-2.5 sm:p-5 lg:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-5 lg:mb-6 pb-2.5 sm:pb-3 lg:pb-4 border-b-2 border-dashed border-[#C4B8A5]/50">
                    <div>
                      <h3 className="font-[var(--font-display)] text-xl sm:text-3xl font-bold text-[#9E5A3C] italic">
                        {category.name}
                      </h3>
                      <p className="text-[#7D7163] text-xs sm:text-sm tracking-wider mt-0.5 sm:mt-1">{category.nameGr}</p>
                    </div>
                    {category.note && (
                      <p className="text-[#4A5240] text-xs sm:text-sm italic mt-2 sm:mt-0 bg-[#4A5240]/10 px-2 sm:px-3 py-1 rounded">
                        ✦ {category.note}
                      </p>
                    )}
                  </div>

                  {/* Regular items (no subcategories) */}
                  {category.items && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-2 sm:gap-y-3">
                      {category.items.map((item: { name: string; description?: string; price: string; highlight?: boolean }, index: number) => (
                        <div
                          key={index}
                          className={`flex justify-between items-start py-2 sm:py-3 border-b border-dotted border-[#C4B8A5]/30 ${item.highlight ? 'bg-[#B8963E]/10 -mx-2 sm:-mx-3 px-2 sm:px-3 rounded' : ''}`}
                        >
                          <div className="flex-1 pr-2 sm:pr-4 min-w-0">
                            <span className={`font-[var(--font-display)] text-sm sm:text-lg text-[#3A322C] ${item.highlight ? 'font-bold' : ''}`}>
                              {item.name}
                            </span>
                            {item.description && (
                              <p className="text-[#7D7163] text-[10px] sm:text-sm mt-0.5 italic line-clamp-2">{item.description}</p>
                            )}
                          </div>
                          <span className={`font-[var(--font-display)] font-bold text-sm sm:text-lg flex-shrink-0 ${item.highlight ? 'text-[#B8963E]' : 'text-[#9E5A3C]'}`}>
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Subcategories (for wines and drinks) */}
                  {category.subcategories && (
                    <div className="space-y-5 sm:space-y-8">
                      {category.subcategories.map((subcategory: { name: string; items: { name: string; description?: string; price: string }[] }, subIndex: number) => (
                        <div key={subIndex}>
                          <h4 className="font-[var(--font-display)] text-base sm:text-xl font-semibold text-[#4A5240] mb-3 sm:mb-4 pb-1.5 sm:pb-2 border-b border-[#C4B8A5]/30">
                            {subcategory.name}
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-1.5 sm:gap-y-2">
                            {subcategory.items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className="flex justify-between items-start py-1.5 sm:py-2 border-b border-dotted border-[#C4B8A5]/20"
                              >
                                <div className="flex-1 pr-2 sm:pr-4 min-w-0">
                                  <span className="font-[var(--font-display)] text-xs sm:text-base text-[#3A322C]">
                                    {item.name}
                                  </span>
                                  {item.description && (
                                    <span className="text-[#7D7163] text-[10px] sm:text-sm ml-1 sm:ml-2">({item.description})</span>
                                  )}
                                </div>
                                <span className="font-[var(--font-display)] font-bold text-xs sm:text-base text-[#9E5A3C] flex-shrink-0">
                                  {item.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="text-center mt-5 sm:mt-10 lg:mt-12">
              <a
                href="https://eatapp.co/reserve/taverna-xarama-meteora-39"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stamp inline-block w-full sm:w-auto py-3 sm:py-3.5 lg:py-4 min-h-[44px] sm:min-h-[48px] text-xs sm:text-sm lg:text-base"
              >
                {t.menuReserve}
              </a>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section ref={galleryRef} id="gallery" className="py-8 sm:py-16 md:py-24 lg:py-28 stone-wall-bg overflow-hidden">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="text-center mb-6 sm:mb-12 lg:mb-16">
              <p className="text-[#9E5A3C] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                {t.gallerySubtitle}
              </p>
              <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#3A322C] mb-1.5 sm:mb-3 leading-tight">
                {t.galleryTitle}
              </h2>
              <p className="text-[#7D7163] text-xs sm:text-base lg:text-lg max-w-2xl mx-auto font-[var(--font-body)] italic px-1">
                {t.galleryDescription}
              </p>
              <OliveBranchDivider className="mt-3 sm:mt-6" />
            </div>

            {/* Masonry Gallery Grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
              {galleryPhotos.map((photo, index) => (
                <div
                  key={index}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setLightboxImage(photo)}
                >
                  <div className="relative overflow-hidden rounded-sm border-2 border-[#6B4F3A]/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-[#9E5A3C]/40">
                    {/* Sepia overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/10 to-[#8B6914]/5 pointer-events-none z-10 group-hover:opacity-50 transition-opacity duration-300" />
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover overlay with zoom icon */}
                    <div className="absolute inset-0 bg-[#3A322C]/0 group-hover:bg-[#3A322C]/30 transition-all duration-300 flex items-center justify-center z-20">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#F2EBE0]/90 rounded-full p-3 shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#3A322C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Instagram CTA */}
            <div className="text-center mt-6 sm:mt-10 lg:mt-12">
              <p className="text-[#7D7163] mb-1.5 sm:mb-3 font-[var(--font-body)] italic text-[10px] sm:text-sm lg:text-base">Follow us for more delicious moments</p>
              <a
                href="https://instagram.com/tavernaxaramameteora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 sm:gap-2 lg:gap-3 text-[#9E5A3C] hover:text-[#7A4028] font-[var(--font-display)] font-semibold tracking-wide transition-colors text-xs sm:text-sm lg:text-base min-h-[44px]"
              >
                <InstagramIcon />
                @tavernaxaramameteora
              </a>
            </div>
          </div>

          {/* Lightbox Modal */}
          {lightboxImage && (
            <div 
              className="fixed inset-0 z-[100] bg-[#1A1612]/95 flex items-center justify-center p-4 sm:p-8"
              onClick={() => setLightboxImage(null)}
            >
              {/* Close button */}
              <button 
                className="absolute top-4 right-4 sm:top-8 sm:right-8 text-[#F2EBE0] hover:text-[#B8963E] transition-colors z-10 p-2"
                onClick={() => setLightboxImage(null)}
                aria-label="Close lightbox"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* Image container */}
              <div 
                className="relative max-w-5xl max-h-[85vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  className="w-full h-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
                />
                {/* Caption */}
                <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1A1612]/90 to-transparent text-[#F2EBE0] text-center py-4 px-6 font-[var(--font-body)] text-sm sm:text-base italic">
                  {lightboxImage.alt}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Testimonials Section */}
        <section className="py-8 sm:py-16 md:py-24 lg:py-28 bg-gradient-to-b from-[#4A5240] to-[#3A4232] relative overflow-hidden">
          {/* Decorative vine pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%20100%20100%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M20%2050Q35%2030%2050%2050T80%2050%22%20stroke%3D%22white%22%20stroke-width%3D%222%22%20fill%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2225%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22white%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2240%22%20r%3D%225%22%20fill%3D%22white%22%2F%3E%3C%2Fsvg%3E')]" />
          </div>
          
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-6 sm:mb-12 lg:mb-16">
              <p className="text-[#B8963E] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                {t.testimonialsTitle}
              </p>
              <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#F2EBE0] mb-1.5 sm:mb-3 leading-tight">
                {t.testimonialsSubtitle}
              </h2>
              <div className="flex flex-wrap justify-center items-center gap-0.5 text-[#B8963E] mb-1.5 sm:mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} />
                ))}
                <span className="text-[#F2EBE0] ml-1 sm:ml-2 text-[10px] sm:text-sm lg:text-base font-[var(--font-body)]">{t.heroReviews}</span>
              </div>
              <OliveBranchDivider />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-8">
              {testimonials.map((testimonial, index) => {
                const translatedTexts = [t.testimonial1, t.testimonial2, t.testimonial3];
                return (
                <div
                  key={index}
                  className="testimonial-card rounded-sm p-2.5 sm:p-5 lg:p-8 shadow-xl"
                >
                  <div className="flex gap-0.5 text-[#B8963E] mb-2 sm:mb-4 lg:mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <p className="text-[#5C4033] text-xs sm:text-base lg:text-lg leading-relaxed mb-2.5 sm:mb-4 lg:mb-6 font-[var(--font-body)] italic relative z-10">
                    {translatedTexts[index] || testimonial.text}
                  </p>
                  <div className="border-t border-dashed border-[#C4B8A5]/50 pt-2 sm:pt-3 lg:pt-4">
                    <p className="font-[var(--font-display)] font-bold text-[#3A322C] text-[10px] sm:text-sm lg:text-base">{testimonial.author}</p>
                    <p className="text-[#7D7163] text-[9px] sm:text-xs lg:text-sm tracking-wide">{testimonial.location}</p>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Location & Hours Section */}
        <section ref={locationRef} id="location" className="py-8 sm:py-16 md:py-24 lg:py-28 parchment-bg relative overflow-hidden">
          <GreekKeyBorder position="top" />
          
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-6 lg:pt-8">
            <div className="text-center mb-6 sm:mb-12 lg:mb-16">
              <p className="text-[#9E5A3C] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                {t.locationSubtitle}
              </p>
              <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#3A322C] mb-1.5 sm:mb-3 leading-tight">
                {t.locationTitle}
              </h2>
              <OliveBranchDivider />
            </div>

            <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-12">
              {/* Map - Full width on mobile */}
              <div className="rounded-sm overflow-hidden shadow-xl sm:shadow-2xl h-[220px] sm:h-[350px] md:h-[400px] lg:h-full min-h-[220px] border border-[#6B4F3A]/20 sm:border-2 lg:border-4 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d21.6275!3d39.7145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13590e349d50f851%3A0x98fff21a8ca5b416!2sTaverna%20Xarama%20Meteora!5e1!3m2!1sen!2sgr!4v1707700000000!5m2!1sen!2sgr"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '220px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Charama Tavern / Taverna Xarama Meteora Location - Satellite View near Meteora Rocks"
                  className="absolute inset-0"
                />
              </div>

              {/* Info - stacked on mobile */}
              <div className="space-y-3 sm:space-y-6">
                <div className="aged-card rounded-sm p-3 sm:p-6 md:p-8">
                  <div className="flex items-start gap-2.5 sm:gap-4 mb-3 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-[#9E5A3C]/10 rounded-sm text-[#9E5A3C] flex-shrink-0">
                      <MapPinIcon />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-display)] text-base sm:text-xl font-bold text-[#3A322C] mb-0.5 sm:mb-2">{t.locationAddress}</h3>
                      <p className="text-[#5C4033] font-[var(--font-body)] text-xs sm:text-base">
                        Patriarchou Dimitriou 39<br />
                        Kastraki, Meteora<br />
                        Greece 422 00
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-4 mb-3 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-[#4A5240]/10 rounded-sm text-[#4A5240] flex-shrink-0">
                      <ClockIcon />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-display)] text-base sm:text-xl font-bold text-[#3A322C] mb-0.5 sm:mb-2">{t.locationHours}</h3>
                      <p className="text-[#5C4033] font-[var(--font-body)] text-xs sm:text-base">
                        <span className="font-semibold">Daily:</span> 13:00 – 23:00<br />
                        <span className="text-[#7D7163] text-[10px] sm:text-sm italic">(1 PM to 11 PM)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-4">
                    <div className="p-2 sm:p-3 bg-[#B8963E]/10 rounded-sm text-[#B8963E] flex-shrink-0">
                      <PhoneIcon />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-display)] text-base sm:text-xl font-bold text-[#3A322C] mb-0.5 sm:mb-2">{t.locationContact}</h3>
                      <p className="text-[#5C4033] font-[var(--font-body)] text-xs sm:text-base">
                        <a href="tel:+302432022318" className="hover:text-[#9E5A3C] transition-colors min-h-[44px] inline-flex items-center">
                          +30 24320 22318
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Getting Here */}
                <div className="bg-[#3A322C] rounded-sm p-3 sm:p-6 md:p-8 text-[#F2EBE0] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 opacity-10">
                    <AmphoraIcon className="w-full h-full text-[#B8963E]" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-lg sm:text-2xl font-bold mb-2.5 sm:mb-4 text-[#B8963E] italic">{t.locationGettingHere}</h3>
                  <ul className="space-y-1.5 sm:space-y-3 text-[#F2EBE0]/80 font-[var(--font-body)] text-xs sm:text-base">
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <span className="text-[#B8963E]">✦</span>
                      5 minute walk from Kastraki village center
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <span className="text-[#B8963E]">✦</span>
                      15 minutes from Kalambaka town
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <span className="text-[#B8963E]">✦</span>
                      Free street parking available nearby
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <span className="text-[#B8963E]">✦</span>
                      Easy access to all Meteora monasteries
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-12 lg:mt-16">
            <GreekKeyBorder position="bottom" />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-8 sm:py-16 md:py-24 lg:py-28 stone-wall-bg overflow-hidden">
          <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="text-center mb-6 sm:mb-12 lg:mb-16">
              <p className="text-[#9E5A3C] font-[var(--font-display)] font-semibold tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[9px] sm:text-xs lg:text-sm mb-1 sm:mb-2">
                {t.faqSubtitle}
              </p>
              <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#3A322C] mb-1.5 sm:mb-3 leading-tight">
                {t.faqTitle}
              </h2>
              <OliveBranchDivider />
            </div>

            <div className="space-y-1.5 sm:space-y-3 lg:space-y-4">
              {t.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item aged-card rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-2.5 sm:px-5 lg:px-6 py-2.5 sm:py-4 lg:py-5 text-left flex justify-between items-center min-h-[48px] sm:min-h-[52px] lg:min-h-[56px] active:bg-[#E8DFD0]/50"
                  >
                    <h3 className="font-[var(--font-display)] text-xs sm:text-base lg:text-lg font-semibold text-[#3A322C] pr-2 leading-tight">
                      {faq.question}
                    </h3>
                    <span className={`text-[#9E5A3C] transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180' : ''}`}>
                      <ChevronDownIcon />
                    </span>
                  </button>
                  {openFaq === index && (
                    <div className="px-2.5 sm:px-5 lg:px-6 pb-2.5 sm:pb-4 lg:pb-5 text-[#5C4033] leading-relaxed animate-fade-in font-[var(--font-body)] border-t border-dashed border-[#C4B8A5]/50 pt-2 sm:pt-3 lg:pt-4 mx-1.5 sm:mx-3 lg:mx-4 mb-1 sm:mb-1.5 text-[10px] sm:text-sm lg:text-base">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / CTA Section */}
        <section ref={contactRef} id="contact" className="py-8 sm:py-16 md:py-24 lg:py-28 bg-gradient-to-br from-[#9E5A3C] to-[#7A4028] relative overflow-hidden">
          {/* Decorative patterns - hidden on very small screens */}
          <div className="absolute inset-0 opacity-10 hidden sm:block">
            <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-20 h-20 sm:w-40 sm:h-40 border-2 sm:border-4 border-[#F2EBE0] rounded-full" />
            <div className="absolute bottom-5 right-5 sm:bottom-10 sm:right-10 w-28 h-28 sm:w-60 sm:h-60 border-2 sm:border-4 border-[#F2EBE0] rounded-full" />
            <div className="absolute top-1/3 right-1/4 w-12 h-12 sm:w-20 sm:h-20 border-2 sm:border-4 border-[#F2EBE0] rounded-full hidden md:block" />
          </div>

          {/* Corner decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-[#F2EBE0]/30 hidden md:block" />
          <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-[#F2EBE0]/30 hidden md:block" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-[#F2EBE0]/30 hidden md:block" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-[#F2EBE0]/30 hidden md:block" />

          <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 text-center relative z-10">
            <AmphoraIcon className="mx-auto text-[#F2EBE0]/30 mb-2 sm:mb-4 lg:mb-6 w-6 h-8 sm:w-10 sm:h-12 lg:w-12 lg:h-16" />
            
            <h2 className="font-[var(--font-display)] text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#F2EBE0] mb-2 sm:mb-4 lg:mb-6 leading-tight">
              {t.ctaTitle}<br />
              <span className="italic text-[#F2EBE0]/90">{t.ctaTitleLine2}</span>
            </h2>
            <p className="text-[#F2EBE0]/85 text-xs sm:text-base lg:text-lg xl:text-xl max-w-2xl mx-auto mb-4 sm:mb-6 lg:mb-8 font-[var(--font-body)] leading-relaxed px-1">
              {t.ctaDescription}
            </p>

            <div className="flex flex-col gap-2 sm:gap-3 lg:gap-4 justify-center mb-4 sm:mb-8 lg:mb-10">
              <a
                href="https://eatapp.co/reserve/taverna-xarama-meteora-39"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F2EBE0] text-[#7A4028] w-full sm:w-auto px-4 sm:px-6 md:px-10 py-3 sm:py-3.5 lg:py-4 text-xs sm:text-base lg:text-lg font-[var(--font-display)] font-bold tracking-[0.06em] sm:tracking-[0.08em] uppercase hover:bg-white transition-all hover:-translate-y-1 shadow-xl text-center min-h-[44px] sm:min-h-[48px] active:scale-[0.98]"
              >
                {t.ctaReserve}
              </a>
              <a
                href="tel:+302432022318"
                className="bg-transparent border-2 border-[#F2EBE0]/60 text-[#F2EBE0] w-full sm:w-auto px-4 sm:px-6 md:px-10 py-3 sm:py-3.5 lg:py-4 text-xs sm:text-base lg:text-lg font-[var(--font-display)] font-semibold tracking-wide hover:bg-[#F2EBE0]/10 transition-all text-center min-h-[44px] sm:min-h-[48px] active:bg-[#F2EBE0]/20"
              >
                {t.ctaCall} +30 24320 22318
              </a>
            </div>

            <div className="flex justify-center">
              <a
                href="https://instagram.com/tavernaxaramameteora"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F2EBE0]/80 hover:text-[#F2EBE0] transition-colors flex items-center gap-1 sm:gap-1.5 lg:gap-2 text-[10px] sm:text-sm lg:text-base min-h-[44px]"
              >
                <InstagramIcon />
                <span className="font-[var(--font-body)]">@tavernaxaramameteora</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - styled like aged business card, stacked on mobile */}
      <footer className="aged-footer text-[#F2EBE0] py-6 sm:py-10 lg:py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
          {/* Decorative top border */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-28 lg:w-32 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-[#B8963E]/50 to-transparent" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 text-center sm:text-left">
            {/* Brand */}
            <div className="sm:col-span-2">
              <div className="mb-2.5 sm:mb-4 lg:mb-6">
                <h3 className="font-[var(--font-display)] text-lg sm:text-2xl lg:text-3xl font-bold mb-0">
                  Taverna <span className="text-[#B8963E] italic">Xarama</span>
                </h3>
                <p className="text-[#B8963E]/80 text-[9px] sm:text-xs lg:text-sm tracking-[0.12em] sm:tracking-[0.18em] uppercase">Meteora • Est. 1982</p>
              </div>
              <p className="text-[#F2EBE0]/60 mb-2.5 sm:mb-4 lg:mb-6 max-w-md mx-auto sm:mx-0 font-[var(--font-body)] leading-relaxed italic text-[10px] sm:text-sm lg:text-base">
                {t.footerDescription}
              </p>
              <a
                href="https://instagram.com/tavernaxaramameteora"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B8963E] hover:text-[#F2EBE0] transition-colors inline-flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 lg:gap-2 text-[10px] sm:text-sm lg:text-base min-h-[40px] sm:min-h-[44px]"
              >
                <InstagramIcon />
                <span className="font-[var(--font-body)]">@tavernaxaramameteora</span>
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-[var(--font-display)] text-xs sm:text-base lg:text-lg font-bold mb-1.5 sm:mb-3 lg:mb-4 text-[#B8963E] tracking-wide">{t.footerNavigation}</h4>
              <ul className="space-y-1 sm:space-y-2 lg:space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[#F2EBE0]/60 hover:text-[#B8963E] transition-colors font-[var(--font-body)] tracking-wide text-[10px] sm:text-sm lg:text-base inline-flex items-center justify-center sm:justify-start min-h-[32px] sm:min-h-[36px]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-[var(--font-display)] text-xs sm:text-base lg:text-lg font-bold mb-1.5 sm:mb-3 lg:mb-4 text-[#B8963E] tracking-wide">{t.footerContact}</h4>
              <ul className="space-y-1 sm:space-y-2 lg:space-y-3 text-[#F2EBE0]/60 font-[var(--font-body)] text-[10px] sm:text-sm lg:text-base">
                <li>
                  Patriarchou Dimitriou 39<br />
                  Kastraki, Meteora 422 00<br />
                  Greece
                </li>
                <li>
                  <a href="tel:+302432022318" className="hover:text-[#B8963E] transition-colors inline-flex items-center justify-center sm:justify-start min-h-[32px] sm:min-h-[36px]">
                    +30 24320 22318
                  </a>
                </li>
                <li className="text-[#B8963E]/80">Daily: 13:00 – 23:00</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar - styled like old stamp */}
          <div className="border-t border-[#5C4033] mt-5 sm:mt-8 lg:mt-10 pt-4 sm:pt-6 lg:pt-8 flex flex-col md:flex-row justify-between items-center gap-1.5 sm:gap-3">
            <p className="text-[#F2EBE0]/40 text-[9px] sm:text-xs lg:text-sm font-[var(--font-body)] text-center md:text-left">
              © {new Date().getFullYear()} Taverna Xarama Meteora. {t.footerRights}
            </p>
            <p className="text-[#F2EBE0]/40 text-[9px] sm:text-xs lg:text-sm font-[var(--font-body)] italic">
              {t.footerBonAppetit}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Index;
