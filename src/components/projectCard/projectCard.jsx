import styles from "./projectCard.module.css"
import Link from "next/link"
import Image from "next/image"
import MImg from "@/components/mImg/MImg"

const ProjectPage = (project) => {
    //<Image src="/linkedin_logo.png" alt="" fill className={styles.img}></Image>
    // <span className={styles.date}>{project.project.updatedAt.toString()}</span>    
    const dString = "/projects/" + project.project.slug;
    return (
        <div className={styles.container}>
            <div className={styles.top}>
            <div className={styles.imgContainer}>
                <MImg imageData={project.project.img.data} imageMIME={project.project.img.contentType}></MImg>
            </div>
            </div>
            <div className={styles.bottom}>
                <h1 className={styles.title}>{project.project.title}</h1>
                <p className={styles.description}>{project.project.description}</p>
                <div className={styles.linkParent}>
                    <Link href={dString} className={styles.link}>READ MORE</Link>
                </div>
            </div>
        </div>
    )


}


export default ProjectPage