// ---------------------------------------------------------------------------
// Site content — edit copy here, not in the components.
// ---------------------------------------------------------------------------

// Contact details. WhatsApp number is a placeholder — replace with the real
// number in international format, digits only, no "+" (e.g. "15551234567").
const CONTACT = {
  email: "Makeframe@gmail.com",
  whatsappNumber: "10000000000", // TODO: replace with real WhatsApp number
  whatsappMessage: "Hi! I'd like to talk about a trading tool.",
  calendlyUrl: "", // e.g. "https://calendly.com/your-handle" — leave blank to hide
};

const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
  CONTACT.whatsappMessage
)}`;

export const contact = {
  ...CONTACT,
  whatsappHref,
  emailHref: `mailto:${CONTACT.email}`,
};

export const hero = {
  eyebrow: "For Traders",
  headline: "AI-built trading tools for traders who don't have time to build them",
  subhead:
    "Former FX trading mentor, now building journals, backtesters, and signal bots with AI.",
  ctaPrimary: { label: "See what I build", href: "#proof" },
  ctaSecondary: { label: "Message on WhatsApp", href: whatsappHref },
  badges: ["Ex-FX Trading Mentor", "Built With AI, Not Templates"],
};

// Proof / case studies. The first entry is real (self-built demo); the rest
// are placeholders — swap in real client work as it lands without touching
// the layout.
export const proof = [
  {
    id: "demo",
    tag: "Self-Built",
    title: "AI Trade Journal & Analytics",
    subtitle: "Built for myself, available for you",
    description:
      "Auto-logs entries, tags setups, and surfaces win-rate and expectancy per strategy — the review tool I wished existed when I was trading full-time.",
    result: "Post-trade review time: ~20 min → under 3 min per session.",
    placeholder: false,
  },
  {
    id: "case-1",
    tag: "{{CASE_STUDY_1}}",
    title: "{{CASE_STUDY_1_TITLE}}",
    subtitle: "{{CASE_STUDY_1_CLIENT}}",
    description: "{{CASE_STUDY_1_DESCRIPTION}}",
    result: "{{CASE_STUDY_1_RESULT}}",
    placeholder: true,
  },
  {
    id: "case-2",
    tag: "{{CASE_STUDY_2}}",
    title: "{{CASE_STUDY_2_TITLE}}",
    subtitle: "{{CASE_STUDY_2_CLIENT}}",
    description: "{{CASE_STUDY_2_DESCRIPTION}}",
    result: "{{CASE_STUDY_2_RESULT}}",
    placeholder: true,
  },
];

export const buildSection = {
  eyebrow: "Also Available",
  heading: "What else I build",
  copy: "Proof of range — available alongside the trading tools, not the main event.",
};

// "What I Build" — secondary services, kept to one line each on purpose.
export const services = [
  {
    title: "AI Automation",
    description: "Workflows that kill repetitive manual work in your business.",
  },
  {
    title: "Chatbots",
    description: "Lead-qualifying, question-answering bots for real estate & e-commerce.",
  },
  {
    title: "Web Builds",
    description: "Fast, modern sites and web apps, built end-to-end.",
  },
  {
    title: "Brand Strategy",
    description: "Positioning and messaging that make the offer obvious.",
  },
];

export const about = {
  eyebrow: "Background",
  heading: "From the trading desk to the AI stack.",
  bio: [
    "I spent years as a full-time FX trading mentor, teaching traders how markets — and their own habits — actually work.",
    "These days I build with AI: same discipline, aimed at software instead of setups.",
    "Everything I build gets pressure-tested against how traders actually work, because I was one first.",
  ],
};

export const contactSection = {
  eyebrow: "Get In Touch",
  heading: "Want a tool built?",
  copy: "Message me on WhatsApp or send an email — I read everything myself.",
  ctaPrimary: { label: "Message on WhatsApp", href: whatsappHref },
};
