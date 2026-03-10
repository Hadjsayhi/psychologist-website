import Container from "./Container";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #eaeaea",
        marginTop: "80px",
      }}
    >
      <Container>
        <div
          style={{
            padding: "24px 0",
            textAlign: "center",
          }}
        >
          © {new Date().getFullYear()} Ψυχολόγος
        </div>
      </Container>
    </footer>
  );
}