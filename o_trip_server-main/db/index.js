import mongoose from "mongoose";

const url = process.env.DB_URL;

export const connectDatabase = () => {
  return mongoose.connect(url).then(() => {
    console.log("Database connected ");
  }).catch((err)=>{
    console.log(err);
  })
};
