const User = require('../models/userModels');
const bcrypt = require('bcryptjs');
const tokenGenerator = require('../utils/generateToken');
const registerUser = async (req, res) => {
    const {userName, userEmail, userPassword, userProfilePic} = req.body;
    if(!userName || !userEmail || !userPassword){
        res.status(400).send("Something is missing");
        return ;
    }
    const user = await User.findOne({userEmail : userEmail});
    if(user){
        res.status(400).send("User already exists");
        return ;
    }
    const hashedPass = await bcrypt.hash(userPassword, 10);
    const userRecord = await User.create(
        {
            userName: userName,
            userEmail: userEmail,
            userPass: hashedPass,
            userProfilePic: userProfilePic
        }
    );
    if(userRecord){
        res.status(201).json({
            _id : userRecord._id,
            name : userRecord.userName,
            email : userRecord.userEmail,
            profilePic : userRecord.userProfilePic
        })
    }
    else {
        res.status(400);
        throw new Error("Failed to create the user");
    }
}

const loginUser = async (req, res) => {
    const {userEmail, userPassword} = req.body;
    if(!userEmail || !userPassword){
        res.status(400).send("Something is missing");
        return ;
    }
    const user = await User.findOne({userEmail: userEmail});
    if(!user){
        res.status(400).send("User Not Registered");
        return ;
    }
    const passMatch = await bcrypt.compare(userPassword, user.userPass);
    if(!passMatch){
        res.status(400).send("Wrong Password");
        return ;
    }
    res.status(200).json(
        {
            _id : user._id,
            name : user.userName,
            email : user.userEmail,
            profilePic : user.userProfilePic,
            jwtToken : tokenGenerator(user._id)
        }
    )
}

module.exports = {registerUser, loginUser};