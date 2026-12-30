require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const nodemailer = require('nodemailer')
const mongoose = require('mongoose')
const dns = require('node:dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI).then(function(){
    console.log("connected to database")
}).catch(function(err){
    console.log("error in connecting to database")
    console.log(err)
})

const credential = mongoose.model("credential",{},"bulkmail")

app.use((req, res, next) => {
    console.log("Incoming Request:", req.method, req.url)
    next()
})

app.post("/sendemail",function(req,res){

    var msg = req.body.msg
    var emaillist = req.body.emaillist

    credential.find().then(function(data){
    const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: data[0].toJSON().user,
        pass: data[0].toJSON().pass
    }
})

new Promise(async function(resolve,reject){
        try{
        for(var i=0;i<emaillist.length;i++){
        await transporter.sendMail({
        from: 'cartoonnani24021984@gmail.com',
        to: emaillist[i],
        subject: 'A message from Bulk Mail App',
        text: msg
    })
    console.log("Email sent to:"+emaillist[i])
    } 
    resolve("success")
    }
    catch(err){

        console.log("Email Sending Error:", err)
        reject(err)
    }
    }).then(function(){
        res.send(true)
    }).catch(function(err){
        console.log("Mail Error:", err)
        res.send(false)
    })


}).catch(function(err){
    console.log(err)
})
    
})

app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running")
})