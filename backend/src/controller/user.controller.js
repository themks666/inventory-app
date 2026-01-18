import { UserModel } from "../models/user.schema.js";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcryptjs";
export const register = async (req, res) => {
	console.log(req.body);

	const { username, email, password, address } = req.body;
	try {
		if (!username || !email || !password || !address) {
			return res.status(400).json({
				success: false,
				message: "All credentials are required",
			});
		}
		const hashedPassword = await bcrypt.hash(password, 10);
		const newUser = new UserModel({
			username,
			password: hashedPassword,
			email,
			address,
		});
		await newUser.save();
		return res
			.status(200)
			.json({ success: true, message: "User saved in the database" });
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: "internal server error",
			error: error.message,
		});
	}
};

export const login = async (req, res) => {
	const { email, password } = req.body;
  console.log(req.body);
  
	if (!email || !password) {
		return res.status(400).json({
			success: false,
			message: "All credentials are required",
		});
	}
	const user = await UserModel.findOne({ email });
  console.log(user);
  
	if (!user) {
		return res.status(404).json({
			success: false,
			message: "user not found",
		});
	}
	const matchedPassword = await bcrypt.compare(password, user.password);
	if (!matchedPassword) {
		return res.status(401).json({
			success: false,
			message: "invalid credentials",
		});
	}
 const { password: _, ...safeUser} = user._doc
  const payload = {id:user._id, email: user.email}
  const token = jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: "7d"})
  res.status(200).json({
    success: true,
    message : "user logined in",
    token,
    user: safeUser
  })
};
