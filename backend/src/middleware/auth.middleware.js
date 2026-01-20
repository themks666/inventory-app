import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.schema.js";
export const authMiddleWare = async (req, res, next) => {
	const token = req.headers.authorization.split(" ")[1];
	if (!token) {
		return res.status(404).json({
			success: false,
			message: "token was not found",
		})}
		try {
				const decoded = jwt.verify(token, process.env.SECRET_KEY);
				if (!decoded) {
					return res.status(403).json({
						success: false,
						message: "UnAuthorized user",
					});
				}
				const user = await UserModel.findById({ _id: decoded.id });
				if (!user) {
					return res.status(404).json({
						success: false,
						message: "User Not Found",
					});
				}
				req.user = user;

				next();
		} catch (error) {
			console.log(error);
				return res.status(500).json({
					success: false,
					message: "internal server error",
				});
		}
	
	}
