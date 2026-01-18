import { CategoryModel } from "../models/category.model.js";

export const addNewCategory = async (req, res) => {
	const { categoryTitle, categoryDescription } = req.body;
	const { id } = req.user;
	try {
		const categoryExist = await CategoryModel.findOne({ categoryTitle });
		if (categoryExist) {
			return res.status(400).json({
				success: false,
				message: "The Category Already exists",
			});
		}
		const newCategory = new CategoryModel({
			categoryDescription,
			categoryTitle,
			userId: id,
		});
		await newCategory.save();
		return res.status(200).json({
			success: true,
			message: "Cateory has been added",
		});
	} catch (error) {
		console.log("this is error in add new category \n", error);
		return res.status(500).json({
			success: false,
			message: "Internal Server Error",
		});
	}
};

export const allCategory = async (_, res) => {
	try {
		const categories = await CategoryModel.find();
		if (!categories) {
			return res.status(404).json({
				success: false,
				message: "No category was found",
			});
		}
		return res.status(200).json({
			success: true,
			categories,
		});
	} catch (error) {
		console.log(error);

		return res.status(500).json({
			success: false,
			message: "Internal Server Error",
		});
	}
};

export const updateCategory = async (req, res) => {
	const { categoryTitle, _id, categoryDescription } = req.body;
	try {
		const categoryToUpdate = await CategoryModel.findByIdAndUpdate(
			{ _id },
			{ categoryTitle, categoryDescription },
			{ new: true },
		);
				return res.status(200).json({
					success: true,
					message: "category was Updated",
					categoryToUpdate
				});
	} catch (error) {
				return res.status(500).json({
					success: false,
					message: "Internal Server Error",
				});
	}
};
