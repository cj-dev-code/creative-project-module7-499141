import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        max: 50
    },
    password: {
        type: String,
        //required: true,
        //min: 6
    },
    image: {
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
    // For the project image.
    img: {
        data: {
            type: Buffer,
            required: true
        },
        contentType: {
            type: String,
            required: true
        }
    },
    imgMIME: {
        type: String,
        required: true,
    },
    imgText: {
        type: String,
        required: true,
    },
    gist: {
        type: String,
        required: true
    },
    gistText: {
        type: String,
        required: true
    },
    finalText: {
        type: String,
        required: true
    },
    comments: {
        type: Array,
        required: true,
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
    body: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
    }
}, {timestamps: true} );

const quoteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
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
}, {timestamps: true});

const pdfSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    citation: {
        type: String,
        required: true
    },
    pdf:{
        data:{
            type: Buffer,
            required: true
        },
        contentType: {
            type: String,
            required: true
        }},
    take: { // take like analysis on the quote. Why is it meaningful?
        type: String
    },
    approved: {
        type: Boolean,
        default: false,
    }
}, {timestamps: true});


export const User = mongoose.models?.User || mongoose.model("User", userSchema);
export const Project = mongoose.models?.Project || mongoose.model("Project", projectSchema);
export const PDF = mongoose.models?.PDF || mongoose.model("PDF", pdfSchema);
export const Quote = mongoose.models?.Quote || mongoose.model("Quote", quoteSchema);
export const Comment = mongoose.models?.Comment || mongoose.model("Comment", commentSchema);