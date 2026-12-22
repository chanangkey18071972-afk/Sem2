const User = require("../models/User")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try{
        const user = new User(req.body)
        await user.save()
        res.status(201).json({ message: "User registerd successfully" })
    }catch(err){
        res.status(400).json({ error: err.message })
    }
}

exports.login = async (req, res) => {
    try{
        const user = await User.findOne({ username: req.body.username })
        if(!user || !user.comparePassword(req.body.password)){
            throw new Error("Invalid username or password")
        }                                            // is for direct to the thing only if not will be use any place
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
         res.json({ message: "User logged in successfully", token });
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.me = async (req, res) => {
    try{
        const user = await User.findById(req.user) //this one can req.user
        if(!user){
            throw new Error("User not found!")
        }
        res.json(user)
    }catch(err){
        res.status(400).json({ error: err.message })
    }
}

//  Notice you can use req.user here?
// It came from your auth middleware -> bacause you set req.user = user