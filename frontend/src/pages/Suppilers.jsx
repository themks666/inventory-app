import axios from "axios";
import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";

const Suppliers = () => {
	const [isAddsupplierFormOpen, setIsAddsupplierFormOpen] = useState(false);
	const [loading, setLoading] = useState(false);
	const [supplierData, setSupplierData] = useState([]);
	const [id, setId] = useState("");
	const [isediting, setIsediting] = useState(false);
	const [editSupplierData, setEditSupplierData] = useState({
		name: "",
		email: "",
		number: "",
		address: "",
	});
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		number: "",
		address: "",
	});
	const handleChange = (e) => {
		e.preventDefault();
		const { value, name } = e.target;
		setFormData((p) => {
			return {
				...p,
				[name]: value,
			};
		});
	};
	const handleDeleteSubmit = async (_id) => {
		console.log(_id);
		try {
			setLoading(true);
			const response = await axios.delete(
				`http://localhost:3000/api/supplier/delete/${_id}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			console.log(response);
			fetchSupplier();
		} catch (error) {
			console.log(" this is the error ", error);
		} finally {
			setLoading(false);
		}
	};
	const handleUpdateChange = (e) => {
		e.preventDefault();
		const { value, name } = e.target;
		setEditSupplierData((p) => {
			return {
				...p,
				[name]: value,
			};
		});
		setIsediting(false)
	};
	const handleUpdateSubmit = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			const response = await axios.put(
				`http://localhost:3000/api/supplier/update/${id}`,
				editSupplierData,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setIsediting(false);
			setEditSupplierData(() => ({
				name: "",
				email: "",
				number: "",
				address: "",
			}));
		
			fetchSupplier();
		} catch (error) {
			console.log(" this is the error ", error);
		} finally {
			setLoading(false);
		}
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			 await axios.post(
				"http://localhost:3000/api/supplier/add",
				formData,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setIsAddsupplierFormOpen(false);
			setFormData(() => ({ name: "", email: "", number: "", address: "" }));
			fetchSupplier();
		} catch (error) {
			console.log(" this is the error ", error);
		} finally {
			setLoading(false);
			setIsediting(false);
		}
	};
	const fetchSupplier = async () => {
		try {
			const response = await axios.get(
				"http://localhost:3000/api/supplier/get-all-supplier",
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setSupplierData(response.data.supplier);
		} catch (error) {
			console.log(error);
		}
	};
	useEffect(() => {
		fetchSupplier();
	}, []);

	return (
		<div className="flex flex-col items-center relative h-full w-full">
			{isediting ? (
				<form
					onSubmit={handleUpdateSubmit}
					className="flex gap-5 bg-gray-800 absolute h-full items-center justify-center w-full">
					<div className="flex flex-col gap-y-5">
						<h1 className="text-green-600 text-3xl font-bold text-center">
							Edit supplier
						</h1>
						<p className="text-xl text-center">
							Enter the supplier details you want to update
						</p>
						<div className="flex flex-col gap-3">
							<input
								type="text"
								onChange={handleUpdateChange}
								name="name"
								required
								value={editSupplierData.name}
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0"
								placeholder="Supplier name"
							/>
						</div>
						<div className="flex flex-col gap-3">
							<input
								type="text"
								required
								onChange={handleUpdateChange}
								value={editSupplierData.address}
								name="address"
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="Supplier address"
							/>
						</div>
						<div className="flex gap-3">
							<input
								type="text"
								required
								onChange={handleUpdateChange}
								name="email"
								value={editSupplierData.email}
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="supplier Email"
							/>
							<input
								type="number"
								required
								onChange={handleUpdateChange}
								name="number"
								value={editSupplierData.number}
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="supplier Phone Number"
							/>
						</div>
						<div className="my-3 flex gap-6">
							<input
								type="Submit"
								className="p-2 rounded-lg  bg-green-500 text-xl font-medium w-full"
							/>
							<input
								type="button"
								value="Cancel"
								onClick={() => {
									setIsediting(false);
								}}
								className="p-2 rounded-lg  bg-rose-500 text-xl font-medium w-full"
							/>
						</div>
					</div>
				</form>
			) : (
				""
			)}
			{isAddsupplierFormOpen ? (
				<form
					onSubmit={handleSubmit}
					className="flex gap-5 h-full items-center justify-center w-full">
					<div className="flex flex-col gap-y-5">
						<h1 className="text-green-600 text-3xl font-bold text-center">
							Add supplier
						</h1>
						<p className="text-xl text-center">
							Enter the supplier details over here
						</p>
						<div className="flex flex-col gap-3">
							<input
								type="text"
								onChange={handleChange}
								name="name"
								value={formData.name}
								required
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0"
								placeholder="Supplier name"
							/>
						</div>
						<div className="flex flex-col gap-3">
							<input
								type="text"
								onChange={handleChange}
								value={formData.address}
								name="address"
								required
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="Supplier address"
							/>
						</div>
						<div className="flex gap-3">
							<input
								type="text"
								onChange={handleChange}
								name="email"
								required
								value={formData.email}
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="supplier Email"
							/>
							<input
								type="number"
								onChange={handleChange}
								name="number"
								required
								value={formData.number}
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="supplier Phone Number"
							/>
						</div>
						<div className="my-3 flex gap-6">
							<input
								type="Submit"
								className="p-2 rounded-lg  bg-green-500 text-xl font-medium w-full"
							/>
							<input
								type="button"
								value="Cancel"
								onClick={() => setIsAddsupplierFormOpen(false)}
								className="p-2 rounded-lg  bg-rose-500 text-xl font-medium w-full"
							/>
						</div>
					</div>
				</form>
			) : (
				<>
					<div className="flex justify-center w-full">
						<div className="text-center px-4 w-3/4 flex items-center justify-center rounded-full bg-gray-700">
							<span className="text-xl  rounded-full aspect-square flex justify-center items-center">
								<FaSearch size={20}></FaSearch>
							</span>
							<input
								type="text"
								className=" px-4 py-3 grow text-xl"
								placeholder="Search"
							/>
						</div>
					</div>
					<div className="flex justify-between my-4 w-3/4">
						<h2 className="text-2xl font-black text-gray-400">
							Available supplier{" "}
						</h2>
						<button
							className="bg-blue-500 p-3 rounded-lg"
							onClick={() => setIsAddsupplierFormOpen(true)}>
							Add supplier
						</button>
					</div>
					<table className="w-3/4 border-separate h-min rounded-xl border-spacing-x-3 border-spacing-y-6">
						<thead>
							<tr className="text-gray-300">
								<th> Name </th>
								<th> Email </th>
								<th>Phone</th>
								<th>Address</th>
								<th>Actions</th>
							</tr>
						</thead>
						<tbody className="">
							{supplierData.map(({ name, _id, number, address, email }) => {
								return (
									<tr
										key={_id}
										className="">
										<td className="rounded-lg text-center">{name}</td>
										<td className="rounded-lg text-center">{email}</td>
										<td className="rounded-lg text-center">{number}</td>
										<td className="rounded-lg text-center">{address}</td>
										<td>
											<div className="flex gap-3 justify-center">
												<button
													onClick={() => {
														setEditSupplierData({
															name,
															email,
															number,
															address,
														});
														setIsediting(true);
														console.log(isediting);
														console.log(editSupplierData);
														setId(_id);
													}}
													className="bg-blue-600 px-3 py-2 rounded-lg">
													Edit
												</button>
												<button
													onClick={() => {
														handleDeleteSubmit(_id);
													}}
													className="bg-rose-600 px-3 py-2 rounded-lg">
													Delete
												</button>
											</div>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</>
			)}
		</div>
	);
};

export default Suppliers;
