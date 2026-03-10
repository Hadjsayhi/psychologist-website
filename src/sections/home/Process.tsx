import Container from "../../components/layout/Container";
import { processSteps } from "../../data/processSteps";

export default function Process() {
  return (
    <section className="section section-background">
      <Container>
        <div className="section-heading">
          <h2 className="section-title">Πώς λειτουργεί η πρώτη συνεδρία</h2>

          <p className="section-text">
            Η πρώτη επαφή γίνεται με απλό και ξεκάθαρο τρόπο, ώστε να
            αισθάνεστε ασφάλεια και να γνωρίζετε τι να περιμένετε.
          </p>
        </div>

        <div className="cards-grid three-cols">
          {processSteps.map((item) => (
            <article key={item.step} className="card">
              <div className="card-step">{item.step}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}