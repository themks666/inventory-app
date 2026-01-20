import { Route, Routes } from "react-router-dom";
import Root from "./utils/Root";
import Login from "./pages/Login";
import { ProtectedRoute } from "./utils/protectedRoute";
import AdminDashbaord from "./pages/AdminDashbaord";
import AdminLayout from "./layout/AdminLayout";
import Category from "./pages/Category";
import Suppliers from "./pages/Suppilers";

const App = () => {
	return (
		<div>
			<Routes>
				<Route
					path="/"
					element={<Root></Root>}></Route>
				<Route
					path="/admin"
					element={
						<ProtectedRoute requiredRole={["admin", "customer"]}>
							<AdminLayout />
						</ProtectedRoute>
					}>
					<Route
						index
						element={<AdminDashbaord></AdminDashbaord>}></Route>
					<Route
						path="dashboard"
						element={<>this is dashbaord</>}></Route>
					<Route
						path="Products"
						element={<>this is porducts</>}></Route>
					<Route
						path="categories"
						element={<Category></Category>}></Route>
					<Route
						path="orders"
						element={<>this is order</>}></Route>
					<Route
						path="suppliers"
						element={<Suppliers></Suppliers>}></Route>
					<Route
						path="users"
						element={<>this is users</>}></Route>
					<Route
						path="profile"
						element={<>this is porfile</>}></Route>
				</Route>
				<Route
					path="/customer"
					element={
						<ProtectedRoute requiredRole={["admin", "customer"]}>
							this is customer panel
						</ProtectedRoute>
					}></Route>
				<Route
					path="/login"
					element={<Login></Login>}></Route>
				<Route
					path="/unauthorized"
					element={
						<p className="text-7xl p-10 font-extrabold text-center ">
							Unauthorized
						</p>
					}></Route>
			</Routes>
		</div>
	);
};

export default App;
