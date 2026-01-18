import mongoose from "mongoose";

const connect = async () => {
  console.log(process.env.DATABASE_URL);
	await mongoose.connect(process.env.DATABASE_URL);
	console.log("database conneted successfully");
};

export default connect;
