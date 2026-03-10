import Container from "../../components/layout/Container";

export default function Hero() {
  return (
    <section className="hero-section">
      <Container>
        <div className="hero-content">
          <h1 className="hero-title">Ένας ασφαλής χώρος για να μιλήσετε</h1>

          <p className="hero-text">
            Υποστήριξη και ψυχοθεραπεία για άγχος, σχέσεις και προσωπική
            ανάπτυξη σε ένα ασφαλές και υποστηρικτικό περιβάλλον.
          </p>

          <button className="primary-button">
            Κλείστε μια πρώτη επικοινωνία
          </button>
        </div>
      </Container>
    </section>
  );
}