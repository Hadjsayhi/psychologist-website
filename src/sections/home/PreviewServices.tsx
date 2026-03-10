import Container from "../../components/layout/Container";
import { services } from "../../data/services";

export default function ServicesPreview() {
  return (
    <section className="section section-background">
      <Container>
        <div className="section-heading">
          <h2 className="section-title">Υπηρεσίες</h2>

          <p className="section-text">
            Υποστήριξη προσαρμοσμένη στις ανάγκες κάθε ανθρώπου, με σεβασμό,
            εχεμύθεια και σταθερό θεραπευτικό πλαίσιο.
          </p>
        </div>

        <div className="cards-grid two-cols">
          {services.map((service) => (
            <article key={service.title} className="card">
              <h3 className="card-title">{service.title}</h3>
              <p className="card-text">{service.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}