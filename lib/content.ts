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
  { href: "#services", label: "Services" },
  { href: "#watch", label: "Watch" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

export const services = [
  {
    title: "Networking Solutions",
    media: "service-networking",
    items: ["Network design & planning", "Structured cabling", "Switch & router setup", "Wi-Fi & access point installation", "Network configuration", "LAN/WAN setup", "Troubleshooting & support"],
  },
  {
    title: "CCTV Installation",
    media: "service-cctv",
    items: ["IP camera installation", "NVR/DVR setup", "Remote viewing (mobile & PC)", "Camera placement & coverage", "Video management system (VMS)", "Existing system upgrade", "Maintenance & support"],
  },
  {
    title: "Access Control",
    media: "service-access-control",
    items: ["Biometric time attendance", "Door access control systems", "Magnetic lock & electric strike", "Card / PIN / fingerprint systems", "Integration with CCTV", "User management", "Maintenance & support"],
  },
  {
    title: "Software Design",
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

// Real client projects only. The section stays hidden while this list is empty.
// Put the photo in public/images/projects/ and add: { title, place, image: "/images/projects/name.jpg" }
export const projects: { title: string; place: string; image: string }[] = [];
