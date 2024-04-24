"use client"

import Image from "next/image"
import styles from "./page.module.css"
import Link from "next/link"


const Home = () => {
  return (
    <div className={styles.container}> 
        <div className={styles.introContainer}>
          <div className={styles.titleContainer}>
            <h1 className={styles.greeting}>Hi, I&apos;m [Devname].</h1>
            <p>A skilled developer interested in simple, fast, useful code, complete with a long background in math.</p>
          </div>
          <div className={styles.linksContainer}>
            <div className={styles.logoContainer}>
              <Image src="/github_logo.png" alt="Hire me!" onClick={()=> window.open("https://github.com/IS1-4MJ", "_blank")} fill />
            </div>
            <div className={styles.logoContainer}>
              <Image src="/linkedin_logo.png" alt="Hire me!" onClick={()=> window.open("https://www.linkedin.com/in/joseph-islam/", "_blank")} fill />
            </div>
            <div className={styles.logoContainer}>
              <Image src="/resume_logo.jpg" alt="Hire me!" onClick={()=> window.open("/resume.pdf", "_blank")} fill />
            </div>
            <div className={styles.logoContainer}>
              <Image src="/mail_logo.jpg" alt="Hire me!" onClick={()=> window.open("mailto:ijoseph@wustl.edu", "_blank")} fill />
            </div>
          </div>
        </div>
        <div className={styles.buttons}>
            <button className={styles.btn1} onClick={() => window.open("https://www.linkedin.com/in/joseph-islam/", "_blank")}>Hire me</button>
            <button className={styles.btn2} onClick={() => window.open("/resume.pdf", "_blank")}>CV</button>
        </div>
    </div>
  );
};

export default Home;