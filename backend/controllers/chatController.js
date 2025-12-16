const Chat = require('../models/chatModel');
const User = require('../models/userModels');

const newPrivateChat = async (req, res) => {
    console.log(req.user);
    const {userEmail} = req.body;
    if(!userEmail ){
        res.status(400).send("User Email is required to start the chat");
        return ;
    }
    const userB = await User.findOne({userEmail:userEmail});
    if(!userB){
        res.status(400).send("Entered Email is not valid");
        return ;
    }
    const userAId = req.user._id;
    const userBId = userB._id;
    const chat = await Chat.findOne({
        isGroupChat: false,
        users: {$all:[userAId, userBId]}
    }).populate("users", "-password")
    .populate("latestMessage");
    if(chat){
        res.status(200).json(chat);
        return ;
    }
    const chatRecord = await Chat.create({
        chatName: userB.userName,
        isGroupChat: false,
        users: [req.user.id, userB._id]
    });
    if(chatRecord){
        res.status(201).json({
            chatId: chatRecord._id,
            name: userB.userName
        });
    }
    else {
        res.status(400).send("Failed to create Private Chat");
    }
}

module.exports = {newPrivateChat};