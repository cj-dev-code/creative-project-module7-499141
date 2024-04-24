import Comment from "./comment/comment"
import styles from "./commentSection.module.css"

import CommentForm from "@/components/commentSection/commentForm/commentForm";
import { getComments } from "@/lib/action";

import Link from "next/link"

const CommentSection = async ({projectId, userName, uId}) => { 
    var comments = await getComments(projectId);
    comments = comments.filter(comment => comment !== null);   
    console.log(comments);

    return (
        <div className={styles.container}>
            <div className={styles.top}>
                {
                    (uId) ? 
                        (<CommentForm projectId={projectId} userName={userName} uId={uId} />) 
                        :
                        (<Link href="/login"><b>Login</b> to comment!</Link>)
                }
            </div>
            <div className={styles.bottom}>
                {comments.map((comment, index) => (
                    <Comment key={index} cDesc={comment.body} date={comment.createdAt.toISOString().slice(0, 10) } cUsername={comment.username} cId={comment._id.toString()} cUId={comment.userId} pId={projectId} uId={uId} />)
                )}
            </div>
        </div>
    );
    
}



export default CommentSection;
