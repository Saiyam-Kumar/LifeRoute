import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LogoutButton from "../components/common/LogoutButton";
import { logout } from "../services/authService";

function ProtectedRoute({ children, role }) {
    const { user, profile, loading } = useAuth();

    if (loading) {
        return <div className="min-h-screen bg-app text-white flex items-center justify-center">
            Loading...
        </div>;
    }

    if (!user) {
        return <Navigate to={`/${role}/login`} replace />;
    }

    // the backend marks hospital accounts with role "hospital"; others are patients
    const accountType = profile?.role === "hospital" ? "hospital" : "patient";

    if (profile && accountType !== role) {
        return (
            <div className="min-h-screen bg-app text-white flex items-center justify-center px-6">
                <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-card p-8 text-center">
                    <h1 className="text-xl font-bold">
                        You are signed in as a {accountType}
                    </h1>
                    <p className="mt-2 break-words text-sm text-white/60">
                        {user.email}
                    </p>

                    {/* signing out makes this page redirect to the right sign in */}
                    <button
                        type="button"
                        onClick={() => logout()}
                        className="mt-6 w-full rounded-xl bg-orange-500 py-3 font-semibold text-[#fff]"
                    >
                        Switch to {role} sign in
                    </button>

                    <div className="mt-3 flex items-center justify-between text-sm">
                        <Link to="/" className="py-2 text-white/60">Back to home</Link>
                        <LogoutButton className="gap-2 py-2" />
                    </div>
                </div>
            </div>
        );
    }

    return children;
}

export default ProtectedRoute;
