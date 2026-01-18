import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/userContext";

const Login = () => {
	const { login } = useAuth();
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const response = await axios.post(
				"http://localhost:3000/api/auth/login",
				formData,
				{
					headers: {
						"Content-Type": "application/json",
					},
					withCredentials: true,
				}
			);
			login(response.data.user, response.data.token);
			navigate("/");
		} catch (error) {
			console.log(error);
			setError(error.response.data.message)
		} finally {
			setLoading(false);
		}
	};
	return (
		<div className="h-screen w-full flex items-center justify-center p-4">
			<div className="shadow-lg bg-white shadow-gray-700 rounded-lg p-8 w-full max-w-96">
				<h2 className="text-3xl font-bold text-center mb-6">Welcome Back</h2>
				{error?<p className="bg-rose-500/30 p-3 rounded-xl text-rose-900 text-xl">{error}</p> : null }
				<form
					onSubmit={handleSubmit}
					className="flex flex-col gap-4">
					<div className="flex flex-col gap-4  mx-3">
						<label
							htmlFor="email"
							className="font-medium text-lg">
							Email
						</label>
						<input
							type="text"
							id="email"
							name="email"
							placeholder="Email"
							className="input px-5 py-2"
							value={formData.email}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="flex flex-col gap-4 mx-3">
						<label
							htmlFor="password"
							className="font-medium text-lg">
							Password
						</label>
						<input
							type="text"
							id="password"
							name="password"
							placeholder="Password"
							className="input py-2 px-5"
							value={formData.password}
							onChange={handleChange}
							required
						/>
					</div>

					<p className="text-center font-medium">
						Don't Have an Account ?
						<Link
							className="text-blue-700 font-medium"
							to="/register">
							{" "}
							sign up{" "}
						</Link>
					</p>
					<button
						type="submit"
						className="bg-green-800 py-2 my-4 rounded-lg text-2xl font-bold text-white">
						{loading ? "loading..." : "Sign Up"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default Login;
