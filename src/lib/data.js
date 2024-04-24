// Temporary Data
// not present

import { Project } from "./models"
import { User } from "./models"
import { PDF } from "./models"

import { connectToDb } from "./utils"


export const getProjects = async() => {
    try {
        connectToDb();
        const projects = await Project.find();
        return projects;
    }
    catch (err){
        console.log(err);
        throw new Error("Failed to get Projects!");
    }
};

export const getProject = async(slug) => {
    try {
        connectToDb();
        const project = await Project.find({slug: slug})
        return project;
    }
    catch (err){
        console.log(err);
        throw new Error("Failed to get Project!");
    }
};

export const getUser = async(id) => {
    try {
        connectToDb();
        const project = await User.findById(id);
        return project;
    }
    catch (err){
        console.log(err);
        throw new Error("Failed to get User!");
    }
};

export const getUsers = async() => {
    try {
        connectToDb();
        const project = await User.find();
        return project;
    }
    catch (err){
        console.log(err);
        throw new Error("Failed to get User!");
    }
};

export const getPDF = async() => {
    try {
        connectToDb();
        const pdf = await PDF.find();
        return pdf;
    }
    catch (err){
        console.log(err);
        throw new Error("Failed to get User!");
    }
}