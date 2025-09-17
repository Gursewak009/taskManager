
import mongoose from "mongoose";
const connectDB = async (DATABASE_URL) => {
  try {
    const DB_OPTIONS = {
      dbName: "taskmanager",
    };
    await mongoose.connect(DATABASE_URL, DB_OPTIONS);
    console.log("db connect succsessfully.....");
  } catch (error) {
    console.log(error);
  }
};
export default connectDB;
