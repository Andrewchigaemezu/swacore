import H1 from "../../utilities/H1";
import { P18B } from "../../utilities/P18";
import style from "./AboutHero.module.css";

function AboutHero() {
  return (
    <section className={style.abouthero}>
      <div className={style.abouthero_cont}>
        <P18B>WHO WE ARE</P18B>
        <H1>Restoring the Harmony Between Urban Life and Nature.</H1>
      </div>
    </section>
  );
}

export default AboutHero;
