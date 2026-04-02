import style from "./Ourtech.module.css";
import P18, { P18B } from "../../utilities/P18";
import H2 from "../../utilities/H2";
import H4 from "../../utilities/H4";
import phoneIcon from "../../assets/icon/ourtechphone.svg";
import truckIcon from "../../assets/icon/ourtechtruck.svg";
import routeIcon from "../../assets/icon/ourtechroute.svg";

function Ourtech() {
  return (
    <section className={style.ourtech}>
      <header className={style.ourtech_header}>
        <P18B>OUR TECHNOLOGY</P18B>
        <span className={style.ourtech_line}></span>
        <H2>
          Recycling <span>Reinvented.</span>
        </H2>
      </header>
      <main className={style.ourtech_main}>
        <figure className={style.ourtech_main_card}>
          <div className={style.ourtech_card_icon_cont}>
            <img src={phoneIcon} alt="phone icon" />
          </div>
          <H4>Smart Scheduling</H4>
          <P18>
            Our mobile app lets customers schedule pickups anytime, making waste
            collection simple, flexible, and efficient.
          </P18>
        </figure>
        <figure className={style.ourtech_main_card}>
          <div className={style.ourtech_card_icon_cont}>
            <img src={truckIcon} alt="pickup truck icon" />
          </div>
          <H4>Smart Logistics</H4>
          <P18>
            We coordinate vehicles and resources intelligently, ensuring
            reliable pickups and streamlined waste collection.
          </P18>
        </figure>
        <figure className={style.ourtech_main_card}>
          <div className={style.ourtech_card_icon_cont}>
            <img src={routeIcon} alt="route icon" />
          </div>
          <H4>Route Optimization</H4>
          <P18>
            We optimize collection routes to save time, cut fuel use, and
            deliver faster, greener service.
          </P18>
        </figure>
      </main>
    </section>
  );
}

export default Ourtech;
