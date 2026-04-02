import style from "./Hint.module.css";
import H4 from "../../utilities/H4";
import P18 from "../../utilities/P18";
import pickupSessionImage from "../../assets/img/servicehintimg.png";
import recycleIcon from "../../assets/icon/servicesbigrecycle.svg";

function Hint() {
  return (
    <section className={style.hint}>
      <figure className={style.hint_text_cont}>
        <H4>Reliable, Sustainable & Innovative.</H4>
        <P18>
          At SWACORE, our services go beyond collection — we combine technology,
          sustainability, and customer convenience to transform waste
          management. From reliable pickups to optimized routes, we make
          recycling simple, efficient, and impactful.
        </P18>
        <img
          src={pickupSessionImage}
          alt="image of SWACORE agent collecting recyclables from customers"
        />
      </figure>
      <figure className={style.hint_img_cont}>
        <img src={recycleIcon} alt="recycle icon" />
      </figure>
    </section>
  );
}

export default Hint;
