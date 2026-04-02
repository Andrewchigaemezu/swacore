import style from "./Promise.module.css";
import H2 from "../../utilities/H2";
import P18, { P18B } from "../../utilities/P18";
import convenienceImg from "../../assets/img/promiseconvenience.png";

function Promise() {
  return (
    <section className={style.promise}>
      <header className={style.promise_header}>
        <P18B>OUR PROMISE</P18B>
        <span className={style.promise_header_line}></span>
        <H2>
          Impact Beyond <span>Collection</span>{" "}
        </H2>
      </header>
      <main className={style.promise_main}>
        <ul className={style.promise_main_btn_list}>
          <li>
            <button
              className={`${style.promise_main_btn} ${style.promise_main_btn_active}`}
            >
              <P18>Convenience</P18>
            </button>
          </li>
          <li>
            <button className={style.promise_main_btn}>
              <P18>Efficiency</P18>
            </button>
          </li>
          <li>
            <button className={style.promise_main_btn}>
              <P18>Sustainability</P18>
            </button>
          </li>
          <li>
            <button className={style.promise_main_btn}>
              <P18>Community impact</P18>
            </button>
          </li>
        </ul>
        <figure className={style.promise_main_card}>
          <P18>
            Our services are designed to fit seamlessly into your daily routine,
            removing the stress and uncertainty often associated with waste
            management. With our easy-to-use mobile app, customers can schedule
            pickups at the exact time that works best for them, eliminating the
            need to wait or adjust their plans. Reliable collections mean you
            never have to worry about missed days or overflowing bins. By
            simplifying the entire process, we ensure that waste management
            becomes effortless, giving households and businesses more time to
            focus on what truly matters while enjoying the peace of mind that
            comes with dependable service.
          </P18>
          <img
            src={convenienceImg}
            alt="a lady on a couch while smiling and pointing out SWACORE pickup order on her phone"
          />
        </figure>
      </main>
    </section>
  );
}

export default Promise;
