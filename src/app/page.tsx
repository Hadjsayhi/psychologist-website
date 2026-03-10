import Hero from "../sections/home/Hero";
import ServicesPreview from "../sections/home/PreviewServices";
import HelpAreas from "../sections/home/HelpAreas";
import Process from "../sections/home/Process";

export default function Home() {
  return (
    <main className="site-main">
      <Hero />
      <ServicesPreview />
      <HelpAreas />
      <Process />
    </main>
  );
}