const mongoose = require ("mongooose")
const connectDB = async () => {
    try{
        await mongoose.connect ("mongodb://localhost:27017/tasks");
        console.log ("MongoDB Connected Successfully ")
    } catch (error){
        console.log ("Error in connection");
    }

}
module.exports = connectDB;