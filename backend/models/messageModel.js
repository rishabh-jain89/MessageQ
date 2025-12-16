const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
    {
        sender : {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true
        },
        content : {
            type : String,
            required : true,
            trim: true
        },
        chat : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Chat",
            required :true
        },
        readBy : {
            type : [{
                user : {
                    type : mongoose.Schema.Types.ObjectId,
                    ref : "User",
                    required: true
                },
                readAt : {
                    type : Date,
                    default : Date.now()
                }
            }],
            required :false
        }
    },
    {
        timestamps:true
    }
)

module.exports = mongoose.model("Message", messageSchema);