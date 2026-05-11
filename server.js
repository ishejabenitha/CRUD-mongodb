import mongoose from "mongoose";

const connection = () => {
    try {
        const connect =  mongoose.connect('mongodb://localhost:27017/EPMS')
        console.log("connected successfully");
        return connect;
    } catch (er) {
        console.error(error);

    }
}
    connection();

    export default connection ; 