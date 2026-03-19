import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb+srv://deshpandeharsh314_db_user:pLCESkCcctgGeZyE@cluster0.eo37ltq.mongodb.net/myDatabase")
        console.log("DataBase Connected")
    } catch (error) {
        console.log(`DataBase Error ${error}`)
    }
}

export default connectDb