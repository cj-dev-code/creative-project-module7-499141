import ResourceUploader from "@/components/resourceUploader/resourceUploader";
import MPdf from "@/components/mPDF/MPdf";
import { PDF } from "@/lib/models";
import { connectToDb } from "@/lib/utils";
import PDFSelector from "@/components/pdfSelector/pdfSelector";
import PDFApprover from "@/components/pdfApprover/pdfApprover";

import QuoteSelector from "@/components/quoteSelector/quoteSelector";
import QuoteApprover from "@/components/quoteApprover/quoteApprover";

import { auth } from "@/lib/auth";

const ResourcesPage = async () => {
    await connectToDb();
    const pdfs = await PDF.find();
    const session = await auth();
    // <div>
    //     {pdfs.map((pdf, index) => (
    //         <MPdf key={index} pdfData={pdf.pdf.data}></MPdf>
    //     ))}
    // </div>
    return (
        <div>
            Resources Page
            <ResourceUploader isAuth={!!(session?.user?.id)}/>
            <div>
                <PDFSelector />
                <QuoteSelector />
            </div>
            {
                (!!session?.user?.isAdmin) ? 
                    (<div>
                        Approvers
                        <PDFApprover isAdmin={!!session?.user?.isAdmin}/>
                        <QuoteApprover isAdmin={!!session?.user?.isAdmin}/>
                    </div>)
                :
                    (<></>)
            }
        </div>        
    );
}

export default ResourcesPage