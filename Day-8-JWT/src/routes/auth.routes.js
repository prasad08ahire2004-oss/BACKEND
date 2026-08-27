const express = require('express')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const authRouter = express.Router()

authRouter.post("/register" , async (req , res) => {

        const{name, email, password} = req.body

        const isUserAlreadyExist = await userModel.findOne({email})
        if(isUserAlreadyExist)
        {
            return res.status(400).json({
                message: "user already exists with this email address"
            })
        }


        const hash = crypto.createHash("md5").update(password).digest("hex")
        // ye puri line password ko hash mai convert kar dengi

        const user = await userModel.create({
            name , email , password:hash
        })


        const token = jwt.sign({
            id:user._id
        },process.env.JWT_SECRET , {expiresIn:"1h"})
        // ye bata hai ki jo token hai vo kitne time mai expire ho jayega.
    
        res.cookie("jwt_token", token)
        // client side par jwt_token is variable mai token ki value cookie storage mai set ho jati hai


        res.status(201).json({
            message:"user registered succesfully",
            user
        })

})


//hum ne jo token register API mai banaya tha vo 1h mai expire ho jayega is liye hum login API banate hai.
authRouter.post("/login" , async(req,res) => {
    const {email , password} = req.body

    const user = await userModel.findOne({email})
    if(!user)
    {
        return res.status(404).json({
            message:"user not found with the email id"
        })
    }

    const isPasswordMatched = user.password === crypto.createHash("md5").update(password).digest("hex")
    if(!isPasswordMatched)
    {
        return res.status(401).json({
            message:"invalid password"
        })
    }

    const token = jwt.sign({
        id:user._id
    },process.env.JWT_SECRET , {expiresIn:"1h"})

    res.cookie("jwt_token" , token)

    res.status(200).json({
        message:"user logged in",
        user
    })
})


authRouter.get("/get-me" , async (req,res) => {

    const jwt_token = req.cookies.jwt_token
    // is line ke help se hume token mil jayega

    const decode = jwt.verify(jwt_token , process.env.JWT_SECRET)
    //is line se hum ye verify kar lete hai ki jo token hum laye hai kya vo humere hi server ne create kiya hai

    console.log(decode)
    //AGAR TOKEN HUMARA SAHI NIKLA THO CONSOLE PAR HUME USER KA DATA MIL JAYEGA

    const user = await userModel.findById(decode.id)

    res.json({
        name:user.name,
        email:user.email,
    })

})

module.exports = authRouter