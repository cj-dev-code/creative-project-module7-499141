"use client"

import { useEffect, useState } from 'react';
//import MPdf from '@/components/mPDF/MPdf'; // Component to display PDF content
//import { getApprovedPDFs } from '@/lib/action'; // Function to fetch PDFs from MongoDB
import { getUnapprovedQuotes } from '@/lib/action';
import { approveQuote } from '@/lib/action';
//import { getUnapprovedQuotes } from '@/lib/action';

const QuoteApprover = ({isAdmin}) => {
  const [quotes, setQuotes] = useState([]);
  const [selectedQuote, setSelectedQuote] = useState(null);
  
  const fetchQuotes = async () => {
    try{
    const resp = await getUnapprovedQuotes();
    console.log(resp);
    setQuotes(resp);}
    catch (e){
        console.log("Error fetching pdfs:", e);
    }
  }

  useEffect(() => {
    ( async () => {await fetchQuotes()})();}, [])
    
    
    // Fetch all PDFs from MongoDB when component mounts
  const handleQuoteSelect = (event) => {
    const selectedQuoteName = event.target.value;
    // Find the selected PDF from the list of PDFs
    const selectedQuote = quotes.find((quote) => quote._id === selectedQuoteName);
    console.log("----------------");
    console.log('handlePDFSelect');
    console.log(selectedQuoteName);
    console.log(selectedQuote);
    setSelectedQuote(selectedQuote);
  };


  /*
  pdfDataB64: _arrayBufferToBase64(pdf.pdf.data.buffer),
  _id: pdf._id.toString(),
  title: pdf.title,
  citation: pdf.citation,
  take: pdf.take,
  createdAt: pdf.createdAt.toString(),
  approved: pdf.approved
  */

  if (!isAdmin) return null;
  return (
    <div>
      <h1>Quote Approver</h1>
      <select onChange={handleQuoteSelect}>
        <option value="">Select a Quote</option>
        {quotes.map((quote) => ( 
          <option key={quote._id} value={quote._id}>
            {quote.title}
          </option>
        ))}
      </select>
      <hr />
      {(selectedQuote) 
        ? (<div>
          <label>{selectedQuote.citation}</label>
          <br></br>
          <label>[{selectedQuote.createdAt}]&nbsp;{selectedQuote.title}</label>
          <br></br>
          <label>Quote: </label> {selectedQuote.content}
          <br></br>
          <label>{selectedQuote.take}</label>
          <br></br>
          <button onClick={(async () => {await approveQuote(selectedQuote._id); window.location.reload();})}>Approve</button>
          </div>) :
        (<></>)
      }
      
    </div>
  );
};

export default QuoteApprover;
