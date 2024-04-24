"use server"
import { Project } from "@/lib/models";
import { Quote } from "@/lib/models";
import { User } from "@/lib/models";
import { PDF } from "@/lib/models";
import { Comment } from "@/lib/models";
import { connectToDb } from "@/lib/utils";
import { signIn, signOut } from "@/lib/auth";
import bcrypt from "bcryptjs";


export const handleGitHubLogin = async() => {
    "use server"
    await signIn("github");
}

export const handleLogout = async() =>{
    "use server";
    await signOut();
}

export const login = async (prevState, formData) => {
    const {username, password} = Object.fromEntries(formData);    
    try{
        await signIn("credentials", {username, password})
    }
    catch (error){
        console.log(error);
        if (error.message.includes("CredentialsSignin")){
            return {error: " Invalid username or password. "}

        }

        throw error;
    }
}

export const register = async (previousState, formData) => {
    const {username, email, password, passwordConfirmation} = Object.fromEntries(formData);
    console.log(username, email, password, passwordConfirmation);

    if (password !== passwordConfirmation) {return {error: "Passwords do not match."};}
    
    try{
        connectToDb();
        const user = await User.findOne({name: username});
        if (user) return {error: "Username already exists"};
        const salt = await bcrypt.genSalt(0);
        const hashedPassword = await bcrypt.hash(password, salt);  

        console.log(username);
        const usr = new User({
            name:username, 
            email:email, 
            password:hashedPassword
        });
        
        await usr.save();
        console.log("made");
        console.log("saved a new user");
        return { success: true };
    }
    catch (error){
        console.log(error);
        return {error : "Something went wrong!"};
    }
    
}

export const deleteComment = async (commentId, pId) => {
    // removes comment from db
    // remoes ref to comment from project.comments.
    await connectToDb();
    const comment = await Comment.findById(commentId);
    await comment.deleteOne();

    const project = await Project.findById(pId);
    project.comments = project.comments.filter(cId => cId !== commentId);
    await project.save();
}

export const addComment = async (formData) => {
    await connectToDb();

    const pId = formData.get('pId');
    const cDesc = formData.get('cDesc');
    const uName = formData.get('uName');
    const uId = formData.get('uId');

    try{    
        var comment = new Comment({
            body:cDesc, 
            username: uName,
            userId: uId,
        });
        comment = await comment.save();
        const project = await Project.findById(pId);
        project.comments.push(comment._id.toString());
        await project.save();
    }
    catch (error){
        console.error("Error saving data: ", error);
    }
}

export const approvePdf = async ( pdfId ) => {
    await connectToDb();
    const pdf = await PDF.findById(pdfId);
    pdf.approved = true;
    await pdf.save();
}

export const getPDFs = async () => {
    await connectToDb();
    var x = [];

    const pdfs = await PDF.find();

    pdfs.map((pdf) => {
        x.push({
            pdfDataB64: _arrayBufferToBase64(pdf.pdf.data.buffer),
            _id: pdf._id.toString(),
            title: pdf.title,
            citation: pdf.citation,
            take: pdf.take,
            createdAt: pdf.createdAt.toString(),
            approved: pdf.approved
        })
    }   );

    return x;
}

export const getUnapprovedPDFs = async () => {
    const x = await getPDFs();
    return x.filter(pdf => !pdf.approved );
}

export const getApprovedPDFs = async () => {
    const x = await getPDFs();
    return x.filter(pdf => pdf.approved );
}


export const getComments = async (projectId) => {
    await connectToDb();
    const project = await Project.findById(projectId);
    const comments = []; // Initialize an empty array to store comments
    for (var commentId of project.comments) {
        var comment = await Comment.findById(commentId);
        comments.push(comment); // Push the fetched comment to the array
    }

    return comments;
}

export const addProject = async (formData) => {//projName, projDesc, image, imageDescription, gid, gidDescription, finalText) => {
    //const { projName, projDesc, image, imageDescription, gid, gidDescription, finalText } = formValues;
    //console.log(formValues);
    // Get values from FormData
    await connectToDb();

    const projName = formData.get('projName');
    const projDesc = formData.get('projDesc');
    const image = formData.get('image');
    const imageDescription = formData.get('imageDescription');
    const gid = formData.get('gid');
    const gidDescription = formData.get('gidDescription');
    const finalText = formData.get('finalText');

    //const imageData = image instanceof File ? await image.arrayBuffer() : null; // Convert to ArrayBuffer
    const imageData = await formData.get('imageData').arrayBuffer();
    //console.log(projName);
    try{    
        const min=10000, max=99999;
        const project = new Project({
            title:projName, 
            desc:projDesc, 
            img:{data:Buffer.from(imageData), contentType:image.type}, 
            imgMIME: image.type, 
            imgText:imageDescription, 
            gist:gid, 
            gistText:gidDescription, 
            finalText:finalText, 
            comments:[], 
            slug: Math.floor(Math.random() * (max - min + 1)) + min
        });
        await project.save();
    }
    catch (error){
        console.error("Error saving data: ", error);
    }
}

export const addPDF = async (formData) => {//projName, projDesc, image, imageDescription, gid, gidDescription, finalText) => {
    //const { projName, projDesc, image, imageDescription, gid, gidDescription, finalText } = formValues;
    //console.log(formValues);
    // Get values from FormData
    await connectToDb();

    const title = formData.get('title');
    const citation = formData.get('citation');
    const take = formData.get('take'); 
    const pdfData = await formData.get("pdfData").arrayBuffer();

    try{    
        const pdf = new PDF({
            title:title, 
            citation:citation, 
            pdf:{data:Buffer.from(pdfData), contentType:"application/pdf"}, 
            take:take
        });
        await pdf.save();
    }
    catch (error){
        console.error("Error saving data: ", error);
    }
}
export const approveQuote = async ( pdfId ) => {
    await connectToDb();
    const pdf = await Quote.findById(pdfId);
    pdf.approved = true;
    await pdf.save();
}

export const addQuote = async (formData) => {//projName, projDesc, image, imageDescription, gid, gidDescription, finalText) => {
    //const { projName, projDesc, image, imageDescription, gid, gidDescription, finalText } = formValues;
    //console.log(formValues);
    // Get values from FormData
    await connectToDb();

    const qtitle = formData.get('qtitle');
    const qcitation = formData.get('qcitation');
    const qtake = formData.get('qtake'); 
    const qcontent = formData.get("qcontent")

    try{    
        const quote = new Quote({
            title:qtitle, 
            citation:qcitation, 
            content:qcontent,
            take:qtake
        });
        await quote.save();
    }
    catch (error){
        console.error("Error saving data: ", error);
    }
}

export const getQuotes = async () => {
    // dont fix what aint broke. copy pasted from pdf code.
    await connectToDb();
    var x = [];
    const pdfs = await Quote.find();

    pdfs.map((pdf) => {
        x.push({
            _id: pdf._id.toString(),
            title: pdf.title,
            content: pdf.content,
            citation: pdf.citation,
            take: pdf.take,
            createdAt: pdf.createdAt.toString(),
            approved: pdf.approved
        })
    }   );

    return x;
}

export const getUnapprovedQuotes = async () => {
    const x = await getQuotes();
    return x.filter(pdf => !pdf.approved );
}

export const getApprovedQuotes = async () => {
    const x = await getQuotes();
    return x.filter(pdf => pdf.approved );
}

function _arrayBufferToBase64( buffer ) {
        var binary = '';
        var bytes = new Uint8Array( buffer );
        var len = bytes.byteLength;
        for (var i = 0; i < len; i++) {
            binary += String.fromCharCode( bytes[ i ] );
        }
        return btoa( binary );
    }