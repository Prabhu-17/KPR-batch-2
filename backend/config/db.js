const mongoose=require('mongoose')

const connectDb= async()=>{
    try {
        await mongoose.connect(
          'mongodb+srv://prabhu:O6Oct2001@cluster0.7pojita.mongodb.net/?appName=Cluster0'
        )
        console.log("MongoDB connected");
    } catch (error) {
        console.log(error);
    }
}
module.exports=connectDb