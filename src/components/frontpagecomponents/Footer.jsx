import style from "./Footer.module.css";
import H2 from "../../utilities/H2";
import recycleIcon from "../../assets/icon/header_recycle.svg";
import H4 from "../../utilities/H4";
import P18 from "../../utilities/P18";
import P16 from "../../utilities/P16";
function Footer() {
  return (
    <section className={style.footer}>
      <header className={style.footer_header}>
        <H2>
          <img src={recycleIcon} alt="recycle icon" />
          <span>SWACORE</span>
        </H2>
      </header>
      <footer className={style.footer_main}>
        <ul>
          <li>
            <H4>COMPANY</H4>
          </li>
          <li>
            <P18>About us</P18>
          </li>
          <li>
            <P18>Services</P18>
          </li>
          <li>
            <P18>Contact us</P18>
          </li>
          <li>
            <P18>Blog/Resources</P18>
          </li>
          <li>
            <P18>Testimonials</P18>
          </li>
          <li>
            <P18>FAQs</P18>
          </li>
          <li>
            <P18>Careers at SWACORE</P18>
          </li>
        </ul>
        <ul>
          <li>
            <H4>SOCIALS</H4>
          </li>
          <li>
            <P18>Facebook</P18>
          </li>
          <li>
            <P18>Instagram</P18>
          </li>
          <li>
            <P18>X.com</P18>
          </li>
          <li>
            <P18>Tiktok</P18>
          </li>
        </ul>
        <ul>
          <li>
            <H4>CONTACT</H4>
          </li>
          <li>
            <P18>+2349016382289</P18>
          </li>
          <li>
            <P18>support@swacore.org</P18>
          </li>
          <li>
            <P18>1 Charlse Igbokwe Street, Awada</P18>
          </li>
        </ul>
      </footer>
      <div className={style.footer_last_cont}>
        <P16>User Terms and Conditions</P16>
        <P16 classname={style.footer_copyright}>
          Copyright &copy; SWACORE 2026
        </P16>
        <P16 classname={style.footer_privacy}>Privacy Policy</P16>
      </div>
    </section>
  );
}

export default Footer;
