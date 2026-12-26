import { HelpCircle, Phone } from "lucide-react";
import { absoluteUrl } from "@/seo/routeMeta";

type FaqItem = {
  question: string;
  answer: string;
  answerPlain: string;
};

const faqs: FaqItem[] = [
  {
    question: "How much does a kitchen remodel cost in Albany, NY?",
    answer:
      "Kitchen remodel costs in Albany depend on layout, cabinetry, countertops and finishes. RDP plans the full scope up front so you get a clear price before work starts. See our Kitchen Remodel Cost in the Capital Region guide linked in the Remodeling Cost Guides section above for details.",
    answerPlain:
      "Kitchen remodel costs in Albany depend on layout, cabinetry, countertops and finishes. RDP plans the full scope up front so you get a clear price before work starts. See our Kitchen Remodel Cost in the Capital Region guide linked in the Remodeling Cost Guides section above for details.",
  },
  {
    question: "How long does a bathroom remodel take?",
    answer:
      "Most bathroom remodels take a few weeks on site once materials are ready. Keeping the existing layout can shorten the job. Moving plumbing, repairing hidden water damage or ordering custom shower glass can extend it. RDP reviews the schedule with you before demolition.",
    answerPlain:
      "Most bathroom remodels take a few weeks on site once materials are ready. Keeping the existing layout can shorten the job. Moving plumbing, repairing hidden water damage or ordering custom shower glass can extend it. RDP reviews the schedule with you before demolition.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Standard estimates are free. Call RDP Construction Company at (518) 461-3771 or use the free estimate form with your town, project scope and preferred timing. If you need a same-day response, choose the separate paid priority option.",
    answerPlain:
      "Standard estimates are free. Call RDP Construction Company at (518) 461-3771 or use the free estimate form with your town, project scope and preferred timing. If you need a same-day response, choose the separate paid priority option.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Albany, Rensselaer, Saratoga and Schenectady counties, including Albany, Rotterdam, Schenectady, Troy, Saratoga Springs and nearby towns. If you are in the Capital Region, call us to check your location.",
    answerPlain:
      "We serve Albany, Rensselaer, Saratoga and Schenectady counties, including Albany, Rotterdam, Schenectady, Troy, Saratoga Springs and nearby towns. If you are in the Capital Region, call us to check your location.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes, RDP Construction Company is fully licensed and insured. That covers you and your property on every project we build.",
    answerPlain:
      "Yes, RDP Construction Company is fully licensed and insured. That covers you and your property on every project we build.",
  },
];

export default function HomeFaq() {
  return (
    <section className="home-faq" id="faq" aria-labelledby="home-faq-title">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${absoluteUrl("/")}#faq`,
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answerPlain,
            },
          })),
        })}
      </script>
      <div className="container local-service__grid">
        <div className="local-service__aside" aria-hidden="true">
          <span className="local-service__num">08</span>
          <span className="local-service__mark">
            <span className="local-service__icon"><HelpCircle /></span>
            <span className="local-service__tag">Common questions</span>
          </span>
        </div>
        <div className="local-service__body">
          <h2 id="home-faq-title">Frequently Asked Questions</h2>
          <div className="home-faq__list">
            {faqs.map((faq) => (
              <article className="home-faq__item" key={faq.question}>
                <h3>{faq.question}</h3>
                {faq.question === "How much does a kitchen remodel cost in Albany, NY?" ? (
                  <p>
                    Kitchen remodel costs in Albany depend on layout, cabinetry, countertops and
                    finishes. RDP plans the full scope up front so you get a clear price before work
                    starts. See our{" "}
                    <a href="/blog/kitchen-remodel-cost-capital-region-ny">
                      Kitchen Remodel Cost in the Capital Region
                    </a>{" "}
                    guide linked in the Remodeling Cost Guides section above for details.
                  </p>
                ) : (
                  <p>{faq.answer}</p>
                )}
              </article>
            ))}
          </div>
          <div className="home-faq__actions">
            <a href="tel:5184613771" className="home-faq__call">
              <Phone /> CALL (518) 461-3771 — FREE ESTIMATES
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}