import { SupplierModel } from "../models/supplier.model.js";
export const addNewSupplier = async (req, res) => {
  const { name, number, address, email } = req.body;
  const { id } = req.user;
  try {
    const supplierExist = await SupplierModel.findOne({ email });
    if (supplierExist) {
			return res.status(400).json({
				success: false,
				message: "The Supplier Already exists",
			});
		}
    const newSupplier = new SupplierModel({
			name,
      email,
      number,
      address,
			userId: id,
		});
    await newSupplier.save();
    return res.status(200).json({
      success: true,
      message: "Supplier has been added",
    });
  } catch (error) {
    console.log("this is error in add new Supplier \n", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const allSupplier = async (_, res) => {
  try {
    const supplier = await SupplierModel.find();
    if (!supplier) {
			return res.status(404).json({
				success: false,
				message: "No supplier was found",
			});
		}
    return res.status(200).json({
			success: true,
			supplier,
		});
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateSupplier = async (req, res) => {
	const { id } = req.params;
	const { name, number, address, email } = req.body;
	try {
		const updatedSupplier = await SupplierModel.findByIdAndUpdate(
			{ _id: id },
			{ name, email, address, number },
			{ new: true },
		);
		return res.status(200).json({
			success: true,
			message: "category was Updated",
			updatedSupplier,
		});
	} catch (error) {
		console.log(error);

		return res.status(500).json({
			success: false,
			message: "Internal Server Error",
		});
	}
};
export const deleteSupplier = async (req, res) => {
  const { id } = req.params;
  try {
    console.log("this is id", id);
    await SupplierModel.findByIdAndDelete({ _id: id });
    return res.status(200).json({
      success: true,
      message: "Supplier was Deleted"
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
