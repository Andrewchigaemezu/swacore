import style from "./Aboutsection.module.css";
import H2 from "../../utilities/H2";
import H3 from "../../utilities/H3";
import P18, { P18B } from "../../utilities/P18";

function Aboutsection() {
  return (
    <section className={style.aboutsection}>
      <div className={style.aboutsection_img_cont}>
        <div className={style.about_img_box1}></div>
        <div className={style.about_img_box2}></div>
        <div className={style.about_text_box}>
          <H2>We Drive Sustainability.</H2>
        </div>
      </div>
      <div className={style.aboutsection_text_cont}>
        <div className={style.aboutsection_text_about}>
          <H3>ABOUT SWACORE</H3>
          <P18>
            Smart scheduling, secure payments, and responsible recycling—all in
            one app. We're redefining waste management through precision
            logistics and a commitment to zero-waste. Smart scheduling, secure
            payments, and responsible recycling—all in one app. We're redefining
            waste management through precision logistics and a commitment to
            zero-waste.
          </P18>
        </div>
        <div className={style.aboutsection_text_mission}>
          <P18B>Our Mission</P18B>
          <P18>
            Smart scheduling, secure payments, and responsible recycling—all in
            one app. We're redefining waste management through precision
            logistics and a commitment to zero-waste.
          </P18>
        </div>
        <div className={style.aboutsection_text_vision}>
          <P18B>Our Vision</P18B>
          <P18>
            Smart scheduling, secure payments, and responsible recycling—all in
            one app. We're redefining waste management through precision
            logistics and a commitment to zero-waste.
          </P18>
        </div>
      </div>
    </section>
  );
}

export default Aboutsection;
