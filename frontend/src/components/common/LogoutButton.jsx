import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import PredictionContext from "../../context/PredictionContext";
import { logout } from "../../services/authService";

/** Shown only while someone is signed in. Works for patients and hospitals. */
export default function LogoutButton({ compact = false, className = "" }) {
  const { user } = useAuth();
  const { setPrediction } = useContext(PredictionContext);
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = async () => {
    navigate("/");
    // the next person must not see this account's result
    setPrediction(null);

    try {
      await logout();
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      aria-label="Log out"
      title={`Log out ${user.email || ""}`}
      className={`flex items-center justify-center text-white/60 transition hover:text-white ${className}`}
    >
      <LogOut size={18} />
      {!compact && <span>Log out</span>}
    </button>
  );
}
