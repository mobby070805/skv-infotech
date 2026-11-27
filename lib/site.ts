/* All facts below come from skvinfotech.com. Keep copy factual: no invented stats, warranties or prices. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.skvinfotech.com").replace(/\/$/, "");

export const company = {
  name: "SKV Infotech",
  tagline: "Expert in Trade",
  phoneDisplay: "+91 95147 51475",
  phoneE164: "+919514751475",
  whatsapp: "919514751475",
  email: "info@skvinfotech.com",
  emails: ["info@skvinfotech.com", "info@skvewaste.com", "venkatesh@skvewaste.com"],
  address: {
    street: "No. 1, Q Block, 1st Floor, Maraimalai Adigalar Street, MMDA Colony",
    locality: "Arumbakkam",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600106",
    full: "No. 1, Q Block, 1st Floor, Maraimalai Adigalar Street, MMDA Colony, Arumbakkam, Chennai – 600106",
  },
  locations: ["Chennai", "Tiruvannamalai"],
};

export const telHref = `tel:${company.phoneE164}`;
export const mailHref = `mailto:${company.email}`;
export const waHref = (text = "Hi SKV Infotech, I need more details.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `SKV Infotech, ${company.address.full}`,
)}`;

export const navLinks = [
  { href: "#shop", label: "Shop" },
  { href: "#process", label: "Quality" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#areas", label: "Areas" },
  { href: "#contact", label: "Contact" },
];

export const stats = [
  { top: "Experience", value: 15, suffix: " Yrs", label: "In IT trade" },
  { top: "Customers", value: 10, suffix: "K+", label: "Satisfied customers" },
  { top: "Projects", value: 1254, suffix: "", label: "Projects delivered" },
  { top: "Satisfaction", value: 99, suffix: "%", label: "Happy customers" },
];

/** Brands SKV Infotech stocks (from the site's brand listings). */
export const brands = ["HP", "Dell", "Apple", "Lenovo", "Acer", "Asus", "Samsung", "Canon"];

export type Category = {
  id: string;
  name: string;
  short: string;
  enquiry: string; // value used in the enquiry form
  desc: string;
  points: string[];
  brands: string[];
  image: string;
  alt: string;
};

export const categories: Category[] = [
  {
    id: "laptops",
    name: "Refurbished Laptops",
    short: "Laptops",
    enquiry: "Refurbished Laptop",
    desc: "High-performance laptops, expertly restored for reliability, speed and long-term durability. Each one is carefully inspected, upgraded and rigorously tested for smooth everyday performance.",
    points: ["Inspected & upgraded", "Built for work and study", "Portable, dependable value"],
    brands: ["HP", "Dell", "Apple"],
    image: "/images/cat-laptops-hd.jpg",
    alt: "Hands holding a slim silver Windows laptop above a desk",
  },
  {
    id: "desktops",
    name: "Refurbished Desktops",
    short: "Desktops",
    enquiry: "Refurbished Desktop",
    desc: "Professionally reconditioned desktops for consistent, dependable performance. Every unit goes through detailed testing, part replacement and quality checks, at a fraction of the cost of new.",
    points: ["Detailed testing", "Part replacement where needed", "Ideal for offices & institutions"],
    brands: ["Dell", "Acer", "Samsung"],
    image: "/images/cat-desktops-hd.jpg",
    alt: "Desktop PC tower beside a widescreen monitor, keyboard and mouse on a white desk",
  },
  {
    id: "printers",
    name: "Refurbished Printers",
    short: "Printers",
    enquiry: "Refurbished Printer",
    desc: "Printers restored to excellent working condition for consistent output. Each unit is tested, has worn parts replaced and passes quality checks before it leaves us.",
    points: ["Consistent print output", "Quality-checked parts", "Lower cost than new"],
    brands: ["HP", "Canon", "Samsung"],
    image: "/images/cat-printers-hd.jpg",
    alt: "Compact white HP laser printer on a glass stand",
  },
  {
    id: "monitors",
    name: "Refurbished Monitors",
    short: "Monitors",
    enquiry: "Refurbished Monitor",
    desc: "Clear displays with smooth visuals and reliable performance for work and entertainment, tested and ready for your desk.",
    points: ["Clear, sharp displays", "Office & home setups", "Tested before delivery"],
    brands: ["Dell", "Acer"],
    image: "/images/cat-monitors-hd.jpg",
    alt: "Computer monitor on a wooden office desk next to a window",
  },
  {
    id: "servers",
    name: "Refurbished Servers",
    short: "Servers",
    enquiry: "Refurbished Server",
    desc: "Reliable refurbished servers optimised for business performance: a cost-effective way to add capacity to your infrastructure.",
    points: ["Business-grade hardware", "Performance-verified", "Cost-effective capacity"],
    brands: [],
    image: "/images/cat-servers-hd.jpg",
    alt: "Rack of servers with neatly bundled network cables",
  },
  {
    id: "accessories",
    name: "Accessories",
    short: "Accessories",
    enquiry: "Accessories",
    desc: "High-quality accessories to complete your setup: keyboards, mice, headsets and more to go with your system.",
    points: ["Complete your setup", "Quality-checked", "Bundle with any system"],
    brands: [],
    image: "/images/cat-accessories-hd.jpg",
    alt: "Black wireless headphones between a white keyboard and mouse on a white desk",
  },
];

/** Enquiry form options: category → brands (as listed on the site). */
export const enquiryOptions: { label: string; brands: string[] }[] = [
  ...categories.map((c) => ({ label: c.enquiry, brands: c.brands })),
  { label: "Sell my old computers", brands: [] },
  { label: "Computer rental", brands: [] },
  { label: "Computer waste recycling", brands: [] },
];

export const perks = [
  { icon: "smile", title: "Customer-friendly process", desc: "Shop worry-free with a simple, customer-friendly process." },
  { icon: "tag", title: "Unbeatable deals", desc: "Quality refurbished electronics at the best market prices." },
  { icon: "card", title: "Interest-free payments", desc: "Upgrade affordably with easy, zero-interest instalment plans." },
  { icon: "truck", title: "Fast & free delivery", desc: "Quick, reliable delivery at no additional cost." },
] as const;

export const processSteps = [
  { title: "Inspect", desc: "Every device is carefully inspected: body, ports, display, battery and internals." },
  { title: "Restore & upgrade", desc: "Worn parts are replaced, and systems are upgraded where it improves performance." },
  { title: "Test & verify", desc: "Rigorous testing and quality checks confirm dependable everyday performance." },
  { title: "Deliver", desc: "Your system arrives fast, with free delivery, ready to switch on and use." },
];

export const services = [
  {
    icon: "laptop",
    title: "Computer sales",
    desc: "Refurbished laptops, desktops, servers, printers and monitors. Want a particular brand? We'll help you get it.",
  },
  {
    icon: "exchange",
    title: "Computer buying",
    desc: "Upgrading your systems? We buy used computers and IT equipment, giving them a second life.",
  },
  {
    icon: "calendar",
    title: "Computer rentals",
    desc: "High-quality, branded computer rentals for offices, projects and short-term needs in Chennai.",
  },
  {
    icon: "recycle",
    title: "Computer waste recycling",
    desc: "E-scrap recycling and management at reasonable cost, strictly following Government (TNPCB) policies.",
  },
] as const;

export const compare = [
  { label: "Cost", newItem: "Full retail price", skv: "A fraction of the cost of new" },
  { label: "Quality", newItem: "Factory sealed", skv: "Inspected, upgraded & tested" },
  { label: "Payments", newItem: "Usually upfront", skv: "Zero-interest instalments" },
  { label: "Delivery", newItem: "Varies by seller", skv: "Fast & free" },
  { label: "Environment", newItem: "New resources used", skv: "Extends device life, less e-waste" },
];

/** Service areas as listed on skvinfotech.com (plus our Arumbakkam base). */
export const areas = [
  "Arumbakkam", "Tiruvannamalai", "Mumbai", "Abhiramapuram", "Agaram", "Alandur", "Alwarpet", "Ameenpuram", "Anna Salai",
  "Arunachala Nagar", "Ayanambakkam", "Ayappakkam", "Aynavaram", "Basin Bridge", "Brick Kiln Road", "Cathedral Road",
  "Chennai Airport", "Chepauk", "Chintadripet", "Chromepet", "CIT Colony", "CIT Nagar", "ECR", "Erukkanchery", "Ernavur",
  "Foreshore Estate", "Gerugambakkam", "Guindy", "Harbour", "ICF", "Ice House", "Indira Nagar", "Injambakkam",
  "Iyyapanthangal", "Kanathur", "Kandanchavadi", "Karambakkam", "Karapakkam", "Kasimedu", "Kasturibai Nagar", "Kattupakkam",
  "Kelambakkam", "Kodambakkam Industrial Estate", "Kodungaiyur", "Kolapakkam", "Korukkupet", "Kotturpuram", "Kottivakkam",
  "Kovalam", "Kovilambakkam", "Kundrathur", "Little Mount", "Luz Corner", "Madambakkam", "Mambalam", "Manapakkam", "Mandaveli",
  "Mannady", "Marina Beach", "Mathur", "Medavakkam", "Medavakkam Kuppam", "Mint", "Mirsahibpet", "Mogappair",
  "Mogappair East", "Mogappair West", "Moulivakkam", "Moovarasampettai", "Mount Road", "Mugalivakkam", "Nammalwarpet",
  "Nandambakkam", "Nanmangalam", "Navalur", "Neelankarai", "Nelson Manickam Road", "Nolambur", "Old Washermenpet", "OMR",
  "Otteri", "Palavakkam", "Pallikaranai", "Panaiyur", "Parrys Corner", "Pattaravakkam", "Perumbakkam", "Periamet",
  "Periyar Nagar", "Periyar Thidal", "Poes Garden", "Pondy Bazaar", "Pudupet", "Pulianthope", "Purasaiwalkam", "Ramapuram",
  "Retteri", "Santhome", "Santhosapuram", "Sembakkam", "Sembium", "Semmencherry", "Seethakathi Nagar", "Sholinganallur",
  "Siruseri", "Sithalapakkam", "T. Nagar", "Thiruvottiyur", "Thiruverkadu", "Thirumangalam", "Thirumudivakkam",
  "Thoraipakkam", "Thousand Lights", "Tidel Park", "Tiruvallikeni", "Ullagaram", "Uthandi", "V.O.C. Nagar", "Valasaravakkam",
  "Vallalar Nagar", "Vanagaram", "Velappanchavadi", "Vengaivasal", "Vyasarpadi", "Washermenpet", "West CIT Nagar",
];

export const popularAreas = ["Arumbakkam", "T. Nagar", "Guindy", "OMR", "Sholinganallur", "Mogappair", "Chromepet", "Tidel Park"];

export const faqs = [
  {
    q: "What products does SKV Infotech sell?",
    a: "We sell refurbished laptops, desktops, printers, monitors and servers, plus accessories to complete your setup. We also offer computer rentals, buy used computers and handle computer waste recycling.",
  },
  {
    q: "Which brands do you have?",
    a: "Laptops from HP, Dell and Apple; desktops from Dell, Acer and Samsung; printers from HP, Canon and Samsung; and monitors from Dell and Acer. Looking for a specific brand? Tell us and we'll help you get it.",
  },
  {
    q: "How do you check refurbished devices?",
    a: "Every device is carefully inspected, upgraded where needed and rigorously tested. Desktops and printers also go through part replacement and quality checks, so you get dependable performance at a fraction of the cost of new.",
  },
  {
    q: "Can I pay in instalments?",
    a: "Yes. We offer easy, zero-interest instalment plans so you can upgrade affordably. Ask our team about the options for the system you choose.",
  },
  {
    q: "Do you deliver, and is there a charge?",
    a: "Delivery is fast and free across our service areas. We're based in Arumbakkam, Chennai, with a location in Tiruvannamalai. Use the area checker on this page or call us to confirm your locality.",
  },
  {
    q: "Do you buy old computers or recycle e-waste?",
    a: "Yes. We buy used computers and IT equipment, and we carry out e-scrap recycling and management at reasonable cost, strictly following Government (TNPCB) policies.",
  },
];
