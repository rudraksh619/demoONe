
import message from "../model/messageModel.js";
export const handlestoremessage = async (req ,res)=>{
    const body = req.body;
    const {key , chat} = body;

  const updated_data  =  await message.findOneAndUpdate(
        {key},
        {$push : {conversation : chat}},
        {new : true , upsert : true}

    )

    console.log(updated_data);
    return res.status(200).json(updated_data.conversation);

}

export const getAllMessage = async(req,res)=>{
    
    const body = req.body;
   const key = body.key;
   console.log("user key is" , key);
    try {
        const data = await message.findOne({key : key});
        return res.status(200).json(data);
    } catch (error) {
        return res.status(400).send(error);
    }
    
}