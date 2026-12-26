import { MapPin, Phone } from "lucide-react";

const towns = [
  "Albany",
  "Rotterdam",
  "Schenectady",
  "Troy",
  "Saratoga Springs",
  "Colonie",
  "Latham",
  "Clifton Park",
  "Halfmoon",
  "Guilderland",
  "Bethlehem",
  "East Greenbush",
  "Niskayuna",
  "Glenville",
  "Scotia",
];

export default function HomeAreasServed() {
  return (
    <section className="areas-served" id="areas-we-serve" aria-labelledby="areas-served-title">
      <div className="container local-service__grid">
        <div className="local-service__aside" aria-hidden="true">
          <span className="local-service__num">09</span>
          <span className="local-service__mark">
            <span className="local-service__icon"><MapPin /></span>
            <span className="local-service__tag">Where we work</span>
          </span>
        </div>
        <div className="local-service__body">
          <h2 id="areas-served-title">Areas We Serve</h2>
          <p>
            RDP Construction Company serves Albany, Rensselaer, Saratoga, and Schenectady counties in
            New York&apos;s Capital Region.
          </p>
          <ul className="areas-served__list">
            {towns.map((town, index) => (
              <li key={town} className="areas-served__item">
                <span className="areas-served__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="areas-served__town">{town}</span>
              </li>
            ))}
          </ul>
          <div className="local-service__actions">
            <a href="tel:5184613771" className="local-service__call">
              <Phone /> CALL (518) 461-3771 — FREE ESTIMATES
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}