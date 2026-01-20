import mongoose from "mongoose"
const CategorySchema = new mongoose.Schema({
	categoryTitle: {type: String, required: true, },
	categoryDescription: {type: String },
  userId: {type: mongoose.Schema.Types.ObjectId, required: true}
}, {timestamps: true});

export const CategoryModel = mongoose.model("Category", CategorySchema)