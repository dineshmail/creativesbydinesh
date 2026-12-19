import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Portfolio from "../components/sections/Portfolio";
import CaseStudyDialog from "../components/sections/CaseStudyDialog";
import ServicesAndFAQ from "../components/sections/ServicesAndFAQ";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import SiteInteractions from "../components/SiteInteractions";
import { structuredData } from "../content/structured-data";

export default function HomePage() {
  return (
    <div className="site-root min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Portfolio />
        <CaseStudyDialog />
        <ServicesAndFAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <SiteInteractions />
    </div>
  );
}
