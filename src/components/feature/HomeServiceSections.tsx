import type { ComponentType } from "react";
import {
  ArrowRight,
  DoorOpen,
  Hammer,
  HardHat,
  Home as HomeIcon,
  Phone,
  Ruler,
  Sparkles,
} from "lucide-react";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

const SERVICE_TOWNS = ["Albany", "Rotterdam", "Schenectady", "Troy", "Saratoga Springs"];

type LocalService = {
  id: string;
  number: string;
  tag: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  body: string[];
  href?: string;
  linkLabel?: string;
  extraLinks?: { href: string; label: string }[];
};

const localServices: LocalService[] = [
  {
    id: "kitchen-remodeling",
    number: "01",
    tag: "Kitchens",
    title: "Kitchen Remodeling in Rotterdam, NY",
    icon: Hammer,
    body: [
      "Layout, cabinetry, countertops and lighting are planned as one sequence before anything gets torn out, because the work triangle is cheap to change on paper and expensive to change once cabinets are on the wall.",
      "Cabinets go in and get shimmed level first, since the counter template, the backsplash and every seam downstream are measured off that first line.",
      "Lighting is part of the same plan — task light over the work zones, general light for the room, and outlets placed where the appliances actually land.",
    ],
    href: "/kitchen-remodeling-rotterdam-ny",
    linkLabel: "Kitchen remodeling in Rotterdam, NY",
  },
  {
    id: "bathroom-remodeling",
    number: "02",
    tag: "Bathrooms",
    title: "Bathroom Remodeling in Schenectady, NY",
    icon: Sparkles,
    body: [
      "Looking for bathroom remodeling near me? Our bathroom renovation work starts with waterproofing first: membrane, substrate and slope go in before a single tile is set, because that hidden layer is what protects the ceiling below for the next twenty years.",
      "Tile, fixtures and ventilation follow, with moisture-rated trim so the finish still looks right after a few hundred showers.",
      "We handle full bathroom renovations as well as smaller updates where the layout and plumbing stay put.",
    ],
    href: "/bathroom-remodeling-schenectady-ny",
    linkLabel: "Bathroom remodeling in Albany, NY",
    extraLinks: [
      {
        href: "/bathroom-remodeling-schenectady-ny",
        label: "Bathroom remodeling in Schenectady, NY",
      },
    ],
  },
  {
    id: "home-additions",
    number: "03",
    tag: "Additions",
    title: "Home Additions in Rotterdam, NY",
    icon: HomeIcon,
    body: [
      "Room additions, in-law suites and expanded living space that add square footage without moving the family out of the house.",
      "An addition is a planning problem before it is a building problem, so the new space gets matched to the existing roof, walls and floor first, and the mechanicals are routed to reach it.",
      "Then we frame, finish and trim the new room to read as part of the original house rather than something bolted on.",
    ],
    href: "/residential-renovations-capital-region-ny",
    linkLabel: "Residential renovations, Capital Region",
  },
  {
    id: "basement-remodel",
    number: "04",
    tag: "Basements",
    title: "Basement Remodel & Finishing",
    icon: DoorOpen,
    body: [
      "Finished basements, family rooms and home offices that turn square footage you already own into rooms you actually use.",
      "Moisture control and mechanicals get handled while the walls are still open, since closing them over a damp wall only postpones the problem.",
      "Ceiling height, insulation and egress decide what the room can become, so those get settled before the first stud goes up.",
    ],
    href: "/blog/basement-finishing-capital-region",
    linkLabel: "Basement finishing in the Capital Region",
  },
  {
    id: "siding",
    number: "05",
    tag: "Exteriors",
    title: "Siding Contractor",
    icon: HardHat,
    body: [
      "Searching for a siding contractor near me? Our siding replacement and repair starts with what sits behind the siding, because sheathing and flashing are what actually keep the wall dry.",
      "We look at the existing wall assembly before quoting, then set the new siding, corners and trim as one continuous detail instead of patching around old work.",
      "Repairs are scoped honestly: sometimes a section is all that needs replacing, and sometimes the whole elevation does.",
    ],
    href: "/blog/signs-you-need-new-siding-capital-region",
    linkLabel: "Signs you need new siding in the Capital Region",
  },
  {
    id: "deck-building",
    number: "06",
    tag: "Outdoor living",
    title: "Custom Deck Builder",
    icon: Ruler,
    body: [
      "As a custom deck builder, we build decks, screened porches and outdoor living for Capital Region winters, where frost and snow load decide how the frame has to be built.",
      "Footings, framing and ledger flashing come before a single board of decking, because that is the part you can never get back to later.",
      "Composite or wood, railings and stairs are built as one assembly, and the build is scheduled for the season that suits it.",
    ],
    href: "/deck-building-albany-ny",
    linkLabel: "Deck building in Albany, NY",
  },
];

export default function HomeServiceSections() {
  return (
    <>
      {localServices.map((service, index) => {
        const Icon = service.icon;
        const className = [
          "local-service",
          index % 2 ? "local-service--alt" : "",
          index === localServices.length - 1 ? "local-service--last" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <section
            key={service.id}
            id={service.id}
            className={className}
            aria-labelledby={`${service.id}-title`}
          >
            <div className="container local-service__grid">
              <div className="local-service__aside" aria-hidden="true">
                <span className="local-service__num">{service.number}</span>
                <span className="local-service__mark">
                  <span className="local-service__icon"><Icon /></span>
                  <span className="local-service__tag">{service.tag}</span>
                </span>
              </div>
              <div className="local-service__body">
                <h2 id={`${service.id}-title`}>{service.title}</h2>
                {service.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="local-service__area">
                  <span className="local-service__area-label">Serving</span>
                  <div className="local-service__chips">
                    {SERVICE_TOWNS.map((town) => <span key={town}>{town}</span>)}
                  </div>
                  <p className="local-service__counties">
                    Albany, Rensselaer, Saratoga and Schenectady counties in New York&apos;s Capital Region.
                  </p>
                </div>
                <div className="local-service__actions">
                  <a href={PHONE_LINK} className="local-service__call">
                    <Phone /> Call {PHONE_DISPLAY} &mdash; Free estimates
                  </a>
                  {service.href ? (
                    <a href={service.href} className="local-service__link">
                      {service.linkLabel} <ArrowRight />
                    </a>
                  ) : null}
                  {service.extraLinks?.map((link) => (
                    <a key={link.href} href={link.href} className="local-service__link">
                      {link.label} <ArrowRight />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}