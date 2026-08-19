export type BrandId = "truck" | "logistics";

export type PortfolioImage = {
  src: string;
  alt: string;
};

export type PortfolioBlock =
  | {
      type: "about";
      title: string;
      paragraphs: string[];
      image?: PortfolioImage;
    }
  | {
      type: "list";
      title: string;
      intro?: string;
      image?: PortfolioImage;
      items: { label: string; copy: string; image?: PortfolioImage }[];
    }
  | {
      type: "pillars";
      title: string;
      intro?: string;
      pillars: {
        title: string;
        status?: string;
        items: string[];
        image?: PortfolioImage;
      }[];
    }
  | {
      type: "why";
      title: string;
      image?: PortfolioImage;
      items: { title: string; copy: string }[];
    }
  | { type: "cta"; title: string; copy: string };

export const brandPortfolios: Record<
  BrandId,
  {
    name: string;
    logo: string;
    logoAlt: string;
    heroTitle: string;
    meta: string[];
    blocks: PortfolioBlock[];
  }
> = {
  truck: {
    name: "Rio Truck",
    logo: "/logos/rio-truck.png",
    logoAlt: "Rio Truck Logistics Solutions",
    heroTitle:
      "From standard freight to permit-only loads. We move it. On time. Every time.",
    meta: ["US DOT # 3814343", "MC # 1377788", "Based in Florida"],
    blocks: [
      {
        type: "about",
        title: "About",
        image: {
          src: "/media/portfolio/truck-about.jpg",
          alt: "Semi-truck on an open highway under a clear sky",
        },
        paragraphs: [
          "Rio Truck is an American OTR (over-the-road) trucking company specializing in long-haul freight across the major U.S. routes. With a versatile fleet and the ability to handle loads most carriers turn down, Rio Truck is the right partner for both everyday freight and the operations that demand more.",
          "Our capacity combines a company-owned fleet with owner-operators (leased-on trucks), giving Rio Truck the flexibility to scale with demand and serve different freight types without compromising on quality or reliability.",
        ],
      },
      {
        type: "list",
        title: "What we haul",
        intro:
          "Rio Truck’s core strength is equipment versatility. In a single carrier, shippers get:",
        items: [
          {
            label: "Dry vans",
            copy: "General dry freight, from retail to industrial, with reliable delivery windows.",
            image: {
              src: "/media/portfolio/truck-dryvan.jpg",
              alt: "Dry van semi-truck traveling through mountain terrain",
            },
          },
          {
            label: "Flatbeds",
            copy: "Open-deck, oversized, and hard-to-secure loads, properly rigged and secured.",
            image: {
              src: "/media/portfolio/truck-flatbed.jpg",
              alt: "Semi fleet including open-deck capacity on a highway corridor",
            },
          },
          {
            label: "Containers / drayage",
            copy: "Intermodal container moves connecting port, rail, and final destination.",
            image: {
              src: "/media/portfolio/truck-container.jpg",
              alt: "Container ships and stacked freight at a port terminal",
            },
          },
          {
            label: "Power only",
            copy: "You provide the trailer, we provide the tractor and driver. A flexible solution for shippers and carriers who need pulling capacity on demand.",
            image: {
              src: "/media/portfolio/truck-power.jpg",
              alt: "Tractor-trailer capacity on a long-haul mountain route",
            },
          },
          {
            label: "Special-permit loads",
            copy: "Oversized / overweight freight requiring permits, escorts, and dedicated routing. Rio Truck handles the paperwork and logistics these moves demand.",
            image: {
              src: "/media/portfolio/truck-permit.jpg",
              alt: "Industrial heavy component staged for specialized transport",
            },
          },
        ],
      },
      {
        type: "why",
        title: "Why Rio Truck",
        image: {
          src: "/media/portfolio/truck-why.jpg",
          alt: "Aerial view of a container terminal and freight operations",
        },
        items: [
          {
            title: "One carrier for many freight types",
            copy: "Fewer vendors, more predictability.",
          },
          {
            title: "Company fleet + owner-operators",
            copy: "Flexible capacity that scales with your demand.",
          },
          {
            title: "Special-freight expertise",
            copy: "Permits, route restrictions, and compliance handled with method.",
          },
          {
            title: "Safety and FMCSA/DOT compliance",
            copy: "Preventive maintenance, qualified drivers, and in-cab telemetry.",
          },
          {
            title: "Engineering mindset",
            copy: "Routing and operational efficiency built on process and continuous improvement, not guesswork.",
          },
        ],
      },
      {
        type: "cta",
        title: "Got a load — standard or out of the ordinary?",
        copy: "Talk to Rio Truck.",
      },
    ],
  },
  logistics: {
    name: "Rio Transportation & Logistics",
    logo: "/logos/rio-tl.png",
    logoAlt: "Rio Transportation & Logistics",
    heroTitle: "The entire trucking ecosystem, in one place.",
    meta: ["Based in Florida"],
    blocks: [
      {
        type: "about",
        title: "About",
        image: {
          src: "/media/portfolio/tl-about.jpg",
          alt: "Multiple semi-trucks representing carrier capacity on the road",
        },
        paragraphs: [
          "Rio Transportation & Logistics was born from a simple observation: the U.S. trucking market runs on thousands of owner-operators and micro, small, and mid-size carriers — yet almost all the support infrastructure is built for the big players. That gap leaves smaller carriers without a reliable yard, fast maintenance, working capital, or accessible technology.",
          "Rio Transportation & Logistics exists to close that gap. More than a trucking company, it’s an integrated services ecosystem that gives small and mid-size carriers the same infrastructure, negotiating power, and operational intelligence once reserved for the giants.",
        ],
      },
      {
        type: "list",
        title: "Available now: Dispatching",
        intro:
          "Our first service is live. Rio Transportation & Logistics dispatching takes on what eats up a driver’s time: sourcing and negotiating loads with brokers, managing paperwork, routing, and end-to-end operational support. The owner-operator focuses on driving and earning — Rio handles the rest.",
        image: {
          src: "/media/portfolio/tl-dispatch.jpg",
          alt: "Dispatchers coordinating loads and paperwork at a work desk",
        },
        items: [],
      },
      {
        type: "pillars",
        title: "Coming soon — the full ecosystem",
        intro:
          "Dispatching is just the beginning. Rio Transportation & Logistics is building an integrated ecosystem organized around three pillars. All services below are in development and launching soon.",
        pillars: [
          {
            title: "Operational Pillar",
            status: "Coming soon",
            image: {
              src: "/media/portfolio/tl-ops.jpg",
              alt: "Warehousing aisle with pallet racking and cargo inventory",
            },
            items: [
              "Truck and trailer yards with integrated maintenance and commercial-vehicle wash centers.",
              "Mobile repair for emergency roadside service.",
              "Warehousing, transloading, handling, and physical cargo management.",
              "Import and export with customs clearance and freight-forwarder services.",
              "Professional training through commercial-vehicle driving schools.",
            ],
          },
          {
            title: "Financial Pillar",
            status: "Coming soon",
            image: {
              src: "/media/portfolio/tl-finance.jpg",
              alt: "Financial documents and planning tools for carrier cash flow",
            },
            items: [
              "Factoring — receivables advances for drivers and small carriers.",
              "Fuel cards — issuance and management, with expense control and loyalty benefits.",
            ],
          },
          {
            title: "Technology & Smart Services Pillar",
            status: "Coming soon",
            image: {
              src: "/media/portfolio/tl-tech.jpg",
              alt: "Warehouse scanning and digital systems for smart logistics operations",
            },
            items: [
              "AI-powered load brokerage.",
              "TMS (Transportation Management System) with route optimization and operational management.",
              "Smart dashcams with behavioral analysis and cloud-integrated telemetry.",
            ],
          },
        ],
      },
      {
        type: "why",
        title: "Why Rio Transportation & Logistics",
        image: {
          src: "/media/portfolio/tl-why.jpg",
          alt: "Semi fleet on the road representing carriers Rio supports",
        },
        items: [
          {
            title: "An ecosystem, not a single service",
            copy: "Dispatching today; yards, maintenance, capital, technology, and training on the way.",
          },
          {
            title: "Built for small and mid-size carriers",
            copy: "The backbone of the industry the market tends to overlook.",
          },
          {
            title: "Enterprise scale for those without it",
            copy: "Big-carrier negotiating power and infrastructure, made accessible to the owner-operator.",
          },
          {
            title: "Integrated by design",
            copy: "Each new pillar reinforces the others, for better cost and predictability.",
          },
        ],
      },
      {
        type: "cta",
        title: "You move the freight. We move you.",
        copy: "Start with Rio Transportation & Logistics dispatching.",
      },
    ],
  },
};
