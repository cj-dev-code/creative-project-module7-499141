"use client"

import { useState } from 'react';
import { addProject } from '@/lib/action';

function ProjectUploader() {
    const [formValues, setFormValues] = useState({
        projName: '',
        projDesc: '',
        image: null,
        imageDescription: '',
        gid: '',
        gidDescription: '',
        finalText: ''
      });

    const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prevState => ({
        ...prevState,
        [name]: value
    }));
    };
      
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFormValues(prevState => ({
          ...prevState,
          image: selectedFile
        }));
      };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Access form values from formValues object
        
        const { projName, projDesc, image, imageDescription, gid, gidDescription, finalText } = formValues;
        const _formValues = [projName, projDesc, image, imageDescription, gid, gidDescription, finalText];
        //await addProject(projName, projDesc, image, imageDescription, gid, gidDescription, finalText);
        const formData = new FormData();
        formData.append('projName', projName);
        formData.append('projDesc', projDesc);
        formData.append('image', image);
        formData.append('imageDescription', imageDescription);
        formData.append('gid', gid);
        formData.append('gidDescription', gidDescription);
        formData.append('finalText', finalText);
        const imageData = image instanceof File ? await image.arrayBuffer() : null; // Convert to ArrayBuffer

        if (imageData) {
            const blob = new Blob([imageData]); // Create a Blob from the ArrayBuffer
            formData.append("imageData", blob); // Append the Blob to the FormData
        }
        await addProject(formData);
        window.location.reload();
    };
    
  return (
    <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="projectInfo"></label>
            <input
            type="text"
            id="projName"
            name="projName"
            placeholder="Project Name"
            onChange={handleInputChange}
            />
            <input
            type="text"
            id="projDesc"
            name="projDesc"
            placeholder="Project Description"
            onChange={handleInputChange}
            />
        </div>
        <div>
            <label htmlFor="image">Image:</label>
            <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            />
            <input
            type="text"
            id="imageDescription"
            name="imageDescription"
            placeholder="Image Description"
            onChange={handleInputChange}
            />
        </div>
        <div>
            <label htmlFor="gid">GID String:</label>
            <input
            type="text"
            id="gid"
            name="gid"
            placeholder="GID String"
            onChange={handleInputChange}
            />
            <input
            type="text"
            id="gidDescription"
            name="gidDescription"
            placeholder="GID Description"
            onChange={handleInputChange}
            />
        </div>
        <div>
            <label htmlFor="finalText">Final Text:</label>
            <input
            type="text"
            id="finalText"
            name="finalText"
            placeholder="Final Text"
            onChange={handleInputChange}
            />
        </div>
        <button type="submit">Submit</button>
    </form>

  );
}

export default ProjectUploader;
