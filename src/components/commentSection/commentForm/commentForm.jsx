"use client"
import { useState } from 'react';
import { addComment } from '@/lib/action';

const CommentForm = ({projectId, userName, uId}) => {
    const [formValues, setFormValues] = useState({
        cDesc: '',
    });
    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormValues(prevState => ({
            ...prevState,
            [name]: value
        }));
    };
    

const handleSubmit = async (e) => {
    e.preventDefault();


    //const session = await getSession();
    if (!uId || !userName) {console.log("user is not authenticated. aborting...");return;}
    // Access form values from formValues object
    const { cDesc } = formValues;
    //await addProject(projName, projDesc, image, imageDescription, gid, gidDescription, finalText);
    const formData = new FormData();
    formData.append('pId', projectId);
    formData.append('cDesc', cDesc);
    formData.append('uName', userName);
    formData.append('uId', uId);
    await addComment(formData);
    window.location.reload();

};

return (
    
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="commentInfo"></label>
                <input
                type="text"
                id="cDesc"
                name="cDesc"
                placeholder="Comment Description"
                onChange={handleInputChange}
                />
            </div>
            <button type="submit">Submit</button>
        </form>
);
}

export default CommentForm;