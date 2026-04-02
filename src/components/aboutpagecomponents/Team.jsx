import style from "./Team.module.css";
import H2 from "../../utilities/H2";
import P18, { P18B } from "../../utilities/P18";
import ceopassport from "../../assets/img/ceopass.png";
import ctopassport from "../../assets/img/ctopass.png";
import adminpassport from "../../assets/img/adminpass.png";
import H4 from "../../utilities/H4";
import { P16B } from "../../utilities/P16";

function Team() {
  return (
    <section className={style.team}>
      <header className={style.team_header}>
        <P18B>MEET THE TEAM</P18B>
        <span className={style.team_header_line}></span>
        <H2>
          Driven by Passion,
          <br />
          <span>United by Purpose</span>{" "}
        </H2>
      </header>
      <main className={style.team_main}>
        <figure
          className={style.team_main_card}
          style={{ backgroundImage: `url(/img/ceoimg.jpeg)` }}
        >
          <div className={style.team_main_card_text_cont}>
            <img src={ceopassport} alt="CEO image" />
            <div>
              <H4>Philip O.</H4>
              <P18>Founder & CEO</P18>
              <P16B classname={style.team_occupation}>Software Engineer</P16B>
            </div>
          </div>
        </figure>
        <figure
          className={style.team_main_card}
          style={{ backgroundImage: `url(/img/ctoimg.jpeg)` }}
        >
          <div className={style.team_main_card_text_cont}>
            <img src={ctopassport} alt="CTO image" />
            <div>
              <H4>Andrew C.</H4>
              <P18>Cofounder & CTO</P18>
              <P16B classname={style.team_occupation}>Software Engineer</P16B>
            </div>
          </div>
        </figure>
        <figure
          className={style.team_main_card}
          style={{ backgroundImage: `url(/img/adminimg.jpeg)` }}
        >
          <div className={style.team_main_card_text_cont}>
            <img src={adminpassport} alt="Admin image" />
            <div>
              <H4>Chinaza O.</H4>
              <P18>Administrative Office</P18>
              <P16B classname={style.team_occupation}>Software Engineer</P16B>
            </div>
          </div>
        </figure>
      </main>
    </section>
  );
}

export default Team;
