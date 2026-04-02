import style from "./Hero.module.css";
import H1 from "../../utilities/H1";
import P22 from "../../utilities/P22";
import P18 from "../../utilities/P18";
import heroImg1 from "../../assets/img/hero_img1.png";
import heroImg2 from "../../assets/img/hero_img2.png";
import heroImg3 from "../../assets/img/hero_img3.png";
import heroImg4 from "../../assets/img/hero_img4.png";
function Hero() {
  return (
    <section className={style.hero}>
      <main className={style.hero_cont}>
        <div className={style.hero_text_cont}>
          <H1>
            Smart Logistics for a <span>Cleaner Tomorrow.</span>
          </H1>
          <P22 classname={style.hero_text}>
            Optimize your waste collection with real-time tracking and automated
            scheduling. We combine advanced logistics with sustainable disposal
            to keep your community clean and your operations seamless.
          </P22>
          <a href="#" className={style.hero_btn}>
            <P18>Order Pickup</P18>
          </a>
        </div>
        <div className={style.hero_img_cont}>
          <img src={heroImg2} alt="hero animation image" />
          <img src={heroImg3} alt="hero animation image" />
          <img src={heroImg4} alt="hero animation image" />
          <img src={heroImg1} alt="hero animation image" />
        </div>
      </main>
    </section>
  );
}

export default Hero;
