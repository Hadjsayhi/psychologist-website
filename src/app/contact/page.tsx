import type { Metadata } from "next";
import Container from "../../components/layout/Container";

export const metadata: Metadata = {
  title: "Επικοινωνία | Ψυχολόγος",
  description:
    "Επικοινωνήστε για μια πρώτη συνεννόηση ή για να κλείσετε ραντεβού.",
};

export default function ContactPage() {
  return (
    <main className="site-main">
      <section className="section section-background">
        <Container>
          <div className="section-heading">
            <h1 className="section-title">Επικοινωνία</h1>
            <p className="section-text">
              Μπορείτε να επικοινωνήσετε για μια πρώτη συνεννόηση ή για να
              κλείσετε ραντεβού.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-card">
              <h2 className="subsection-title">Στοιχεία επικοινωνίας</h2>
              <p className="content-text">
                Email: info@example.com
              </p>
              <p className="content-text">
                Τηλέφωνο: 69XXXXXXXX
              </p>
              <p className="content-text">
                Περιοχή: Θεσσαλονίκη / Online συνεδρίες
              </p>
            </div>

            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Ονοματεπώνυμο</label>
                <input id="name" name="name" type="text" placeholder="Το όνομά σας" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="example@email.com" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Μήνυμα</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Γράψτε το μήνυμά σας"
                />
              </div>

              <button type="submit" className="primary-button">
                Αποστολή
              </button>
            </form>
          </div>
        </Container>
      </section>
    </main>
  );
}