import style from "./OurServices.module.css";
import Strength from "./aboutpagecomponents/Strength";
import Footer from "./frontpagecomponents/Footer";
import Hint from "./ourservicescomponents/Hint";
import Promise from "./ourservicescomponents/Promise";
import Servicehero from "./ourservicescomponents/Servicehero";
import Services from "./ourservicescomponents/Services";

function OurServices() {
  return (
    <main className={style.ourservices}>
      <Servicehero />
      <Hint />
      <Promise />
      <Services />
      <Strength />
      <Footer />
    </main>
  );
}

export default OurServices;
