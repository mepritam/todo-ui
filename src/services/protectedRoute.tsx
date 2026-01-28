import { Navigate, Outlet } from 'react-router-dom';
import { useAppContext } from './contextConfig';

const ProtectedRoute = () => {
	const { user } = useAppContext();

	// Check if user is logged in
	if (!user || !user._id) {
		return <Navigate to="/login" replace />;
	}

	// if user is logged in, render the child components
	return <Outlet />;
}

export default ProtectedRoute;