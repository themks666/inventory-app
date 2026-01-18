import { NavLink, useLocation } from "react-router-dom";
import {
	HiOutlineViewGrid,
	HiOutlineCube,
	HiOutlineCollection,
	HiOutlineShoppingCart,
	HiOutlineTruck,
	HiOutlineUsers,
	HiOutlineCog,
	HiOutlineLogout,
} from "react-icons/hi";

const Sidebar = () => {
	const location = useLocation();

	const menuItems = [
		{
			name: "Dashboard",
			icon: <HiOutlineViewGrid />,
			path: "/admin/dashboard",
		},
		{ name: "Products", icon: <HiOutlineCube />, path: "/admin/products" },
		{
			name: "Categories",
			icon: <HiOutlineCollection />,
			path: "/admin/categories",
		},
		{ name: "Orders", icon: <HiOutlineShoppingCart />, path: "/admin/orders" },
		{ name: "Suppliers", icon: <HiOutlineTruck />, path: "/admin/suppliers" },
		{ name: "Users", icon: <HiOutlineUsers />, path: "/admin/users" },
		{ name: "Profile", icon: <HiOutlineCog />, path: "/admin/profile" },
	];

	return (
		<div className="flex flex-col h-screen w-64 bg-[#1e293b] text-white p-4 shadow-xl">
			<div className="mb-8 px-2">
				<h1 className="text-xl font-bold tracking-wide">Inventory MS</h1>
			</div>

			<nav className="flex-1 space-y-2">
				{menuItems.map((item) => {
					const isActive = location.pathname === item.path;
					return (
						<NavLink
							key={item.name}
							to={item.path}
							className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-colors duration-200 group ${
								isActive
									? "bg-blue-700 text-white"
									: "text-slate-400 hover:bg-slate-800 hover:text-white"
							}`}>
							<span className="text-2xl">{item.icon}</span>
							<span className="font-medium">{item.name}</span>
						</NavLink>
					);
				})}
			</nav>

			{/* Logout Button */}
			<div className="mt-auto border-t border-slate-700 pt-4">
				<button className="flex items-center gap-4 px-4 py-3 w-full text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors duration-200">
					<HiOutlineLogout className="text-2xl" />
					<span className="font-medium">Logout</span>
				</button>
			</div>
		</div>
	);
};

export default Sidebar;
