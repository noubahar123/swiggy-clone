    import mongoose from "mongoose";



    const userSchema = new mongoose.Schema({
        firstName: String,
        email: String,
        password: String

    })


    const UserModel = mongoose.model("userDetails", userSchema)
    export default UserModel