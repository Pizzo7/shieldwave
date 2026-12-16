export const site = {
  name: "Shieldwave Technologies",
  email: "info@shieldwavetech.org",
  address: "121 Banana Avenue, SOS, Community 10, Tema",
  whatsapp: "233599090958",
  linkedin: "https://www.linkedin.com/company/shieldwave-technologies/",
  instagram: "https://www.instagram.com/shieldwave_tech/",
  phones: [
    { label: "+233 59 909 0958", href: "tel:+233599090958" },
    { label: "+233 54 182 2706", href: "tel:+233541822706" },
  ],
};

export const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Networking Solutions",
    slug: "networking",
    summary: "A network that is planned properly, neatly cabled and easy to maintain.",
    intro: "A reliable and secure network is the backbone of any successful business. We design, install and configure wired and wireless networks, then monitor and troubleshoot them to keep your infrastructure robust, scalable and resilient against disruptions.",
    audience: ["Offices setting up or moving", "Homes with weak Wi-Fi spots", "Businesses whose network keeps dropping"],
    media: "service-networking",
    items: ["Network design & planning", "Structured cabling", "Switch & router setup", "Wi-Fi & access point installation", "Network configuration", "LAN/WAN setup", "Server racks & data centre equipment", "Network monitoring and management", "Routers, switches, firewalls and other appliances", "Troubleshooting & support"],
  },
  {
    title: "CCTV Installation",
    slug: "cctv",
    summary: "See what is happening at your property, on site or from your phone.",
    intro: "We choose camera positions with you, install the cameras and recorder, and set up viewing on mobile and PC.",
    audience: ["Shops and offices", "Homes and compounds", "Sites with an old system that needs an upgrade"],
    media: "service-cctv",
    items: ["IP camera installation", "NVR/DVR setup", "Remote viewing (mobile & PC)", "Camera placement & coverage", "Video management system (VMS)", "Existing system upgrade", "Maintenance & support"],
  },
  {
    title: "Access Control",
    slug: "access-control",
    summary: "Decide who can enter, and keep a record of attendance.",
    intro: "We install card, PIN and fingerprint systems with magnetic locks or electric strikes, and can link them to your CCTV.",
    audience: ["Offices with restricted rooms", "Businesses tracking staff attendance", "Buildings that want to stop relying on keys"],
    media: "service-access-control",
    items: ["Biometric time attendance", "Door access control systems", "Magnetic lock & electric strike", "Card / PIN / fingerprint systems", "Integration with CCTV", "User management", "Maintenance & support"],
  },
  {
    title: "Software Design",
    slug: "software-design",
    summary: "Websites, online stores and system upgrades, with support after launch.",
    intro: "We craft responsive, easy-to-use websites and mobile apps that drive engagement and success, upgrade existing software and keep it maintained.",
    audience: ["Businesses without a website", "Shops that want to sell online", "Teams with software that needs updating"],
    media: "service-software-design",
    items: ["Software system upgrade", "Development and design", "Maintenance & continuous support", "Website design", "Mobile app development", "Management system development", "E-commerce design"],
  },
];

export const problems = [
  { title: "Blind spots", icon: "eye", text: "Poor camera placement leaves areas unseen. We plan coverage first." },
  { title: "Weak network", icon: "network", text: "Untidy cabling and poor Wi-Fi slow your work. We design it properly." },
  { title: "Open doors", icon: "lock", text: "Keys get lost and copied. Card, PIN and fingerprint access lets you control who enters." },
];

export const steps = [
  { title: "Site visit", text: "We look at your space and listen to what you need." },
  { title: "Quote", text: "You get a clear plan and price before work starts." },
  { title: "Installation", text: "We install, configure and test everything with you." },
  { title: "Support", text: "We maintain your system and help when something goes wrong." },
];

export const strengths = [
  { title: "Reliable solutions", text: "Systems chosen to keep working day after day.", icon: "shield" },
  { title: "Professional installation", text: "Neat cabling, correct placement and testing before handover.", icon: "wrench" },
  { title: "Ongoing support", text: "24/7 support for the systems we install.", icon: "clock" },
  { title: "Competitive pricing", text: "A clear quote before any work starts.", icon: "tag" },
  { title: "Homes and businesses", text: "Security and networking for your home, office or business.", icon: "network" },
  { title: "Quality assured", text: "We check every system with you before we finish.", icon: "check", highlight: true },
];

// Figures taken from the company's existing website (shieldwavetech.org). Confirm them with the client.
// A stat with value null is hidden; the band hides with fewer than 3.
export const stats = [
  { value: 19 as number | string, suffix: "+", label: "Satisfied clients" },
  { value: 10 as number | string, suffix: "+", label: "Projects completed" },
  { value: "Tema" as number | string, suffix: "", label: "Based in Ghana" },
];

export const faqs = [
  { q: "Can I view my cameras on my phone?", a: "Yes. We set up remote viewing on mobile and PC." },
  { q: "Can you upgrade a CCTV system I already have?", a: "Yes. We upgrade and maintain existing systems." },
  { q: "Do you work for homes as well as businesses?", a: "Yes. We serve homes, offices and businesses." },
  { q: "Can door access work together with CCTV?", a: "Yes. We integrate access control with your cameras." },
];

// Real client projects only (shown on the Our work page). While this list is empty, the page shows labelled illustrations.
// Put the photo in public/images/projects/ and add: { title, place, image: "/images/projects/name.jpg" }
export const projects: { title: string; place: string; image: string }[] = [];

export const about = {
  intro: "At Shieldwave Technologies, we specialize in delivering innovative tech solutions to help businesses grow. Our dedicated team ensures that we provide excellent IT services and transform your digital experience with cutting-edge technologies.",
  closing: "Let us be your trusted technology partner, transforming challenges into opportunities and elevating your tech experience to new heights.",
  mission: "Our mission is to empower businesses by providing innovative IT solutions. We strive to create seamless, secure, and scalable technology environments that drive operational efficiency and growth for our clients.",
  vision: "We aim to be a trusted global leader in technology innovation, offering solutions that not only enhance business performance but also improve digital experiences. Our vision is a future where our technology leads to a more connected and intelligent world.",
};

export const values = [
  { title: "Innovation", text: "We focus on creative problem-solving and using advanced technology to offer effective solutions to our clients." },
  { title: "Integrity", text: "We operate with transparency and honesty, building long-lasting relationships based on trust and respect." },
  { title: "Excellence", text: "We are committed to delivering the highest quality services, ensuring that we exceed our clients' expectations at every stage." },
];

// Other IT services listed on the company's existing website.
export const moreServices = [
  { title: "Database, Backup & Recovery", text: "Manage and safeguard your data with optimal performance, security and scalability, and have it quickly recoverable if something goes wrong.", items: ["Database design & architecture", "Database development and management", "Database security", "Database support and maintenance"] },
  { title: "Computer Hardware Repairs & Maintenance", text: "Diagnostics, repairs and routine maintenance that keep your systems running smoothly and reliably.", items: ["Bulk computer maintenance", "Bulk computer set-up"] },
  { title: "Graphic Design", text: "Creative, professional design for small businesses and large corporations.", items: ["Logo design & redesign", "Letterheads, stationery and business cards", "Brochures, flyers, posters and banners", "Motion graphics & voice-over"] },
  { title: "Business Data Analysis", text: "Turn raw data into insights that support informed decisions and efficient operations.", items: ["Database analytics and business intelligence", "Visualization and responsive dashboards", "Web scraping and fetching data from APIs"] },
];



// Work gallery. These are free stock photos from Unsplash (https://unsplash.com/license), shown for illustration.
// To use a real project photo, put it in public/images/work/ and change the "image" path of the matching item.
export const workCategories = ["All", "Networking", "CCTV", "Access control", "Software"] as const;
export const showcase = [
  { title: "Structured cabling and server rack", category: "Networking", place: "", image: "https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?auto=format&fit=crop&w=1600&h=1000&q=80", text: "Neat Cat6 and fibre cabling, labelled and tested." },
  { title: "Dome and bullet camera installation", category: "CCTV", place: "", image: "https://images.unsplash.com/photo-1528312635006-8ea0bc49ec63?auto=format&fit=crop&w=1600&h=1000&q=80", text: "Cameras placed for clear coverage, with night vision." },
  { title: "Fingerprint and keypad access", category: "Access control", place: "", image: "https://images.unsplash.com/photo-1585079374502-415f8516dcc3?auto=format&fit=crop&w=1600&h=1000&q=80", text: "Control who enters, and see who came in and when." },
  { title: "Office Wi-Fi coverage", category: "Networking", place: "", image: "https://images.unsplash.com/photo-1733810763720-4c83af0668ea?auto=format&fit=crop&w=1600&h=1000&q=80", text: "Access points placed so every room has a strong signal." },
  { title: "Multi-camera monitoring", category: "CCTV", place: "", image: "https://images.unsplash.com/photo-1708807472445-d33589e6b090?auto=format&fit=crop&w=1600&h=1000&q=80", text: "Watch every camera on one screen, on site or from your phone." },
  { title: "Business website and online store", category: "Software", place: "", image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?auto=format&fit=crop&w=1600&h=1000&q=80", text: "A fast website that brings you customers and orders." },
  { title: "Office network design", category: "Networking", place: "", image: "https://images.unsplash.com/photo-1691435828932-911a7801adfb?auto=format&fit=crop&w=1600&h=1000&q=80", text: "One switch, one plan: PCs, phones, printers, cameras and servers." },
];
