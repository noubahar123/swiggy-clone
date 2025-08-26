// const express = require('express')
import express from 'express'
import mongoose from 'mongoose'
import {restRoutes} from './routes/restaurant.routes.js'
import {seedDB} from './seed.js'
import { userRoutes } from './routes/user.routes.js'
import cors from 'cors'



const app = express()
const PORT = 5050



mongoose.connect("mongodb+srv://noubaharsnt123:3vlG7m0G6cNTMBtR@cluster0.ptzryfw.mongodb.net/DB")
.then(()=>{
    console.log("DB is connected")
})
.catch((err)=>{
    console.log("Db is not connected", err)
})

// Middleware
app.use(express.json())
app.use(cors())

app.get('/', (req, res)=>{
    res.send("Welcome to the root route")
})


// seedDB()           //To add custom data in bulk 


restRoutes(app)
userRoutes(app)


app.listen(PORT, ()=>{
    console.log(`Server is connected at url http://localhost:${PORT}`)
})


// noubaharsnt123
// 3vlG7m0G6cNTMBtR
// mongodb+srv://noubaharsnt123:3vlG7m0G6cNTMBtR@cluster0.ptzryfw.mongodb.net/

