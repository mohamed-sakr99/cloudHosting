import Image from "next/image";
import CloudImage from "../../../public/cloud-hosting.png";
import { TiTick } from "react-icons/ti";
import styles from "./Hero.module.css"; // Assuming you have a CSS module for styling
const Hero = () => {
  return (
    <div className={styles.hero}>
        <div className={styles.heroLeft}>
      <div className={styles.title}>cloud Hosting</div>
      <p className={styles.desc}>
        the best web hosting service for your business, with 99.9% uptime and
        24/7 support.
      </p>
      <div className={styles.services}>
        <div className={styles.serviceItem}>
          <TiTick />
          Easy to Use Control Panel
        </div>
        <div className={styles.serviceItem}>
          <TiTick />
          Secure Hosting
        </div>
        <div className={styles.serviceItem}>
          <TiTick />
          WebSite Maintaenance
        </div>
      </div>
      </div>
      <div className="">
        <Image
          src={CloudImage}
          alt="About Image"
          width={400}
          height={400}
          priority
        />
      </div>
    </div>
  );
};

export default Hero;
