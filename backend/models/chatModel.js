const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema(
    {
        chatName : {
            type:String,
            required:true,
            unique:false
        },
        isGroupChat : {
            type : Boolean,
            required: true,
        },
        users : {
            type : [mongoose.Schema.Types.ObjectId],
            required : true,
            ref : "User"
        },
        latestMessage : {
            type : mongoose.Schema.Types.ObjectId,
            required : false,
            ref:"Message",
            default: null
        },
        groupAdmin : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required:false
        }
    },
    {
        timestamps:true
    }
)

module.exports = mongoose.model("Chat", chatSchema);