import axios from "axios";
import { useEffect, useState } from "react";

const Component = () => {
	const [formData, setFormData] = useState({
		categoryTitle: "",
		categoryDescription: "",
	});
	const [category, setCategory] = useState([]);
	const [loading, setLoading] = useState(false);
	const [editCategory, setEditCategory] = useState(null);
	const [id, setId] = useState("");

	const handleEdit = (categoryTitle, _id, categoryDescription) => {
		setEditCategory({ categoryTitle, categoryDescription });
	};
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
	const handleUpdateChange = (e) => {
		e.preventDefault();
		const { value, name } = e.target;
		setEditCategory((p) => {
			return {
				...p,
				[name]: value,
			};
		});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			const response = await axios.post(
				"http://localhost:3000/api/category/add",
				formData,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setFormData(() => ({ categoryDescription: "", categoryTitle: "" }));
			console.log(response);
			fetchCategory();
		} catch (error) {
			console.log(" this is the error ", error.messsage);
		} finally {
			setLoading(false);
		}
	};
	const handleUpdateSubmit = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			const response = await axios.put(
				`http://localhost:3000/api/category/update/${id}`,
				editCategory,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setEditCategory(null);
			console.log(response);
			fetchCategory();
		} catch (error) {
			console.log(" this is the error ", error);
		} finally {
			setLoading(false);
		}
	};
	const handleDeleteSubmit = async (idFromDelete) => {
		console.log(idFromDelete);
		
		try {
			setLoading(true);
			const response = await axios.delete(
				`http://localhost:3000/api/category/delete/${idFromDelete}`,
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			console.log(response);
			fetchCategory();
		} catch (error) {
			console.log(" this is the error ", error);
		} finally {
			setLoading(false);
		}
	};
	const fetchCategory = async () => {
		try {
			const response = await axios.get(
				"http://localhost:3000/api/category/get-all-category",
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			console.log(response.data);
			setCategory(response.data.categories);
		} catch (error) {
			console.log(error);
		}
	};
	useEffect(() => {
		fetchCategory();
	}, []);
	return (
		<>
			{editCategory ? (
				<div className=" my-5 flex justify-center items-center h-screen">
					<form
						onSubmit={handleUpdateSubmit}
						className="flex flex-col gap-5">
						<div className="flex flex-col gap-3">
							<label
								htmlFor="categoryTitle"
								className="text-2xl">
								Category Title
							</label>
							<input
								type="text"
								onChange={handleUpdateChange}
								name="categoryTitle"
								value={editCategory.categoryTitle}
								id="categoryTitle"
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0"
								placeholder="Title"
							/>
						</div>
						<div className="flex flex-col gap-3">
							<label
								htmlFor="categoryDescription"
								className="text-2xl">
								Description
							</label>
							<input
								type="text"
								onChange={handleUpdateChange}
								name="categoryDescription"
								value={editCategory.categoryDescription}
								id="categoryDescription"
								className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
								placeholder="Description"
							/>
						</div>
						<div className="my-3">
							<input
								type="Submit"
								className="p-2 rounded-lg text-black! bg-green-500 text-xl font-medium w-full"
							/>
						</div>
					</form>
				</div>
			) : (
				<div className="w-full flex">
					<div className="grow flex gap-4 justify-center">
						<table className="w-11/12 border-separate h-min rounded-xl border-spacing-x-3 border-spacing-y-6">
							<thead>
								<tr>
									<th> index </th>
									<th> Title</th>
									<th>Action</th>
								</tr>
							</thead>
							<tbody className="">
								{loading
									? "Loading..."
									: category.map(
											({ categoryTitle, _id, categoryDescription }, index) => {
												return (
													<tr key={_id}>
														<td className="bg-gray-700 w-1/4 font-bold text-2xl rounded-lg text-center">
															{index + 1}
														</td>
														<td className=" bg-gray-700 rounded-lg text-xl font-medium">
															<div className="p-3">{categoryTitle}</div>
														</td>
														<td className="rounded-lg w-1/4 ">
															<div className="flex gap-3 justify-center">
																<button
																	onClick={() => {
																		handleEdit(
																			categoryTitle,
																			categoryDescription,
																		);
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
											},
										)}
							</tbody>
						</table>
					</div>
					<div className="w-96 my-5">
						<form
							onSubmit={handleSubmit}
							className="flex flex-col gap-5">
							<div className="flex flex-col  gap-3">
								<label
									htmlFor="categoryTitle"
									className="text-2xl">
									Category Title
								</label>
								<input
									type="text"
									onChange={handleChange}
									name="categoryTitle"
									value={formData.categoryTitle}
									id="categoryTitle"
									className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0"
									placeholder="Title"
								/>
							</div>
							<div className="flex flex-col gap-3">
								<label
									htmlFor="categoryDescription"
									className="text-2xl">
									Description
								</label>
								<input
									type="text"
									onChange={handleChange}
									name="categoryDescription"
									value={formData.categoryDescription}
									id="categoryDescription"
									className="p-2 rounded-lg text-xl text-black! bg-gray-200 border-0 "
									placeholder="Description"
								/>
							</div>
							<div className="my-3">
								<input
									type="Submit"
									className="p-2 rounded-lg text-black! bg-green-500 text-xl font-medium w-full"
								/>
							</div>
						</form>
					</div>
				</div>
			)}
		</>
	);
};

export default Component;
