import style from "./CTA.module.css";
import H2 from "../../utilities/H2";
import P18, { P18B } from "../../utilities/P18";
import headshot from "../../assets/img/testimonialhead.png";
import appInterface from "../../assets/img/apphome.png";
import playstoreIcon from "../../assets/icon/playstore.svg";
import appstoreIcon from "../../assets/icon/appstore.svg";

import { P16B } from "../../utilities/P16";

function CTA() {
  return (
    <section className={style.cta}>
      <div className={style.cta_placeholder}></div>
      <figure className={style.cta_card}>
        <img
          src={appInterface}
          alt="SWACORE mobile app interface"
          className={style.cta_card_app_img}
        />
        <P18B>DOWNLOAD OUR APP FROM</P18B>
        <div className={style.cta_card_btn_cont}>
          <a href="#" className={style.cta_btn}>
            <img src={playstoreIcon} alt="playstore icon" />
            <P18>PLAYSTORE</P18>
          </a>
          <a href="#" className={style.cta_btn}>
            <img src={appstoreIcon} alt="appstore icon" />
            <P18>APPSTORE</P18>
          </a>
        </div>
      </figure>
      <div className={style.cta_testimonial_cont}>
        <P18B classname={style.cta_styled_text}>TESTIMONIAL</P18B>
        <H2>Words From Past & Present Clients</H2>
        <figure className={style.cta_testimonial_card}>
          <img src={headshot} alt="headshot image" />
          <P18 classname={style.testimonial_text}>
            Managing waste for a 50-unit estate was a constant headache until we
            switched to SWACORE. Their smart scheduling and professional
            collection have completely transformed our community's hygiene
            standards. Highly recommended for any large-scale facility.
          </P18>
          <P18B classname={style.testimonial_author}>__David O.</P18B>
          <P16B classname={style.testimonial_author_occupation}>
            Estate Manager
          </P16B>
        </figure>
        <div className={style.testimonial_dot_cont}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}

export default CTA;
