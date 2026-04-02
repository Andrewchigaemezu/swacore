import style from "./NavBar.module.css";
import H2 from "../../utilities/H2";
import headerRecycle from "../../assets/icon/header_recycle.svg";
import menuIcon from "../../assets/icon/mobilemenu.svg";
import cancelIcon from "../../assets/icon/mobilemenuclose.svg";
import P18 from "../../utilities/P18";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { menuModalAction } from "../../store";

function NavBar() {
  const menuModalIsOpen = useSelector((state) => state.isOpen);
  const dispatch = useDispatch();
  return (
    <section className={style.navbar}>
      <nav className={style.nav_cont}>
        <Link
          to={"/"}
          className={style.logo_btn}
          onClick={() => {
            if (menuModalIsOpen) dispatch(menuModalAction.openCloseModal());
          }}
        >
          <H2>
            <img src={headerRecycle} alt="recycle icon" />
            <span>SWACORE</span>
          </H2>
        </Link>

        <ul>
          <li>
            <Link to={"/about"} className={style.nav_link}>
              <P18>About</P18>
            </Link>
          </li>
          <li>
            <Link to={"/services"} className={style.nav_link}>
              <P18>Services</P18>
            </Link>
          </li>
          <li>
            <a href="#" className={style.nav_link}>
              <P18>Careers</P18>
            </a>
          </li>
          <li>
            <a href="#" className={style.nav_link}>
              <P18>Pages</P18>
            </a>
          </li>
        </ul>
        <a href="#" className={style.navBtn}>
          <P18>Contact us</P18>
        </a>

        {!menuModalIsOpen ? (
          <img
            src={menuIcon}
            alt="menu icon"
            className={style.navbar_mobile_menu}
            onClick={() => {
              dispatch(menuModalAction.openCloseModal());
            }}
          />
        ) : (
          <img
            src={cancelIcon}
            alt="cancelicon"
            className={style.navbar_mobile_menu}
            onClick={() => {
              dispatch(menuModalAction.openCloseModal());
            }}
          />
        )}
      </nav>
    </section>
  );
}

export default NavBar;
