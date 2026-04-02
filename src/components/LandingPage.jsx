import style from "./LandingPage.module.css";
import CTA from "./frontpagecomponents/CTA";
import Footer from "./frontpagecomponents/Footer";
import Hero from "./frontpagecomponents/Hero";
import Process from "./frontpagecomponents/Process";
import Who from "./frontpagecomponents/Who";
import Why from "./frontpagecomponents/Why";

function LandingPage() {
  return (
    <main className={style.landingpage}>
      <Hero />
      <Process />
      <Who />
      <Why />
      <CTA />
      <Footer />
    </main>
  );
}

export default LandingPage;
