import type { Metadata } from "next";
import Container from "../../components/layout/Container";

export const metadata: Metadata = {
  title: "Σχετικά | Ψυχολόγος",
  description:
    "Μάθετε περισσότερα για την προσέγγιση, το υπόβαθρο και τον τρόπο εργασίας.",
};



export default function AboutPage() {
  return (
    <main className="site-main">
      <section className="section section-background">
        <Container>
          <div className="section-heading">
            <h1 className="section-title">Σχετικά</h1>
            <p className="section-text">
              Ένας ασφαλής χώρος για να μιλήσετε, να κατανοήσετε καλύτερα τον
              εαυτό σας και να προχωρήσετε με περισσότερη σταθερότητα.
            </p>
          </div>

          <div className="about-layout">
            <div className="about-content">
              <h2 className="subsection-title">Ποια είμαι</h2>
              <p className="content-text">
                Είμαι ψυχολόγος και προσφέρω υποστήριξη σε ανθρώπους που
                αντιμετωπίζουν δυσκολίες όπως άγχος, κρίσεις πανικού, δυσκολίες
                στις σχέσεις, χαμηλή αυτοεκτίμηση και μεταβατικές περιόδους
                ζωής.
              </p>

              <h2 className="subsection-title">Η προσέγγισή μου</h2>
              <p className="content-text">
                Η θεραπευτική σχέση βασίζεται στον σεβασμό, την εχεμύθεια και
                τη σταθερότητα. Στόχος είναι να δημιουργηθεί ένα πλαίσιο μέσα
                στο οποίο μπορείτε να εκφραστείτε με ασφάλεια και ειλικρίνεια.
              </p>

              <h2 className="subsection-title">Σπουδές & εμπειρία</h2>
              <p className="content-text">
                Εδώ θα μπουν οι πραγματικές σπουδές, η άδεια ασκήσεως
                επαγγέλματος, τυχόν μετεκπαιδεύσεις και η επαγγελματική
                εμπειρία.
              </p>
            </div>

            <aside className="about-card">
              <h3 className="card-title">Χρήσιμες πληροφορίες</h3>
              <p className="card-text">
                Δια ζώσης και online συνεδρίες διαθέσιμες κατόπιν συνεννόησης.
              </p>
              <p className="card-text">
                Σύντομα μπορείτε να προσθέσετε:
              </p>
              <ul className="info-list">
                <li>Ειδικότητα</li>
                <li>Περιοχή γραφείου</li>
                <li>Τρόπο συνεδριών</li>
                <li>Στοιχεία επικοινωνίας</li>
              </ul>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}