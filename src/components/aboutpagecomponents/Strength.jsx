import style from "./Strength.module.css";
import H2 from "../../utilities/H2";
import checkmarkIcon from "../../assets/icon/strengthcheckmark.svg";
import mailIcon from "../../assets/icon/strengthmail.svg";
import phoneIcon from "../../assets/icon/strengthphone.svg";
import locationIcon from "../../assets/icon/strengthlocation.svg";
import strengthImg from "../../assets/img/strengthimg.png";
import P18 from "../../utilities/P18";
import { P16B } from "../../utilities/P16";

function Strength() {
  return (
    <section className={style.strength}>
      <div className={style.strength_text_cont}>
        <H2>Our Core Strengths</H2>
        <ul className={style.strength_text_list}>
          <li>
            <img src={checkmarkIcon} alt="checkmark icon" />
            <P18>Reliable</P18>
          </li>
          <li>
            <img src={checkmarkIcon} alt="checkmark icon" />
            <P18>Efficient</P18>
          </li>
          <li>
            <img src={checkmarkIcon} alt="checkmark icon" />
            <P18>Sustainable</P18>
          </li>
          <li>
            <img src={checkmarkIcon} alt="checkmark icon" />
            <P18>Innovative</P18>
          </li>
          <li>
            <img src={checkmarkIcon} alt="checkmark icon" />
            <P18>Customer-Focused</P18>
          </li>
        </ul>
      </div>
      <img
        src={strengthImg}
        alt="image of two SWACORE agents standing close to pickup container"
        className={style.strength_advert_img}
      />
      <figure className={style.strength_card}>
        <ul className={style.strength_card_list}>
          <li>
            <div className={style.strength_card_list_icon_cont}>
              <img src={mailIcon} alt="mail icon" />
            </div>
            <div>
              <P16B>EMAIL</P16B>
              <P18>support@swacore.org</P18>
            </div>
          </li>
          <li>
            <div className={style.strength_card_list_icon_cont}>
              <img src={phoneIcon} alt="phone icon" />
            </div>
            <div>
              <P16B>PHONE</P16B>
              <P18>+2349016382289</P18>
            </div>
          </li>
          <li>
            <div className={style.strength_card_list_icon_cont}>
              <img src={locationIcon} alt="location icon" />
            </div>
            <div>
              <P16B>LOCATION</P16B>
              <P18>1 Charlse Igbokwe, Awada</P18>
            </div>
          </li>
        </ul>
      </figure>
    </section>
  );
}

export default Strength;
