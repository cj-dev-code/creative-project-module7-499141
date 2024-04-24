"use client"

import { useEffect, useState } from 'react';
import MPdf from '@/components/mPDF/MPdf'; // Component to display PDF content
import { getUnapprovedPDFs } from '@/lib/action'; // Function to fetch PDFs from MongoDB
import { approvePdf } from '@/lib/action';


const PDFApprover = ({isAdmin}) => {
  const [pdfs, setPDFs] = useState([]);
  const [selectedPDF, setSelectedPDF] = useState(null);
  
  const fetchPDFs = async () => {
    try{
    const resp = await getUnapprovedPDFs();
    console.log(resp);
    setPDFs(resp);}
    catch (e){
        console.log("Error fetching pdfs:", e);
    }
  }

  useEffect(() => {
    ( async () => {await fetchPDFs()})();}, [])

    // Fetch all PDFs from MongoDB when component mounts
    const handlePDFSelect = (event) => {
    const selectedFileName = event.target.value;
    // Find the selected PDF from the list of PDFs
    const selectedPDF = pdfs.find((pdf) => pdf._id === selectedFileName);
    console.log("----------------");
    console.log('handlePDFSelect');
    console.log(selectedFileName);
    console.log(selectedPDF);
    setSelectedPDF(selectedPDF);
  };

  //(async () => {await approvePDF(pdf._id)})();
  if (!isAdmin) return null;

  //onClick={(async () => {await approvePDF(selectedPdf._id)})}
  return (
    <div>
      <h1>PDF Approver</h1>
      <select onChange={handlePDFSelect}>
        <option value="">Select a PDF</option>
        {pdfs.map((pdf) => ( 
          <option key={pdf._id} value={pdf._id}>
            {pdf.title}
          </option>
        ))}
      </select>
      <hr />
      {(selectedPDF) 
        ? (<div>
          <label>{selectedPDF.citation}</label>
          <label>[{selectedPDF.createdAt}]{selectedPDF.title}</label>
          <MPdf pdfData={selectedPDF.pdfDataB64} />
          <label>{selectedPDF.take}</label>
          </div>) :
        (<></>)
        }
      {selectedPDF && <button onClick={(async () => {await approvePdf(selectedPDF._id); window.location.reload();})}>Approve</button>}
    </div>
  );
};

export default PDFApprover;
