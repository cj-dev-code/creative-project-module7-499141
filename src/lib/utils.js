const {default : mongoose} = require("mongoose");

// Store connection in case running in dev mode.
const connection = {};


export const connectToDb = async() => {
    try {
        if (connection.isConnected){
            console.log("Using existing connection");
            return;
        }
        const db = await mongoose.connect(process.env.MONGO);
        //console.log("Pinged your deployment. You successfully connected to MongoDB!");
        connection.isConnected = db.connections[0].readyState;
      } catch (error) {
        console.log(error);
        throw new Error(error);
      }
}