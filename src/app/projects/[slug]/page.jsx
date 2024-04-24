import styles from "./singleProject.module.css"
import Image from "next/image"

/*
// for the github gist feature
import dynamic from 'next/dynamic'
import react from 'react'
import { Gist } from 'gist-react';
<Gist gistId="2223329" />
*/
import CommentSection from "@/components/commentSection/commentSection"
import SGist from "@/components/gist/gist"
import MImg from "@/components/mImg/MImg"

import { auth } from "@/lib/auth";
import { getProject } from "@/lib/data"
import { connectToDb} from "@/lib/utils";

const ProjectsPage = async ( {params} ) => {
    //{params}
    await connectToDb();
    const { slug } = params;
    const project = (await getProject(slug))[0];

    const session = await auth();
    //console.log('------------------');
    //console.log(project);
    return (
        <div className={styles.container}>
            <div className={styles.titleContainer}>
                <h1 className={styles.title}>{project.title}</h1>
                <p className={styles.description}>{project.desc}</p>
            </div>

            <div className={styles.textContainer}>
                <h1 className={styles.description}>{project.imgText}</h1>
            </div>
            <div className={styles.imgContainer}> 
                <MImg imageData={project.img.data} imageMIME={project.img.contentType}></MImg>
            </div>
            <div className={styles.gistContainer}>
                <SGist gId={project.gist}/>
            </div>
            <div className={styles.textContainer}>
                <h1 className={styles.description}>{project.gistText}</h1>
            </div>
            <div className={styles.textContainer}>
                <h1 className={styles.description}>{project.finalText}</h1>
            </div>
            <div className={styles.commentSectionContainer}>
                <CommentSection projectId={project._id.toString()} userName={session?.user?.name} uId={session?.user?.id}/>
            </div>
        </div>
    );
}

export default ProjectsPage

