const jwt = require('jsonwebtoken');
const protect = (req, res, next) => {
    let token = req.headers.authorization;
    if(!token){
        res.status(401).json({message: "User Not Authorized"});
        return ;
    }
    token = token.split(" ")[1];
    try{
        const decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY);
        req.user = decoded;
        next();
    }
    catch(e){
        console.log("Error verifying token: "+ e.message);
        res.status(401).json({message: "Unauthorized Access"})
        return ;
    }
}

module.exports = {protect};