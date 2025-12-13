const Users=require("../models/user.model")

exports.getUsers=async (req,res)=>{
 try {
    const users=await Users.find()
    res.send(users)
 } catch (error) {
    console.log(error);  
 }
}
exports.createUsers=async(req,res)=>{
    try {
        const user=await Users.create(req.body)
        return res.json(user)
    } catch (error) {
        console.log(error);
    }
}
exports.updateUser=async(req,res)=>{
    try {
        const update=await Users.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.json(update)
    } catch (error) {
       console.log(error);
    }
}
exports.patchUser=async(req,res)=>{
    try {
        const patch=await Users.findByIdAndUpdate(
            req.params.id,
            {$set:req.body},
            {new:true}
        );
        res.json(patch)
    } catch (error) {
       console.log(error);
    }
}
exports.deleteUser=async(req,res)=>{
    try {
        const remove=await Users.findByIdAndDelete(req.params.id)
        res.send(remove)
    } catch (error) {
        console.log(error);
    }
}
