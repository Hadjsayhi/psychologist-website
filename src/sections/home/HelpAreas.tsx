import Container from "../../components/layout/Container";
import { helpAreas } from "../../data/helpAreas";

export default function HelpAreas() {
  return (
    <section className="section section-surface">
      <Container>
        <div className="section-heading">
          <h2 className="section-title">Σε τι μπορώ να σας βοηθήσω</h2>

          <p className="section-text">
            Η ψυχοθεραπεία μπορεί να βοηθήσει στην κατανόηση και διαχείριση
            δυσκολιών που επηρεάζουν την καθημερινή ζωή και τις σχέσεις.
          </p>
        </div>

        <div className="pills">
          {helpAreas.map((area) => (
            <div key={area} className="pill">
              {area}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}