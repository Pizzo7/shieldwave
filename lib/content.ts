export const site = {
  name: "Shieldwave Technologies",
  email: "info@shieldwavetech.com",
  address: "121 Banana Avenue, SOS, Community 10, Tema",
  whatsapp: "233599090958",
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
    intro: "We design, install and configure wired and wireless networks for homes, offices and businesses.",
    audience: ["Offices setting up or moving", "Homes with weak Wi-Fi spots", "Businesses whose network keeps dropping"],
    media: "service-networking",
    items: ["Network design & planning", "Structured cabling", "Switch & router setup", "Wi-Fi & access point installation", "Network configuration", "LAN/WAN setup", "Troubleshooting & support"],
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
    intro: "We design and develop websites and e-commerce sites, upgrade existing software and keep it maintained.",
    audience: ["Businesses without a website", "Shops that want to sell online", "Teams with software that needs updating"],
    media: "service-software-design",
    items: ["Software system upgrade", "Development and design", "Maintenance & continuous support", "Website design", "E-commerce design"],
  },
];

export const problems = [
  { title: "Blind spots", text: "Poor camera placement leaves areas unseen. We plan coverage first." },
  { title: "Weak network", text: "Untidy cabling and poor Wi-Fi slow your work. We design it properly." },
  { title: "Open doors", text: "Keys get lost and copied. Card, PIN and fingerprint access lets you control who enters." },
];

export const steps = [
  { title: "Site visit", text: "We look at your space and listen to what you need." },
  { title: "Quote", text: "You get a clear plan and price before work starts." },
  { title: "Installation", text: "We install, configure and test everything with you." },
  { title: "Support", text: "We maintain your system and help when something goes wrong." },
];

export const strengths = ["Reliable solutions", "Professional installation", "24/7 ongoing support", "Competitive pricing", "Quality assured"];

export const faqs = [
  { q: "Can I view my cameras on my phone?", a: "Yes. We set up remote viewing on mobile and PC." },
  { q: "Can you upgrade a CCTV system I already have?", a: "Yes. We upgrade and maintain existing systems." },
  { q: "Do you work for homes as well as businesses?", a: "Yes. We serve homes, offices and businesses." },
  { q: "Can door access work together with CCTV?", a: "Yes. We integrate access control with your cameras." },
];

// Real client projects only (shown on the Our work page). While this list is empty, the page shows labelled illustrations.
// Put the photo in public/images/projects/ and add: { title, place, image: "/images/projects/name.jpg" }
export const projects: { title: string; place: string; image: string }[] = [];

export const values = [
  { title: "Innovate", text: "We pick the right tool for your problem, not the most expensive one." },
  { title: "Secure", text: "We plan cameras, doors and networks to reduce gaps." },
  { title: "Connect", text: "Your devices, people and systems should work together." },
];
