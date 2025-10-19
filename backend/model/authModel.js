
import mongoose from "mongoose";


const authSchema = new mongoose.Schema({
    username : {      
        type : String,
        required : true
    },
    email : {
        type : String ,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    }
})

const auth = mongoose.model("auth" , authSchema);

export default auth ;