import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const AdminLayout = () => {
	return (
		<div className="flex text-white overflow-hidden">
			<Sidebar></Sidebar>
			<div className="grow p-5 bg-gray-800">
				<Outlet></Outlet>
			</div>
		</div>
	);
};

export default AdminLayout;
