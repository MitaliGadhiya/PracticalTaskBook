import {UserInterface} from "../interface/userInterface"
import {Schema, model} from "mongoose"

const userSchema = new Schema<UserInterface>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },

},
{timestamps : true}
)

export const UserModel = model<UserInterface>("user",userSchema)