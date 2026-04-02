import { Link } from "react-router-dom";
import style from "./MenuModal.module.css";
import P18 from "../../utilities/P18";
import { useDispatch } from "react-redux";
import { menuModalAction } from "../../store";

function MenuModal() {
  const dispatch = useDispatch();
  function closeMenuModal() {
    dispatch(menuModalAction.openCloseModal());
  }
  return (
    <section className={style.menumodal}>
      <ul>
        <li>
          <Link
            to={"/about"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>About</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"/services"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>Services</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"#"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>FAQs</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"#"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>Careers</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"#"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>Testimonial</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"#"}
            className={style.mobilemenu_btn}
            onClick={closeMenuModal}
          >
            <P18>Blog/Resources</P18>
          </Link>
        </li>
        <li>
          <Link
            to={"#"}
            className={style.mobilemenu_contact_btn}
            onClick={closeMenuModal}
          >
            <P18>Contact us</P18>
          </Link>
        </li>
      </ul>
    </section>
  );
}

export default MenuModal;
