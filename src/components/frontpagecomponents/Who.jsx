import style from "./Who.module.css";
import P18, { P18B } from "../../utilities/P18";
import H2 from "../../utilities/H2";
import H3 from "../../utilities/H3";
import eventIcon from "../../assets/icon/whoevent.svg";
import plateIcon from "../../assets/icon/whoplate.svg";
import graduationCapIcon from "../../assets/icon/whograd.svg";
import homeIcon from "../../assets/icon/whohome.svg";
import hospitalIcon from "../../assets/icon/whohospital.svg";
import officeIcon from "../../assets/icon/whooffice.svg";

function Who() {
  return (
    <section className={style.who}>
      <header className={style.who_header}>
        <P18B>WHO WE SERVE</P18B>
        <span className={style.who_line}></span>
        <H2>
          Tailored Waste Solutions for Every Sector, From Micro-Habitats to
          Macro-Institutions.
        </H2>
      </header>
      <main className={style.who_main}>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={homeIcon} alt="home icon" />
          </div>
          <H3>Homes & Estates</H3>
          <P18>
            Convenient, scheduled residential collection for clean and happy
            communities.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={plateIcon} alt="plate icon" />
          </div>
          <H3>Hotels & Eateries</H3>
          <P18>
            Managing high-volume food and organic waste to maintain hygiene and
            compliance.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={hospitalIcon} alt="hospital icon" />
          </div>
          <H3>Hospitals & Clinics</H3>
          <P18>
            Compliant, specialized disposal for regulated medical and
            biohazardous waste streams.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={officeIcon} alt="office icon" />
          </div>
          <H3>Corporate Inst.</H3>
          <P18>
            Reliable, transparent, and scalable waste management partnerships
            for public facilities.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={graduationCapIcon} alt="graduation cap icon" />
          </div>
          <H3>Schools & Universities</H3>
          <P18>
            Safe and educational waste disposal programs for clean, healthy
            learning environments.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
        <figure className={style.who_main_card}>
          <div className={style.who_card_icon_card}>
            <img src={eventIcon} alt="calender icon" />
          </div>
          <H3>Event Centers</H3>
          <P18>
            High-speed, efficient cleanup solutions for venues holding
            mass-gathering events.
          </P18>
          <a href="#" className={style.who_card_btn}>
            <P18B>Read More</P18B>
          </a>
        </figure>
      </main>
    </section>
  );
}

export default Who;
