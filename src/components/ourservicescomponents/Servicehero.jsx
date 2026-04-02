import style from "./Servicehero.module.css";
import { P18B } from "../../utilities/P18";
import H1 from "../../utilities/H1";

function Servicehero() {
  return (
    <section className={style.servicehero}>
      <div className={style.servicehero_cont}>
        <P18B>SERVICES</P18B>
        <H1>Smarter Waste Solutions for Cleaner Communities.</H1>
      </div>
    </section>
  );
}

export default Servicehero;
