import style from "./Why.module.css";
import H2 from "../../utilities/H2";
import P18, { P18B } from "../../utilities/P18";
import H3 from "../../utilities/H3";
import bulbIcon from "../../assets/icon/whybulb.svg";
import homeIcon from "../../assets/icon/whyhome.svg";
import leafIcon from "../../assets/icon/whyleaf.svg";
import locationIcon from "../../assets/icon/whylocation.svg";
import recycleIcon from "../../assets/icon/whyrecycle.svg";
import thumbIcon from "../../assets/icon/whythumb.svg";

function Why() {
  return (
    <section className={style.why}>
      <div className={style.why_first_cont}>
        <H2>WHY CHOOSE US</H2>
        <span className={style.why_line}></span>
        <P18 classname={style.why_first_cont_text}>
          Smart scheduling, secure payments, and responsible recycling—all in
          one app. We're redefining waste management through precision logistics
          and a commitment to zero-waste.
        </P18>
        <ul className={style.why_first_cont_list}>
          <li>
            <div className={style.why_list_icon_cont}>
              <img src={recycleIcon} alt="recycle icon" />
            </div>
            <H3>55,860+</H3>
            <P18>Tons Recycled</P18>
          </li>
          <li>
            <div className={style.why_list_icon_cont}>
              <img src={homeIcon} alt="home icon" />
            </div>

            <H3>120+</H3>
            <P18>Homes Served</P18>
          </li>
          <li>
            <div className={style.why_list_icon_cont}>
              <img src={locationIcon} alt="location icon" />
            </div>

            <H3>38+</H3>
            <P18>Areas Covered</P18>
          </li>
        </ul>
      </div>
      <ul className={style.why_second_cont}>
        <li>
          <div className={style.why_second_icon_cont}>
            <img src={bulbIcon} alt="bulb icon" />
          </div>
          <div>
            <P18B classname={style.why_list_heading}>SMART TECH</P18B>
            <P18>
              Our app offers precision scheduling, real-time tracking, and
              secure digital payments for a frictionless experience.
            </P18>
          </div>
        </li>
        <li>
          <div className={style.why_second_icon_cont}>
            <img src={leafIcon} alt="leaf icon" />
          </div>
          <div>
            <P18B classname={style.why_list_heading}>ECO-FRIENDLY</P18B>
            <P18>
              With our signature dual-bag system, we ensure that every
              recyclable item is recovered and diverted away from landfills.
            </P18>
          </div>
        </li>
        <li>
          <div className={style.why_second_icon_cont}>
            <img src={thumbIcon} alt="thumb icon" />
          </div>
          <div>
            <P18B classname={style.why_list_heading}>RELIABLE</P18B>
            <P18>
              We stick to a fixed day and time for every pickup, backed by a
              logistics team that values your schedule as much as you do.
            </P18>
          </div>
        </li>
      </ul>
    </section>
  );
}

export default Why;
