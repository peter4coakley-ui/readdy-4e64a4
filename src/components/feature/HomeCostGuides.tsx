import { ArrowRight, Calculator } from "lucide-react";

type CostGuide = {
  label: string;
  href: string;
};

const costGuides: CostGuide[] = [
  {
    label: "Kitchen Remodel Cost in the Capital Region",
    href: "/blog/kitchen-remodel-cost-capital-region-ny",
  },
  {
    label: "Kitchen Remodel Cost in Albany, NY",
    href: "/blog/kitchen-remodel-cost-albany-ny",
  },
  {
    label: "Bathroom Remodel Cost in Albany, NY",
    href: "/blog/bathroom-remodel-cost-albany-ny",
  },
  {
    label: "Home Addition Cost in the Capital Region",
    href: "/blog/home-addition-cost-capital-region",
  },
  {
    label: "Basement Finishing in the Capital Region",
    href: "/blog/basement-finishing-capital-region",
  },
  {
    label: "Deck Cost in Albany, NY",
    href: "/blog/deck-cost-albany-ny",
  },
  {
    label: "Custom Deck Cost in the Capital Region",
    href: "/blog/custom-deck-cost-capital-region",
  },
  {
    label: "How to Choose a Contractor in the Capital Region",
    href: "/blog/how-to-choose-a-contractor-capital-region",
  },
];

export default function HomeCostGuides() {
  return (
    <section className="cost-guides" id="cost-guides" aria-labelledby="cost-guides-title">
      <div className="container local-service__grid">
        <div className="local-service__aside" aria-hidden="true">
          <span className="local-service__num">07</span>
          <span className="local-service__mark">
            <span className="local-service__icon"><Calculator /></span>
            <span className="local-service__tag">Cost guides</span>
          </span>
        </div>
        <div className="local-service__body">
          <h2 id="cost-guides-title">Remodeling Cost Guides</h2>
          <p>
            Planning a project in the Capital Region? Start with our cost guides for kitchens,
            bathrooms, additions, basements and decks in Albany and the surrounding Capital Region.
          </p>
          <div className="cost-guides__links">
            {costGuides.map((guide, index) => (
              <a key={guide.href} href={guide.href} className="cost-guides__link">
                <span className="cost-guides__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cost-guides__label">{guide.label}</span>
                <ArrowRight className="cost-guides__arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}