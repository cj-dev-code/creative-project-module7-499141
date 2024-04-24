import ProjectCard from "@/components/projectCard/projectCard"
import styles from "./projects.module.css"
import { getProjects } from "@/lib/data"
import { connectToDb } from "@/lib/utils"


const SingleProjectPage = async () => {
    await connectToDb();
    const projects = await getProjects();
    return (
        <div>
            <h1 className={styles.h1}>Projects</h1>
            <div className={styles.container}>
                
                <br></br>
                {
                    projects.map((project) => (
                        <div className={styles.project} key={project.id}>
                            <ProjectCard project={ project } />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default SingleProjectPage