export type Project = {
  name: string;
  summary: string;
  stack: string[];
  details: string;
  github?: string;
} & (
  | { preview: "hiwood" | "klyro" | "uclose" | "billing" | "byce"; live: string }
  | { preview: { src: string; alt: string } | "portfolio"; live?: string }
);

// Add projects here and place their preview images in public/.
export const projects: Project[] = [
  {
    name: "HI WOOD",
    summary: "A website for a Kerala timber and furniture company where customers can explore the catalog, compare services and request a quote.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    details: "I built a responsive catalog and individual service pages for custom milling, kiln drying and transportation. Visitors can find a branch, request an appointment or start a conversation on WhatsApp.",
    preview: "hiwood",
    live: "https://www.hiwood.co/",
  },
  {
    name: "KLYRO",
    summary: "An online store for smart electronics, kitchen tools and everyday essentials.",
    stack: ["Next.js", "TypeScript", "Express", "MongoDB"],
    details: "I built a responsive storefront where shoppers can browse products by category, discover new arrivals and track orders. Warranty information and FAQs are available directly from the main navigation.",
    preview: "klyro",
    live: "https://www.klyroo.online/",
  },
  {
    name: "Uclose Co.",
    summary: "A fashion storefront that pairs a clothing catalog with a lookbook and editorial stories.",
    stack: ["React", "Vite", "Tailwind CSS"],
    details: "I built the shopping interface so visitors can explore new arrivals and best sellers, save pieces in their cart and track an order. The lookbook shows how to style the collection.",
    preview: "uclose",
    live: "https://ufrontend.vercel.app/",
  },
  {
    name: "Hi Wood Billing",
    summary: "A web-based billing application for the team at Hi Wood Transporting.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    details: "I built a dedicated sign-in page for the billing team. Staff use their email address and password to access the app, separate from the public HI WOOD catalog.",
    preview: "billing",
    live: "https://billing-software-swart.vercel.app/login",
  },
  {
    name: "BYCE Gym",
    summary: "A gym management dashboard with phone-based sign-in for gym owners.",
    stack: ["JavaScript", "CSS", "Lucide"],
    details: "I built a mobile sign-in screen with a country code selector for India, the US, the UK and the UAE. Owners can enter their local number without typing the international prefix.",
    preview: "byce",
    live: "https://mission-test-provider.vercel.app/",
  },
  {
    name: "Personal portfolio",
    summary: "A responsive home for my work, skills and development process.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    details: "The navigation switches to a compact menu on small screens. A shared audio player keeps the piano track playing between pages, and the contact form turns an inquiry into a WhatsApp draft for review.",
    preview: "portfolio",
    live: "#home",
  },
];
