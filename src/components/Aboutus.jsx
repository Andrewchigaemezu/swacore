import style from "./Aboutus.module.css";
import AboutHero from "./aboutpagecomponents/AboutHero";
import Aboutsection from "./aboutpagecomponents/Aboutsection";
import Ourtech from "./aboutpagecomponents/Ourtech";
import Strength from "./aboutpagecomponents/Strength";
import Team from "./aboutpagecomponents/Team";
import CTA from "./frontpagecomponents/CTA";
import Footer from "./frontpagecomponents/Footer";

function Aboutus() {
  return (
    <main className={style.aboutus}>
      <AboutHero />
      <Aboutsection />
      <Ourtech />
      <Team />
      <Strength />
      <CTA />
      <Footer />
    </main>
  );
}

export default Aboutus;
