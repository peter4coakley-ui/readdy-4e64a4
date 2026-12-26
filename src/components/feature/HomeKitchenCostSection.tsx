import { ArrowRight, Hammer, Phone } from "lucide-react";

const PHONE_DISPLAY = "(518) 461-3771";
const PHONE_LINK = "tel:+15184613771";

const kitchenCostLinks = [
  {
    label: "Kitchen Remodel Cost in Albany, NY",
    href: "/blog/kitchen-remodel-cost-albany-ny",
  },
  {
    label: "Kitchen Remodel Cost in the Capital Region",
    href: "/blog/kitchen-remodel-cost-capital-region-ny",
  },
];

export default function HomeKitchenCostSection() {
  return (
    <section
      className="local-service kitchen-cost"
      id="kitchen-remodel-cost"
      aria-labelledby="kitchen-remodel-cost-title"
    >
      <div className="container local-service__grid">
        <div className="local-service__aside" aria-hidden="true">
          <span className="local-service__num">08</span>
          <span className="local-service__mark">
            <span className="local-service__icon"><Hammer /></span>
            <span className="local-service__tag">Kitchen costs</span>
          </span>
        </div>
        <div className="local-service__body">
          <h2 id="kitchen-remodel-cost-title">
            Kitchen Remodeling Cost in Albany &amp; the Capital Region
          </h2>
          <p>
            RDP Construction Company helps Capital Region homeowners plan kitchen remodels with honest
            cost guidance and free estimates. We serve Albany, Rotterdam, Schenectady, Troy, and Saratoga
            Springs, and we explain what drives the price before any work begins.
          </p>
          <p>
            Most kitchen remodels in the Capital Region fall into budget, mid-range, and high-end tiers
            depending on cabinets, counters, layout changes, and finishes &mdash; RDP gives a written
            estimate before work begins.
          </p>
          <div className="kitchen-cost__links">
            {kitchenCostLinks.map((link) => (
              <a key={link.href} href={link.href} className="local-service__link">
                {link.label} <ArrowRight aria-hidden="true" />
              </a>
            ))}
          </div>
          <p>RDP also does bathroom remodeling for homeowners updating both rooms.</p>
          <div className="local-service__actions">
            <a href={PHONE_LINK} className="local-service__call">
              <Phone /> Call {PHONE_DISPLAY} &mdash; Free estimates
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}