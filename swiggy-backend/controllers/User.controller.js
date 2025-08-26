

// My soln

import jwt from "jsonwebtoken"
import UserModel from "../models/User.model.js"
import bcrypt from 'bcrypt'

export async function register(req, res){
    try{
        let {firstName, email, password} = req.body
        UserModel.findOne({email})
        .then((data)=>{
            if(data){
                return res.status(409).json({message:"User already exists"})
            }
            else{
                UserModel.create({
                    firstName,
                    email,
                    password: bcrypt.hashSync(password, 10)
                })
                .then(()=>{
                    res.status(201).json({message: "User created successfully"})
                })
                .catch(()=>{
                    res.status(500).json({ message: err.message })
                })
                
            }
        })

    }
    catch(err){
        return res.status(500).json({message: err.message})
    }
}


export async function login(req, res){
    try{
        const {email, password} = req.body
        UserModel.findOne({email})
        .then((data)=>{
            if(!data){
                return res.status(403).json({message:"User not found "})
            }
            let validPassword = bcrypt.compareSync(password, data.password)     //data.password contains the hashed password and as it returns boolean we need to store it
            if (!validPassword){
                return res.status(409).json({message: "Invalid Password"})
            }
           
            console.log("User validated successfully")
            // var token = jwt.sign({id:data._id}, 'secretKey')
            var token = jwt.sign({data}, 'secretKey')

            // console.log(token, "Access token")
            return res.status(200).json({
                user:{
                    email: data.email,
                    firstName: data.firstName
                },
                accessToken: token             //This is 2nd statement we want from it to export accessToken wher ever we need
            })
            
        })
    }

    catch(err){
        return res.status(500).json({message: err.message})
    }

}


// import UserModel from "../models/User.model.js";
// import bcrypt from 'bcrypt';
// import jwt from 'jsonwebtoken';

// export async function register(req,res){
//     try{
//         let {firstName,email,password} = req.body;
//         UserModel.findOne({email})
//         .then((data)=>{
//             if(data){
//                 return res.status(409).json({message:"User already exists"})
//                }
//             else{
//                 UserModel.create({
//                     firstName,
//                     email,
//                     password: bcrypt.hashSync(password, 10)
//                 })
//                 res.status(201).json({message: "user created successfully"})
//             }
//         })
//     }
//     catch(err){
//         return res.status(500).json({message: err.message})
//     }
// }


// export async function login(req,res){
//     try{
//         let {email,password} = req.body;
//         UserModel.findOne({email}).then((data)=>{
//             if(!data){
//                 return res.status(403).json({message:"User doesnot exists"})
//             }
//             let validPassword = bcrypt.compareSync(password, data.password); 
//             if(!validPassword){
//                 return res.status(403).json({message:"Wrong credentials"})
//             }


//             // var token = jwt.sign({id: data._id}, 'secretKey');
//             const token = jwt.sign({data}, 'secretKey' , {expiresIn:'60m'});
//             // console.log(token , "token");
//             return res.status(200).json({
//                 user : {
//                     email: data.email,
//                     firstName: data.firstName,
//                     // password: data.password // we dont share
//                 },
//                 accessToken: token,
//             })
//         })
//     }
//     catch(err){
//         return res.status(500).json({message: err.message})
//     }
// }






