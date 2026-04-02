import style from "./Services.module.css";
import P18, { P18B } from "../../utilities/P18";
import H2 from "../../utilities/H2";
import H4 from "../../utilities/H4";
import homeIcon from "../../assets/icon/servicehome.svg";
import officeIcon from "../../assets/icon/serviceoffice.svg";
import recycleIcon from "../../assets/icon/servicerecycle.svg";
import truckIcon from "../../assets/icon/servicetruck.svg";
import trashCanIcon from "../../assets/icon/servicetrash.svg";

function Services() {
  return (
    <section className={style.services}>
      <header className={style.services_header}>
        <P18B>SERVICES BUILT FOR YOU</P18B>
        <span className={style.services_header_line}></span>
        <H2>
          From Homes to Businesses, <br />
          <span>We've Got You Covered</span>{" "}
        </H2>
      </header>

      <main className={style.service_main}>
        <figure className={style.service_main_card}>
          <div className={style.service_card_icon_cont}>
            <img src={homeIcon} alt="home icon" />
          </div>
          <H4>Residential Waste Collection</H4>
          <P18>
            Reliable, scheduled pickups designed to keep your home clean and
            stress-free. With flexible scheduling and eco-friendly disposal, we
            make waste management simple while helping create healthier
            neighborhoods.
          </P18>
        </figure>
        <figure className={style.service_main_card}>
          <div className={style.service_card_icon_cont}>
            <img src={officeIcon} alt="office icon" />
          </div>
          <H4>Commercial Waste Collection</H4>
          <P18>
            Reliable waste solutions tailored for businesses and institutions.
            We ensure clean, efficient, and responsible disposal so operations
            run smoothly without disruption.
          </P18>
        </figure>
        <figure className={style.service_main_card}>
          <div className={style.service_card_icon_cont}>
            <img src={recycleIcon} alt="recycle icon" />
          </div>
          <H4>Recycling Services</H4>
          <P18>
            Turning waste into opportunity through responsible recycling. We
            make it easy to separate, collect, and process recyclables, helping
            reduce environmental impact while promoting a cleaner, greener
            future.
          </P18>
        </figure>
        <figure className={style.service_main_card}>
          <div className={style.service_card_icon_cont}>
            <img src={truckIcon} alt="pickup truck icon" />
          </div>
          <H4>Bulk Waste Pickup</H4>
          <P18>
            Efficient removal of large or heavy items without the hassle. From
            furniture to oversized waste, we provide reliable pickups that keep
            your space clear and stress-free.
          </P18>
        </figure>
        <figure className={style.service_main_card}>
          <div className={style.service_card_icon_cont}>
            <img src={trashCanIcon} alt="tashcan icon" />
          </div>
          <H4>Smart Bin Solution</H4>
          <P18>
            Simple, smarter waste separation made easy. With dedicated bags for
            recyclables and general waste, our solution helps users sort
            properly, reduce contamination, and support eco-friendly disposal.
          </P18>
        </figure>
      </main>
    </section>
  );
}

export default Services;
