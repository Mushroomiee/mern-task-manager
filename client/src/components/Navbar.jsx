import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    localStorage.removeItem("userName");
    navigate("/");
  };

  const userName = localStorage.getItem("userName") || "User";

  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Left */}

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">
              MERN Task Manager
            </h1>

            <p className="text-sm text-gray-500">
              Organize your work efficiently
            </p>
          </div>

          {/* Right */}

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-xs text-gray-500">Welcome</p>

                <p className="font-semibold text-gray-800">{userName}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
