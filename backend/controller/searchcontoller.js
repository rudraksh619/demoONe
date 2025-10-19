import auth from "../model/authModel.js";


export const handleSearch = async (req,res)=>{
    const body = req.body;
    const {email} = body;
    console.log(email);
    const user = await auth.findOne({email : email});

    if(user) {
        return res.status(200).json(user);
    }
    return res.status(400).json({err : "user not found"});

}