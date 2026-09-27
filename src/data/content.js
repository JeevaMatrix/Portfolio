export const services = [
  {
    id: "business",
    title: "Business Websites",
    tag: "01",
    description:
      "A professional website for your business, brand or service — built to load fast, look credible, and turn visitors into enquiries.",
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    tag: "02",
    description:
      "Product catalogues, ordering flows, payment integration and a simple admin panel to manage it all — built for how your business actually sells.",
  },
  {
    id: "webapp",
    title: "Web Applications",
    tag: "03",
    description:
      "Custom dashboards, internal tools and platforms for businesses that have outgrown spreadsheets and off-the-shelf software.",
  },
  {
    id: "redesign",
    title: "Website Redesign",
    tag: "04",
    description:
      "We take an outdated website and rebuild it — faster, cleaner, and easier for your customers to actually use.",
  },
  {
    id: "custom",
    title: "Custom Solutions",
    tag: "05",
    description:
      "If your business runs on a specific workflow or problem no template solves, we design a digital solution around it.",
  },
];

export const projects = [
  {
    id: "learnlia",
    name: "Learnlia",
    type: "Web Application",
    url: "https://learnlia.com",
    github: "https://github.com/JeevaMatrix",
    status: "Live in production",
    image: "learnlia",
    tags: ["React", "Node.js", "YouTube API", "Tailwind CSS"],
    problem:
      "Self-directed learners struggled with unstructured YouTube playlists lacking progress tracking, distraction-free playback, and clear module organization.",
    solution:
      "Built an interactive web app converting YouTube playlists into trackable courses with a focused player, progress markers, and modular chapters.",
    result: "Live in production with active users learning without algorithmic interruptions.",
    description:
      "A platform that turns any YouTube playlist into a structured learning experience — organised, trackable and easy to follow.",
    built: "Structured course view, progress tracking, and a clean player experience built around learning, not browsing.",
  },
  {
    id: "inivayal",
    name: "Inivayal",
    type: "Business Website",
    url: "https://inivayal.in",
    github: "https://github.com/JeevaMatrix",
    status: "Live in production",
    image: "inivayal",
    tags: ["React", "CSS Modules", "Responsive Design", "SEO"],
    problem:
      "An agricultural & natural farm business needed a credible digital presence to showcase organic harvests and convert visitors into direct customer enquiries.",
    solution:
      "Designed and developed a fast, mobile-first brand website with rich product galleries, clear narrative, and one-tap WhatsApp inquiry channels.",
    result: "Live in production — driving verified customer inquiries and brand credibility.",
    description:
      "A website built for a real client, designed to represent their business clearly and convert visitors into customers.",
    built: "A fast, professional site tailored to the client's brand and day-to-day business needs.",
  },
  {
    id: "stockscope",
    name: "StockScope",
    type: "Web Application",
    url: null,
    github: null,
    status: "Private client build",
    image: "stockscope",
    tags: ["React", "Python", "FastAPI", "AI/ML", "Technical Analysis"],
    problem:
      "Retail traders and market analysts faced information overload and lacked real-time, digestible technical scoring with clear risk-defined levels.",
    solution:
      "Engineered an AI-assisted financial dashboard combining technical indicator scoring, automated entry/stop-loss targets, and plain-language explanation panels.",
    result: "Private client build — delivered for proprietary evaluation and trading workflow testing.",
    description:
      "An AI-assisted stock analysis dashboard — technical scoring, buy/sell signals, price targets and a plain-language explanation of what the numbers mean.",
    built: "A live analysis view combining technical indicators, an AI-generated explanation panel, and clear entry/target/stop-loss levels.",
  },
  {
    id: "nazfoods",
    name: "NazFoods",
    type: "E-Commerce",
    url: "https://nazfoods.in",
    github: "https://github.com/JeevaMatrix",
    status: "In development, launching October 2026",
    image: null,
    tags: ["React", "Node.js", "MongoDB", "Express", "Payment Gateway", "Admin Dashboard"],
    problem:
      "A food enterprise needed a custom direct-to-consumer ordering platform with dynamic menu management, cart flow, and a merchant admin dashboard.",
    solution:
      "Architected an end-to-end e-commerce store with product browsing, real-time cart and checkout flow, payment processing, and a merchant admin panel.",
    result: "In development, launching October 2026.",
    description:
      "A food ordering and e-commerce website — browsing, cart and ordering built around how customers actually order food online.",
    built: "Product catalogue, ordering flow and an admin-friendly structure for managing the menu.",
    hireLink: {
      text: "Need something similar? Hire me on Fiverr →",
      url: "https://www.fiverr.com/s/kXLZXPN",
    },
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Tell Me What You Need",
    description: "Share your idea, problem or business requirement — no technical detail required.",
  },
  {
    number: "02",
    title: "Plan",
    description: "We figure out the right solution, scope and approach together, and agree on what we're building.",
  },
  {
    number: "03",
    title: "Build",
    description: "We design and develop the solution, with updates along the way so you always know where things stand.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Your website or product goes live, tested and ready for real customers to use.",
  },
];

export const engineeringProjects = [
  {
    name: "Mini SoC — RISC-V + AXI4-Lite + APB",
    description:
      "A complete system-on-chip integrating a custom RISC-V core, an AXI4-Lite interconnect, an AXI-to-APB bridge and a peripheral subsystem (GPIO, Timer, UART).",
    url: "https://github.com/JeevaMatrix/riscv-axi-soc",
  },
  {
    name: "Pipelined RISC-V Core (RV32I)",
    description:
      "A 5-stage pipelined RV32I processor with data forwarding, load-use stall detection and branch flush on misprediction.",
    url: "https://github.com/JeevaMatrix/pipelined_cpu",
  },
  {
    name: "Single-Cycle RISC-V Core",
    description:
      "A single-cycle RV32I implementation — ALU, register file, instruction and data memory, decode logic and control unit.",
    url: "https://github.com/JeevaMatrix/single_cycle_riscv_core",
  },
  {
    name: "Protocol IP Cores",
    description:
      "AXI4-Lite and APB master/slave controllers, plus SPI and full-duplex UART cores with a programmable baud-rate generator.",
    url: "https://github.com/JeevaMatrix/axi4_lite",
  },
];

export const engineeringSkills = [
  "Verilog",
  "SystemVerilog",
  "RISC-V (RV32I) Architecture",
  "AXI4-Lite & APB Bus Protocols",
  "SPI & UART",
  "Xilinx Vivado",
  "ModelSim",
  "FPGA fundamentals",
];

export const needOptions = [
  "Business Website",
  "E-Commerce Website",
  "Web Application",
  "Website Redesign",
  "Custom Feature",
  "Not Sure Yet",
];

export const timelineOptions = ["Flexible", "Within a month", "1–3 months", "Urgent"];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Jeevanandh delivered our custom store and management portal ahead of expectations. Responsive, dependable, and wrote clean code that works flawlessly.",
    author: "Client Review",
    role: "Founder, D2C & Retail",
    platform: "Verified Fiverr & Upwork Client",
    rating: 5,
  },
];

export const contactInfo = {
  email: "jeevanandh510@gmail.com",
  whatsapp: "https://wa.me/919342951268",
  github: "https://github.com/JeevaMatrix",
  linkedin: "https://www.linkedin.com/in/jeevanandhr/",
  medium: "https://medium.com/@jeevamatrix",
  fiverr: "https://www.fiverr.com/s/kXLZXPN",
  upwork:
    "https://www.upwork.com/services/product/development-it-custom-ecommerce-store-with-admin-dashboard-2104121789007504337?ref=project_share",
};
