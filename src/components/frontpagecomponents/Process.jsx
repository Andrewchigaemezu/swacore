import style from "./Process.module.css";
import P18, { P18B } from "../../utilities/P18";
import H2 from "../../utilities/H2";
import H3 from "../../utilities/H3";
import phoneIcon from "../../assets/icon/processphone.svg";
import recycleIcon from "../../assets/icon/processrecycle.svg";
import creditCardIcon from "../../assets/icon/processcreditcard.svg";
import truckIcon from "../../assets/icon/processtruck.svg";

function Process() {
  return (
    <section className={style.process}>
      <header className={style.process_header}>
        <P18B>OUR PROCESS</P18B>
        <span className={style.process_header_line}></span>
        <H2>
          From Request to <br />
          <span>Recovery in Simple Steps</span>
        </H2>
      </header>
      <main className={style.process_main}>
        <figure className={style.process_main_card}>
          <div className={style.process_card_icon_cont}>
            <img src={phoneIcon} alt="phone icon" />
          </div>
          <H3>Book & Schedule</H3>
          <P18>
            Open the app to choose a pickup day and time that fits your
            schedule. Our smart routing ensures we're always on time.
          </P18>
        </figure>
        <h1>01</h1>
        <h1>02</h1>
        <figure className={style.process_main_card}>
          <div className={style.process_card_icon_cont}>
            <img src={creditCardIcon} alt="credit card icon" />
          </div>
          <H3>Secure Digital Payment</H3>
          <P18>
            Pay instantly through our secure online gateway. No hidden fees, no
            paper invoices—just a seamless digital experience.
          </P18>
        </figure>
        <figure className={style.process_main_card}>
          <div className={style.process_card_icon_cont}>
            <img src={truckIcon} alt="truck icon" />
          </div>
          <H3>Professional Collection</H3>
          <P18>
            Our logistics team arrives at your doorstep at the scheduled time.
            We handle the heavy lifting so you don't have to.
          </P18>
        </figure>
        <h1>03</h1>
        <h1>04</h1>
        <figure className={style.process_main_card}>
          <div className={style.process_card_icon_cont}>
            <img src={recycleIcon} alt="recycle icon" />
          </div>
          <H3> Smart Sorting & Recycling</H3>
          <P18>
            After your first pickup, we provide specialized bags to simplify
            your waste. Use the Green Bag for recyclables and the Black Bag for
            everything else. It's that easy.
          </P18>
        </figure>
      </main>
    </section>
  );
}

export default Process;
