import Link from "next/link";
import Container from "./Container";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid #eaeaea",
        background: "#ffffff",
      }}
    >
      <Container>
        <nav
          style={{
            minHeight: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <Link href="/" style={{ fontWeight: 700 }}>
            Ψυχολόγος
          </Link>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <Link href="/">Αρχική</Link>
            <Link href="/about">Σχετικά</Link>
            <Link href="/services">Υπηρεσίες</Link>
            <Link href="/contact">Επικοινωνία</Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}