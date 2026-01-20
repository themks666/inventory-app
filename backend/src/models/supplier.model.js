import mongoose from "mongoose"
const SupplierSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		email: { type: String, required: true },
		address: { type: String, required: true },
		number: { type: Number, required: true },
		userId: { type: mongoose.Schema.Types.ObjectId, required: true },
	},
	{ timestamps: true },
);

export const SupplierModel = mongoose.model("Supplier", SupplierSchema);