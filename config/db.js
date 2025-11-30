import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sahoolaxmiprasad98_db_user:quizapp123@cluster0.c7hkwhk.mongodb.net/QuizApp')
        .then(() => {console.log('DB CONNECTED') })
}