import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/userContext";
import { useEffect } from "react";

export const ProtectedRoute = ({ children, requiredRole }) => {
	const { user } = useAuth();
	const navigate = useNavigate();
	useEffect(() => {
		if (!user) {
			navigate("/login");
			return;
		}
		if (!requiredRole.includes(user.role)) {
			navigate("/unauthorized");
			return;
		}
	}, [user, navigate, requiredRole]);
	return <>{children}</>;
};
