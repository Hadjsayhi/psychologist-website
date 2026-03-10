import Container from "../../components/layout/Container";
import { services } from "../../data/services";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Υπηρεσίες | Ψυχολόγος",
  description:
    "Ατομική ψυχοθεραπεία, συμβουλευτική ζεύγους, συμβουλευτική γονέων και online συνεδρίες.",
};
export default function ServicesPage() {
  return (
    <main className="site-main">
      <section className="section section-background">
        <Container>
          <div className="section-heading">
            <h1 className="section-title">Υπηρεσίες</h1>
            <p className="section-text">
              Υποστήριξη προσαρμοσμένη στις ανάγκες κάθε ανθρώπου, με σεβασμό,
              εχεμύθεια και σταθερό θεραπευτικό πλαίσιο.
            </p>
          </div>

          <div className="cards-grid two-cols">
            {services.map((service) => (
              <article key={service.title} className="card">
                <h2 className="card-title">{service.title}</h2>
                <p className="card-text">{service.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}