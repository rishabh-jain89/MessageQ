const jwt = require('jsonwebtoken');
require('dotenv').config();

const tokenGenerator = (userId) => {
    const token = jwt.sign({id: userId}, process.env.JWT_PRIVATE_KEY, {expiresIn: '10d'});
    return token;
}

module.exports = tokenGenerator;