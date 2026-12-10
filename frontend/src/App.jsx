import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";

// Protected Route
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return user ? children : <Navigate to="/login" />;
};

// App Content
const AppContent = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate to={user ? "/tasks" : "/login"} />
                }
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/tasks"
                element={
                    <ProtectedRoute>
                        <Tasks />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

// Main App
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppContent />
                <ToastContainer position="top-right" />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;