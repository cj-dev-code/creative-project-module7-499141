import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        min: 3,
        max: 20
    },
    email: {
        type: String,
        required: true,
        unique: true,
        max: 50
    },
    password: {
        type: String,
        required: true,
        min: 6
    },
    img: {
        type: String,
    },
    isAdmin: {
        type: Boolean,
        default: false
    }

},
{ timestamps: true}
);

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    img: {
        type: String,
    },
    userId: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    }

},
{ timestamps: true}
);

// Users can add, edit, delete comments on PROJECTS. No replies needed.
const commentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    commentId: {
        type: Number, 
        required: true,
        unique: true
    }
})

const quoteSchema = new mongoose.Schema({
    id : {
        type: Number,
        required: true,
        unique: true,
    },
    citation: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    take: { // take like analysis on the quote. Why is it meaningful?
        type: String
    },
    approved: {
        type: Boolean,
        default: false,
    }
});

const pdfSchema = new mongoose.Schema({
    id : {
        type: Number,
        required: true,
        unique: true,
    },
    citation: {
        type: String,
        required: true
    },
    pdf: {
        data: Buffer, // Stores the actual pdf.
        contentType: String // stores the MIME type
    },
    take: { // take like analysis on the quote. Why is it meaningful?
        type: String
    },
    approved: {
        type: Boolean,
        default: false,
    }
});


export const User = mongoose.models.User || mongoose.model("User", userSchema);
export const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
export const PDF = mongoose.models.PDF || mongoose.model("PDF", pdfSchema);
export const Quote = mongoose.models.Quote || mongoose.model("Quote", quoteSchema);
export const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema);