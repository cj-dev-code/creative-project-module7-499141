"use client"

import { useState } from 'react';
import { addPDF } from '@/lib/action';
import { addQuote } from '@/lib/action';

import Link from "next/link";

function ResourceUploader({isAuth}) {
    const [qformValues, setqFormValues] = useState({
        qtitle: '',
        qcontent: '',
        qcitation: '',
        qtake: '',
      });

    const [pformValues, setpFormValues] = useState({
        title: '',
        PDF: null,
        citation: '',
        take: '',
      });
    
    const handleqInputChange = (e) => {
        const { name, value } = e.target;
        console.log(value);
        setqFormValues(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handlepInputChange = (e) => {
        const { name, value } = e.target;
        setpFormValues(prevState => ({
            ...prevState,
            [name]: value
        }));
    };
    
    const handlepFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setpFormValues(prevState => ({
          ...prevState,
          PDF: selectedFile
        }));
      };

    const handleqSubmit = async (e) => {
        e.preventDefault();

        console.log('-------------')
        console.log('quote submission')
        // Access form values from formValues object
        
        const { qtitle, qcontent, qcitation, qtake} = qformValues;
        //await addProject(projName, projDesc, image, imageDescription, gid, gidDescription, finalText);
        const formData = new FormData();
        formData.append('qcontent', qcontent);
        formData.append('qtitle', qtitle);
        formData.append('qcitation', qcitation);
        formData.append('qtake', qtake);        
        await addQuote(formData);
        window.location.reload();
    };
      
    const handlepSubmit = async (e) => {
        e.preventDefault();

        console.log('-------------')
        console.log('pdf submission')
        // Access form values from formValues object
        
        const { title, PDF, citation, take} = pformValues;
        //await addProject(projName, projDesc, image, imageDescription, gid, gidDescription, finalText);
        const formData = new FormData();
        formData.append('title', title);
        formData.append('citation', citation);
        formData.append('take', take);        
        const pdfData = PDF instanceof File ? await PDF.arrayBuffer() : null; // Convert to ArrayBuffer
        console.log(pdfData);
        if (pdfData) {
            const blob = new Blob([pdfData]); // Create a Blob from the ArrayBuffer
            formData.append("pdfData", blob); // Append the Blob to the FormData
        }
        await addPDF(formData);
        window.location.reload();
    };

  if (!isAuth)  {
    return (
        <div>
            {
                (<Link href="/login"><b>Login</b> to upload resources!</Link>)
            }
        </div>
    );
  }

  return (
    <div>
        <form onSubmit={handlepSubmit}>
            <label htmlFor="pdfUploader"></label>
                <input
                type="text"
                id="title"
                name="title"
                placeholder="PDF name"
                onChange={handlepInputChange}
                />
            <label htmlFor="PDF">PDF:</label>
                <input
                type="file"
                id="PDF"
                name="PDF"
                accept="application/pdf"
                onChange={handlepFileChange}
                />
            <label htmlFor="citation"></label>
                <input
                type="text"
                id="citation"
                name="citation"
                placeholder="PDF Citation"
                onChange={handlepInputChange}
                />
            <label htmlFor="take"></label>
                <input
                type="text"
                id="take"
                name="take"
                placeholder="Analysis"
                onChange={handlepInputChange}
                />
            
            <button type="submit">Submit PDF</button>
        </form>

        <form onSubmit={handleqSubmit}>
            <label htmlFor="quoteUploader"></label>
                <input
                type="text"
                id="qtitle"
                name="qtitle"
                placeholder="Quote name"
                onChange={handleqInputChange}
                />
            <label htmlFor="qcontent">Content:</label>
                <input
                type="text"
                id="qcontent"
                name="qcontent"
                accept="application/pdf"
                onChange={handleqInputChange}
                />
            <label htmlFor="qcitation"></label>
                <input
                type="text"
                id="qcitation"
                name="qcitation"
                placeholder="Quote Citation"
                onChange={handleqInputChange}
                />
            <label htmlFor="qtake"></label>
                <input
                type="text"
                id="qtake"
                name="qtake"
                placeholder="Analysis"
                onChange={handleqInputChange}
                />
            <button type="submit">Submit Quote</button>
        </form>
    </div>
  );
}

export default ResourceUploader;
