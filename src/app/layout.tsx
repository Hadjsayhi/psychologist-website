import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ψυχολόγος | Υποστήριξη και Ψυχοθεραπεία",
  description:
    "Υποστήριξη και ψυχοθεραπεία για άγχος, σχέσεις, αυτοεκτίμηση και προσωπική ανάπτυξη σε ένα ασφαλές και υποστηρικτικό περιβάλλον.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}