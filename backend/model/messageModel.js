import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
  },

  conversation: [
    {
      sender: { type: String, required: true },
      message: { type: String },
      timestamp: { type: Date, default: Date.now },
    },
  ],
});

const message = mongoose.model("messages", messageSchema);

export default message;
