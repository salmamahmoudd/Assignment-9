import { userModel } from "../../db/model/users.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { tokenSign } from "../../config/config.service.js"

export let createUser = async(req ,res , next)=>{
    let {name , email , password , age , phone} = req.body

    let existUser = await userModel.findOne({$or :[{email},{phone}]})
    if(existUser){
        return next(new Error("email or phone already exist"))
    }
    let user = await userModel.create({
        name , email , password , age , phone
    })
    res.status(200).json({
        msg : "done",
        user
    })
}

export let deleteUser = async (req, res, next) => {

    let user = await userModel.findByIdAndDelete(req.user._id);

    res.status(200).json({
        msg: "User deleted",
        user
    });
};

export let login = async (req, res, next) => {
    const { email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) {
        return next(new Error("Invalid email or password"));
    }

    let match = bcrypt.compareSync(password, user.password);
    if (!match) {
        return next(new Error("Invalid email or password"));
    }

    let token = jwt.sign(
        { userId: user._id },
        tokenSign,
        { expiresIn: "1h" }
    );

    res.status(200).json({
        msg: "Login success",
        token
    });
};
export let updateUser = async (req, res, next) => {
    let { _id } = req.user;

    if (req.body.password) {
        return next(new Error("You cannot update password here"));
    }

    if (req.body.email) {
        let exist = await userModel.findOne({ email: req.body.email });
        if (exist) {
            return next(new Error("Email already exists"));
        }
    }

    let user = await userModel.findByIdAndUpdate(
        _id,
        req.body,
        { new: true }
    );

    res.status(200).json({
        msg: "Updated successfully",
        user
    });
}
export let getUser = async (req, res) => {

    let user = await userModel.findById(req.user._id);

    res.status(200).json({
        user
    });
};