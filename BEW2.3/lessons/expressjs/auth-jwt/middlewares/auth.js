const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async (req, res, next) => {
    try{                                    //"spilt"to get the space cus have (" ")
        const token = req.headers.authorization.split(" ")[1] // if zero it will show Bearer
        const decoded = jwt.verify(token, process.env.JWT_SECRET) // its's comfirm the same password
        const user = await User.findById(decoded.userId)
        if(!user){
            throw new Error("No user found")
        }
        req.user = user // you can use req.user in controller
        next() // the next function
    }catch(err){
        res.status(401).json({ error: "Not authorized" })
    }
}

// Check on Postman, under Request -> Headers, there should be hidden headers. Open it up,
// You should be able to see that one of them is called 'Authorizition'.
// It has a value of 'Baerer < your_token >', with the space in between
// The code above is to access the authorizision field in the request headers
// And then split the value of the string onto 3 parts -> Barer and < your_token >
// It's slpit using the space in between them, so [0] is "Bearer", and [1] is your token

// We use JWT.Verify to decode our token
// You must supplement the JWT_SECRECT, to amke sure that this token did come from the same application
// Basically, you ahve to make sure this token came from you, and not from somebody else

// Inside your decoded variable,  you have userId inside, so you can use that to identify
// your User by calling Mongoose to get the data from MongoDB, match by user's ID.

// Append the user object into your request -> so that it can be used in the 'next()' function