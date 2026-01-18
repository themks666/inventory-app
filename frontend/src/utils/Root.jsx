import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/userContext";
import { useEffect } from "react";

const Root = () => {
	const { user } = useAuth();
	const navigate = useNavigate();

	useEffect(() => {
		if (user) {
			if (user.role === "admin") {
				navigate("/admin");
			} else if (user.role === "customer") {
				navigate("/customer");
			} else {
				navigate("/login");
			}
		} else {
			navigate("/login");
		}
	}, [user, navigate]);
  return null;
};

export default Root