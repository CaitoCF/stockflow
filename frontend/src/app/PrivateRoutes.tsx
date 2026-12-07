import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export const PrivateRoutes = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <span className="text-gray-500">Carregando...</span>
            </div>
        );
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
};