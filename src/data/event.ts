// All copy for the Tickets page lives here so it can be updated in one place.
// Event facts come from the Runway 7 listing; items marked PLACEHOLDER still
// need confirmation from the client.

export const RUNWAY_URL =
  "https://runway7tickets.com/new-york-fashion-week-february-14th-5pm/?utm_id=DIPMALA&utm_source=tickets_designers&utm_medium=DIPMALA&utm_campaign=DIPMALA&utm_content=DIPMALA";

// Official NYFW hotel, booked through Runway 7.
export const HOTEL_URL = "https://runway7tickets.com/new-york-fashion-week-hotel/";

export const event = {
  eyebrow: "RUNWAY 7 · SONY HALL",
  titleLines: ["SPRING /", "SUMMER 2027"],
  subtitle: "DIPMALA at New York Fashion Week",
  season: "Spring / Summer 2027",
  // No collection name yet. Replace with e.g. "<Collection name>, Spring / Summer 2027"
  // once the client confirms it.
  collectionLine: "DIPMALA · Spring / Summer 2027",
  /** Show start, New York time (EST, UTC-5). */
  startsAt: "2027-02-14T17:00:00-05:00",
  // US date order (month, day, year).
  dateShort: "02.14.2027",
  dateLong: "Sunday, February 14, 2027",
  showTime: "5:00 PM",
  venue: {
    name: "Sony Hall",
    city: "New York",
    address: "235 W 46th St, New York, NY 10036",
    area: "Midtown Manhattan",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Sony+Hall+235+W+46th+St+New+York+NY+10036",
  },
};

// One ticket card; ticket types and prices are chosen on Runway.
export const ticket = {
  eyebrow: "RUNWAY SHOW",
  name: "DIPMALA at NYFW",
  description: `${event.season} at ${event.venue.name}, ${event.venue.city}. ${event.dateLong}, ${event.showTime}.`,
};

// Hotel stay, from the Runway 7 hotel page (rates there are live).
export const hotel = {
  eyebrow: "STAY",
  name: "Paramount Times Square",
  description:
    "The official New York Fashion Week hotel, in the same building as Sony Hall. Rooms are booked through Runway 7.",
  priceNote: "ROOMS FROM $250 / NIGHT",
};

export const ticketsNote =
  "Tickets are sold and fulfilled by Runway. You will be redirected to complete your booking.";

export const feesNote =
  "Ticket prices are shown on Runway. 8.875% tax and a $10 processing fee are added at checkout. All ticket sales are final.";

export const schedule = [
  { time: "4:30 PM", event: "Doors & reception" }, // PLACEHOLDER
  { time: event.showTime, event: "Runway show" },
  { time: "5:45 PM", event: "Meet the designer" }, // PLACEHOLDER
  { time: "6:15 PM", event: "Close" }, // PLACEHOLDER
];

export const faqs = [
  {
    question: "Is there an age limit?",
    answer: "Yes. All Runway 7 Fashion shows are 18+ only.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Tickets are non-refundable. Ticket changes may be available, depending on availability.",
  },
  {
    question: "How will I receive my tickets?",
    answer:
      "Your confirmation and ticket details are emailed to the address you use at checkout. Please check your spam folder too.",
  },
  {
    question: "How long is the show?",
    answer:
      "Most Runway 7 shows last about 45 to 60 minutes, depending on the number of designers and collections.",
  },
  {
    question: "Can I upgrade my ticket?",
    answer:
      "Yes, subject to availability. Contact tickets@runway7fashion.com or use the Runway 7 app.",
  },
];

// PLACEHOLDER rows from the design until the client confirms other shows.
export const moreShows = [
  {
    date: "DEC 14",
    title: "Spring / Summer Runway Presentation",
    detail: "Venue name, Mumbai · 7:00 PM",
    price: "FROM ₹2,500",
    image: "/images/tickets/show-1.png",
  },
  {
    date: "JAN 21",
    title: "The Atelier Trunk Show",
    detail: "Venue name, New Delhi · 11:00 AM",
    price: "FREE ENTRY",
    image: "/images/tickets/show-2.png",
  },
  {
    date: "FEB 8",
    title: "Threads of Light — Exhibition",
    detail: "Venue name, Jaipur · 6:30 PM",
    price: "FROM ₹1,500",
    image: "/images/tickets/show-3.png",
  },
];

// For now only SHOWS is live in the header and footer menus; set to false to
// bring back the full menu.
export const SHOWS_ONLY = true;

export const navLeft = ["NEW IN", "OUR STORY", "SHOWS", "JOURNAL"];

export const footerColumns = [
  { title: "SHOP", links: ["New In", "Collections", "The Edit", "Accessories"] },
  { title: "HOUSE", links: ["Our Story", "Shows", "Journal"] },
  { title: "HELP", links: ["Contact", "Shipping", "Returns", "Size Guide"] },
  {
    title: "CONTACT",
    links: ["hello@dipmala.com", "+91 00000 00000", "Instagram", "WhatsApp"],
  },
];
