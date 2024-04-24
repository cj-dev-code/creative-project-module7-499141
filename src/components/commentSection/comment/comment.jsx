"use client"

import { useState } from 'react';
import { deleteComment }  from '@/lib/action';
import styles from "./comment.module.css"

const Comment = ({cDesc, date, cUsername, cUId, pId, cId, uId}) => {
    const [deleted, setDeleted] = useState(false);

    const handleDelete = async () => {
        setDeleted(true);
        await deleteComment(cId, pId);    
    }

    if (deleted) return null;
    const interactivity = (cUId == uId);

    return (
        <div className={styles.container}>
            <div className={styles.top}>
            <span className={styles.date}>[{date}]&nbsp;</span>
                <p className={styles.username}>{cUsername}</p>
                
            </div>
            <div className={styles.body}>
                {cDesc}
            </div>
            {(interactivity) ? (<button onClick={handleDelete}> Delete</button>) : (<></>)}
        </div>
    )
}


export default Comment;